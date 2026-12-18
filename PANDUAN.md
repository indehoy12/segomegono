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
