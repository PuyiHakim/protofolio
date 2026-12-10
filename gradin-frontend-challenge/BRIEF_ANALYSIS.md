# Analisis brief GRADIN

## Sumber yang diperiksa

- Formulir tes: `Tes 1: HTML CSS`, yang meminta layout responsive berdasarkan brief, gambar dan teks sesuai konteks, serta link ke JSFiddle, CodePen, atau StackBlitz.
- URL resmi brief: <https://gradin.co.id/test/frontdev/brief>. URL ini mengalihkan ke board Whimsical.
- Board publik yang diperiksa melalui embed: <https://whimsical.com/embed/9gTZqgiAx7XeBF8BeWCQJV?key=0>.
- Screenshot lengkap board yang diperiksa: [`reference/gradin-brief-board.png`](reference/gradin-brief-board.png).

Board berisi satu catatan instruksi dan wireframe mobile, tablet, serta desktop. Catatan menyebut produk botol minum seperti “tupp**ware”, memperbolehkan nama brand, warna tema, gambar, penjelasan, dan section tambahan dipilih sendiri, serta menyatakan JavaScript tidak diperlukan untuk menu hamburger, chat, dan tombol kembali ke atas. Catatan juga menjelaskan bahwa proyek contoh ini fiktif dan desain hasil tes dapat digunakan sebagai portofolio.

## Inventaris halaman

| Urutan | Bagian | Isi / susunan yang terlihat |
|---|---|---|
| 1 | Header | Logo di kiri. Desktop menampilkan Produk, Galeri, Blog, Tentang Kami, Hubungi Kami, Masuk. Mobile menampilkan logo dan ikon hamburger. |
| 2 | Gambar utama | Area visual lebar di bawah navigasi. Board tidak memberikan copy headline. |
| 3 | Keunggulan produk | Empat item dengan gambar, judul, dan penjelasan: Banyak Pilihan Warna, Berbagai Ukuran, Kuat dan tahan lama, Garansi 1 tahun. Desktop satu baris; tablet dua kolom; mobile empat baris dengan gambar dan teks bergantian sisi. |
| 4 | Penghargaan | Latar berbeda dari section di sekitarnya, judul “Penghargaan”, dan tiga badge: Top Brand 2016–2020, Popular Brand Award 2016–2020, Top Innovation 2016–2020. Mobile menumpuk badge secara vertikal. |
| 5 | Kanal penjualan | Judul “Tersedia Di” dan tombol Tokopedia, Bukalapak, Shopee, Lazada, Blibli. Pada mobile tombol tersusun vertikal. |
| 6 | Footer | Kelompok identitas/logo dan alamat/kontak, kategori Produk, kategori Perusahaan, serta copyright. Wireframe juga memperlihatkan kontrol chat dan kembali ke atas di sisi kanan; catatan mengatakan keduanya hanya tampilan. |

Tidak ada rasio kolom numerik atau spesifikasi font, ukuran, dan warna wajib. Wireframe menggunakan blok abu-abu sebagai placeholder gambar, bukan asset final.

## Requirement traceability

