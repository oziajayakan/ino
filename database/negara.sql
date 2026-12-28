SET NAMES utf8mb4;
CREATE TABLE negara (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(50) NOT NULL,
  ibu_kota VARCHAR(50) NOT NULL,
  zona VARCHAR(40) NOT NULL,
  lintang DECIMAL(6,2) NOT NULL,
  bujur DECIMAL(6,2) NOT NULL,
  kode CHAR(3) NOT NULL,
  mata_uang VARCHAR(30) NOT NULL,
  bahasa VARCHAR(40) NOT NULL,
  sapaan VARCHAR(30) NOT NULL
) DEFAULT CHARSET=utf8mb4;

INSERT INTO negara (nama,ibu_kota,zona,lintang,bujur,kode,mata_uang,bahasa,sapaan) VALUES
('Indonesia','Jakarta','Asia/Jakarta',-6.2,106.8,'360','Rupiah','Indonesia','Halo'),
('Jepang','Tokyo','Asia/Tokyo',35.7,139.7,'392','Yen','Jepang','Konnichiwa'),
('Tiongkok','Beijing','Asia/Shanghai',31.2,121.5,'156','Yuan','Mandarin','Ni hao'),
('India','New Delhi','Asia/Kolkata',22.6,88.4,'356','Rupee','Hindi, Inggris','Namaste'),
('Arab Saudi','Riyadh','Asia/Riyadh',24.7,46.7,'682','Riyal','Arab','Marhaban'),
('Mesir','Kairo','Africa/Cairo',30,31.2,'818','Pound Mesir','Arab','Ahlan'),
('Inggris Raya','London','Europe/London',51.5,-0.1,'826','Pound sterling','Inggris','Hello'),
('Prancis','Paris','Europe/Paris',48.9,2.35,'250','Euro','Prancis','Bonjour'),
('Brasil','Brasília','America/Sao_Paulo',-23.5,-46.6,'076','Real','Portugis','Olá'),
('Amerika Serikat','Washington, D.C.','America/New_York',40.7,-74,'840','Dolar AS','Inggris','Hello'),
('Meksiko','Kota Meksiko','America/Mexico_City',19.4,-99.1,'484','Peso','Spanyol','Hola'),
('Australia','Canberra','Australia/Sydney',-33.9,151.2,'036','Dolar Australia','Inggris','G''day');
