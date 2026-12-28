<?php

namespace App\Controllers;

class Home extends BaseController
{
    // [kata kunci, ekspresi, jawaban Indonesia, jawaban Inggris]
    private const JAWABAN = [
        ['halo,hai,hello,hi,pagi,siang,malam', 'senang', 'Halo! Senang ketemu kamu. Mau bahas plastik, air, energi, pohon, atau iklim?', 'Hello! Shall we talk about plastic, water, energy, trees or climate?'],
        ['siapa,nama,who,name', 'senang', 'Aku Bumi, chatbot yang mengajak kamu menjaga lingkungan.', 'I am Earth, a chatbot that helps you care for the environment.'],
        ['kabar,how are', 'sedih', 'Agak gerah, suhuku terus naik. Tapi kamu bisa bantu!', 'A bit hot, my temperature keeps rising. But you can help!'],
        ['plastik,sampah,plastic,waste,trash', 'sedih', 'Plastik sangat lama terurai. Bawa botol minum dan tas belanja sendiri, lalu pilah sampahmu.', 'Plastic takes very long to break down. Bring your own bottle and bag, and sort your waste.'],
        ['air,water', 'senang', 'Matikan keran saat menyikat gigi dan segera perbaiki keran bocor.', 'Turn off the tap while brushing and fix leaks quickly.'],
        ['energi,listrik,energy,electricity', 'senang', 'Matikan lampu dan cabut charger yang tidak dipakai.', 'Switch off lights and unplug idle chargers.'],
        ['pohon,hutan,tree,forest', 'senang', 'Pohon menyerap karbon dioksida. Tanam satu dan rawat sampai besar.', 'Trees absorb carbon dioxide. Plant one and look after it.'],
        ['iklim,pemanasan,climate,warming', 'sedih', 'Gas rumah kaca membuatku makin panas. Hemat energi dan pakai transportasi umum.', 'Greenhouse gases are heating me up. Save energy and use public transport.'],
        ['terima kasih,makasih,thank', 'senang', 'Sama-sama! Terima kasih sudah peduli.', 'You are welcome! Thanks for caring.'],
    ];

    public function index()
    {
        return view('chat');
    }

    public function chat()
    {
        $pesan = mb_substr(mb_strtolower(trim((string) $this->request->getPost('pesan'))), 0, 200);
        $en    = $this->request->getPost('lang') === 'en';

        foreach (array_slice(self::JAWABAN, 1) as $j) {
            if ($this->cocok($j[0], $pesan)) {
                return $this->balas($j[$en ? 3 : 2], $j[1]);
            }
        }
        // sapaan dicek terakhir agar "halo, soal plastik" tetap menjawab plastik
        $s = self::JAWABAN[0];
        if ($this->cocok($s[0], $pesan)) {
            return $this->balas($s[$en ? 3 : 2], $s[1]);
        }

        return $this->balas($en
            ? 'I do not know that yet. Ask me about plastic, water, energy, trees or climate.'
            : 'Aku belum tahu itu. Coba tanya soal plastik, air, energi, pohon, atau iklim.', 'bingung');
    }

    private function cocok(string $kunci, string $pesan): bool
    {
        return preg_match('/\b(' . str_replace(',', '|', $kunci) . ')\b/u', $pesan) === 1;
    }

    private function balas(string $teks, string $ekspresi)
    {
        return $this->response->setJSON(['balasan' => $teks, 'ekspresi' => $ekspresi]);
    }
}
