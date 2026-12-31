/* =====================================================
   i18n.js
   Kamus teks English (EN) dan Indonesia (ID).
   Cara kerja:
   - Elemen HTML diberi atribut data-i18n="kunci" (teks biasa)
     atau data-i18n-aria="kunci" (untuk aria-label).
   - Teks bawaan di HTML adalah English, jadi isi tetap ada
     (dan terbaca mesin pencari) walau JavaScript mati.
   - Halaman privasi memakai dua blok isi terpisah (.only-en dan .only-id),
     lihat privacy.html.
   ===================================================== */

const NOBO_I18N = {
  "en": {
    "meta.title": "Nobo: a floating island for your Windows desktop",
    "meta.desc": "Nobo turns the top edge of Windows 10 and 11 into a small island for music, timers, tasks, files and quick settings. Free and open source.",
    "a11y.skip": "Skip to content",
    "nav.menu": "Menu",
    "nav.features": "Features",
    "nav.lightweight": "Lightweight",
    "nav.customize": "Customize",
    "nav.download": "Download",
    "nav.faq": "FAQ",
    "nav.github": "GitHub",
    "hero.title": "A quiet island",
    "hero.title2": "at the top of your screen.",
    "hero.release": "Latest release:",
    "hint.open": "Hover the island to open it",
    "hint.music": "Skip songs without switching windows",
    "hint.timer": "Start a timer in one click",
    "hint.shelf": "Park a file, drag it out later",
    "hero.sub": "Nobo turns the top edge of Windows 10 and 11 into a small island for music, timers, tasks, files and quick settings. Hover to open it, move away to close it.",
    "hero.download": "Download for Windows",
    "hero.github": "View on GitHub",
    "hero.note": "Free and open source. Windows 10 (version 2004 or newer) and Windows 11, 64-bit.",
    "demo.label": "Interactive Nobo demo",
    "demo.hint": "Hover the island to open it. On a touch screen, tap it.",
    "feat.title": "Everything in one small island.",
    "feat.sub": "Eight tabs, each one focused on a single job.",
    "feat.try": "Try it in the demo",
    "feat.home.t": "Clock and battery, at a glance",
    "feat.home.d": "A clock on the left, a battery ring with the percentage on the right. Green at 50% or more, yellow from 30 to 49%, red below 30%.",
    "feat.music.t": "Control what is playing",
    "feat.music.d": "Play, pause and skip for whatever Windows shows as playing, like a music app or a video in your browser. See the cover art, title and artist. Synced lyrics from LRCLIB are optional and off by default.",
    "feat.mixer.t": "Volume for each app",
    "feat.mixer.d": "Turn one app down without touching the rest.",
    "feat.timer.t": "Timer, stopwatch, Pomodoro",
    "feat.timer.d": "Three modes with a progress ring, plus a count of your sessions for the day.",
    "feat.todo.t": "Tasks within reach",
    "feat.todo.d": "Keep a short to-do list inside the island and check things off as you go.",
    "feat.shelf.t": "Shelf and clipboard",
    "feat.shelf.d": "Drop files on the shelf to park them for a moment, then drag them out when you need them. Nobo copies files and never moves them. Clipboard history is optional and lives only in memory.",
    "feat.capture.t": "Screenshots and screen recording",
    "feat.capture.d": "Capture an area, a window or the full screen. Record the screen to MP4 with system audio and an optional microphone. A notification shows a thumbnail.",
    "feat.control.t": "Quick controls",
    "feat.control.d": "Wi-Fi, Bluetooth, dark mode, mute, night light, battery saver, color picker and lock, plus volume and brightness sliders.",
    "foot.privacy": "Privacy",
    "foot.license": "License",
    "foot.support": "Support",
    "foot.bugs": "Report a bug",
    "foot.github": "GitHub",
    "foot.note": "Nobo is an independent project and is not affiliated with or endorsed by Apple. “Dynamic Island” is a trademark of Apple Inc.",
    "light.title": "Light on purpose.",
    "light.sub": "Nobo is a native Windows app built with C#, .NET 10 and WPF, not a web engine.",
    "light.cpu": "Idle CPU",
    "light.ram": "Memory",
    "light.size": "Installer size",
    "light.pending": "Measuring soon",
    "light.note": "Measured on the developer’s PC (Windows 11, Task Manager, idle). Memory is the private working set. Your numbers will vary.",
    "light.privacy.t": "Privacy",
    "light.privacy.d": "Everything stays on your PC. The internet is used only when you turn on lyrics or press Check for updates. The privacy page lists exactly what each feature reads.",
    "light.privacy.link": "Open the privacy page",
    "cust.title": "Make it yours.",
    "cust.sub": "Pick a shape and a size and watch the island change, here and in the demo above.",
    "cust.preview": "Shape and size preview",
    "cust.shape": "Shape",
    "cust.dynamic.d": "A floating capsule near the top of the screen.",
    "cust.notch.d": "Attached to the top edge of the screen.",
    "cust.scale": "Size",
    "cust.scale.d": "From 80 to 115%. Each shape remembers its own size.",
    "cust.n1.t": "Live preview",
    "cust.n1.d": "Settings shows your changes as you make them.",
    "cust.n2.t": "Hide from screenshots",
    "cust.n2.d": "An option keeps the island out of your screenshots.",
    "cust.n3.t": "Quit from the tray",
    "cust.n3.d": "Use the tray icon to exit Nobo.",
    "dl.title": "Download Nobo",
    "dl.button": "Download installer",
    "dl.status.loading": "Checking the latest release...",
    "dl.status.ready": "Latest release",
    "dl.status.soon": "No release was found yet, so this button opens the releases page.",
    "dl.status.error": "Could not load the release details. The button still opens the releases page.",
    "dl.version": "Version",
    "dl.size": "Size",
    "dl.date": "Released",
    "dl.req": "Requires",
    "dl.req.v": "Windows 10 (2004 or newer) or Windows 11, 64-bit",
    "dl.only": "Download Nobo only from this page or the official GitHub Releases page. Do not trust copies from other sites.",
    "dl.sha.title": "SHA-256 checksum",
    "dl.sha.pending": "The checksum appears here when the release details load.",
    "dl.sha.copy": "Copy",
    "dl.sha.copied": "Copied",
    "dl.sha.how": "To check your download, open PowerShell in the download folder, run this command, and compare the result with the checksum above.",
    "dl.vt.title": "VirusTotal",
    "dl.vt.pending": "The scan result is not available yet.",
    "dl.vt.link": "View the scan on VirusTotal",
    "dl.warn.title": "If Windows shows a warning",
    "dl.warn.intro": "The installer is not code-signed yet, so Windows and your browser may warn about it. If the checksum matches and you downloaded the file from here, you can continue with the steps below.",
    "dl.warn.b.t": "In your browser (Edge or Chrome)",
    "dl.warn.b.1": "If the download says the file isn’t commonly downloaded, open the downloads list.",
    "dl.warn.b.2": "Open the menu (three dots) next to the file and choose Keep.",
    "dl.warn.b.3": "If you see Show more, select it, then choose Keep anyway.",
    "dl.warn.s.t": "In Windows SmartScreen",
    "dl.warn.s.1": "When you see “Windows protected your PC”, select More info.",
    "dl.warn.s.2": "Check that the file name matches the installer you downloaded.",
    "dl.warn.s.3": "Select Run anyway to start the installer.",
    "dl.un.t": "Uninstall",
    "dl.un.d": "Open Settings, go to Apps, find Nobo in the list and choose Uninstall. The uninstaller asks whether to delete your Nobo settings and data, and keeps them unless you say yes.",
    "faq.title": "Questions",
    "faq.free.q": "Is Nobo free?",
    "faq.free.a": "Yes. Nobo is free and open source under the MIT License. If you like it, you can support the developer, but nothing is locked behind a payment.",
    "faq.win.q": "Which versions of Windows does it support?",
    "faq.win.a": "Windows 10 (version 2004 or newer) and Windows 11, 64-bit. Nobo is mainly developed and tested on Windows 11, so Windows 10 has seen less testing.",
    "faq.lyrics.q": "Where do the lyrics come from?",
    "faq.lyrics.a": "Synced lyrics come from LRCLIB. They are optional and off by default. While lyrics are on, the title, artist, album and length of the song are sent to lrclib.net. Lyrics that were found are cached on your PC, limited to 300 files or 20 MB.",
    "faq.net.q": "Does it need the internet?",
    "faq.net.a": "Not for everyday use. The internet is used only when you turn on lyrics, and when you press Check for updates in Settings. Nobo never checks for updates by itself.",
    "faq.data.q": "Does Nobo collect my data?",
    "faq.data.a": "No. There are no accounts, analytics or ads. Your settings, tasks and shelf stay on your PC. Nobo never records what you type and never reads your notifications. The privacy page has the details for each feature.",
    "faq.light.q": "Is it really lightweight?",
    "faq.light.a": "Nobo is a native app built with C#, .NET 10 and WPF, not a web engine. On the developer’s PC it idles at about 0% CPU. Task Manager showed about 45 MB of memory right after start and about 20 MB after a minute idle (private working set). Your numbers will vary.",
    "pv.title": "Your data stays yours.",
    "dl.support": "Nobo is free. If it helps you,",
    "dl.support.link": "support the developer",
    "pv.local.t": "Stays on your PC",
    "pv.local.d": "Your settings, tasks and Shelf list are stored in your own user folder.",
    "pv.account.t": "No account",
    "pv.account.d": "No sign-up, analytics, ads or tracking.",
    "pv.net.t": "Internet in two cases",
    "pv.net.d": "When you turn on lyrics, and when you press Check for updates.",
    "faq.av.q": "Windows or my antivirus flags the installer. What now?",
    "faq.av.a": "The installer is not code-signed yet, and new apps are sometimes flagged. Check that the SHA-256 checksum matches, and download only from this page or GitHub Releases. You can also upload the file to VirusTotal yourself. If something still looks wrong, report it on GitHub Issues.",
    "faq.update.q": "How do I update?",
    "faq.update.a": "Open Settings > General and press Check for updates to see if a newer version exists. To update, download the latest installer from this page and run it over the old one. Your settings are kept.",
    "faq.quit.q": "How do I quit Nobo or stop it from starting with Windows?",
    "faq.quit.a": "Quit from the tray icon (right-click it and choose Exit). Nobo starts with Windows only if you turn that on, either in the installer or in Settings > General. You can turn it off there at any time.",
    "priv.meta.title": "Privacy | Nobo",
    "priv.meta.desc": "What Nobo reads, stores and sends. Everything stays on your PC.",
    "priv.title": "Privacy",
    "priv.back": "Back to home"
  },
  "id": {
    "meta.title": "Nobo: pulau mengambang untuk desktop Windows",
    "meta.desc": "Nobo mengubah tepi atas Windows 10 dan 11 jadi pulau mungil untuk musik, timer, tugas, file, dan pengaturan cepat. Gratis dan open source.",
    "a11y.skip": "Lewati ke konten",
    "nav.menu": "Menu",
    "nav.features": "Fitur",
    "nav.lightweight": "Ringan",
    "nav.customize": "Kustomisasi",
    "nav.download": "Unduh",
    "nav.faq": "FAQ",
    "nav.github": "GitHub",
    "hero.title": "Pulau kecil yang tenang",
    "hero.title2": "di atas layarmu.",
    "hero.release": "Rilis terbaru:",
    "hint.open": "Arahkan kursor untuk membuka",
    "hint.music": "Ganti lagu tanpa pindah jendela",
    "hint.timer": "Mulai timer dengan satu klik",
    "hint.shelf": "Titipkan file, seret keluar nanti",
    "hero.sub": "Nobo mengubah tepi atas Windows 10 dan 11 jadi pulau mungil untuk musik, timer, tugas, file, dan pengaturan cepat. Arahkan kursor untuk membuka, jauhkan untuk menutup.",
    "hero.download": "Unduh untuk Windows",
    "hero.github": "Lihat di GitHub",
    "hero.note": "Gratis dan open source. Windows 10 (versi 2004 atau lebih baru) dan Windows 11, 64-bit.",
    "demo.label": "Demo interaktif Nobo",
    "demo.hint": "Arahkan kursor ke island untuk membuka. Di layar sentuh, cukup ketuk.",
    "feat.title": "Semua dalam satu pulau kecil.",
    "feat.sub": "Delapan tab, masing-masing fokus pada satu tugas.",
    "feat.try": "Coba di demo",
    "feat.home.t": "Jam dan baterai sekilas pandang",
    "feat.home.d": "Jam di kiri, cincin baterai dengan persentasenya di kanan. Hijau di 50% ke atas, kuning 30 sampai 49%, merah di bawah 30%.",
    "feat.music.t": "Kendalikan musik yang sedang main",
    "feat.music.d": "Putar, jeda, dan lewati apa pun yang tampil sebagai sedang diputar di Windows, seperti aplikasi musik atau video di browser. Cover art, judul, dan artis ikut tampil. Lirik tersinkron dari LRCLIB bersifat opsional dan mati secara bawaan.",
    "feat.mixer.t": "Volume per aplikasi",
    "feat.mixer.d": "Kecilkan satu aplikasi tanpa mengganggu yang lain.",
    "feat.timer.t": "Timer, stopwatch, Pomodoro",
    "feat.timer.d": "Tiga mode dengan cincin progres, plus hitungan sesi harianmu.",
    "feat.todo.t": "Tugas selalu dekat",
    "feat.todo.d": "Simpan daftar tugas singkat di island dan centang satu per satu.",
    "feat.shelf.t": "Shelf dan clipboard",
    "feat.shelf.d": "Taruh file di shelf untuk sementara, lalu seret keluar saat dibutuhkan. Nobo hanya menyalin file, tidak pernah memindahkannya. Riwayat clipboard opsional dan hanya disimpan di memori.",
    "feat.capture.t": "Screenshot dan rekam layar",
    "feat.capture.d": "Ambil gambar area, jendela, atau layar penuh. Rekam layar ke MP4 dengan audio sistem dan mikrofon opsional. Notifikasi menampilkan thumbnail.",
    "feat.control.t": "Kontrol cepat",
    "feat.control.d": "Wi-Fi, Bluetooth, dark mode, mute, night light, battery saver, color picker, dan kunci, plus slider volume dan kecerahan.",
    "foot.privacy": "Privasi",
    "foot.license": "Lisensi",
    "foot.support": "Dukung",
    "foot.bugs": "Lapor bug",
    "foot.github": "GitHub",
    "foot.note": "Nobo adalah proyek independen dan tidak berafiliasi dengan atau didukung oleh Apple. “Dynamic Island” adalah merek dagang Apple Inc.",
    "light.title": "Ringan dengan sengaja.",
    "light.sub": "Nobo adalah aplikasi Windows native yang dibuat dengan C#, .NET 10, dan WPF, bukan web engine.",
    "light.cpu": "CPU saat idle",
    "light.ram": "Memori",
    "light.size": "Ukuran installer",
    "light.pending": "Segera diukur",
    "light.note": "Diukur di PC pengembang (Windows 11, Task Manager, kondisi idle). Memori adalah private working set. Angka di PC-mu bisa berbeda.",
    "light.privacy.t": "Privasi",
    "light.privacy.d": "Semuanya tetap di PC-mu. Internet hanya dipakai saat kamu menyalakan lirik atau menekan Check for updates. Halaman privasi menjelaskan persis apa yang dibaca tiap fitur.",
    "light.privacy.link": "Buka halaman privasi",
    "cust.title": "Atur sesukamu.",
    "cust.sub": "Pilih bentuk dan ukuran, lalu lihat island berubah di sini dan di demo atas.",
    "cust.preview": "Pratinjau bentuk dan ukuran",
    "cust.shape": "Bentuk",
    "cust.dynamic.d": "Kapsul melayang di dekat tepi atas layar.",
    "cust.notch.d": "Menempel di tepi atas layar.",
    "cust.scale": "Ukuran",
    "cust.scale.d": "Dari 80 sampai 115%. Tiap bentuk punya ukurannya sendiri.",
    "cust.n1.t": "Pratinjau langsung",
    "cust.n1.d": "Pengaturan menampilkan perubahanmu saat itu juga.",
    "cust.n2.t": "Sembunyi dari screenshot",
    "cust.n2.d": "Ada opsi supaya island tidak ikut terambil di screenshot.",
    "cust.n3.t": "Keluar lewat tray",
    "cust.n3.d": "Keluar dari Nobo lewat ikon di tray.",
    "dl.title": "Unduh Nobo",
    "dl.button": "Unduh installer",
    "dl.status.loading": "Memeriksa rilis terbaru...",
    "dl.status.ready": "Rilis terbaru",
    "dl.status.soon": "Belum ada rilis yang ditemukan, jadi tombol ini membuka halaman rilis.",
    "dl.status.error": "Detail rilis tidak bisa dimuat. Tombol tetap membuka halaman rilis.",
    "dl.version": "Versi",
    "dl.size": "Ukuran",
    "dl.date": "Tanggal rilis",
    "dl.req": "Persyaratan",
    "dl.req.v": "Windows 10 (2004 atau lebih baru) atau Windows 11, 64-bit",
    "dl.only": "Unduh Nobo hanya dari halaman ini atau halaman GitHub Releases resmi. Jangan percaya salinan dari situs lain.",
    "dl.sha.title": "Checksum SHA-256",
    "dl.sha.pending": "Checksum akan muncul di sini setelah detail rilis dimuat.",
    "dl.sha.copy": "Salin",
    "dl.sha.copied": "Tersalin",
    "dl.sha.how": "Untuk memeriksa unduhanmu, buka PowerShell di folder unduhan, jalankan perintah ini, lalu bandingkan hasilnya dengan checksum di atas.",
    "dl.vt.title": "VirusTotal",
    "dl.vt.pending": "Hasil pemindaian belum tersedia.",
    "dl.vt.link": "Lihat hasil pemindaian di VirusTotal",
    "dl.warn.title": "Kalau Windows menampilkan peringatan",
    "dl.warn.intro": "Installer belum ditandatangani (code-signed), jadi Windows dan browser bisa memberi peringatan. Kalau checksum cocok dan kamu mengunduhnya dari sini, kamu bisa lanjut dengan langkah di bawah.",
    "dl.warn.b.t": "Di browser (Edge atau Chrome)",
    "dl.warn.b.1": "Kalau unduhan diberi tanda tidak umum diunduh (isn’t commonly downloaded), buka daftar unduhan.",
    "dl.warn.b.2": "Buka menu (tiga titik) di samping file, lalu pilih Keep.",
    "dl.warn.b.3": "Kalau muncul Show more, pilih itu, lalu pilih Keep anyway.",
    "dl.warn.s.t": "Di Windows SmartScreen",
    "dl.warn.s.1": "Saat muncul “Windows protected your PC” (atau “Windows melindungi PC Anda”), pilih More info (Info selengkapnya).",
    "dl.warn.s.2": "Pastikan nama file sama dengan installer yang kamu unduh.",
    "dl.warn.s.3": "Pilih Run anyway (Tetap jalankan) untuk memulai installer.",
    "dl.un.t": "Copot pemasangan",
    "dl.un.d": "Buka Settings, masuk ke Apps, cari Nobo di daftar, lalu pilih Uninstall. Uninstaller menanyakan apakah pengaturan dan data Nobo ikut dihapus, dan menyimpannya kecuali kamu menjawab ya.",
    "faq.title": "Pertanyaan",
    "faq.free.q": "Apakah Nobo gratis?",
    "faq.free.a": "Ya. Nobo gratis dan open source dengan Lisensi MIT. Kalau kamu suka, kamu bisa mendukung pengembangnya, tetapi tidak ada fitur yang dikunci di balik pembayaran.",
    "faq.win.q": "Versi Windows apa yang didukung?",
    "faq.win.a": "Windows 10 (versi 2004 atau lebih baru) dan Windows 11, 64-bit. Nobo terutama dikembangkan dan diuji di Windows 11, jadi Windows 10 belum seluas itu diuji.",
    "faq.lyrics.q": "Lirik berasal dari mana?",
    "faq.lyrics.a": "Lirik tersinkron berasal dari LRCLIB. Fitur ini opsional dan mati secara bawaan. Selama lirik menyala, judul, artis, album, dan durasi lagu dikirim ke lrclib.net. Lirik yang ditemukan disimpan sementara (cache) di PC-mu, dibatasi 300 file atau 20 MB.",
    "faq.net.q": "Apakah butuh internet?",
    "faq.net.a": "Tidak untuk pemakaian sehari-hari. Internet hanya dipakai saat kamu menyalakan lirik, dan saat kamu menekan Check for updates di Settings. Nobo tidak pernah memeriksa pembaruan sendiri.",
    "faq.data.q": "Apakah Nobo mengumpulkan data saya?",
    "faq.data.a": "Tidak. Tidak ada akun, analitik, atau iklan. Pengaturan, tugas, dan shelf tetap di PC-mu. Nobo tidak pernah merekam apa yang kamu ketik dan tidak membaca notifikasimu. Halaman privasi menjelaskan tiap fitur secara rinci.",
    "faq.light.q": "Apakah benar-benar ringan?",
    "faq.light.a": "Nobo adalah aplikasi native yang dibuat dengan C#, .NET 10, dan WPF, bukan web engine. Di PC pengembang, CPU saat idle sekitar 0%. Task Manager menunjukkan memori sekitar 45 MB sesaat setelah dibuka dan sekitar 20 MB setelah satu menit idle (private working set). Angka di PC-mu bisa berbeda.",
    "pv.title": "Datamu tetap milikmu.",
    "dl.support": "Nobo gratis. Kalau membantu,",
    "dl.support.link": "dukung pengembangnya",
    "pv.local.t": "Tetap di PC-mu",
    "pv.local.d": "Pengaturan, tugas, dan daftar Shelf disimpan di folder penggunamu sendiri.",
    "pv.account.t": "Tanpa akun",
    "pv.account.d": "Tanpa daftar, analitik, iklan, atau pelacakan.",
    "pv.net.t": "Internet dalam dua kasus",
    "pv.net.d": "Saat kamu menyalakan lirik, dan saat menekan Check for updates.",
    "faq.av.q": "Windows atau antivirus menandai installer. Bagaimana?",
    "faq.av.a": "Installer belum ditandatangani (code-signed), dan aplikasi baru kadang ditandai. Pastikan checksum SHA-256 cocok, dan unduh hanya dari halaman ini atau GitHub Releases. Kamu juga bisa mengunggah file ke VirusTotal sendiri. Kalau masih terlihat janggal, laporkan lewat GitHub Issues.",
    "faq.update.q": "Bagaimana cara memperbarui?",
    "faq.update.a": "Buka Settings > General lalu tekan Check for updates untuk melihat ada versi baru atau tidak. Untuk memperbarui, unduh installer terbaru dari halaman ini dan jalankan di atas versi lama. Pengaturanmu tetap tersimpan.",
    "faq.quit.q": "Bagaimana cara keluar dari Nobo atau mematikan autostart?",
    "faq.quit.a": "Keluar lewat ikon di tray (klik kanan, lalu pilih Exit). Nobo hanya berjalan bersama Windows kalau kamu menyalakannya, baik di installer maupun di Settings > General. Kamu bisa mematikannya di sana kapan saja.",
    "priv.meta.title": "Privasi | Nobo",
    "priv.meta.desc": "Apa yang dibaca, disimpan, dan dikirim Nobo. Semuanya tetap di PC-mu.",
    "priv.title": "Privasi",
    "priv.back": "Kembali ke beranda"
  }
};

