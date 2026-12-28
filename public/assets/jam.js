const $ = id => document.getElementById(id);
// [negara, ibu kota, zona, lintang, bujur, kode peta, mata uang, bahasa, sapaan]  (koordinat = kota acuan zona)
const NEGARA = [
  ['Indonesia','Jakarta','Asia/Jakarta',-6.2,106.8,'360','Rupiah','Indonesia','Halo'],
  ['Jepang','Tokyo','Asia/Tokyo',35.7,139.7,'392','Yen','Jepang','Konnichiwa'],
  ['Tiongkok','Beijing','Asia/Shanghai',31.2,121.5,'156','Yuan','Mandarin','Ni hao'],
  ['India','New Delhi','Asia/Kolkata',22.6,88.4,'356','Rupee','Hindi, Inggris','Namaste'],
  ['Arab Saudi','Riyadh','Asia/Riyadh',24.7,46.7,'682','Riyal','Arab','Marhaban'],
  ['Mesir','Kairo','Africa/Cairo',30,31.2,'818','Pound Mesir','Arab','Ahlan'],
  ['Inggris Raya','London','Europe/London',51.5,-0.1,'826','Pound sterling','Inggris','Hello'],
  ['Prancis','Paris','Europe/Paris',48.9,2.35,'250','Euro','Prancis','Bonjour'],
  ['Brasil','Brasília','America/Sao_Paulo',-23.5,-46.6,'076','Real','Portugis','Olá'],
  ['Amerika Serikat','Washington, D.C.','America/New_York',40.7,-74,'840','Dolar AS','Inggris','Hello'],
  ['Meksiko','Kota Meksiko','America/Mexico_City',19.4,-99.1,'484','Peso','Spanyol','Hola'],
  ['Australia','Canberra','Australia/Sydney',-33.9,151.2,'036','Dolar Australia','Inggris',"G'day"],
];
const RAD = Math.PI / 180;
const bungkus = x => ((x + 540) % 360) - 180;

