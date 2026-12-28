const $ = id => document.getElementById(id);
const teks = {
  id: { halo:'Halo! Aku Bumi. Mau ngobrol soal apa?', ph:'Tulis pertanyaanmu', kirim:'Kirim', lain:'English', error:'Pesan gagal dikirim. Coba lagi.', saran:['Sampah plastik','Hemat air','Perubahan iklim'] },
  en: { halo:'Hi! I am Earth. What shall we talk about?', ph:'Type your question', kirim:'Send', lain:'Indonesia', error:'Message not sent. Try again.', saran:['Plastic waste','Save water','Climate change'] }
};
let lang = 'id';

function tulis(isi, kelas) {
  const p = document.createElement('p');
  p.textContent = isi;
  p.className = kelas || '';
  $('obrolan').appendChild(p);
  $('obrolan').scrollTop = $('obrolan').scrollHeight;
}
function muka(nama) { $('bumi').setAttribute('class', nama); }

async function kirim(pesan) {
  tulis(pesan, 'saya');
  muka('bingung');
  try {
    const res = await fetch(URL_CHAT, { method:'POST', body:new URLSearchParams({ pesan, lang }) });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    tulis(data.balasan);
    muka('bicara');
    setTimeout(() => muka(data.ekspresi), 1500);
  } catch (e) {
    tulis(teks[lang].error);
    muka('sedih');
  }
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