| ID | Sumber | Requirement | Prioritas | Implementasi | Kriteria penerimaan |
|---|---|---|---|---|---|
| REQ-01 | Catatan board | Produk yang ditampilkan adalah botol minum | Must | Brand konsep ALIR dan foto botol pakai ulang | Konteks botol jelas sejak hero dan semua fitur relevan |
| REQ-02 | Catatan board | Nama brand dan warna tema bebas | Must | Brand fiktif ALIR; palet hutan, tulang, daun, dan oker | Identitas konsisten di empat track |
| REQ-03 | Catatan board dan formulir | Gunakan gambar serta teks sesuai konteks | Must | Foto lokal berlisensi, SVG produk, copy Bahasa Indonesia | Gambar termuat dan alt text tersedia untuk foto utama |
| REQ-04 | Wireframe desktop | Navigasi dengan enam item yang ditunjukkan | Should | Produk, Galeri, Blog, Tentang Kami, Hubungi Kami, Masuk | Semua anchor internal memiliki target |
| REQ-05 | Wireframe mobile | Header menampilkan logo dan menu hamburger | Must | Label dan ikon menu visual di bawah breakpoint | Terlihat pada lebar 320–600 px; tidak mengklaim berfungsi |
| REQ-06 | Wireframe dan catatan | Urutkan gambar utama, empat keunggulan, penghargaan, kanal, footer | Must | Urutan section sama pada semua implementasi | Informasi inti tampil dalam urutan yang sama |
| REQ-07 | Catatan board | Empat fitur produk dan penjelasan | Must | Warna, ukuran, daya tahan, garansi satu tahun | Semua empat judul tampak di setiap breakpoint |
| REQ-08 | Wireframe dan disclaimer | Tiga badge penghargaan dengan tahun | Must, dengan kejujuran klaim | Nama dan rentang tahun dipertahankan, diberi label contoh visual dan penjelasan bukan penghargaan nyata | Tidak menyiratkan merek fiktif benar-benar menerima penghargaan |
| REQ-09 | Wireframe | Lima marketplace | Must | Tokopedia, Bukalapak, Shopee, Lazada, Blibli | Semua terlihat; link membuka beranda umum dan diberi catatan konsep |
| REQ-10 | Catatan board | Hamburger, chat, dan kembali ke atas tidak perlu berfungsi | Must | Hamburger berupa span dekoratif; chat/top visual saja; tidak ada JavaScript halaman | Tidak ada kontrol palsu yang dapat difokuskan atau dipicu |
| REQ-11 | Wireframe | Footer memiliki kelompok identitas dan tautan produk/perusahaan | Must | Footer empat kelompok pada desktop dan susunan dua kolom/mobile | Tidak ada teks terpotong di lebar yang diuji |
| REQ-12 | Formulir dan catatan penilaian | Responsive, rapi, memakai CSS, gambar/font/warna yang tepat, semantic HTML | Must | Empat track HTML semantik; 12 lebar Chromium; sistem visual konsisten | Tanpa overflow horizontal; landmarks, alt, fokus, dan target anchor diperiksa |
| REQ-13 | Catatan disclaimer | Proyek fiktif dan desain milik kandidat untuk portofolio | Must | Copy/footer menyatakan seluruh konsep fiktif | Detail produk, garansi, penghargaan dan kanal tidak dipresentasikan sebagai fakta nyata |
| REQ-14 | Formulir tes | Sediakan implementasi menurut kategori CSS | Should | Vanilla CSS, Tailwind CSS, Bootstrap 5, Bulma | Setiap track berjalan lokal; link publik hanya dicatat jika terverifikasi |

### Must

REQ-01 sampai REQ-03 dan REQ-05 sampai REQ-13 mencerminkan instruksi langsung dan struktur wireframe. Untuk badge, nama wireframe dipertahankan tetapi klaimnya diberi penjelasan yang jelas karena mereknya fiktif.

### Should

REQ-04 menjaga label navigasi desktop yang terlihat pada board. REQ-14 mengikuti opsi formulir dan target ideal empat kategori dari prompt kerja.

### Enhancement

- Tambahan narasi “Satu benda kecil. Banyak hari yang baik.” diizinkan oleh catatan yang membebaskan penambahan section.
- SVG untuk pilihan warna, ukuran, dan badge dibuat lokal agar gambar ringan, konsisten, dan tidak bergantung pada layanan eksternal.
- Metadata, favicon, skip link, fokus keyboard yang terlihat, serta status reduced motion ditambahkan untuk kualitas teknis.

## Fidelity constraints

- Urutan inti halaman serta nama keunggulan dan marketplace dipertahankan.
- Komposisi responsif mengikuti board: satu kolom gambar/teks bergantian di mobile, empat fitur dalam grid pada desktop, tiga badge penghargaan, tombol marketplace, dan footer berkelompok.
- Wireframe tidak menyediakan copy produk, data spesifikasi, atau fakta penghargaan. Konten ALIR adalah konsep desain fiktif, bukan informasi produk nyata.
- Ukuran breakpoint pada implementasi dipilih dari kebutuhan layout; board tidak menyebut angka viewport tertentu.
