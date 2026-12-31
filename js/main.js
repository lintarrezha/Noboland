/* =====================================================
   main.js
   Logika umum situs: tautan dari config, bahasa EN/ID, menu mobile.
   Unduhan, checksum, performa, dan Customize ada di sini.
   ===================================================== */

(function () {
  "use strict";

  // Mengisi tautan dari config.js supaya cukup ubah di satu tempat
  function applyLinks() {
    var links = {
      "hero-download": NOBO_CONFIG.LATEST_RELEASE_URL,
      "hero-support": NOBO_CONFIG.SUPPORT_URL,
      "foot-issues": NOBO_CONFIG.ISSUES_URL,
      "foot-support": NOBO_CONFIG.SUPPORT_URL,
      "dl-support": NOBO_CONFIG.SUPPORT_URL,
    };
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el && links[id]) el.href = links[id];
    });
    // Tanpa alamat dukungan, tautannya disembunyikan
    var support = document.getElementById("foot-support");
    if (support && !NOBO_CONFIG.SUPPORT_URL) support.hidden = true;
    var dlSupport = document.getElementById("dl-support");
    if (dlSupport && !NOBO_CONFIG.SUPPORT_URL) dlSupport.parentElement.hidden = true;
  }

  // Tombol EN / ID
  function setupLanguage() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.dataset.lang);
      });
    });
    applyLanguage(detectInitialLanguage());
  }

  // Menu mobile (tombol hamburger)
  function setupMenu() {
    var button = document.getElementById("menu-btn");
    var links = document.getElementById("nav-links");
    if (!button || !links) return;

    function setOpen(open) {
      links.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
    }

    button.addEventListener("click", function () {
      setOpen(!links.classList.contains("is-open"));
    });
    // Tutup menu setelah salah satu tautan diklik
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // ---------- Unduhan: rilis terbaru dari GitHub API ----------
  var release = null;          // {version, size, date, url} kalau rilis ada
  var releaseState = "soon";   // loading | ready | soon | error

  function byId(id) { return document.getElementById(id); }

  function formatSize(bytes) {
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(document.documentElement.lang || "en", {
        year: "numeric", month: "long", day: "numeric",
      });
    } catch (e) { return "-"; }
  }

  function setDl(name, text) {
    var el = document.querySelector('[data-dl="' + name + '"]');
    if (el) el.textContent = text || "\u2013";
  }

  // Menampilkan status, tombol, versi, ukuran, dan tanggal
  function renderDownload() {
    var button = byId("dl-button");
    var status = byId("dl-status");
    if (!button || !status) return; // halaman tanpa bagian unduhan

    // Tombol selalu berfungsi: ke installer langsung kalau ada, selain itu ke halaman rilis
    button.href = release && release.url ? release.url : NOBO_CONFIG.RELEASES_URL;

    var keys = {
      loading: "dl.status.loading", ready: "dl.status.ready",
      soon: "dl.status.soon", error: "dl.status.error",
    };
    status.dataset.i18n = keys[releaseState];
    status.textContent = t(keys[releaseState]);

    setDl("version", release && release.version);
    setDl("size", release && release.size ? formatSize(release.size) : "");
    setDl("date", release && release.date ? formatDate(release.date) : "");
  }

  function loadRelease() {
    if (!byId("dl-button")) return;
    if (!window.fetch) { releaseState = "error"; renderDownload(); return; }

    releaseState = "loading";
    renderDownload();

    var url = "https://api.github.com/repos/" + NOBO_CONFIG.GITHUB_OWNER + "/" +
      NOBO_CONFIG.GITHUB_REPO + "/releases/latest";
    var controller = "AbortController" in window ? new AbortController() : null;
    var timeout = setTimeout(function () { if (controller) controller.abort(); }, 8000);

    fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller ? controller.signal : undefined,
    })
      .then(function (res) {
        if (res.status === 404) return null; // belum ada rilis
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data) { releaseState = "soon"; return; }
        var assets = data.assets || [];
        var installer = assets.filter(function (a) {
          return a.name === NOBO_CONFIG.INSTALLER_FILE_NAME;
        })[0];
        // SHA-256 diambil dari GitHub supaya selalu cocok dengan file rilis terbaru:
        // pertama dari digest aset ("sha256:..."), lalu dari catatan rilis (teks 64 karakter heksadesimal)
        var sha = "";
        var digest = installer && installer.digest ? String(installer.digest) : "";
        if (/^sha256:[a-f0-9]{64}$/i.test(digest)) sha = digest.slice(7);
        if (!sha && data.body) {
          var found = String(data.body).match(/\b[a-f0-9]{64}\b/i);
          if (found) sha = found[0];
        }
        release = {
          version: data.tag_name,
          size: installer ? installer.size : null,
          date: data.published_at,
          url: installer ? installer.browser_download_url : data.html_url,
          sha: sha.toUpperCase(),
        };
        releaseState = "ready";
      })
      .catch(function () { releaseState = "error"; })
      .then(function () {
        clearTimeout(timeout);
        renderDownload();
        renderReleasePill();
        renderTrust();
        renderPerf();
      });
  }

  // ---------- Checksum SHA-256 dan VirusTotal ----------
  var copyBound = false;

  function renderReleasePill() {
    var pill = byId("release-pill");
    if (!pill || !release || !release.version) return; // tanpa data rilis, pil tetap tersembunyi
    pill.querySelector("b").textContent = "Nobo " + String(release.version).replace(/^v/i, "");
    pill.href = NOBO_CONFIG.LATEST_RELEASE_URL;
    pill.hidden = false;
  }

  function renderTrust() {
    var shaEl = byId("sha-value");
    var copyBtn = byId("sha-copy");
    if (!shaEl) return;

    var cmd = byId("hash-cmd");
    if (cmd) cmd.textContent = "Get-FileHash .\\" + NOBO_CONFIG.INSTALLER_FILE_NAME + " -Algorithm SHA256";

    // Utamakan nilai dari rilis terbaru; config.js hanya cadangan
    var sha = (release && release.sha) || NOBO_CONFIG.SHA256;
    if (sha) {
      shaEl.removeAttribute("data-i18n");
      shaEl.textContent = sha;
      copyBtn.hidden = false;
      if (!copyBound) {
        copyBound = true;
        copyBtn.addEventListener("click", function () {
          var value = shaEl.textContent;
          try {
            navigator.clipboard.writeText(value).then(function () {
              copyBtn.textContent = t("dl.sha.copied");
              setTimeout(function () { copyBtn.textContent = t("dl.sha.copy"); }, 1500);
            });
          } catch (e) { /* clipboard tidak tersedia, abaikan */ }
        });
      }
    }

    // Kartu VirusTotal hanya tampil bila alamat hasil pemindaian sudah diisi
    var vtCard = byId("vt-card");
    if (vtCard) vtCard.hidden = !NOBO_CONFIG.VIRUSTOTAL_URL;
    if (NOBO_CONFIG.VIRUSTOTAL_URL) {
      byId("vt-pending").hidden = true;
      var link = byId("vt-link");
      link.href = NOBO_CONFIG.VIRUSTOTAL_URL;
      link.hidden = false;
    }
  }

  // ---------- Angka performa (dari config.js atau GitHub Releases) ----------
  function renderPerf() {
    var perf = NOBO_CONFIG.PERF || {};
    document.querySelectorAll("[data-perf]").forEach(function (el) {
      var value = perf[el.dataset.perf];
      if (el.dataset.perf === "installerSize" && release && release.size) value = formatSize(release.size);
      if (value) {
        el.removeAttribute("data-i18n");
        el.textContent = value;
      } else {
        el.dataset.i18n = "light.pending"; // belum ada angka asli: tampil "Measuring soon"
        el.textContent = t("light.pending");
      }
    });
  }

  // ---------- Customize: bentuk dan ukuran ----------
  function setupCustomize() {
    var mini = byId("mini-island");
    var range = byId("scale-range");
    if (!mini || !range) return;

    var shape = "dynamic";
    var scales = { dynamic: 100, notch: 100 }; // tiap bentuk punya ukuran sendiri, seperti di aplikasi

    function render() {
      mini.dataset.shape = shape;
      mini.style.setProperty("--scale", String(scales[shape] / 100));
      range.value = scales[shape];
      byId("scale-out").textContent = scales[shape] + "%";

      document.querySelectorAll("[data-shape]").forEach(function (btn) {
        if (btn.tagName === "BUTTON") btn.setAttribute("aria-pressed", String(btn.dataset.shape === shape));
      });
      var desc = byId("shape-desc");
      desc.dataset.i18n = "cust." + shape + ".d";
      desc.textContent = t("cust." + shape + ".d");

      // Demo di hero ikut berubah
      if (window.NoboDemo) {
        window.NoboDemo.setShape(shape);
        window.NoboDemo.setScale(scales[shape]);
      }
    }

    document.querySelectorAll("button[data-shape]").forEach(function (btn) {
      btn.addEventListener("click", function () { shape = btn.dataset.shape; render(); });
    });
    range.addEventListener("input", function () {
      scales[shape] = Number(range.value);
      render();
    });
  }

  // Kartu fitur: pasang ikon dan tombol "Try it in the demo"
  function setupFeatureCards() {
    document.querySelectorAll("[data-icon]").forEach(function (el) {
      if (window.NoboDemo) el.innerHTML = window.NoboDemo.icon(el.dataset.icon, 22);
    });
    document.querySelectorAll("[data-try]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.NoboDemo) window.NoboDemo.showTab(btn.dataset.try);
      });
    });
  }

  // Dipakai i18n.js saat bahasa berganti, supaya teks dinamis ikut diterjemahkan
  window.NoboSite = {
    onLanguage: function () {
      renderDownload();
      renderPerf();
    },
  };

  applyLinks();
  setupFeatureCards();
  setupCustomize();
  renderTrust();
  setupLanguage();
  loadRelease();
  setupMenu();
})();

// Elemen muncul halus saat digulir (dilewati bila pengguna mengurangi gerak)
(function () {
  if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section h2, .feature, .stat, .pv-grid > div, .dl-card").forEach(function (el) {
    el.classList.add("rv"); io.observe(el);
  });
})();