const $ = id => document.getElementById(id);
const teks = {
  id: { halo:'Halo! Aku Bumi. Mau ngobrol soal apa?', ph:'Tulis pesan', kirim:'Kirim', lain:'English', error:'Server tidak membalas', saran:['Sampah plastik','Hemat air','Perubahan iklim'] },
  en: { halo:'Hi! I am Earth. What shall we talk about?', ph:'Type a message', kirim:'Send', lain:'Indonesia', error:'The server did not answer', saran:['Plastic waste','Save water','Climate change'] }
};
let lang = 'id';

function tulis(isi, kelas) {
  const p = document.createElement('p');
  p.textContent = isi;
  p.className = kelas || '';
  $('obrolan').appendChild(p);
  $('obrolan').scrollTop = $('obrolan').scrollHeight;
  return p;
}
const muka = nama => $('bumi').setAttribute('class', nama);

async function kirim(pesan) {
  tulis(pesan, 'saya');
  const balon = tulis('...');
  muka('bingung');
  try {
    // alamat relatif, jadi tidak bergantung pada app.baseURL
    const res = await fetch('index.php/chat', { method:'POST', body:new URLSearchParams({ pesan, lang }) });
    if (!res.ok) throw new Error('kode ' + res.status);
    const data = await res.json();
    balon.textContent = data.balasan;
    muka('bicara');
    setTimeout(() => muka(data.ekspresi), 1500);
  } catch (e) {
    balon.textContent = teks[lang].error + ' (' + e.message + ')';
    muka('sedih');
  }
  $('obrolan').scrollTop = $('obrolan').scrollHeight;
}

function pasangBahasa() {
  const t = teks[lang];
  document.documentElement.lang = lang;
  $('pesan').placeholder = t.ph;
  $('kirim').textContent = t.kirim;
  $('bahasa').textContent = t.lain;
  $('saran').replaceChildren(...t.saran.map(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s;
    b.onclick = () => kirim(s);
    return b;
  }));
  $('obrolan').replaceChildren();
  tulis(t.halo);
  muka('senang');
}

$('bahasa').onclick = () => { lang = lang === 'id' ? 'en' : 'id'; pasangBahasa(); };
$('form').onsubmit = e => {
  e.preventDefault();
  const pesan = $('pesan').value.trim();
  if (pesan) kirim(pesan);
  $('pesan').value = '';
};
pasangBahasa();
