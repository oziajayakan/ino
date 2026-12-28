const $ = id => document.getElementById(id);
const teks = {
  id: {
    greeting: 'Malam, gimana kabarnya?',
    ph: 'Apa yang bisa saya bantu hari ini?',
    lain: 'EN',
    error: 'Server tidak membalas',
    saran: ['Sampah plastik', 'Hemat air', 'Perubahan iklim']
  },
  en: {
    greeting: 'Evening, how are you doing?',
    ph: 'How can I help you today?',
    lain: 'ID',
    error: 'The server did not answer',
    saran: ['Plastic waste', 'Save water', 'Climate change']
  }
};
let lang = 'id';

function tambahPesan(isi, kelas) {
  $('chat-stage').classList.add('has-messages');
  const row = document.createElement('div');
  row.className = 'msg-row ' + (kelas || 'bot');

  if (kelas !== 'saya') {
    const img = document.createElement('img');
    img.src = 'assets/ino-logo.png';
    img.alt = 'Ino AI';
    img.className = 'msg-avatar';
    row.appendChild(img);
  }

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.textContent = isi;
  row.appendChild(bubble);

  $('obrolan').appendChild(row);
  $('obrolan').scrollTop = $('obrolan').scrollHeight;
  return bubble;
}

function tambahRiwayat(judul) {
  const list = $('history-list');
  const first = list.querySelector('.history-item');
  if (first && first.textContent === 'Obrolan Baru') {
    first.textContent = judul;
    return;
  }
  const li = document.createElement('li');
  li.className = 'history-item active';
  li.textContent = judul;
  list.querySelectorAll('.history-item').forEach(el => el.classList.remove('active'));
  list.prepend(li);
}

async function kirim(pesan) {
  tambahPesan(pesan, 'saya');
  tambahRiwayat(pesan);
  const balon = tambahPesan('...', 'bot');
  try {
    const res = await fetch('index.php/chat', {
      method: 'POST',
      body: new URLSearchParams({ pesan, lang })
    });
    if (!res.ok) throw new Error('kode ' + res.status);
    const data = await res.json();
    balon.textContent = data.balasan;
  } catch (e) {
    balon.textContent = teks[lang].error + ' (' + e.message + ')';
  }
  $('obrolan').scrollTop = $('obrolan').scrollHeight;
}

function pasangBahasa() {
  const t = teks[lang];
  document.documentElement.lang = lang;
  $('greeting-text').textContent = t.greeting;
  $('pesan').placeholder = t.ph;
  $('bahasa').textContent = t.lain;
  $('saran').replaceChildren(...t.saran.map(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s;
    b.onclick = () => kirim(s);
    return b;
  }));
}

$('bahasa').onclick = () => {
  lang = lang === 'id' ? 'en' : 'id';
  async function muatRiwayat() {
  try {
    const res = await fetch('index.php/history');
    if (!res.ok) return;
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return;
    rows.forEach(r => {
      tambahPesan(r.user_message, 'saya');
      tambahPesan(r.bot_reply, 'bot');
      tambahRiwayat(r.user_message);
    });
  } catch (_) {}
}

pasangBahasa();
muatRiwayat();
};

$('new-chat').onclick = () => {
  $('obrolan').replaceChildren();
  $('chat-stage').classList.remove('has-messages');
  $('pesan').focus();
};

$('menu-toggle').onclick = () => {
  if (window.innerWidth <= 768) {
    $('sidebar').classList.toggle('open');
  } else {
    $('sidebar').classList.toggle('collapsed');
  }
};

$('form').onsubmit = e => {
  e.preventDefault();
  const pesan = $('pesan').value.trim();
  if (pesan) kirim(pesan);
  $('pesan').value = '';
};

async function muatRiwayat() {
  try {
    const res = await fetch('index.php/history');
    if (!res.ok) return;
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return;
    rows.forEach(r => {
      tambahPesan(r.user_message, 'saya');
      tambahPesan(r.bot_reply, 'bot');
      tambahRiwayat(r.user_message);
    });
  } catch (_) {}
}

pasangBahasa();
muatRiwayat();
