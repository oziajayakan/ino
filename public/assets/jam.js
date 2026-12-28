const $ = id => document.getElementById(id);
// [negara, ibu kota, zona waktu (kota acuan), mata uang, bahasa resmi/utama, sapaan]
const NEGARA = [
  ['Indonesia', 'Jakarta', 'Asia/Jakarta', 'Rupiah', 'Indonesia', 'Halo'],
  ['Jepang', 'Tokyo', 'Asia/Tokyo', 'Yen', 'Jepang', 'Konnichiwa'],
  ['Tiongkok', 'Beijing', 'Asia/Shanghai', 'Yuan', 'Mandarin', 'Ni hao'],
  ['India', 'New Delhi', 'Asia/Kolkata', 'Rupee', 'Hindi dan Inggris', 'Namaste'],
  ['Arab Saudi', 'Riyadh', 'Asia/Riyadh', 'Riyal', 'Arab', 'Marhaban'],
  ['Mesir', 'Kairo', 'Africa/Cairo', 'Pound Mesir', 'Arab', 'Ahlan'],
  ['Inggris (Britania Raya)', 'London', 'Europe/London', 'Pound sterling', 'Inggris', 'Hello'],
  ['Prancis', 'Paris', 'Europe/Paris', 'Euro', 'Prancis', 'Bonjour'],
  ['Brasil', 'Brasília', 'America/Sao_Paulo', 'Real', 'Portugis', 'Olá'],
  ['Amerika Serikat', 'Washington, D.C.', 'America/New_York', 'Dolar AS', 'Inggris', 'Hello'],
  ['Meksiko', 'Kota Meksiko', 'America/Mexico_City', 'Peso', 'Spanyol', 'Hola'],
  ['Australia', 'Canberra', 'Australia/Sydney', 'Dolar Australia', 'Inggris', "G'day"],
];
let pilih = NEGARA[0];

function waktu(zona, kini) {
  const p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: zona, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
    .formatToParts(kini).forEach(x => p[x.type] = +x.value);
  const utc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return { j: p.hour, m: p.minute, d: p.second, selisih: Math.round((utc - kini) / 60000) };
}
const dua = n => String(n).padStart(2, '0');
const suasana = j => j >= 6 && j < 18 ? 'siang' : 'malam';

function beda(menit, kini) {
  const x = menit + kini.getTimezoneOffset();
  if (!x) return 'Sama dengan waktumu';
  const a = Math.abs(x), jam = Math.floor(a / 60), sisa = a % 60;
  return `${jam ? jam + ' jam ' : ''}${sisa ? sisa + ' menit ' : ''}${x > 0 ? 'lebih cepat' : 'lebih lambat'} darimu`;
}

const kartu = NEGARA.map(n => {
  const b = document.createElement('button');
  b.type = 'button';
  b.innerHTML = `<span>${n[0]}</span><b></b><small>${n[1]}</small>`;
  b.onclick = () => {
    pilih = n;
    perbarui();
    $('utama').scrollIntoView({ behavior: 'smooth' });
  };
  $('daftar').appendChild(b);
  return b;
});

function perbarui() {
  const kini = new Date();
  NEGARA.forEach((n, i) => {
    const t = waktu(n[2], kini);
    kartu[i].className = suasana(t.j);
    kartu[i].querySelector('b').textContent = `${dua(t.j)}:${dua(t.m)}`;
    kartu[i].setAttribute('aria-pressed', n === pilih);
  });
  const [nama, ibu, zona, uang, bahasa, sapa] = pilih;
  const t = waktu(zona, kini);
  $('utama').className = suasana(t.j);
  $('negara').textContent = nama;
  $('digital').textContent = `${dua(t.j)}:${dua(t.m)}:${dua(t.d)}`;
  $('tanggal').textContent = kini.toLocaleDateString('id-ID', { timeZone: zona, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const info = [['Ibu kota', ibu], ['Jam mengikuti', zona.split('/')[1].replace('_', ' ')], ['Selisih', beda(t.selisih, kini)], ['Mata uang', uang], ['Bahasa', bahasa], ['Sapaan', sapa]];
  $('info').innerHTML = info.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const putar = (id, derajat) => $(id).setAttribute('transform', `rotate(${derajat} 50 50)`);
  putar('h', (t.j % 12) * 30 + t.m / 2);
  putar('m', t.m * 6);
  putar('s', t.d * 6);
}

$('cari').oninput = e => {
  const q = e.target.value.trim().toLowerCase();
  let ada = 0;
  NEGARA.forEach((n, i) => {
    kartu[i].hidden = !(n[0] + ' ' + n[1]).toLowerCase().includes(q);
    if (!kartu[i].hidden) ada++;
  });
  $('kosong').hidden = ada > 0;
};

perbarui();
setInterval(perbarui, 1000);
