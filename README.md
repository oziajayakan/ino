# Ino AI

Aplikasi chatbot berbasis web menggunakan **CodeIgniter 4** dengan antarmuka dark mode, manajemen riwayat percakapan, serta deployment otomatis menggunakan **GitHub Actions** ke shared hosting (InfinityFree).

Live Demo: https://ino.wuaze.com

## Fitur

- Antarmuka chat dark mode responsif dengan sidebar yang dapat diperkecil.
- Manajemen riwayat percakapan per sesi (simpan otomatis, ganti nama, dan hapus).
- Dukungan dua bahasa (Indonesia dan Inggris).
- Integrasi API OpenAI-compatible (`/chat/completions`) yang dapat dikonfigurasi melalui `.env` (mendukung Google Gemini, DeepSeek, atau Groq).
- Penyimpanan log percakapan ke database MySQL (`chat_logs`).
- Pembatasan permintaan (rate limiting) per IP dan harian.

## Teknologi

- **Backend:** PHP 8.2, CodeIgniter 4
- **Frontend:** HTML5, CSS3, JavaScript
- **Database:** MySQL (`MySQLi`)
- **CI/CD:** GitHub Actions (`SamKirkland/FTP-Deploy-Action`)
- **Hosting:** InfinityFree

## Konfigurasi

### 1. Database

Buat tabel `chat_logs` pada database MySQL:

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

## CI/CD Deployment

Setiap push ke branch `main` akan menjalankan workflow `.github/workflows/deploy.yml`:

1. Checkout repository.
2. Setup PHP 8.2 dan instalasi dependensi Composer (`--no-dev --optimize-autoloader`).
3. Sinkronisasi file ke direktori `/htdocs/` via FTP menggunakan GitHub Secrets (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`).