// titik di Bumi tempat matahari tepat di atas kepala (rumus pendekatan astronomi)
function matahari(t) {
  const d = t / 864e5 - 10957.5;
  const g = (357.529 + 0.98560028 * d) * RAD;
  const L = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 3.6e-7 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / RAD;
  return { lin: Math.asin(Math.sin(e) * Math.sin(L)) / RAD, buj: bungkus((ra - 280.46061837 - 360.98564736629 * d) % 360) };
}
// terbit dan terbenam di sekitar tengah hari terdekat; null bila matahari tidak terbit/terbenam
function terbit(n, t) {
  const siang = t + bungkus(matahari(t).buj - n[4]) / 15 * 36e5;
  const dek = matahari(siang).lin * RAD, lat = n[3] * RAD;
  const c = (Math.sin(-0.833 * RAD) - Math.sin(lat) * Math.sin(dek)) / (Math.cos(lat) * Math.cos(dek));
  if (Math.abs(c) > 1) return null;
  const h = Math.acos(c) / RAD / 15 * 36e5;
  return [siang - h, siang + h];
}
const jam = (t, zona, detik) => new Intl.DateTimeFormat('en-GB', { timeZone: zona, hour: '2-digit', minute: '2-digit', second: detik ? '2-digit' : undefined, hourCycle: 'h23' }).format(t);
const jamAngka = (t, zona) => +jam(t, zona).slice(0, 2);
function offset(t, zona) {
  const s = new Intl.DateTimeFormat('en-US', { timeZone: zona, timeZoneName: 'longOffset' }).formatToParts(t).find(p => p.type === 'timeZoneName').value;
  const m = s.match(/([+-])(\d\d):(\d\d)/);
  return m ? (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0;
}

let pilih = NEGARA[0], geser = 0, main = null, peta = [];
const kini = () => Date.now() + geser * 36e5;

const kanvas = $('globe'), ctx = kanvas.getContext && kanvas.getContext('2d');
const proyeksi = window.d3 && d3.geoOrthographic().scale(290).translate([300, 300]).rotate([-106, 6]);
const jalur = proyeksi && d3.geoPath(proyeksi, ctx);
kanvas.width = kanvas.height = 600;

function bentuk(geo, isi, garis) {
  ctx.beginPath(); jalur(geo);
  if (isi) { ctx.fillStyle = isi; ctx.fill(); }
  if (garis) { ctx.strokeStyle = garis; ctx.stroke(); }
}
function gambar() {
  if (!proyeksi) return;
  const s = matahari(kini());
  ctx.clearRect(0, 0, 600, 600);
  bentuk({ type: 'Sphere' }, '#1d5b8f');
  bentuk(d3.geoGraticule10(), null, '#ffffff22');
  peta.forEach(f => bentuk(f, f.id === pilih[5] ? '#e8c77a' : '#5f9e78', '#0b132888'));
  // malam berlapis agar senja terlihat lembut
  for (const r of [90, 84, 78]) bentuk(d3.geoCircle().center([s.buj + 180, -s.lin]).radius(r)(), '#030820' + '55');
  bentuk({ type: 'Sphere' }, null, '#e8c77a');
  const tengah = proyeksi.invert([300, 300]);
  const titik = (lon, lat, r, warna) => {
    if (d3.geoDistance([lon, lat], tengah) > Math.PI / 2) return;
    const [x, y] = proyeksi([lon, lat]);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = warna; ctx.fill();
  };
  NEGARA.forEach(n => titik(n[4], n[3], n === pilih ? 8 : 4, n === pilih ? '#fff' : '#ffd9a0'));
  titik(s.buj, s.lin, 12, '#ffd34e');
}

function panel() {
  const t = kini(), [nama, ibu, zona, , , , uang, bahasa, sapa] = pilih;
  const r = terbit(pilih, t), saya = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const x = offset(t, zona) - offset(t, saya), a = Math.abs(x);
  $('negara').textContent = nama;
  $('digital').textContent = jam(t, zona, true);
  $('tanggal').textContent = new Date(t).toLocaleDateString('id-ID', { timeZone: zona, dateStyle: 'full' });
  const info = [['Ibu kota', ibu], ['Kota acuan', zona.split('/')[1].replace('_', ' ')], ['Selisih', x ? `${a / 60} jam ${x > 0 ? 'lebih cepat' : 'lebih lambat'} darimu` : 'sama denganmu'],
    ['Matahari', r ? `terbit ${jam(r[0], zona)}, terbenam ${jam(r[1], zona)}` : 'tidak terbit atau terbenam'], ['Mata uang', uang], ['Bahasa', bahasa], ['Sapaan', sapa]];
  $('info').innerHTML = info.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');

  // 24 jam ke depan menurut jam pengguna; kerja = 09.00 sampai 17.00
  const awal = new Date(t); awal.setMinutes(0, 0, 0);
  const cocok = [];
  $('pita').replaceChildren(...Array.from({ length: 24 }, (_, i) => {
    const w = awal.getTime() + i * 36e5, k = document.createElement('i');
    const kerja = z => { const h = jamAngka(w, z); return h >= 9 && h < 17; };
    const skor = kerja(saya) + kerja(zona);
    if (skor === 2) cocok.push(w);
    k.className = ['', 'satu', 'dua'][skor] + (i === 0 ? ' kini' : '');
    k.textContent = jamAngka(w, saya);
    return k;
  }));
  $('saran').textContent = cocok.length
    ? `Sama-sama jam kerja mulai ${jam(cocok[0], saya)} waktumu (${jam(cocok[0], zona)} di sana).`
    : 'Tidak ada jam kerja yang bertemu. Kirim pesan saja.';
}
const perbarui = () => { panel(); gambar(); };

function terbang(n) {
  pilih = n;
  [...$('daftar').children].forEach((b, i) => b.setAttribute('aria-pressed', NEGARA[i] === n));
  panel();
  if (!proyeksi) return;
  const putar = d3.interpolate(proyeksi.rotate(), [-n[4], -n[3] * 0.6, 0]);
  d3.select(kanvas).transition().duration(1100).tween('r', () => k => { proyeksi.rotate(putar(k)); gambar(); });
}
$('daftar').replaceChildren(...NEGARA.map(n => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = n[0]; b.onclick = () => terbang(n);
  return b;
}));

function atur(v) {
  geser = v; $('geser').value = v;
  $('lompat').textContent = v ? `${v > 0 ? '+' : ''}${v.toFixed(2)} jam` : 'sekarang';
  perbarui();
}
function henti() { clearInterval(main); main = null; $('putar').textContent = 'Putar 24 jam'; }
$('geser').oninput = e => { henti(); atur(+e.target.value); };
$('reset').onclick = () => { henti(); atur(0); };
$('putar').onclick = () => {
  if (main) return henti();
  $('putar').textContent = 'Jeda';
  main = setInterval(() => atur(geser >= 24 ? 0 : geser + 0.25), 90);
};

if (proyeksi) {
  d3.select(kanvas).call(d3.drag().on('drag', e => {
    const [a, b] = proyeksi.rotate(), skala = 600 / kanvas.clientWidth * 0.25;
    proyeksi.rotate([a + e.dx * skala, Math.max(-80, Math.min(80, b - e.dy * skala))]); gambar();
  }));
  d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json')
    .then(w => { peta = topojson.feature(w, w.objects.countries).features; gambar(); })
    .catch(() => $('lompat').textContent = 'peta gagal dimuat, periksa internet');
}
terbang(pilih);
setInterval(perbarui, 1000);
