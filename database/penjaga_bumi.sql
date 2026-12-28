CREATE TABLE jawaban (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lang CHAR(2) NOT NULL,
  kata_kunci VARCHAR(255) NOT NULL,
  balasan TEXT NOT NULL,
  ekspresi VARCHAR(10) NOT NULL
) DEFAULT CHARSET=utf8mb4;

INSERT INTO jawaban (lang, kata_kunci, balasan, ekspresi) VALUES
('id','halo,hai','Halo juga! Senang ketemu kamu.','senang'),
('id','plastik,sampah','Sampah plastik sangat lama terurai. Bawa botol minum dan tas belanja sendiri, ya.','sedih'),
('id','air','Matikan keran saat menyikat gigi dan perbaiki keran yang bocor.','senang'),
('id','energi,listrik','Matikan lampu dan cabut charger yang tidak dipakai.','senang'),
('id','pohon,hutan','Pohon menyerap karbon dioksida. Menanam dan merawatnya sangat membantu.','senang'),
('id','iklim,pemanasan','Gas rumah kaca membuat Bumi makin panas. Kurangi boros energi dan pakai transportasi umum.','sedih'),
('en','hello,hi','Hello! Nice to meet you.','senang'),
('en','plastic,waste','Plastic takes a very long time to break down. Bring your own bottle and bag.','sedih'),
('en','water','Turn off the tap while brushing and fix leaks.','senang'),
('en','energy,electricity','Switch off lights and unplug idle chargers.','senang'),
('en','tree,forest','Trees absorb carbon dioxide. Planting and caring for them helps.','senang'),
('en','climate,warming','Greenhouse gases are heating the planet. Save energy and use public transport.','sedih');
