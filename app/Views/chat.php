<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Penjaga Bumi</title>
  <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;800&display=swap" rel="stylesheet">
  <link href="<?= base_url('assets/style.css') ?>" rel="stylesheet">
</head>
<body>
  <main>
    <header>
      <h1>Penjaga Bumi</h1>
      <button id="bahasa" type="button">English</button>
    </header>

    <svg id="bumi" class="senang" viewBox="0 0 200 200" role="img" aria-label="Karakter Bumi">
      <circle cx="100" cy="100" r="88" fill="#3aa6e0"/>
      <path fill="#5cc46a" d="M36 52q30-34 66-24 8 18-14 24t-20 22q-22 8-32-22zM132 128q28-18 48-6-10 40-46 58-18-20-2-52z"/>
      <g class="mata" fill="#10263b"><circle cx="72" cy="92" r="9"/><circle cx="128" cy="92" r="9"/></g>
      <g fill="none" stroke="#10263b" stroke-width="7" stroke-linecap="round">
        <path class="m-senang" d="M70 122q30 30 60 0"/>
        <path class="m-sedih" d="M74 140q26-24 52 0"/>
        <path class="m-bingung" d="M76 132h48"/>
      </g>
      <ellipse class="m-bicara" cx="100" cy="132" rx="17" ry="12" fill="#10263b"/>
    </svg>

    <div id="obrolan" aria-live="polite"></div>
    <div id="saran"></div>

    <form id="form">
      <input id="pesan" maxlength="200" autocomplete="off" required aria-label="Pesan">
      <button id="kirim">Kirim</button>
    </form>
  </main>
  <script>const URL_CHAT = <?= json_encode(site_url('chat')) ?>;</script>
  <script src="<?= base_url('assets/app.js') ?>"></script>
</body>
</html>
