const $ = id => document.getElementById(id);
const STORAGE_KEY = 'ino_ai_history_v1';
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
let historyItems = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let menuTargetIdx = null;

// Buat dropdown menu CRUD sekali
const crudMenu = document.createElement('div');
crudMenu.className = 'history-menu';
crudMenu.innerHTML = `
  <button type="button" data-action="rename">Ganti nama</button>
  <button type="button" class="danger" data-action="delete">Hapus</button>
`;
document.body.appendChild(crudMenu);

document.addEventListener('click', e => {
  if (!crudMenu.contains(e.target) && !e.target.classList.contains('history-more')) {
    crudMenu.classList.remove('open');
  }
});

crudMenu.onclick = async e => {
  const action = e.target.dataset.action;
  if (!action || menuTargetIdx === null) return;
  const item = historyItems[menuTargetIdx];
  crudMenu.classList.remove('open');

  if (action === 'rename') {
    const baru = prompt('Ganti nama obrolan:', item.title);
    if (baru && baru.trim()) {
      item.title = baru.trim();
      simpanLokal();
      renderRiwayat();
      if (item.id) {
        fetch('index.php/history/rename', {
          method: 'POST',
          body: new URLSearchParams({ id: item.id, title: item.title })
        }).catch(() => {});
      }
    }
  } else if (action === 'delete') {
    historyItems.splice(menuTargetIdx, 1);
    simpanLokal();
    renderRiwayat();
    if (item.id) {
      fetch('index.php/history/delete', {
        method: 'POST',
        body: new URLSearchParams({ id: item.id })
      }).catch(() => {});
    }
  }
};

function simpanLokal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(historyItems.slice(0, 30)));
}

function renderRiwayat() {
  const list = $('history-list');
  list.replaceChildren();
  if (historyItems.length === 0) {
    const li = document.createElement('li');
    li.className = 'history-item active';
    li.innerHTML = '<span class="history-title">Obrolan Baru</span>';
    list.appendChild(li);
    return;
  }

  historyItems.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'history-item' + (idx === 0 ? ' active' : '');

    const span = document.createElement('span');
    span.className = 'history-title';
    span.textContent = item.title;
    span.onclick = () => {
      $('obrolan').replaceChildren();
      tambahPesan(item.user_message || item.title, 'saya');
      if (item.bot_reply) tambahPesan(item.bot_reply, 'bot');
    };

    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'history-more';
    more.textContent = '⋯';
    more.onclick = e => {
      e.stopPropagation();
      menuTargetIdx = idx;
      const rect = more.getBoundingClientRect();
      crudMenu.style.top = (rect.bottom + 4) + 'px';
      crudMenu.style.left = Math.min(rect.left, window.innerWidth - 165) + 'px';
      crudMenu.classList.add('open');
    };

    li.append(span, more);
    list.appendChild(li);
  });
}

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

async function kirim(pesan) {
  tambahPesan(pesan, 'saya');
  const balon = tambahPesan('...', 'bot');
  let balasan = '';
  try {
    const res = await fetch('index.php/chat', {
      method: 'POST',
      body: new URLSearchParams({ pesan, lang })
    });
    if (!res.ok) throw new Error('kode ' + res.status);
    const data = await res.json();
    balasan = data.balasan;
    balon.textContent = balasan;
  } catch (e) {
    balasan = teks[lang].error + ' (' + e.message + ')';
    balon.textContent = balasan;
  }

  historyItems.unshift({ title: pesan, user_message: pesan, bot_reply: balasan });
  simpanLokal();
  renderRiwayat();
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
  pasangBahasa();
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
  renderRiwayat();
  if (historyItems.length > 0) {
    const last = historyItems[0];
    tambahPesan(last.user_message || last.title, 'saya');
    if (last.bot_reply) tambahPesan(last.bot_reply, 'bot');
  }
  try {
    const res = await fetch('index.php/history');
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0) {
      historyItems = rows.slice().reverse().map(r => ({
        id: r.id,
        title: r.user_message,
        user_message: r.user_message,
        bot_reply: r.bot_reply
      }));
      simpanLokal();
      renderRiwayat();
    }
  } catch (_) {}
}

pasangBahasa();
muatRiwayat();
