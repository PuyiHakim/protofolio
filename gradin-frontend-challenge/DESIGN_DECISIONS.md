# Keputusan desain

## Arah visual

Tiga arah dibandingkan secara internal pada skala 1–5. Nilai ini penilaian desain, bukan hasil pengukuran pengguna.

| Arah | Kesesuaian produk | Keterbacaan | Mobile | Performa | Aksesibilitas | Karakter visual | Konsistensi lintas framework | Total / 35 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Editorial precision | 5 | 5 | 4 | 5 | 5 | 5 | 5 | 34 |
| Immersive spatial | 4 | 3 | 3 | 3 | 3 | 5 | 3 | 24 |
| Modern utility | 4 | 5 | 5 | 5 | 5 | 3 | 5 | 32 |

**Pilihan:** Editorial precision sebagai arah utama, dengan grid utility dari arah modern. Botol pakai ulang cocok dengan komposisi produk yang tenang, tipografi editorial, dan palet terbatas. Struktur grid utility menjaga empat versi tetap mudah dirawat.

## Identitas dan design tokens

| Token | Nilai | Pemakaian |
|---|---|---|
| Canvas | `#f5f5ee` | Latar halaman |
| Surface | `#fffefa` | Tombol marketplace |
| Surface muted | `#e8ece3` | Frame ilustrasi |
| Ink | `#20362f` | Teks utama |
| Ink soft | `#52645b` | Paragraf |
| Ink muted | `#657269` | Metadata dan label kecil |
| Forest | `#1f4a3c` | CTA dan section penghargaan |
| Forest deep | `#173c32` | Story dan footer |
| Leaf | `#d4e78e` | Aksen, lingkaran visual, badge konsep |
| Ochre text | `#85572d` | Label dan panah kecil |
| Focus | `#b04729` | Outline `:focus-visible` |
| Display | Iowan Old Style, Baskerville, Georgia, serif | Headline dan beberapa label |
| Body | DM Sans / Avenir Next / Segoe UI / sans-serif | Copy dan navigasi |

Kontras yang dihitung untuk pasangan teks penting pada versi vanilla: ink/paper 11.76:1; ink soft/paper 5.75:1; ink muted/paper 4.61:1; putih/forest 9.89:1; forest deep/leaf 9.04:1. Angka ini pemeriksaan kombinasi warna token, bukan sertifikasi WCAG seluruh halaman.

Spacing memakai kelipatan empat pixel untuk jarak kecil dan padding fluid untuk section. Konten dibatasi sekitar 1280 px dengan gutter 22–76 px. Sistem ini tidak mengandalkan radius kartu seragam; arch hero menjadi bentuk visual utama.

## Gambar

- Foto botol hijau pada latar studio menjadi focal point hero. Bentuk vertikal dan ruang kosong foto cocok untuk frame arch dan caption pendek. `object-fit: contain` menjaga botol utuh di semua lebar.
- Foto botol di antara dedaunan menjadi gambar dekoratif kecil untuk fitur daya tahan. Tidak ada klaim bahwa kedua foto tersebut menampilkan produk ALIR; footer dan caption menyatakan ALIR adalah konsep fiktif.
- SVG warna, ukuran, dan garansi dibuat sendiri agar komposisi fitur tidak memakai gambar stok yang sama berulang.
- Foto utama diberi prioritas tinggi; foto fitur menggunakan lazy loading. Semua file gambar ada di tiap folder implementasi. Rincian sumber dan lisensi ada di [`assets/ASSETS.md`](assets/ASSETS.md).

## Layout dan responsive behavior

