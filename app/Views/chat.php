<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ino AI</title>
  <link rel="icon" href="assets/ino-logo.png" type="image/png">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="assets/style.css?v=10" rel="stylesheet">
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-top">
        <div class="brand">
          <img src="assets/ino-logo.png" alt="Ino AI" class="brand-logo">
          <span class="brand-name">Ino AI</span>
        </div>
        <button id="new-chat" class="nav-btn active" type="button">
          <span class="icon">+</span> Buat baru
        </button>
      </div>

      <div class="sidebar-section">
        <div class="section-title">Riwayat Chat</div>
        <ul id="history-list" class="history-list">
          <li class="history-item active">Obrolan Baru</li>
        </ul>
      </div>

      <div class="sidebar-footer">
        <div class="user-pill">
          <div class="user-avatar">I</div>
          <div class="user-meta">
            <span class="user-name">Ino User</span>
            <span class="user-plan">Online</span>
          </div>
        </div>
        <button id="bahasa" class="lang-btn" type="button">EN</button>
      </div>
    </aside>

    <main class="main-area" id="main-area">
      <header class="topbar">
        <button id="menu-toggle" class="menu-toggle" type="button" aria-label="Toggle Sidebar">☰</button>
        <div class="plan-badge"><span>Ino AI</span></div>
      </header>

      <div class="chat-stage" id="chat-stage">
        <div class="welcome-box" id="welcome-box">
          <div class="greeting-row">
            <img src="assets/ino-logo.png" alt="Ino AI" class="greeting-logo">
            <h1 id="greeting-text">Malam, gimana kabarnya?</h1>
          </div>
        </div>

        <div id="obrolan" class="obrolan" aria-live="polite"></div>

        <div class="composer-wrap">
          <form id="form" class="composer">
            <input id="pesan" maxlength="500" autocomplete="off" required placeholder="Apa yang bisa saya bantu hari ini?" aria-label="Pesan">
            <div class="composer-bar">
              <div class="composer-left">
                <span class="model-label">Ino 1.0</span>
              </div>
              <div class="composer-right">
                <button id="kirim" class="send-btn" type="submit" aria-label="Kirim">↑</button>
              </div>
            </div>
          </form>
          <div id="saran" class="saran"></div>
        </div>
      </div>
    </main>
  </div>
  <script src="assets/app.js?v=10"></script>
</body>
</html>
