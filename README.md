# Ino AI

Asisten AI berbasis web yang dibangun menggunakan **CodeIgniter 4** dengan antarmuka dark-mode modern, manajemen riwayat obrolan persisten, serta pipeline **CI/CD otomatis via GitHub Actions** ke shared hosting (InfinityFree).

🌐 **Live Demo:** [https://ino.wuaze.com](https://ino.wuaze.com)

---

## ✨ Fitur Utama

- **Antarmuka Modern (Dark Mode):** Desain responsif dengan sidebar yang dapat diperkecil/disembunyikan (*collapsible sidebar*) di desktop maupun mobile.
- **Manajemen Riwayat Obrolan:** Setiap sesi percakapan dikelompokkan menjadi satu item riwayat yang persisten saat halaman di-refresh, lengkap dengan menu **Ganti nama** dan **Hapus**.
- **Dukungan Multi-Bahasa:** Pengaturan bahasa antarmuka dan respons AI (**Indonesia** / **English**).
- **Integrasi AI Fleksibel:** Mendukung API OpenAI-compatible (`/chat/completions`) seperti **Google Gemini**, **DeepSeek**, atau **Groq** melalui konfigurasi `.env`.
- **Pencatatan Database MySQL:** Menyimpan log percakapan ke tabel `chat_logs` secara otomatis.
- **Rate Limiting:** Pembatasan permintaan per IP dan harian untuk menjaga kuota API.

---

## 🛠️ Tech Stack

- **Backend:** PHP 8.2, CodeIgniter 4
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Database:** MySQL / MariaDB (`MySQLi`)
- **CI/CD:** GitHub Actions (`SamKirkland/FTP-Deploy-Action`)
- **Hosting:** InfinityFree

---

## 🚀 Konfigurasi & Instalasi

### 1. Database MySQL
Buat tabel `chat_logs` pada database Anda:

```sql
CREATE TABLE chat_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_message TEXT NOT NULL,
  bot_reply TEXT NOT NULL,
  lang VARCHAR(5) DEFAULT 'id',
  created_at DATETIME NOT NULL
);
```

### 2. Environment (`.env`)
Buat file `.env` di root proyek (atau `/htdocs/.env` pada server):

```ini
CI_ENVIRONMENT = production

ai.apiKey = YOUR_API_KEY
ai.baseURL = https://generativelanguage.googleapis.com/v1beta/openai
ai.model = gemini-3.5-flash-lite

database.default.hostname = YOUR_DB_HOST
database.default.database = YOUR_DB_NAME
database.default.username = YOUR_DB_USER
database.default.password = YOUR_DB_PASSWORD
database.default.DBDriver = MySQLi
database.default.port = 3306
```

---

## ⚙️ CI/CD Deployment (GitHub Actions)

Setiap push ke branch `main` akan memicu workflow `.github/workflows/deploy.yml` untuk:
1. Checkout repository.
2. Menyiapkan PHP 8.2 & menginstal dependensi Composer (`--no-dev --optimize-autoloader`).
3. Melakukan sinkronisasi file ke `/htdocs/` melalui FTP menggunakan GitHub Secrets:
   - `FTP_SERVER`
   - `FTP_USERNAME`
   - `FTP_PASSWORD`
