<?php

namespace App\Controllers;

class Home extends BaseController
{
    public function index()
    {
        session()->remove('riwayat');

        return view('chat');
    }

    public function chat()
    {
        $pesan = mb_substr(trim((string) $this->request->getPost('pesan')), 0, 500);
        $en    = $this->request->getPost('lang') === 'en';
        $kunci = (string) env('ai.apiKey');
        if ($pesan === '') {
            return $this->balas('...', 'bingung');
        }
        $url   = rtrim((string) env('ai.baseURL'), '/');
        $model = (string) env('ai.model');
        if ($kunci === '' || $url === '' || $model === '') {
            return $this->balas('ai.apiKey, ai.baseURL, atau ai.model belum diisi di .env server.', 'bingung');
        }

        // batasi pemakaian agar saldo API tidak habis oleh pengunjung iseng
        $batas = service('throttler');
        if (! $batas->check(md5('menit' . $this->request->getIPAddress()), 8, MINUTE)
            || ! $batas->check('harian', 200, DAY)) {
            return $this->balas($en ? 'Too many messages. Please wait.' : 'Terlalu banyak pesan. Tunggu sebentar, ya.', 'sedih');
        }

        $riwayat   = session('riwayat') ?? [];
        $riwayat[] = ['role' => 'user', 'content' => $pesan];

        try {
            // format Chat Completions, dipakai penyedia yang kompatibel dengan OpenAI
            $sistem = 'Kamu "Ino AI", asisten AI ramah yang membantu menjawab berbagai pertanyaan pengguna. '
                . 'Jawab singkat (maksimal 4 kalimat), tanpa markdown, dalam bahasa ' . ($en ? 'Inggris.' : 'Indonesia.');
            $res = service('curlrequest')->post($url . '/chat/completions', [
                'headers' => ['Authorization' => 'Bearer ' . $kunci],
                'json'    => [
                    'model'      => $model,
                    'messages'   => [['role' => 'system', 'content' => $sistem], ...$riwayat],
                    'max_tokens' => 2000,
                ],
                'timeout'     => 45,
                'http_errors' => false,
            ]);
            $data = json_decode($res->getBody(), true);
            $teks = trim((string) ($data['choices'][0]['message']['content'] ?? ''));
            if ($teks === '') {
                log_message('error', 'AI ' . $res->getStatusCode() . ': ' . $res->getBody());

                return $this->balas('Penyedia AI menolak permintaan (kode ' . $res->getStatusCode() . ').', 'sedih');
            }
        } catch (\Throwable $e) {
            log_message('error', 'AI: ' . $e->getMessage());

            return $this->balas($en ? 'Cannot reach the AI service.' : 'Server tidak bisa menghubungi layanan AI.', 'sedih');
        }

        $riwayat[] = ['role' => 'assistant', 'content' => $teks];
        session()->set('riwayat', array_slice($riwayat, -6));

        try {
            $db = \Config\Database::connect();
            $db->table('chat_logs')->insert([
                'user_message' => $pesan,
                'bot_reply'    => $teks,
                'lang'         => $en ? 'en' : 'id',
                'created_at'   => date('Y-m-d H:i:s'),
            ]);
        } catch (\Throwable $e) {
            log_message('error', 'DB: ' . $e->getMessage());
        }

        return $this->balas($teks, 'senang');
    }

    public function history()
    {
        try {
            $db   = \Config\Database::connect();
            $rows = $db->table('chat_logs')
                ->orderBy('id', 'ASC')
                ->limit(30)
                ->get()
                ->getResultArray();

            return $this->response->setJSON($rows);
        } catch (\Throwable $e) {
            return $this->response->setJSON([]);
        }
    }

    public function renameHistory()
    {
        $id   = (int) $this->request->getPost('id');
        $name = mb_substr(trim((string) $this->request->getPost('title')), 0, 120);
        if ($id > 0 && $name !== '') {
            try {
                \Config\Database::connect()->table('chat_logs')->where('id', $id)->update(['user_message' => $name]);
            } catch (\Throwable $e) {}
        }
        return $this->response->setJSON(['ok' => true]);
    }

    public function deleteHistory()
    {
        $id = (int) $this->request->getPost('id');
        if ($id > 0) {
            try {
                \Config\Database::connect()->table('chat_logs')->where('id', $id)->delete();
            } catch (\Throwable $e) {}
        }
        return $this->response->setJSON(['ok' => true]);
    }

    private function balas(string $teks, string $ekspresi)
    {
        return $this->response->setJSON(['balasan' => $teks, 'ekspresi' => $ekspresi]);
    }
}
