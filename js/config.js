/* =====================================================
   config.js
   Semua nilai yang perlu diisi atau diubah ada di file ini.
   File lain hanya MEMBACA NOBO_CONFIG, jadi cukup edit di sini.
   ===================================================== */

const NOBO_CONFIG = {
  // Nama produk (dipakai di judul dan footer)
  APP_NAME: "Nobo",

  // Akun dan repo GitHub aplikasi
  GITHUB_OWNER: "lintarrezha",
  GITHUB_REPO: "Noboland", // repo publik berisi web dan installer, tanpa source aplikasi

  // Nama file installer di GitHub Releases (harus sama persis dengan aset rilis)
  INSTALLER_FILE_NAME: "NoboSetup.exe",

  // Alamat final situs, diakhiri "/". Dipakai untuk Open Graph (lihat index.html).
  SITE_URL: "https://lintarrezha.github.io/Noboland/",

  // Alamat dukungan developer (sama dengan AppInfo.DonationUrl di aplikasi). Kosongkan untuk menyembunyikan tautannya.
  SUPPORT_URL: "https://sociabuzz.com/lintarrezha/tribe",

  // Angka performa. Ukuran installer otomatis dari GitHub Releases.
  // Diukur di PC pengembang (Windows 11, build Release, Task Manager, kondisi idle).
  // TODO: ukur ulang dari installer rilis terbaru bila ada perubahan besar, lalu perbarui di sini.
  // Kosongkan ("") untuk menampilkan "Measuring soon".
  PERF: { idleCpu: "0%", ram: "About 20 MB", installerSize: "" },

  // SHA-256: normalnya DIAMBIL OTOMATIS dari GitHub (digest aset, atau catatan rilis).
  // Isi di sini hanya sebagai cadangan bila keduanya tidak ada.
  SHA256: "",

  // TODO: setelah installer diunggah ke VirusTotal, isi alamat laporannya. Kosong = kartunya disembunyikan.
  VIRUSTOTAL_URL: "",

  // Nilai contoh untuk demo island (hanya tampilan demo, bukan data asli)
  DEMO_BATTERY_PERCENT: 82,
};

// Alamat turunan, dibuat otomatis dari nilai di atas
NOBO_CONFIG.REPO_URL =
  "https://github.com/" + NOBO_CONFIG.GITHUB_OWNER + "/" + NOBO_CONFIG.GITHUB_REPO;
NOBO_CONFIG.RELEASES_URL = NOBO_CONFIG.REPO_URL + "/releases";
NOBO_CONFIG.LATEST_RELEASE_URL = NOBO_CONFIG.RELEASES_URL + "/latest";
NOBO_CONFIG.ISSUES_URL = NOBO_CONFIG.REPO_URL + "/issues";
NOBO_CONFIG.LICENSE_URL = NOBO_CONFIG.REPO_URL + "/blob/main/LICENSE";