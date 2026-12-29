const $ = id => document.getElementById(id);
const STORAGE_KEY = 'ino_ai_convs_v1';
const ACTIVE_KEY = 'ino_ai_active_v1';
const teks = {
  id: {
    greeting: 'Malam, gimana kabarnya?',
    ph: 'Apa yang bisa saya bantu hari ini?',
    lain: 'EN',
    error: 'Server tidak membalas',
    saran: ['Apa itu AI?', 'Tips belajar coding', 'Cerita singkat']
  },
  en: {
    greeting: 'Evening, how are you doing?',
    ph: 'How can I help you today?',
    lain: 'ID',
    error: 'The server did not answer',
    saran: ['What is AI?', 'Coding tips', 'Short story']
  }
};

let lang = 'id';
let conversations = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let activeConvId = localStorage.getItem(ACTIVE_KEY) || null;
let menuTargetId = null;

// Dropdown menu CRUD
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

crudMenu.onclick = e => {
  const action = e.target.dataset.action;
  if (!action || !menuTargetId) return;
  const idx = conversations.findIndex(c => c.id === menuTargetId);
  crudMenu.classList.remove('open');
  if (idx === -1) return;

  if (action === 'rename') {
    const baru = prompt('Ganti nama obrolan:', conversations[idx].title);
    if (baru && baru.trim()) {
      conversations[idx].title = baru.trim();
      simpanLokal();
      renderRiwayat();
    }
  } else if (action === 'delete') {
    const removedId = conversations[idx].id;
    conversations.splice(idx, 1);
    if (activeConvId === removedId) {
      activeConvId = conversations[0] ? conversations[0].id : null;
      bukaObrolan(activeConvId);
    }
    simpanLokal();
    renderRiwayat();
  }
};

function simpanLokal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations.slice(0, 30)));
  if (activeConvId) {
    localStorage.setItem(ACTIVE_KEY, activeConvId);
  } else {
    localStorage.removeItem(ACTIVE_KEY);
  }
}

function renderRiwayat() {
  const list = $('history-list');
  list.replaceChildren();
  if (conversations.length === 0) {
    const li = document.createElement('li');
    li.className = 'history-item active';
    li.innerHTML = '<span class="history-title">Obrolan Baru</span>';
    list.appendChild(li);
    return;
  }

  conversations.forEach(conv => {
    const li = document.createElement('li');
    li.className = 'history-item' + (conv.id === activeConvId ? ' active' : '');

    const span = document.createElement('span');
    span.className = 'history-title';
    span.textContent = conv.title;
    span.onclick = () => {
      activeConvId = conv.id;
      simpanLokal();
      bukaObrolan(conv.id);
      renderRiwayat();
    };

    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'history-more';
    more.textContent = '⋯';
    more.onclick = e => {
      e.stopPropagation();
      menuTargetId = conv.id;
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

function bukaObrolan(id) {
  $('obrolan').replaceChildren();
  const conv = conversations.find(c => c.id === id);
  if (!conv || conv.messages.length === 0) {
    $('chat-stage').classList.remove('has-messages');
    return;
  }
  conv.messages.forEach(m => tambahPesan(m.text, m.role));
}

async function kirim(pesan) {
  let conv = conversations.find(c => c.id === activeConvId);
  if (!conv) {
    conv = { id: 'c_' + Date.now(), title: pesan, messages: [] };
    conversations.unshift(conv);
    activeConvId = conv.id;
  }

  conv.messages.push({ role: 'saya', text: pesan });
  tambahPesan(pesan, 'saya');
  simpanLokal();
  renderRiwayat();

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
  } catch (e) {
    balasan = teks[lang].error + ' (' + e.message + ')';
  }

  balon.textContent = balasan;
  conv.messages.push({ role: 'bot', text: balasan });
  simpanLokal();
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
  activeConvId = null;
  simpanLokal();
  bukaObrolan(null);
  renderRiwayat();
  $('pesan').focus();
};

$('menu-toggle').onclick = e => {
  e.stopPropagation();
  if (window.innerWidth <= 768) {
    $('sidebar').classList.toggle('open');
  } else {
    $('sidebar').classList.toggle('collapsed');
  }
};

$('main-area').addEventListener('click', () => {
  if (window.innerWidth <= 768 && $('sidebar').classList.contains('open')) {
    $('sidebar').classList.remove('open');
  }
});

$('form').onsubmit = e => {
  e.preventDefault();
  const pesan = $('pesan').value.trim();
  if (pesan) kirim(pesan);
  $('pesan').value = '';
};

pasangBahasa();
renderRiwayat();
if (activeConvId) bukaObrolan(activeConvId);
