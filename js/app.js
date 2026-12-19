(function () {
"use strict";
var I = window.INFO, M = (window.MENU || []).filter(function (m) { return m && m.nama; });
var $ = function (id) { return document.getElementById(id); };
var rp = function (n) { return "Rp" + Number(n).toLocaleString("id-ID"); };
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var waLink = function (text) { return "https://wa.me/" + I.wa + (text ? "?text=" + encodeURIComponent(text) : ""); };
var scan = function (r) { if (window.SegoMotion) window.SegoMotion.scan(r); };
var err = function (el, msg) { el.textContent = msg; el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); };
var KEY = "sego_cart_v1", FKEY = "sego_form_v1";

/* ---------- info usaha ---------- */
var sapa = "Halo Mbak Ni'ah, saya ingin bertanya.";
["wa-hero", "wa-info", "ft-wa", "wa-fab"].forEach(function (id) { var a = $(id); if (a) a.href = waLink(sapa); });
var T = function (id, v) { var e = $(id); if (e) e.textContent = v; };
var H = function (id, v) { var e = $(id); if (e) e.href = v; };
T("ft-wa", "WhatsApp " + I.waTampil);
var rute = "https://www.google.com/maps/dir/?api=1&destination=" + I.lat + "," + I.lng;
["lnk-rute", "ft-rute"].forEach(function (id) { H(id, rute); });
["lnk-sf", "ft-sf"].forEach(function (id) { H(id, I.shopeefood); });
T("info-alamat", I.alamat); T("info-alamat2", I.alamat);
T("info-ongkir", I.ongkirCatatan);
var jamTxt = "Setiap hari · " + I.jamBuka + "–" + I.jamTutup + " WIB";
T("info-jam", jamTxt);
T("qi-jam", I.jamBuka.replace(":", ".") + " – " + I.jamTutup.replace(":", ".") + " WIB, setiap hari");
T("faq-jam", "Kami buka setiap hari pukul " + I.jamBuka.replace(":", ".") + " sampai " + I.jamTutup.replace(":", ".") + " WIB. Bila libur atau tutup sementara, kabarnya tampil di beranda.");
T("ft-alamat", I.alamat);
T("qi-harga", "Mulai " + rp(Math.min.apply(null, M.map(function (m) { return m.harga; }))));
T("ft-jam", I.jamBuka + " sampai " + I.jamTutup + " WIB");
if ($("peta")) $("peta").src = "https://maps.google.com/maps?q=" + I.lat + "," + I.lng + "&t=&z=16&ie=UTF8&iwloc=&output=embed";
$("yr").textContent = new Date().getFullYear();

function wibNow() {
  var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  return p.replace(/^24/, "00");
}
function status() {
  if (!$("open")) return;
  var now = wibNow(), buka = !I.tutupSementara && now >= I.jamBuka && now < I.jamTutup;
  $("open").textContent = I.tutupSementara ? "Tutup sementara" : buka ? "Buka sekarang, sampai " + I.jamTutup + " WIB" : "Tutup. Pesan untuk besok, buka " + I.jamBuka + " WIB";
  $("open").className = "stat " + (buka ? "on" : "off");
}
status(); setInterval(status, 60000);

/* ---------- menu ---------- */
var cats = ["Semua"];
M.forEach(function (m) { if (cats.indexOf(m.kategori) < 0) cats.push(m.kategori); });
var cat = "Semua", cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { cart = {}; }
Object.keys(cart).forEach(function (id) { if (!byId(id) || !(cart[id].qty > 0)) delete cart[id]; });
function byId(id) { for (var i = 0; i < M.length; i++) if (String(M[i].id) === String(id)) return M[i]; return null; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }

function pills() {
  if (!$("pills")) return;
  $("pills").innerHTML = cats.map(function (c) {
    var n = c === "Semua" ? M.length : M.filter(function (m) { return m.kategori === c; }).length;
    return '<button type="button" role="tab" aria-selected="' + (c === cat) + '" class="pill' + (c === cat ? " on" : "") + '" data-c="' + esc(c) + '">' + esc(c) + " (" + n + ")</button>";
  }).join("");
}
function act(m) {
  var q = cart[m.id] ? cart[m.id].qty : 0;
  if (m.habis) return '<button class="add" disabled>Habis hari ini</button>';
  if (q) return '<div class="qty"><button type="button" data-d="-1" data-id="' + m.id + '" aria-label="Kurangi">−</button><b>' + q + '</b><button type="button" data-d="1" data-id="' + m.id + '" aria-label="Tambah">+</button></div>';
  return '<button type="button" class="add" data-d="1" data-id="' + m.id + '">Tambah</button>';
}
function item(m) {
  return '<article class="item rv' + (m.habis ? " sold" : "") + '" data-id="' + m.id + '"><div class="ph"><img src="' + esc(m.gambar) + '" alt="' + esc(m.nama) + '" loading="lazy" width="800" height="600"></div>' +
    '<div class="it"><h3>' + esc(m.nama) + '</h3>' + (m.deskripsi ? "<p>" + esc(m.deskripsi) + "</p>" : "") + '</div>' +
    '<div class="buy"><span class="pr">' + rp(m.harga) + "</span>" + act(m) + "</div></article>";
}
/* ubah hanya kartu yang diklik, supaya halaman tidak berkedip dan posisi scroll tetap */
function refreshItem(id, d) {
  if (!$("grid")) return;
  var a = $("grid").querySelector('.item[data-id="' + id + '"]'), m = byId(id);
  if (!a || !m) return;
  var b = a.querySelector(".buy"), had = b.contains(document.activeElement);
  b.innerHTML = '<span class="pr">' + rp(m.harga) + "</span>" + act(m);
  var qb = b.querySelector(".qty b");
  if (qb) qb.classList.add("pop");
  if (had) { var t = b.querySelector('button[data-d="' + (d > 0 ? 1 : -1) + '"]') || b.querySelector("button"); if (t) t.focus({ preventScroll: true }); }
}
function grid() {
  if (!$("grid")) return;
  var t = $("q").value.trim().toLowerCase();
  var l = M.filter(function (m) { return (cat === "Semua" || m.kategori === cat) && (m.nama + " " + (m.deskripsi || "")).toLowerCase().indexOf(t) > -1; });
  $("menu-count").textContent = l.length + " menu.";
  if (!l.length) { $("grid").innerHTML = '<p class="empty-s">Menu tidak ditemukan. Coba kata kunci lain atau pilih kategori Semua.</p>'; return; }
  var h = "";
  cats.slice(1).forEach(function (c) {
    var g = l.filter(function (m) { return m.kategori === c; });
    if (!g.length) return;
    if (cat === "Semua") h += '<h3 class="grp-h rv">' + esc(c) + "</h3>";
    h += g.map(item).join("");
  });
  $("grid").innerHTML = h; scan($("grid"));
}
if ($("grid")) {
  $("pills").onclick = function (e) { var b = e.target.closest("button[data-c]"); if (!b) return; cat = b.dataset.c; pills(); grid(); };
  $("q").oninput = grid;
  $("grid").onclick = function (e) { var b = e.target.closest("button[data-id]"); if (b) change(b.dataset.id, +b.dataset.d); };
}
/* menu unggulan di beranda */
if ($("fav")) {
  var FAV = [6, 7, 8, 15];
  $("fav").innerHTML = FAV.map(byId).filter(Boolean).map(function (m) {
    return '<a class="fav-card rv" href="menu.html"><div class="ph"><img src="' + esc(m.gambar) + '" alt="' + esc(m.nama) + '" loading="lazy" width="800" height="600"></div><div class="tx"><h3>' + esc(m.nama) + '</h3><span class="pr">' + rp(m.harga) + '</span></div></a>';
  }).join("");
  scan($("fav"));
}

/* ---------- keranjang ---------- */
function change(id, d) {
  var c = cart[id] || { qty: 0, note: "" };
  c.qty = Math.max(0, Math.min(200, c.qty + d));
  if (c.qty < 1) delete cart[id]; else cart[id] = c;
  save(); draw(); refreshItem(id, d);
}
function totals() {
  var s = 0, n = 0;
  Object.keys(cart).forEach(function (id) { var m = byId(id); if (m) { s += m.harga * cart[id].qty; n += cart[id].qty; } });
  return { s: s, n: n };
}
var fd = { nama: "", metode: "Ambil sendiri", alamat: "", waktu: "", catatan: "" };
try { fd = Object.assign(fd, JSON.parse(localStorage.getItem(FKEY) || "{}")); } catch (e) {}
function saveForm() { try { localStorage.setItem(FKEY, JSON.stringify(fd)); } catch (e) {} }

function draw() {
  var t = totals();
  var cn = $("cn"), nv = t.n > 99 ? "99+" : String(t.n);
  if (cn.textContent !== nv) { cn.textContent = nv; cn.classList.remove("bump"); void cn.offsetWidth; cn.classList.add("bump"); }
  $("cartbar").hidden = !t.n;
  $("cbn").textContent = t.n + " item"; $("cbt").textContent = rp(t.s);
}
function renderSheet() {
  var t = totals(), ids = Object.keys(cart);
  if (!ids.length) {
    $("sb").innerHTML = '<p class="empty">Keranjang masih kosong.<br>Pilih menu dulu, ya.</p>';
    $("sf").innerHTML = '<button class="btn b-solid full" id="cl" type="button">Lihat menu</button>';
    return;
  }
  $("sb").innerHTML = ids.map(function (id) {
    var m = byId(id), c = cart[id];
    return '<div class="line"><div class="li"><b>' + esc(m.nama) + '</b><small>' + rp(m.harga) + ' × ' + c.qty + ' = ' + rp(m.harga * c.qty) + '</small>' +
      '<input type="text" class="note" data-note="' + m.id + '" maxlength="120" placeholder="' + "Catatan (opsional)" + '" value="' + esc(c.note || "") + '"></div>' +
      '<div class="qty"><button type="button" data-d="-1" data-id="' + m.id + '" aria-label="Kurangi">−</button><b>' + c.qty + '</b><button type="button" data-d="1" data-id="' + m.id + '" aria-label="Tambah">+</button></div></div>';
  }).join("") +
  '<div class="fo"><h4>Data pemesan</h4>' +
  '<label>Nama <span class="req">*</span><input id="f-n" autocomplete="name" placeholder="Nama Anda" value="' + esc(fd.nama) + '"></label>' +
  '<label>Pengambilan <span class="req">*</span><select id="f-m"><option' + (fd.metode === "Ambil sendiri" ? " selected" : "") + '>Ambil sendiri</option><option' + (fd.metode === "Diantar" ? " selected" : "") + '>Diantar</option></select></label>' +
  '<label id="f-al"' + (fd.metode === "Diantar" ? "" : " hidden") + '>Alamat antar <span class="req">*</span><textarea id="f-a" rows="2" placeholder="Jalan, nomor rumah, RT/RW, desa/kelurahan, kecamatan, patokan">' + esc(fd.alamat) + '</textarea></label>' +
  '<label>Waktu ambil / antar <span class="opt">(opsional)</span><input id="f-w" placeholder="Contoh: besok pukul 06.30" value="' + esc(fd.waktu) + '"></label>' +
  '<label>Catatan umum <span class="opt">(opsional)</span><input id="f-c" maxlength="200" placeholder="Contoh: sambal dipisah" value="' + esc(fd.catatan) + '"></label>' +
  '<div class="er" id="f-e" role="alert"></div></div>';
  $("sf").innerHTML = '<div class="tot"><span>Subtotal</span><span id="f-t">' + rp(t.s) + '</span></div><small class="fine">Ongkir (bila diantar) dan pembayaran dikonfirmasi lewat chat.</small>' +
    '<button class="btn b-wa full" id="co" type="button"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg> Kirim pesanan ke WhatsApp</button>';
}
function sheet(on) {
  if (on) { renderSheet(); var sbx = $("sb"); sbx.classList.add("fresh"); setTimeout(function () { sbx.classList.remove("fresh"); }, 900); setTimeout(function () { $("cx").focus({ preventScroll: true }); }, 60); }
  $("sh").classList.toggle("on", !!on); $("ov").classList.toggle("on", !!on);
  $("sh").setAttribute("aria-hidden", on ? "false" : "true");
  document.body.classList.toggle("lock", !!on);
}
$("oc").onclick = function () { sheet(1); };
$("cartbar").onclick = function () { sheet(1); };
$("cx").onclick = function () { sheet(0); };
$("ov").onclick = function () { sheet(0); };
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { sheet(0); nav.classList.remove("open"); tg.setAttribute("aria-expanded", "false"); document.body.classList.remove("navopen"); } });

