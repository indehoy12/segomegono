# Sego Megono Mbak Ni'ah - Company Profile (situs statis)

Situs satu halaman tanpa database, tanpa login, tanpa PHP. Pembeli memilih menu, mengisi nama, lalu
tombol "Kirim pesanan ke WhatsApp" membuka chat ke nomor Anda dengan daftar pesanan dan total yang
sudah tertulis otomatis.

## Cara memakai
- Coba di komputer: klik dua kali `index.html` (atau jalankan `python3 -m http.server`).
- Font sudah ikut di folder `fonts/`, jadi tampil sama tanpa internet.
- Unggah ke hosting: upload SELURUH isi folder ini (index.html, folder css, js, img, fonts).
  Cocok untuk hosting statis gratis (Netlify, Cloudflare Pages, GitHub Pages) atau hosting biasa
  (cPanel: taruh di `public_html`).

## Mengubah isi (tanpa coding)
| Yang diubah | File |
|---|---|
| Nomor WhatsApp, jam buka, alamat, link ShopeeFood, tutup sementara | `js/info.js` |
| Nama menu, harga, deskripsi, tambah/hapus menu, tandai habis | `js/menu-data.js` |
| Warna | bagian `:root` di `css/style.css` |
| Foto menu | ganti file di folder `img/` (format .webp, rasio 4:3, sekitar 800x600) |
| Teks "Tentang kami", tanya jawab, dll. | `index.html` |

Tips: untuk libur, di `js/info.js` ubah `tutupSementara: false` menjadi `true`.
Menu habis hari ini: tambahkan `habis:true` pada baris menunya di `js/menu-data.js`.

## Penting - cek sebelum dipublikasikan
- Harga di `js/menu-data.js` diambil dari data awal proyek lama. Pastikan sama dengan harga terbaru.
- Teks "Tentang kami" dan tanya jawab adalah draf; sesuaikan dengan cerita dan aturan Anda.
- Fitur lama yang tidak ada lagi di versi ini: akun pembeli, pembayaran QRIS otomatis, hitung ongkir
  lewat peta, dan panel admin. Semua itu sekarang dikonfirmasi lewat chat WhatsApp.

## Struktur halaman (v5)
- `index.html` Beranda, `menu.html` Menu + keranjang, `tentang.html` Tentang, `acara.html` Pesan acara, `lokasi.html` Lokasi + FAQ.
- Harga/menu tetap diubah di `js/menu-data.js`; jam, alamat, nomor WA di `js/info.js`. Berlaku untuk semua halaman.
- Menu pilihan di Beranda: ubah daftar `FAV = [6, 7, 8, 15]` di `js/app.js` (angka = id menu).

## SEO dan Google Search Console (v6)
1. Setelah punya domain, jalankan sekali: `python3 ganti-domain.py https://www.domainanda.com`
   (mengganti DOMAINANDA.com di canonical, sitemap.xml, robots.txt, dan data terstruktur).
2. Upload semua file ke hosting, lalu buka Search Console, tambah properti, verifikasi.
3. Menu Sitemaps: kirim `sitemap.xml`. Lalu di URL Inspection, minta pengindeksan untuk beranda dan halaman lain.
4. Isi dan lengkapi profil bisnis di Google Business Profile (alamat, jam, foto). Ini paling berpengaruh untuk pencarian "terdekat".
5. Foto hero: ganti `img/hero.webp` (rasio 4:3, sekitar 1100x825). Pakai foto milik sendiri atau berlisensi bebas.


## Animasi dan tampilan (v8)
- Animasi pembuka (pintu hijau terbuka) tampil sekali per kunjungan. Pengaturan ada di `js/motion.js`.
- Elemen muncul saat scroll turun maupun naik: beri class `rv` pada elemen (opsional `data-rv="l"`, `"r"`, `"zoom"`, `"fade"`).
- Ukuran huruf dan layout mengikuti lebar layar: ubah `font-size` pada `html` di `css/style.css`.
- Pengguna dengan pengaturan "kurangi gerakan" otomatis tidak melihat animasi.
