# Nobo
 
Website and downloads for Nobo, a floating island for Windows.
 
https://lintarrezha.github.io/Noboland/
 

Situs unduhan untuk [Nobo](https://github.com/lintarrezha/Nobo). HTML, CSS, dan JavaScript biasa
(tanpa framework, tanpa build step). Bahasa: English dan Indonesia (tombol EN / ID).

## Struktur

```
index.html            halaman utama (hero + demo island, fitur, ringan, kustomisasi, unduh, FAQ)
privacy.html          halaman privasi (dua bahasa, sama dengan PRIVACY.md di repo aplikasi)
site.webmanifest      manifest ikon
css/style.css         semua gaya
js/config.js          SEMUA nilai yang perlu diisi ada di sini
js/i18n.js            kamus teks EN dan ID
js/main.js            bahasa, menu, unduhan (GitHub API), checksum, Customize
js/island-demo.js     demo island interaktif
assets/               logo, ikon, gambar Open Graph
```

## Menjalankan di komputer

Buka folder di VS Code, klik kanan `index.html`, pilih **Open with Live Server**.
(Membuka file langsung dengan klik dua kali juga bisa, tetapi permintaan ke GitHub API dan
penyimpanan bahasa lebih andal lewat server lokal.)

## Dari mana datanya

| Bagian | Sumber |
|---|---|
| Versi, ukuran, tanggal rilis, tautan unduh | GitHub API (`/releases/latest`) saat halaman dibuka. Tanpa JavaScript, tombol tetap menuju halaman rilis |
| SHA-256 | Otomatis dari GitHub: `digest` aset rilis, atau teks 64 karakter heksadesimal di catatan rilis. `SHA256` di `config.js` hanya cadangan |
| Idle CPU dan memori | `PERF` di `js/config.js` (angka manual, diukur di PC pengembang). Ukuran installer otomatis dari rilis |
| Tautan GitHub, issues, lisensi, dukungan | `js/config.js` |
| Isi halaman privasi | Ditulis tangan di `privacy.html` (dua blok: `.only-en` dan `.only-id`). **Perbarui bersama `PRIVACY.md` di repo aplikasi** |

## Yang perlu diisi atau dicek saat deploy (cari kata `TODO`)

| Di mana | Apa |
|---|---|
| `js/config.js` | `SITE_URL` (alamat final situs) |
| `js/config.js` | `VIRUSTOTAL_URL`: unggah `NoboSetup.exe` ke virustotal.com, lalu isi alamat laporannya. Selama kosong, kartu VirusTotal disembunyikan |
| `js/config.js` | `PERF`: ukur ulang dari installer rilis terbaru bila perlu |
| `index.html` (bagian `<head>`) | blok komentar `canonical` dan `og:*`: isi alamat situs final, lalu hapus tanda komentar |
| Seluruh situs | Screenshot asli aplikasi (belum ada; demo island di hero adalah tiruan HTML) |

## Menambah atau mengubah teks

Teks bawaan di HTML adalah English. Terjemahan ada di `js/i18n.js`. Setiap elemen dengan
`data-i18n="kunci"` mengambil teksnya dari kamus itu. Kalau menambah teks baru, isi kunci yang
sama di bagian `en` dan `id`, dan samakan teks bawaan di HTML dengan versi `en`.

## Deploy ke GitHub Pages

1. Buat repo baru (mis. `Nobo-land`) dan push semua isi folder ini ke branch `main`.
2. Di GitHub: **Settings > Pages > Build and deployment > Source: Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1 sampai 2 menit. Alamatnya `https://<username>.github.io/<nama-repo>/`.
5. Isi `SITE_URL` di `js/config.js` dan blok `canonical`/`og:*` di `index.html` dengan alamat itu, lalu push lagi.

Semua path di kode bersifat relatif, jadi situs jalan baik di alamat proyek maupun domain sendiri.

## Demo island: menjaga agar tetap sama dengan aplikasi

Demo di hero (`js/island-demo.js` dan bagian "Island demo" di `css/style.css`) meniru tampilan aplikasi:
lebar 540, header (tab bar, judul tab, tombol Settings), tinggi per tab seperti `Helpers/TabLayout.cs`, dan isi tiap tab
seperti file XAML-nya (`Views/Components/*.xaml`, tab Home di `Views/IslandWindow.xaml`). Teks, format jam
("HH:mm"), tanggal ("dddd, d MMMM"), urutan mode Timer, dan warna kartu Control diambil dari kode aplikasi.
Isi demo (lagu, aplikasi di Mixer, tugas, file) hanyalah contoh. Bila tampilan tab di aplikasi berubah,
perbarui juga fungsi `...Markup()` dan `tabHeight()` di `island-demo.js`.

## Logo dan aset

Logo Nobo (bentuk kaca, transparan): `assets/nobo-logo.png` (512 px) dan `assets/nobo-logo-96.webp` (logo di
navigasi). Ikon browser ada di `assets/icons/`. `assets/og-image.png` (1200x630) adalah gambar pratinjau saat
tautan dibagikan.

## Catatan merek

Nobo adalah proyek independen dan tidak berafiliasi dengan Apple. "Dynamic Island" adalah merek dagang
Apple Inc. Jangan memakai istilah itu sebagai nama produk atau judul situs.