$("sb").onclick = function (e) {
  var b = e.target.closest("button[data-id]");
  if (b) { var keep = $("sb").scrollTop; change(b.dataset.id, +b.dataset.d); renderSheet(); $("sb").scrollTop = keep; }
};
$("sb").oninput = function (e) {
  var t = e.target;
  if (t.dataset.note) { if (cart[t.dataset.note]) { cart[t.dataset.note].note = t.value; save(); } return; }
  if (t.id === "f-n") fd.nama = t.value; if (t.id === "f-a") fd.alamat = t.value;
  if (t.id === "f-w") fd.waktu = t.value; if (t.id === "f-c") fd.catatan = t.value;
  saveForm();
};
$("sb").onchange = function (e) {
  if (e.target.id === "f-m") { fd.metode = e.target.value; $("f-al").hidden = fd.metode !== "Diantar"; saveForm(); }
};
$("sf").onclick = function (e) {
  if (e.target.closest("#cl")) { sheet(0); if (!$("grid")) location.href = "menu.html"; else $("grid").scrollIntoView({ behavior: "smooth" }); return; }
  if (!e.target.closest("#co")) return;
  var er = $("f-e"), nama = fd.nama.trim(), alamat = fd.alamat.trim();
  if (nama.length < 2) { err(er, "Nama belum diisi."); $("f-n").focus(); return; }
  if (fd.metode === "Diantar" && alamat.length < 5) { err(er, "Isi alamat antar dengan lengkap."); $("f-a").focus(); return; }
  var t = totals(), L = [];
  L.push("Halo Mbak Ni'ah, saya ingin memesan:", "");
  Object.keys(cart).forEach(function (id, i) {
    var m = byId(id), c = cart[id];
    L.push((i + 1) + ". " + m.nama + " x" + c.qty + " = " + rp(m.harga * c.qty));
    if (c.note && c.note.trim()) L.push("   Catatan: " + c.note.trim());
  });
  L.push("", "Subtotal: " + rp(t.s) + (fd.metode === "Diantar" ? " (belum termasuk ongkir)" : ""), "",
    "Nama: " + nama, "Pengambilan: " + fd.metode);
  if (fd.metode === "Diantar") L.push("Alamat: " + alamat);
  if (fd.waktu.trim()) L.push("Waktu: " + fd.waktu.trim());
  if (fd.catatan.trim()) L.push("Catatan: " + fd.catatan.trim());
  L.push("", "Mohon konfirmasi ketersediaan dan total pembayarannya. Terima kasih.");
  er.textContent = "";
  window.open(waLink(L.join("\n")), "_blank", "noopener");
};