const LANG_STORAGE_KEY = "nobo-lang";
let currentLang = "en";

// Mengambil satu teks dari kamus sesuai bahasa aktif (dipakai JS untuk teks dinamis)
function t(key) {
  const dict = NOBO_I18N[currentLang] || NOBO_I18N.en;
  return dict[key] || NOBO_I18N.en[key] || key;
}

// Menentukan bahasa awal: pilihan tersimpan > bahasa browser > English
function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch (e) {
    // localStorage bisa diblokir (mode privat), abaikan saja
  }
  const browserLang = (navigator.language || "en").toLowerCase();
  return browserLang.indexOf("id") === 0 ? "id" : "en";
}

// Menerapkan bahasa ke seluruh halaman
function applyLanguage(lang) {
  const dict = NOBO_I18N[lang] || NOBO_I18N.en;

  currentLang = lang;
  document.documentElement.lang = lang;

  // Halaman lain (mis. privacy) boleh memakai kunci judul sendiri lewat data-title-key
  const titleKey = document.body.dataset.titleKey || "meta.title";
  const descKey = document.body.dataset.descKey || "meta.desc";
  document.title = dict[titleKey];

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict[descKey]);

  // Teks biasa
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const text = dict[el.dataset.i18n];
    if (text) el.textContent = text;
  });

  // aria-label
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    const text = dict[el.dataset.i18nAria];
    if (text) el.setAttribute("aria-label", text);
  });

  // Tandai tombol EN/ID yang aktif
  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  // Demo island perlu memperbarui format tanggal sesuai bahasa
  if (window.NoboDemo) window.NoboDemo.refresh();
  // Bagian situs dengan teks dinamis (unduhan, angka performa) menyusun ulang teksnya
  if (window.NoboSite) window.NoboSite.onLanguage();
}

// Dipanggil saat tombol EN/ID diklik: terapkan lalu simpan pilihan
function setLanguage(lang) {
  applyLanguage(lang);
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {
    // abaikan
  }
}