// DATA MENU - ubah harga, nama, atau deskripsi di sini. Hapus satu baris {...} untuk menyembunyikan menu.
// Tambah menu baru: salin satu baris, ganti id (angka unik), nama, kategori, harga, gambar, deskripsi.
// Kategori yang dipakai: Paket Nasi, Nasi, Lauk, Aneka Gorengan (kategori baru otomatis muncul).
// Menu habis hari ini? Tambahkan  habis:true  pada barisnya.
window.MENU = [
  {"id": 1, "nama": "Paket 1: Nasi Megono + 2 Gorengan", "kategori": "Paket Nasi", "harga": 15400, "gambar": "img/p1.webp", "deskripsi": "Pilih 2 gorengan lewat catatan"},
  {"id": 2, "nama": "Paket 2: Nasi Megono + Oseng Tempe + 2 Gorengan", "kategori": "Paket Nasi", "harga": 15400, "gambar": "img/p2.webp", "deskripsi": "Pilih 2 gorengan lewat catatan"},
  {"id": 3, "nama": "Paket 3: Nasi Megono + Bihun + 2 Gorengan", "kategori": "Paket Nasi", "harga": 15400, "gambar": "img/p3.webp", "deskripsi": "Pilih 2 gorengan lewat catatan"},
  {"id": 4, "nama": "Paket 4: Nasi Bihun + 2 Gorengan", "kategori": "Paket Nasi", "harga": 15400, "gambar": "img/nbg.webp", "deskripsi": "Pilih 2 gorengan lewat catatan"},
  {"id": 5, "nama": "Paket 5: Nasi Oseng Tempe + 2 Gorengan", "kategori": "Paket Nasi", "harga": 15400, "gambar": "img/nog.webp", "deskripsi": "Pilih 2 gorengan lewat catatan"},
  {"id": 6, "nama": "Nasi Megono", "kategori": "Nasi", "harga": 8000, "gambar": "img/nm.webp", "deskripsi": "Nasi dengan megono"},
  {"id": 7, "nama": "Nasi Megono + Oseng Tempe", "kategori": "Nasi", "harga": 8000, "gambar": "img/nmo.webp", "deskripsi": "Megono dan oseng tempe"},
  {"id": 8, "nama": "Nasi Megono + Bihun", "kategori": "Nasi", "harga": 8000, "gambar": "img/nmb.webp", "deskripsi": "Megono dan bihun"},
  {"id": 9, "nama": "Nasi Bihun", "kategori": "Nasi", "harga": 8000, "gambar": "img/nb.webp", "deskripsi": "Nasi dengan bihun bumbu"},
  {"id": 10, "nama": "Nasi Oseng Tempe", "kategori": "Nasi", "harga": 8000, "gambar": "img/no.webp", "deskripsi": "Nasi dengan oseng tempe"},
  {"id": 11, "nama": "Nasi Putih", "kategori": "Nasi", "harga": 6000, "gambar": "img/np.webp", "deskripsi": "Nasi putih hangat"},
  {"id": 12, "nama": "Megono", "kategori": "Lauk", "harga": 6000, "gambar": "img/meg.webp", "deskripsi": "Megono saja"},
  {"id": 13, "nama": "Bihun", "kategori": "Lauk", "harga": 6000, "gambar": "img/bih.webp", "deskripsi": "Bihun bumbu"},
  {"id": 14, "nama": "Oseng Tempe", "kategori": "Lauk", "harga": 6000, "gambar": "img/ost.webp", "deskripsi": "Oseng tempe pedas"},
  {"id": 15, "nama": "Opor Ayam", "kategori": "Lauk", "harga": 12000, "gambar": "img/opor.webp", "deskripsi": "Ayam kuah santan kuning, taburan bawang goreng"},
  {"id": 16, "nama": "Pepes Pindang Bumbu Rujak", "kategori": "Lauk", "harga": 8000, "gambar": "img/pepes.webp", "deskripsi": "Ikan pindang berbumbu rujak, dibungkus daun pisang"},
  {"id": 17, "nama": "Panggang Kuah Merah", "kategori": "Lauk", "harga": 8000, "gambar": "img/pgk.webp", "deskripsi": "Ikan panggang dengan sambal merah berlimpah"},
  {"id": 18, "nama": "Telur Kecap Manis", "kategori": "Lauk", "harga": 5000, "gambar": "img/telur.webp", "deskripsi": "Telur bumbu kecap manis"},
  {"id": 19, "nama": "Tahu Kuah Kuning", "kategori": "Lauk", "harga": 5000, "gambar": "img/tkk.webp", "deskripsi": "Tahu dalam kuah santan kuning"},
  {"id": 20, "nama": "Lodeh Nangka", "kategori": "Lauk", "harga": 5000, "gambar": "img/lodeh.webp", "deskripsi": "Nangka muda kuah santan"},
  {"id": 21, "nama": "Daun Pepaya", "kategori": "Lauk", "harga": 5000, "gambar": "img/dp.webp", "deskripsi": "Daun pepaya bumbu kuning"},
  {"id": 22, "nama": "Tumis Kangkung", "kategori": "Lauk", "harga": 5000, "gambar": "img/kangkung.webp", "deskripsi": "Kangkung tumis cabai"},
  {"id": 23, "nama": "Tumis Pare", "kategori": "Lauk", "harga": 5000, "gambar": "img/pare.webp", "deskripsi": "Pare tumis ebi dan cabai"},
  {"id": 24, "nama": "Tahu Goreng", "kategori": "Aneka Gorengan", "harga": 3000, "gambar": "img/tahu.webp", "deskripsi": ""},
  {"id": 25, "nama": "Tahu Isi", "kategori": "Aneka Gorengan", "harga": 3000, "gambar": "img/ti.webp", "deskripsi": ""},
  {"id": 26, "nama": "Tempe Goreng", "kategori": "Aneka Gorengan", "harga": 3000, "gambar": "img/tmp.webp", "deskripsi": ""},
  {"id": 27, "nama": "Bakwan", "kategori": "Aneka Gorengan", "harga": 3000, "gambar": "img/bw.webp", "deskripsi": ""},
  {"id": 28, "nama": "Pisang Goreng", "kategori": "Aneka Gorengan", "harga": 5000, "gambar": "img/pg.webp", "deskripsi": ""},
  {"id": 29, "nama": "Paket Gorengan isi 3", "kategori": "Aneka Gorengan", "harga": 8500, "gambar": "img/g3.webp", "deskripsi": "Isi 3 gorengan"},
  {"id": 30, "nama": "Paket Gorengan isi 5", "kategori": "Aneka Gorengan", "harga": 14500, "gambar": "img/g5.webp", "deskripsi": "Isi 5 gorengan"},
  {"id": 31, "nama": "Paket Gorengan isi 10", "kategori": "Aneka Gorengan", "harga": 29000, "gambar": "img/g10.webp", "deskripsi": "Isi 10 gorengan"},
  {"id": 32, "nama": "Paket Pisang Goreng isi 5", "kategori": "Aneka Gorengan", "harga": 24500, "gambar": "img/pg.webp", "deskripsi": "Isi 5 pisang goreng"}
];