/* ---------- pesan acara ---------- */
if ($("fa")) $("fa").onsubmit = function (ev) {
  ev.preventDefault();
  var n = $("an").value.trim(), t = $("at").value, l = $("al").value.trim(), k = $("ak").value.trim(), p = +$("ap").value, j = $("aj").value.trim();
  if (n.length < 2 || !t || l.length < 4 || k.length < 3 || !(p > 0)) { err($("ae"), "Lengkapi nama, tanggal acara, jumlah porsi, lokasi, serta menu dan jumlahnya."); return; }
  $("ae").textContent = "";
  var tgl = new Date(t + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var txt = ["Halo Mbak Ni'ah, saya ingin mengajukan pesanan acara:", "", "Nama: " + n, "Tanggal acara: " + tgl] .concat(j ? ["Jenis acara: " + j] : [], ["Jumlah porsi: " + p, "Lokasi: " + k, "Menu dan jumlah: " + l, "", "Mohon info ketersediaan dan harganya. Terima kasih."]).join("\n");
  window.open(waLink(txt), "_blank", "noopener");
};
if ($("at")) $("at").min = new Date(Date.now() + 7 * 3600e3 + 2 * 86400e3).toISOString().slice(0, 10);

/* ---------- navigasi ---------- */
var tg = $("nav-toggle"), nav = $("site-nav");
tg.onclick = function () { var o = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", o); document.body.classList.toggle("navopen", o); };
nav.onclick = function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); tg.setAttribute("aria-expanded", "false"); document.body.classList.remove("navopen"); } };
window.addEventListener("scroll", function () { $("site-header").classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

pills(); grid(); draw();
})();
if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
