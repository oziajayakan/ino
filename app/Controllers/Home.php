<?php

namespace App\Controllers;

class Home extends BaseController
{
    public function index()
    {
        // bentuk larik berurutan yang dipakai jam.js
        $negara = array_map(static fn ($r) => [
            $r['nama'], $r['ibu_kota'], $r['zona'], (float) $r['lintang'], (float) $r['bujur'],
            $r['kode'], $r['mata_uang'], $r['bahasa'], $r['sapaan'],
        ], $this->ambil());

        return view('jam', ['negara' => $negara]);
    }

    // halaman baca saja: tidak ada rute untuk menambah, mengubah, atau menghapus
    public function data()
    {
        return view('data', ['baris' => $this->ambil()]);
    }

    private function ambil(): array
    {
        return db_connect()->table('negara')->orderBy('id')->get()->getResultArray();
    }
}
