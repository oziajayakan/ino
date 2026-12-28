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
        $kunci = (string) env('openai.apiKey');
        if ($pesan === '') {
            return $this->balas('...', 'bingung');
        }
        if ($kunci === '') {
            return $this->balas('openai.apiKey belum diisi di file .env server.', 'bingung');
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
            $res = service('curlrequest')->post('https://api.openai.com/v1/responses', [
                'headers'     => ['Authorization' => 'Bearer ' . $kunci],
                'json'        => [
                    'model'             => env('openai.model', 'gpt-6-luna'),
                    'instructions'      => 'Kamu "Bumi", karakter ramah yang membantu soal lingkungan dan pertanyaan umum. '
                        . 'Jawab singkat (maksimal 4 kalimat), tanpa markdown, dalam bahasa ' . ($en ? 'Inggris.' : 'Indonesia.'),
                    'input'             => $riwayat,
                    'max_output_tokens' => 1000,
                    'store'             => false,
                ],
                'timeout'     => 30,
                'http_errors' => false,
            ]);
            $data = json_decode($res->getBody(), true);
            $teks = '';
            foreach ($data['output'] ?? [] as $item) {
                foreach ($item['content'] ?? [] as $isi) {
                    $teks .= $isi['type'] === 'output_text' ? $isi['text'] : '';
                }
            }
            if ($teks === '') {
                log_message('error', 'OpenAI ' . $res->getStatusCode() . ': ' . $res->getBody());

                return $this->balas('OpenAI menolak permintaan (kode ' . $res->getStatusCode() . ').', 'sedih');
            }
        } catch (\Throwable $e) {
            log_message('error', 'OpenAI: ' . $e->getMessage());

            return $this->balas($en ? 'Cannot reach OpenAI.' : 'Server tidak bisa menghubungi OpenAI.', 'sedih');
        }

        $riwayat[] = ['role' => 'assistant', 'content' => $teks];
        session()->set('riwayat', array_slice($riwayat, -6));

        return $this->balas($teks, 'senang');
    }

    private function balas(string $teks, string $ekspresi)
    {
        return $this->response->setJSON(['balasan' => $teks, 'ekspresi' => $ekspresi]);
    }
}
