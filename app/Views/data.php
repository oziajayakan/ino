<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Data Terbuka</title>
  <link href="../assets/jam.css?v=4" rel="stylesheet">
</head>
<body>
  <header><h1>Data Terbuka</h1><p>Isi tabel <code>negara</code>, hanya untuk dibaca. <a href="../">Kembali ke observatorium</a></p></header>
  <nav><input id="cari" type="search" placeholder="Cari di tabel" aria-label="Cari di tabel"></nav>
  <div class="tabel">
    <table>
      <thead><tr><?php foreach (array_keys($baris[0] ?? []) as $k): ?><th><?= esc($k) ?></th><?php endforeach ?></tr></thead>
      <tbody>
        <?php foreach ($baris as $b): ?>
          <tr><?php foreach ($b as $v): ?><td><?= esc($v) ?></td><?php endforeach ?></tr>
        <?php endforeach ?>
      </tbody>
    </table>
  </div>
  <script>
    document.getElementById('cari').oninput = e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('tbody tr').forEach(r => r.hidden = !r.textContent.toLowerCase().includes(q));
    };
  </script>
</body>
</html>