- **Mobile:** menu visual di header, hero teks lalu foto, fitur tersusun sebagai baris dengan gambar bergantian sisi, badge dan kanal menumpuk, footer menjadi dua kolom.
- **Tablet:** empat fitur menjadi grid dua kolom. Header dapat menampilkan navigasi saat ruang cukup.
- **Desktop:** hero dua kolom, fitur empat kolom, badge tiga kolom, kanal dalam satu baris, footer empat kelompok.
- Breakpoint visual berada sekitar 760 px untuk menu dan susunan fitur mobile, 1050 px untuk grid tablet, serta 1200 px untuk grid desktop. Bootstrap dan Bulma memakai breakpoint idiomatis yang mendekati kebutuhan komposisi mereka.
- Tidak ada `overflow-x:hidden` global. Grid dan lebar teks diuji pada 12 lebar termasuk 320, 390, 768, 1024, 1440, dan 1920 px.

## Interaksi dan aksesibilitas

- Tidak ada JavaScript runtime pada halaman; ini mengikuti catatan brief tentang menu, chat, dan tombol kembali ke atas yang hanya visual.
- Link navigasi internal memiliki target yang benar. Link marketplace membuka beranda umum, bukan listing produk; copy menjelaskan bahwa kanal tersebut contoh desain.
- Semua link keyboard-focusable dan mendapat outline yang terlihat. Skip link menuju `main`.
- Gambar dekoratif menggunakan alt kosong; hero memiliki alt yang menjelaskan foto sebagai referensi konsep.
- `prefers-reduced-motion` mematikan smooth scrolling dan transisi. Gerakan hanya berupa hover ringan; tidak ada konten yang bergantung pada animasi.

| Komponen | Default / hover / focus | Mobile dan keyboard | Reduced motion / acceptance |
|---|---|---|---|
| Navigasi | Link biasa; hover mengubah warna dan menampilkan underline | Link desktop tetap berurutan; hamburger mobile hanya dekorasi dan bukan kontrol fokus | Hover transition disingkat; semua link anchor menuju elemen yang ada |
| CTA utama | Tombol tautan hijau; hover sedikit naik dan berubah warna; fokus memakai outline | Target tautan dapat dicapai dengan Tab dan diaktifkan dengan Enter | Transform transition dinonaktifkan; menuju fitur produk |
| Kartu fitur | Konten statis, tidak mengklaim sebagai kontrol | Gambar dan teks bergantian sisi pada mobile; urutan semantik tetap gambar lalu keterangan | Tidak bergantung pada animasi; semua empat fitur tetap terlihat |
| Badge penghargaan | Badge ilustratif non-interaktif dengan label “contoh visual” | Menumpuk di mobile; bukan target keyboard | Tidak ada gerakan; catatan menyatakan badge bukan penghargaan nyata |
| Kanal marketplace | Link ke halaman beranda umum; hover menyesuaikan warna | Satu baris desktop, wrap di tablet, vertikal di mobile; dapat diakses dengan keyboard | Tidak ada animasi wajib; copy menjelaskan link hanya contoh kanal |
| Ikon menu/chat/kembali | Elemen dekoratif | Tidak dapat difokuskan atau dipicu; sesuai catatan board | Tetap tampil tanpa JavaScript |

## Adaptasi framework

- Vanilla menggunakan semantic HTML, CSS custom properties, Grid, Flexbox, dan media queries.
- Tailwind 4.3 memakai custom theme tokens dan utility-first untuk komposisi; build menghasilkan CSS statis lokal.
- Bootstrap 5.3 memakai container, row, col, `row-cols-*`, breakpoint dan spacing utilities. CSS lokal mengatur identitas, bukan menggantikan grid Bootstrap.
- Bulma 1.0 memakai container, columns/column widths, flex utilities, dan modifier responsif. CSS lokal mengatur warna dan art direction.

## Batasan dan trade-off

- Tidak ada layanan backend atau listing toko ALIR. Marketplace hanya link ke beranda umum, dan halaman menandai kanal tersebut sebagai bagian konsep.
- Tidak ada klaim penghargaan nyata. Label wireframe dipertahankan sebagai badge contoh visual.
- Tailwind membutuhkan Node.js untuk rebuild. Bootstrap dan Bulma memuat CSS dari jsDelivr, jadi perlu koneksi jaringan saat preview.
- Foto adalah aset Unsplash berlisensi untuk mood visual, bukan foto produk ALIR yang sebenarnya.
