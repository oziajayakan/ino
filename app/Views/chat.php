<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Penjaga Bumi</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="assets/style.css?v=6" rel="stylesheet">
</head>
<body>
  <div class="latar" aria-hidden="true"></div>
  <main class="app">
    <section class="panggung">
      <span class="lencana">Asisten Lingkungan</span>
      <h1>Penjaga <span>Bumi</span></h1>
      <p class="tagline">Teman ngobrol cerdas untuk gaya hidup yang lebih ramah lingkungan.</p>

      <div class="panggung-bumi">
        <div class="cahaya" aria-hidden="true"></div>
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
      </div>

      <ul class="fitur">
        <li>
          <span class="ikon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19a5 5 0 0 1-.8-9.9A6.5 6.5 0 0 1 19 10a4.5 4.5 0 0 1-.5 9"/><path d="M9 14l2.2 2.2L15.5 12"/></svg></span>
          <div><strong>Bijak sampah &amp; plastik</strong><small>Langkah nyata mengurangi sampah harian</small></div>
        </li>
        <li>
          <span class="ikon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.2 6 11a6 6 0 0 1-12 0c0-4.8 6-11 6-11z"/></svg></span>
          <div><strong>Hemat air &amp; energi</strong><small>Kebiasaan kecil yang berdampak besar</small></div>
        </li>
        <li>
          <span class="ikon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><path d="M12 11c0-4 3-7 8-7 0 5-3 8-8 8z"/><path d="M12 15c0-3-2.2-5-6-5 0 3.4 2.4 5.6 6 5.6"/></svg></span>
          <div><strong>Iklim &amp; lingkungan</strong><small>Diskusi santai seputar isu bumi</small></div>
        </li>
      </ul>

      <p class="kaki">Didukung OpenAI &middot; Jawaban bisa saja keliru</p>
    </section>

    <section class="jendela" aria-label="Obrolan dengan Bumi">
      <header class="kepala">
        <div class="profil">
          <span class="avatar" aria-hidden="true">
            <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#e3f3ec"/><circle cx="24" cy="24" r="15" fill="#2b97dc"/><path d="M12 20c4-7 13-9 19-4 2 2-2 4-5 4-3 1-3 4-6 5-3 2-7 1-8-5z" fill="#5ecb72"/><path d="M29 33c2-4 8-4 10-1-1 5-5 8-10 7-2-2-2-4 0-6z" fill="#5ecb72"/></svg>
          </span>
          <div class="identitas">
            <strong>Bumi</strong>
            <span class="status">Sedang online</span>
          </div>
        </div>
        <button id="bahasa" type="button">English</button>
      </header>

      <div id="obrolan" aria-live="polite"></div>
      <div id="saran"></div>

      <form id="form">
        <input id="pesan" maxlength="200" autocomplete="off" required aria-label="Pesan">
        <button id="kirim" type="submit">Kirim</button>
      </form>
    </section>
  </main>
  <script src="assets/app.js?v=5"></script>
</body>
</html>
