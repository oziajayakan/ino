<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Observatorium Waktu</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Outfit:wght@300;500&display=swap" rel="stylesheet">
  <link href="assets/jam.css?v=4" rel="stylesheet">
</head>
<body>
  <header><h1>Observatorium Waktu</h1><p>Lihat matahari berjalan di atas Bumi. Geser bola dunia, pilih kota, atau lompati waktu. <a href="index.php/data">Lihat data terbuka</a></p></header>
  <main>
    <section class="bola">
      <canvas id="globe" aria-label="Bola dunia dengan wilayah siang dan malam"></canvas>
      <label for="geser">Mesin waktu: <output id="lompat">sekarang</output></label>
      <input id="geser" type="range" min="-24" max="24" step="0.25" value="0">
      <div><button id="putar" type="button">Putar 24 jam</button> <button id="reset" type="button">Kembali ke sekarang</button></div>
    </section>
    <section class="panel">
      <h2 id="negara"></h2>
      <p id="digital"></p>
      <p id="tanggal"></p>
      <dl id="info"></dl>
      <h3>Jam yang cocok untuk menelepon</h3>
      <div id="pita"></div>
      <p id="saran"></p>
    </section>
  </main>
  <nav id="daftar" aria-label="Pilih kota"></nav>
  <script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js"></script>
  <script>const NEGARA = <?= json_encode($negara, JSON_HEX_TAG) ?>;</script>
  <script src="assets/jam.js?v=4"></script>
</body>
</html>
