# Panduan untuk AI agent: deploy "Penjaga Bumi"

Tujuan: push proyek ke GitHub dan deploy otomatis ke InfinityFree lewat GitHub Actions (FTP).
Stack: CodeIgniter 4, PHP 8.3, MySQL.

## Aturan
- Jangan pernah commit `.env`, password, atau data FTP. Jangan minta password ditulis di chat.
- Secrets GitHub dan `.env` server diisi sendiri oleh pemilik.
- Jika ada error, tampilkan log aslinya, perbaiki penyebabnya, lalu jelaskan perubahannya.
- Jangan force push dan jangan menghapus file di server tanpa izin.

## Langkah
1. Folder ini hanya berisi file tambahan. Buat proyek dasar di folder baru:
   `composer create-project codeigniter4/appstarter penjaga-bumi-web`
2. Salin `app/`, `public/assets/`, `database/`, `.github/`, `AGENT.md` ke proyek itu (timpa `Routes.php` dan `Home.php`).
3. Uji lokal: buat database, import `database/penjaga_bumi.sql`, isi `.env`, jalankan `php spark serve`.
   Cek: halaman tampil, chat membalas, tombol bahasa berfungsi.
4. Pastikan `git status` tidak memuat `.env` atau `vendor/`. `composer.lock` ikut di-commit.
5. **Pemilik** membuat repo GitHub dan mengisi Secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_PORT` (21).
6. **Pemilik** import SQL di phpMyAdmin hosting dan membuat `htdocs/ci4app/.env`:

       CI_ENVIRONMENT = production
       app.baseURL = 'http://SUBDOMAIN/'
       database.default.hostname = HOST_DARI_PANEL
       database.default.database = NAMA_DB
       database.default.username = USER_DB
       database.default.password = PASSWORD_DB
       database.default.DBDriver = MySQLi

7. Ganti `GANTI-DENGAN-SUBDOMAINMU` di baris pertama `deploy.yml`, commit, push ke `main`.
8. Pantau tab Actions sampai selesai.
9. Verifikasi: web terbuka, chat membalas, dan `SUBDOMAIN/ci4app/.env` ditolak (403).

## Bukti tugas (dikerjakan pemilik)
- Screenshot halaman Actions yang berhasil dan/atau gagal.
- Dokumen Word: link web paling atas, lalu seluruh isi file `.yml`.
