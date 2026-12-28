<?php

namespace App\Controllers;

class Home extends BaseController
{
    public function index()
    {
        return view('chat');
    }

    public function chat()
    {
        $pesan = mb_strtolower(trim((string) $this->request->getPost('pesan')));
        $lang  = $this->request->getPost('lang') === 'en' ? 'en' : 'id';
        $pesan = mb_substr($pesan, 0, 200);

        $rows = db_connect()->table('jawaban')->where('lang', $lang)->get()->getResultArray();
        $best = null;
        $skor = 0;
        foreach ($rows as $row) {
            $nilai = 0;
            foreach (explode(',', $row['kata_kunci']) as $kata) {
                // cocokkan awal kata, agar "hai" tidak cocok dengan "sehari"
                if (preg_match('/\b' . preg_quote(trim($kata), '/') . '/u', $pesan)) {
                    $nilai++;
                }
            }
            if ($nilai > $skor) {
                $skor = $nilai;
                $best = $row;
            }
        }

        return $this->response->setJSON([
            'balasan'  => $best['balasan'] ?? ($lang === 'en'
                ? 'I do not know that yet. Ask me about plastic, water, energy, trees or climate.'
                : 'Aku belum tahu itu. Coba tanya soal plastik, air, energi, pohon, atau iklim.'),
            'ekspresi' => $best['ekspresi'] ?? 'bingung',
        ]);
    }
}
