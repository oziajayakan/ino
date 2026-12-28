<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Penjaga Bumi</title>
  <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;800&display=swap" rel="stylesheet">
  <link href="assets/style.css?v=5" rel="stylesheet">
</head>
<body>
  <main>
    <section class="panggung">
      <svg id="bumi" class="senang" viewBox="0 0 200 200" role="img" aria-label="Karakter Bumi">
        <defs><clipPath id="bulat"><circle cx="100" cy="100" r="84"/></clipPath></defs>
        <circle cx="100" cy="100" r="96" fill="#bfe9ff" opacity=".18"/>
        <circle cx="100" cy="100" r="84" fill="#35a7e8"/>
        <g clip-path="url(#bulat)" fill="#63cf6e">
          <path d="M10 62C30 20 82 8 104 30c10 18-20 16-22 30s-26 8-34 24-34 4-38-22z"/>
          <path d="M122 146c6-22 40-34 68-20l-6 50-50 18c-16-14-20-30-12-48z"/>
          <path d="M150 34c18 2 34 20 34 34-14 8-24-6-36-10s-12-22 2-24z"/>
        </g>
        <g class="mata"><ellipse cx="74" cy="94" rx="11" ry="14" fill="#10263b"/><ellipse cx="126" cy="94" rx="11" ry="14" fill="#10263b"/><circle cx="78" cy="88" r="4" fill="#fff"/><circle cx="130" cy="88" r="4" fill="#fff"/></g>
        <g fill="#ff8fa3" opacity=".7"><ellipse cx="54" cy="118" rx="11" ry="7"/><ellipse cx="146" cy="118" rx="11" ry="7"/></g>
        <g fill="none" stroke="#10263b" stroke-width="7" stroke-linecap="round">
          <path class="m-senang" d="M78 122q22 26 44 0"/>
          <path class="m-sedih" d="M80 138q20-20 40 0"/>
          <path class="m-bingung" d="M84 132q8-8 16 0t16 0"/>
        </g>
        <ellipse class="m-bicara" cx="100" cy="132" rx="14" ry="11" fill="#10263b"/>
      </svg>
      <h1>Penjaga Bumi</h1>
    </section>

    <section class="jendela">
      <header><span>Bumi sedang online</span><button id="bahasa" type="button">English</button></header>
      <div id="obrolan" aria-live="polite"></div>
      <div id="saran"></div>
      <form id="form">
        <input id="pesan" maxlength="200" autocomplete="off" required aria-label="Pesan">
        <button id="kirim">Kirim</button>
      </form>
    </section>
  </main>
  <script src="assets/app.js?v=5"></script>
</body>
</html>
