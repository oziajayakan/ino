<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Jam Dunia</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;800&display=swap" rel="stylesheet">
  <link href="assets/jam.css" rel="stylesheet">
</head>
<body>
  <main>
    <h1>Jam Dunia</h1>
    <section id="utama">
      <div class="langit" aria-hidden="true"><i></i></div>
      <svg id="analog" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47"/>
        <circle class="tanda" cx="50" cy="50" r="42" pathLength="120"/>
        <line id="h" x1="50" y1="50" x2="50" y2="26"/>
        <line id="m" x1="50" y1="50" x2="50" y2="16"/>
        <line id="s" x1="50" y1="56" x2="50" y2="13"/>
      </svg>
      <div>
        <h2 id="negara"></h2>
        <p id="digital"></p>
        <p id="tanggal"></p>
        <dl id="info"></dl>
      </div>
    </section>
    <input id="cari" type="search" placeholder="Cari negara atau kota" aria-label="Cari negara atau kota">
    <div id="daftar"></div>
    <p id="kosong" hidden>Negara tidak ditemukan. Coba kata lain.</p>
  </main>
  <script src="assets/jam.js"></script>
</body>
</html>
