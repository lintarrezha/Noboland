/* =====================================================
   island-demo.js
   Demo island interaktif di hero. Tata letak, ukuran, warna, dan teks meniru aplikasi Nobo
   (lebar 540, tinggi per tab seperti TabLayout.cs, isi tiap tab seperti file XAML-nya).
   Semua data di sini hanya contoh untuk tampilan demo.
   Hemat sumber daya: jam hanya berjalan saat demo terlihat (IntersectionObserver).
   ===================================================== */

(function () {
  "use strict";

  // ---------- Ukuran (angka dari TabLayout.cs di aplikasi) ----------
  var WIDTH = 540;
  var HEADER_PADDING = 74; // margin atas 10 + header 36 + jarak 10 + margin bawah 18

  var TABS = [
    { id: "home", label: "Home", title: "Home" },
    { id: "control", label: "Control", title: "Control" },
    { id: "music", label: "Music", title: "Music" },
    { id: "mixer", label: "Mixer", title: "Mixer" },
    { id: "timer", label: "Timer", title: "Timer" },
    { id: "todo", label: "Tasks", title: "Tasks" },
    { id: "shelf", label: "Shelf", title: "Shelf" },
    { id: "capture", label: "Capture", title: "Capture" },
  ];

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  // Tinggi total island per tab. Todo dan Mixer mengikuti jumlah isinya (sama seperti aplikasi).
  function tabHeight(id) {
    if (id === "home") return 212;
    if (id === "control") return 136 + HEADER_PADDING;
    if (id === "music") return 232;
    if (id === "mixer") return clamp(HEADER_PADDING + 52 + mixerApps.length * 50, 260, 290);
    if (id === "timer") return 220;
    if (id === "todo") return clamp(HEADER_PADDING + 72 + todos.length * 36, 212, 290);
    if (id === "shelf") return 280;
    return 212; // capture
  }

  // Ikon garis (SVG path). Semua dibuat sendiri, bukan salinan.
  var ICONS = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    control: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    mixer: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.500a7.500 7.500 0 0 1 0 11"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
    todo: '<path d="M4 12.500l5 5L20 7"/>',
    shelf: '<path d="M4 13l2.500-8h11L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 13h5a3 3 0 0 0 6 0h5"/>',
    capture: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"/>',
    wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="0.8"/>',
    bluetooth: '<path d="M7 7l10 10-5 4V3l5 4L7 17"/>',
    darkmode: '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>',
    nightlight: '<circle cx="12" cy="12" r="4.500"/><path d="M12 7.500a4.500 4.500 0 0 1 0 9z" fill="currentColor"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>',
    batterysaver: '<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3M10 10v5M7.5 12.5h5"/>',
    picker: '<path d="M14 5l5 5-9 9H5v-5zM12 7l5 5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    volume: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
    prev: '<path d="M7 6v12M19 6l-9 6 9 6z"/>',
    next: '<path d="M17 6v12M5 6l9 6-9 6z"/>',
    play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    reset: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>',
    area: '<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"/>',
    window: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9h18"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
    record: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    clip: '<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V4h6v1M9 11h6M9 15h4"/>',
  };

  function icon(name, size) {
    size = size || 20;
    return (
      '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS[name] + "</svg>"
    );
  }

  // ---------- Elemen halaman ----------
  var stage = document.getElementById("stage");
  var wrap = document.getElementById("island-wrap");
  var island = document.getElementById("island");
  var tabbar = document.getElementById("tabbar");
  var panels = document.getElementById("panels");
  var titleEl = document.getElementById("tab-title");
  var gear = document.getElementById("gear");
  if (!stage || !wrap || !island || !tabbar || !panels) return; // halaman tanpa demo

  var currentTab = "home";
  var closeTimer = null;
  var clockTimer = null;
  var hovering = false; // kursor mouse sedang di atas island

  // ---------- Data contoh (hanya untuk demo) ----------
  var mixerApps = [
    { name: "Music player", letter: "M", color: "#1f9d55", value: 100 },
  ];
  var todos = [
    { t: "Read a book", d: false },
    { t: "Write the year-end report", d: false },
  ];
  var shelfFiles = []; // kosong, sama seperti tampilan awal aplikasi
  var clips = [
    { pv: "https://example.com/nobo", tm: "2 min ago" },
    { pv: "Meeting at 3 PM, room 4", tm: "9 min ago" },
    { pv: "Remember to send the invoice before Friday", tm: "1 hr ago" },
  ];
  var clipOn = false;
  var shelfView = "file";

  // ---------- Baterai ----------
  function batteryClass(percent) {
    if (percent >= 50) return "lv-high"; // sama dengan aplikasi: hijau di 50% ke atas
    if (percent >= 30) return "lv-mid";
    return "lv-low";
  }

  function renderBattery() {
    var percent = NOBO_CONFIG.DEMO_BATTERY_PERCENT;
    document.querySelectorAll("[data-battery]").forEach(function (box) {
      box.classList.remove("lv-high", "lv-mid", "lv-low");
      box.classList.add(batteryClass(percent));
      var ring = box.querySelector(".ring-fg");
      if (ring) ring.setAttribute("stroke-dashoffset", String(100 - percent));
      var text = box.querySelector("[data-battery-text]");
      if (text) text.textContent = percent + "%";
    });
  }

  // ---------- Jam, tanggal, sapaan ----------
  function greeting(hour) {
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 17) return "Good afternoon";
    if (hour >= 17 && hour < 21) return "Good evening";
    return "Good night";
  }

  function updateClock() {
    var now = new Date();
    var lang = document.documentElement.lang || "en";
    // Sama dengan aplikasi: jam "HH:mm" (24 jam) dan tanggal "dddd, d MMMM"
    var time = twoDigits(now.getHours()) + ":" + twoDigits(now.getMinutes());
    var date =
      now.toLocaleDateString(lang, { weekday: "long" }) + ", " +
      now.getDate() + " " + now.toLocaleDateString(lang, { month: "long" });
    document.querySelectorAll("[data-clock]").forEach(function (el) { el.textContent = time; });
    document.querySelectorAll("[data-date]").forEach(function (el) { el.textContent = date; });
    document.querySelectorAll("[data-greet]").forEach(function (el) { el.textContent = greeting(now.getHours()); });
  }

  function startClock() {
    if (clockTimer) return;
    updateClock();
    clockTimer = setInterval(updateClock, 1000);
  }

  function stopClock() {
    clearInterval(clockTimer);
    clockTimer = null;
  }

  // ---------- Bagian markup kecil ----------
  function ringMarkup() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="ring-bg" cx="12" cy="12" r="9" pathLength="100"/>' +
      '<circle class="ring-fg" cx="12" cy="12" r="9" pathLength="100" stroke-dasharray="100" stroke-dashoffset="18" transform="rotate(-90 12 12)"/></svg>'
    );
  }

  // Segmented: track gelap dengan indikator putih yang meluncur
  function segMarkup(name, items, selected) {
    var html = '<div class="segc" data-seg="' + name + '" style="--n:' + items.length + ";--i:" + selected + '" role="group">' + '<span class="ind" aria-hidden="true"></span>';
    items.forEach(function (it, i) {
      html += '<button type="button" data-val="' + it.val + '" aria-pressed="' + (i === selected) + '">' + it.label + "</button>";
    });
    return html + "</div>";
  }

  function pctText(v) { return Math.round(v) + "%"; }

  // ----- Home -----
  function homeMarkup() {
    return (
      '<div class="home"><div>' +
      '<div class="home-greet" data-greet></div><div class="home-time" data-clock></div><div class="home-date" data-date></div>' +
      '<div class="home-batt"><span class="batt" data-battery>' + ringMarkup() + '<span data-battery-text></span></span>' +
      "<span>&middot; On battery</span></div></div>" +
      '<div class="quick">' +
      '<button type="button" class="qcard" data-action="shot"><span class="qicon">' + icon("capture", 16) + '</span><span class="qtxt"><b>Screenshot</b><small>Ctrl + Alt + S</small></span></button>' +
      '<button type="button" class="qcard" data-action="focus"><span class="qicon">' + icon("timer", 16) + '</span><span class="qtxt"><b>Focus</b><small data-focus-sub>Start 25 min</small></span></button>' +
      "</div></div>"
    );
  }

  // ----- Control -----
  function wideTile(iconName, title, sub, on, ic) {
    return (
      '<button type="button" class="ctile ctile-wide glass" aria-pressed="' + on + '" style="--ic:' + ic + '" data-sub-on="' + sub[0] + '" data-sub-off="' + sub[1] + '">' +
      icon(iconName, 24) + '<span class="ct"><b>' + title + "</b><small data-status>" + (on ? sub[0] : sub[1]) + "</small></span></button>"
    );
  }

  function iconTile(iconName, title, on, ic, extraClass, pressable) {
    var pressed = pressable === false ? "" : ' aria-pressed="' + on + '"';
    var inner = extraClass === "ctile-mute"
      ? '<span class="i-on">' + icon("volume", 22) + '</span><span class="i-off">' + icon("mute", 22) + "</span>"
      : icon(iconName, 22);
    return '<button type="button" class="ctile glass ' + (extraClass || "") + '"' + pressed + ' style="--ic:' + (ic || "#1c1c1e") +
      '" aria-label="' + title + '" title="' + title + '">' + inner + "</button>";
  }

  function vCard(label, iconName, value, ic) {
    return (
      '<div class="vcard glass" role="slider" tabindex="0" aria-label="' + label + '" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" ' +
      'data-value="' + value + '" style="--ic:' + ic + '" title="' + label + '"><div class="fill"></div><span class="vtext"></span>' +
      '<span class="vicon">' + icon(iconName, 20) + "</span></div>"
    );
  }

  function controlMarkup() {
    return (
      '<div class="control"><div class="ctl-left"><div class="ctl-top">' +
      wideTile("wifi", "Wi-Fi", ["Connected", "Off"], true, "#0a84ff") +
      wideTile("bluetooth", "Bluetooth", ["On", "Off"], false, "#0a84ff") +
      '</div><div class="ctl-icons">' +
      iconTile("darkmode", "Dark mode", true, "#5e5ce6") +
      iconTile("mute", "Mute", false, "#ff453a", "ctile-mute") +
      iconTile("nightlight", "Night light", false, "#ff9f0a") +
      iconTile("batterysaver", "Battery saver", false, "#30d158") +
      iconTile("picker", "Color picker", false, "", "", false) +
      iconTile("lock", "Lock", false, "", "", false) +
      '</div></div><div class="ctl-right">' +
      vCard("Volume", "volume", 40, "#0a84ff") +
      vCard("Brightness", "sun", 80, "#ffd60a") +
      "</div></div>"
    );
  }

  // ----- Music (gaya Classic) -----
  function musicMarkup() {
    var bars = "";
    for (var i = 0; i < 6; i++) bars += "<i></i>";
    return (
      '<div class="music" data-playing="true"><div class="cover" aria-hidden="true">' + icon("music", 40) + "</div>" +
      '<div class="m-body"><div class="m-title"><b>Midnight Drive</b><span class="viz" aria-hidden="true">' + bars + "</span></div>" +
      '<div class="m-sub"><span>Demo Artist</span><span class="cap">&middot;</span><span class="cap">Demo player</span></div>' +
      '<div class="m-seek" aria-hidden="true"><div class="track"><span></span></div></div>' +
      '<div class="m-times"><span class="cap">1:24</span><span class="cap">-2:06</span></div>' +
      '<div class="m-ctl"><button type="button" class="round" aria-label="Previous">' + icon("prev", 18) + "</button>" +
      '<button type="button" class="round round-main" data-action="music-play" aria-pressed="true" aria-label="Play or pause">' +
      '<span class="i-play">' + icon("play", 18) + '</span><span class="i-pause">' + icon("pause", 18) + "</span></button>" +
      '<button type="button" class="round" aria-label="Next">' + icon("next", 18) + "</button>" +
      '<div class="volpill">' + icon("volume", 16) +
      '<div class="hs" role="slider" tabindex="0" aria-label="Volume" aria-valuemin="0" aria-valuemax="100" data-value="70"><div class="fill"></div><span class="thumb"></span></div></div>' +
      "</div></div></div>"
    );
  }

  // ----- Mixer -----
  function mixerMarkup() {
    var rows = mixerApps.map(function (a) {
      return (
        '<div class="mix-row"><span class="app-ic" style="background:' + a.color + '" aria-hidden="true">' + a.letter + "</span>" +
        '<span class="mix-name">' + a.name + "</span>" +
        '<div class="hs" role="slider" tabindex="0" aria-label="' + a.name + ' volume" aria-valuemin="0" aria-valuemax="100" data-value="' + a.value + '"><div class="fill"></div><span class="thumb"></span></div>' +
        '<span class="pct"></span></div>'
      );
    }).join("");
    return (
      '<div class="mixer"><div class="mix-master">' +
      '<button type="button" class="mute-btn" data-action="master-mute" aria-pressed="false" aria-label="Mute master volume" title="Mute">' +
      '<span class="i-on">' + icon("volume", 18) + '</span><span class="i-off">' + icon("mute", 18) + "</span></button>" +
      '<div class="mid"><span class="cap">Master volume</span>' +
      '<div class="hs" style="height:16px" role="slider" tabindex="0" aria-label="Master volume" aria-valuemin="0" aria-valuemax="100" data-value="40"><div class="fill"></div><span class="thumb"></span></div></div>' +
      '<span class="pct"></span></div>' + rows + "</div>"
    );
  }

  // ----- Timer -----
  function timerMarkup() {
    var dots = "";
    for (var i = 0; i < 8; i++) dots += "<i data-dot></i>";
    return (
      '<div class="timer"><div class="tring" data-timer-ring>' +
      '<svg viewBox="0 0 128 128" aria-hidden="true"><circle class="t-bg" cx="64" cy="64" r="61.5"/>' +
      '<circle class="t-fg" cx="64" cy="64" r="61.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0" transform="rotate(-90 64 64)"/></svg>' +
      '<div class="t-txt"><span class="t-time" data-timer-time>05:00</span><span class="t-label" data-timer-label>Timer</span></div></div>' +
      '<div class="steps" data-steps><button type="button" data-action="timer-step" data-step="1" aria-label="Add one minute">' + icon("plus", 14) + "</button>" +
      '<button type="button" data-action="timer-step" data-step="-1" aria-label="Remove one minute">' + icon("minus", 14) + "</button></div>" +
      '<div class="t-side">' +
      segMarkup("timer", [{ val: "timer", label: "Timer" }, { val: "pomodoro", label: "Pomodoro" }, { val: "stopwatch", label: "Stopwatch" }], 0) +
      '<div class="t-btns"><button type="button" class="pbtn" data-action="timer-toggle" aria-pressed="false">' +
      '<span class="i-start">' + icon("play", 14) + '</span><span class="i-pause" hidden>' + icon("pause", 14) + '</span><span data-timer-toggle-label>Start</span></button>' +
      '<button type="button" class="rbtn" data-action="timer-reset" aria-label="Reset">' + icon("reset", 16) + "</button></div>" +
      '<div class="t-extra" data-presets>' +
      '<button type="button" class="chipb" data-action="preset" data-min="1">1 min</button>' +
      '<button type="button" class="chipb" data-action="preset" data-min="5">5 min</button>' +
      '<button type="button" class="chipb" data-action="preset" data-min="10">10 min</button></div>' +
      '<div class="t-extra" data-sessions hidden><span class="cap">Sessions today</span><span class="dots">' + dots + "</span></div>" +
      "</div></div>"
    );
  }

  // ----- Tasks -----
  function todoMarkup() {
    return (
      '<div class="todo"><div class="todo-head"><b>TASKS</b><span class="right"><button type="button" class="chipb" data-action="todo-clear" hidden>Clear done</button><span data-todo-summary></span></span></div>' +
      '<div class="todo-list" data-todo-list></div>' +
      '<div class="todo-add"><input type="text" maxlength="200" placeholder="Add a task..." aria-label="New task" data-todo-input>' +
      '<button type="button" data-action="todo-add" aria-label="Add task">' + icon("plus", 18) + "</button></div></div>"
    );
  }

  function renderTodoList() {
    var list = panels.querySelector("[data-todo-list]");
    if (!list) return;
    if (!todos.length) {
      list.innerHTML = '<div class="empty">' + icon("todo", 28) + "<span>No tasks yet</span></div>";
    } else {
      list.innerHTML = todos.map(function (item, i) {
        return (
          '<label class="todo-item"><input type="checkbox" data-todo="' + i + '"' + (item.d ? " checked" : "") + ">" +
          '<span class="box" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l4.5 4.5L19 7"/></svg></span>' +
          '<span class="todo-text"></span></label>'
        );
      }).join("");
      list.querySelectorAll(".todo-text").forEach(function (el, i) { el.textContent = todos[i].t; }); // teks lewat textContent (aman)
    }
    renderTodoHead();
  }

  function renderTodoHead() {
    var done = todos.filter(function (x) { return x.d; }).length;
    var summary = panels.querySelector("[data-todo-summary]");
    var clear = panels.querySelector('[data-action="todo-clear"]');
    if (summary) summary.textContent = done + "/" + todos.length + " done";
    if (clear) clear.hidden = done === 0;
  }

  function addTodo() {
    var input = panels.querySelector("[data-todo-input]");
    var text = input.value.trim();
    if (!text || todos.length >= 20) return;
    todos.push({ t: text, d: false });
    input.value = "";
    renderTodoList();
    refreshHeight();
  }

  // ----- Shelf + Clipboard -----
  function shelfMarkup() {
    return (
      '<div class="shelf"><div class="shelf-head"><b>Shelf</b><span class="cap" data-shelf-summary></span>' +
      '<span class="right"><button type="button" class="chipb" data-action="shelf-clear">Clear all</button>' +
      segMarkup("shelf", [{ val: "file", label: "File" }, { val: "clipboard", label: "Clipboard" }], 0) +
      '</span></div><div class="shelf-view" data-shelf-body></div></div>'
    );
  }

  function renderShelf() {
    var body = panels.querySelector("[data-shelf-body]");
    var summary = panels.querySelector("[data-shelf-summary]");
    var clear = panels.querySelector('[data-action="shelf-clear"]');
    if (!body) return;
    var html = "";
    var count;
    if (shelfView === "file") {
      count = shelfFiles.length;
      html = count
        ? '<div class="tiles">' + shelfFiles.map(function (f) {
            return '<div class="stile"><span class="fi" style="background:' + f.color + '26;color:' + f.color + '"><b style="font-size:11px">' + f.ext + '</b></span><span class="nm">' + f.name + "</span></div>";
          }).join("") + "</div>"
        : '<div class="empty">' + icon("shelf", 28) + "<span>Drag files here to keep them temporarily</span></div>";
    } else if (!clipOn) {
      count = 0;
      html = '<div class="clip-off"><b>Clipboard history is off</b>' +
        "<p>Keep your last 20 copied texts here. They stay in memory only, nothing is saved to disk or sent anywhere. Copies marked private by password managers are skipped.</p>" +
        '<button type="button" class="chipb" data-action="clip-on">Turn on</button></div>';
    } else {
      count = clips.length;
      html = count
        ? '<div class="clips">' + clips.map(function (c) {
            return '<button type="button" class="clip"><span class="pv"></span><span class="tm">' + c.tm + "</span></button>";
          }).join("") + "</div>"
        : '<div class="empty">' + icon("clip", 28) + "<span>Copy some text and it will show up here</span></div>";
    }
    body.innerHTML = html;
    if (shelfView === "clipboard" && clipOn) {
      body.querySelectorAll(".clip .pv").forEach(function (el, i) { el.textContent = clips[i].pv; });
    }
    if (summary) summary.textContent = shelfView === "clipboard" && !clipOn ? "Off" : count + (count === 1 ? " item" : " items");
    if (clear) clear.hidden = count === 0;
    if (summary) summary.hidden = count === 0;
  }

  // ----- Capture -----
  function captureTile(iconName, label, action, extra) {
    return '<button type="button" class="tile ' + (extra || "") + '" data-action="' + action + '">' + icon(iconName, 26) + "<span>" + label + "</span></button>";
  }

  function captureMarkup() {
    return (
      '<div class="capture"><span class="cap-key" title="Ctrl + Alt + R starts a recording">Ctrl + Alt + S</span><div class="cap-row">' +
      captureTile("screen", "Full screen", "shot") + captureTile("area", "Area", "shot") + captureTile("window", "Window", "shot") +
      '<button type="button" class="tile tile-rec" data-action="rec-toggle" aria-pressed="false">' + icon("record", 26) + '<span data-rec-label>Record screen</span></button>' +
      "</div></div>"
    );
  }

  function panelContent(id) {
    if (id === "home") return homeMarkup();
    if (id === "control") return controlMarkup();
    if (id === "music") return musicMarkup();
    if (id === "mixer") return mixerMarkup();
    if (id === "timer") return timerMarkup();
    if (id === "todo") return todoMarkup();
    if (id === "shelf") return shelfMarkup();
    return captureMarkup();
  }

  // ---------- Membangun tab bar dan panel ----------
  function build() {
    tabbar.innerHTML = '<span class="tab-ind" aria-hidden="true"></span>' + TABS.map(function (t) {
      return (
        '<button type="button" class="tab" role="tab" id="tab-' + t.id + '" aria-controls="panel-' + t.id +
        '" aria-label="' + t.label + '" title="' + t.label + '" data-tab="' + t.id + '">' + icon(t.id, 18) + "</button>"
      );
    }).join("");

    panels.innerHTML = TABS.map(function (t) {
      return (
        '<div class="panel" role="tabpanel" id="panel-' + t.id + '" aria-labelledby="tab-' + t.id + '">' + panelContent(t.id) + "</div>"
      );
    }).join("");

    if (gear) gear.innerHTML = icon("gear", 17);
    panels.querySelectorAll(".vcard, .hs").forEach(setupSlider);
    renderTodoList();
    renderShelf();
  }

  // ---------- Slider (vertikal .vcard dan horizontal .hs) ----------
  function setupSlider(el) {
    var vertical = el.classList.contains("vcard");
    var value = Number(el.dataset.value);
    if (isNaN(value)) value = 50;

    function paint() {
      el.style.setProperty("--v", value);
      el.setAttribute("aria-valuenow", String(value));
      if (vertical) {
        var text = el.querySelector(".vtext");
        text.textContent = pctText(value);
        text.classList.toggle("dark", value >= 87);          // angka di atas isi putih jadi gelap
        el.querySelector(".vicon").classList.toggle("lit", value >= 18); // ikon di atas isi putih berwarna
      } else {
        var row = el.closest(".mix-row, .mix-master");
        var pct = row && row.querySelector(".pct");
        if (pct) pct.textContent = String(Math.round(value));
      }
    }

    function setValue(v) {
      value = clamp(Math.round(v), 0, 100);
      paint();
    }

    function fromPointer(e) {
      var rect = el.getBoundingClientRect();
      // Island bisa diskalakan (transform): ukur terhadap kotak yang sudah diskalakan
      if (vertical) setValue(((rect.bottom - e.clientY) / rect.height) * 100);
      else setValue(((e.clientX - rect.left) / rect.width) * 100);
    }

    el.addEventListener("pointerdown", function (e) {
      el.setPointerCapture(e.pointerId);
      fromPointer(e);
    });
    el.addEventListener("pointermove", function (e) {
      if (el.hasPointerCapture(e.pointerId)) fromPointer(e);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" || e.key === "ArrowRight") { setValue(value + 5); e.preventDefault(); }
      if (e.key === "ArrowDown" || e.key === "ArrowLeft") { setValue(value - 5); e.preventDefault(); }
    });

    paint();
  }

  // ---------- Pindah tab ----------
  function refreshHeight() {
    if (island.dataset.state === "open") island.style.setProperty("--h", tabHeight(currentTab) + "px");
  }

  function setTab(id) {
    var index = -1;
    TABS.forEach(function (t, i) { if (t.id === id) index = i; });
    if (index < 0) return;
    currentTab = id;

    tabbar.style.setProperty("--i", index);
    tabbar.querySelectorAll(".tab").forEach(function (btn) {
      var active = btn.dataset.tab === id;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1; // hanya tab aktif yang masuk urutan Tab
    });
    panels.querySelectorAll(".panel").forEach(function (p) {
      p.classList.toggle("is-on", p.id === "panel-" + id);
    });
    if (titleEl) titleEl.textContent = TABS[index].title;
    island.style.setProperty("--h", tabHeight(id) + "px");
  }

  // ---------- Timer demo ----------
  var TIMER_MODES = {
    timer: { start: 300, countDown: true },
    pomodoro: { start: 1500, countDown: true },
    stopwatch: { start: 0, countDown: false },
  };
  var timer = { mode: "timer", total: 300, value: 300, running: false, started: false, id: null, sessions: 3 };

  function twoDigits(n) { return (n < 10 ? "0" : "") + n; }

  function renderTimer() {
    var cfg = TIMER_MODES[timer.mode];
    var text = panels.querySelector("[data-timer-time]");
    if (!text) return;
    text.textContent = twoDigits(Math.floor(timer.value / 60)) + ":" + twoDigits(timer.value % 60);

    var label = timer.mode === "pomodoro" ? "Focus " + (timer.sessions % 4 + 1) + "/4" : timer.mode === "stopwatch" ? "Stopwatch" : "Timer";
    panels.querySelector("[data-timer-label]").textContent = label;

    // Cincin: timer menghitung mundur, stopwatch berputar tiap 60 detik
    var progress = cfg.countDown ? timer.value / timer.total : (timer.value % 60) / 60;
    panels.querySelector("[data-timer-ring] .t-fg").setAttribute("stroke-dashoffset", String(100 - progress * 100));

    // Tombol +/- dan preset hanya di mode Timer saat belum berjalan; titik sesi di mode Pomodoro
    var idleTimer = timer.mode === "timer" && !timer.running && !timer.started;
    panels.querySelector("[data-steps]").hidden = !idleTimer;
    panels.querySelector("[data-presets]").hidden = !idleTimer;
    panels.querySelector("[data-sessions]").hidden = timer.mode !== "pomodoro";
    panels.querySelectorAll("[data-dot]").forEach(function (dot, i) { dot.classList.toggle("on", i < timer.sessions); });

    var btn = panels.querySelector('[data-action="timer-toggle"]');
    btn.setAttribute("aria-pressed", String(timer.running));
    btn.querySelector("[data-timer-toggle-label]").textContent = timer.running ? "Pause" : timer.started ? "Resume" : "Start";
    btn.querySelector(".i-start").hidden = timer.running;
    btn.querySelector(".i-pause").hidden = !timer.running;

    // Mode dikunci saat timer aktif
    panels.querySelectorAll('[data-seg="timer"] button').forEach(function (b) { b.disabled = timer.running || timer.started; });

    // Teks kartu Focus di tab Home mengikuti keadaan timer
    var sub = "Start 25 min";
    if (timer.mode === "pomodoro" && timer.running) sub = "In progress";
    else if (timer.mode === "pomodoro" && timer.started) sub = "Resume";
    else if (timer.running || timer.started) sub = "Timer in use";
    var subEl = panels.querySelector("[data-focus-sub]");
    if (subEl) subEl.textContent = sub;
  }

  function pauseTimer() {
    clearInterval(timer.id);
    timer.id = null;
    timer.running = false;
    renderTimer();
  }

  function finishTimer() {
    if (timer.mode === "pomodoro") timer.sessions += 1; // satu sesi Pomodoro selesai
    timer.started = false;
    timer.value = timer.total;
    pauseTimer();
  }

  function tickTimer() {
    var cfg = TIMER_MODES[timer.mode];
    if (cfg.countDown) {
      timer.value -= 1;
      if (timer.value <= 0) { timer.value = 0; finishTimer(); return; }
    } else {
      timer.value += 1;
    }
    renderTimer();
  }

  function startTimer() {
    if (timer.running) return;
    timer.running = true;
    timer.started = true;
    timer.id = setInterval(tickTimer, 1000);
    renderTimer();
  }

  function resetTimer() {
    pauseTimer();
    timer.started = false;
    timer.total = TIMER_MODES[timer.mode].start || 1;
    if (timer.mode === "timer" && timer.customMinutes) timer.total = timer.customMinutes * 60;
    timer.value = TIMER_MODES[timer.mode].countDown ? timer.total : 0;
    renderTimer();
  }

  function setTimerMode(mode) {
    pauseTimer();
    timer.started = false;
    timer.mode = mode;
    timer.customMinutes = 0;
    timer.total = TIMER_MODES[mode].start || 1;
    timer.value = TIMER_MODES[mode].start;
    syncSeg("timer", mode);
    renderTimer();
  }

  function setTimerMinutes(minutes) {
    minutes = clamp(minutes, 1, 99);
    timer.customMinutes = minutes;
    timer.total = minutes * 60;
    timer.value = timer.total;
    renderTimer();
  }

  // Kartu Focus di Home: buka tab Timer, lalu mulai atau lanjutkan Pomodoro (tidak mereset timer yang sedang dipakai)
  function focusAction() {
    setTab("timer");
    if (timer.mode !== "pomodoro" && (timer.running || timer.started)) return; // timer/stopwatch aktif: hanya buka tab
    if (timer.mode !== "pomodoro") setTimerMode("pomodoro");
    if (!timer.running) startTimer();
  }

  // ---------- Segmented ----------
  function syncSeg(name, value) {
    var seg = panels.querySelector('[data-seg="' + name + '"]');
    if (!seg) return;
    var buttons = seg.querySelectorAll("button");
    buttons.forEach(function (b, i) {
      var on = b.dataset.val === value;
      b.setAttribute("aria-pressed", String(on));
      if (on) seg.style.setProperty("--i", i);
    });
  }

  // ---------- Rekaman (demo) ----------
  var rec = { on: false, seconds: 0, id: null };

  function renderRec() {
    var btn = panels.querySelector('[data-action="rec-toggle"]');
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(rec.on));
    btn.querySelector("[data-rec-label]").textContent = rec.on
      ? "Stop \u00B7 " + twoDigits(Math.floor(rec.seconds / 60)) + ":" + twoDigits(rec.seconds % 60)
      : "Record screen";
  }

  function stopRec() {
    clearInterval(rec.id);
    rec.id = null; rec.on = false; rec.seconds = 0;
    renderRec();
  }

  function toggleRec() {
    if (rec.on) { stopRec(); return; }
    rec.on = true; rec.seconds = 0;
    rec.id = setInterval(function () { rec.seconds += 1; renderRec(); }, 1000);
    renderRec();
  }

  // Kilatan singkat pada layar tiruan saat "mengambil screenshot"
  function flash() {
    stage.classList.add("flash");
    setTimeout(function () { stage.classList.remove("flash"); }, 140);
  }

  // ---------- Aksi tombol di dalam panel ----------
  function onPanelClick(e) {
    // Kartu Control yang bisa menyala/mati
    var tile = e.target.closest(".ctile[aria-pressed]");
    if (tile) {
      var isOn = tile.getAttribute("aria-pressed") !== "true";
      tile.setAttribute("aria-pressed", String(isOn));
      var status = tile.querySelector("[data-status]");
      if (status) status.textContent = isOn ? tile.dataset.subOn : tile.dataset.subOff;
      return;
    }

    // Segmented (Timer dan Shelf)
    var segBtn = e.target.closest("[data-seg] button");
    if (segBtn && !segBtn.disabled) {
      var name = segBtn.closest("[data-seg]").dataset.seg;
      if (name === "timer") setTimerMode(segBtn.dataset.val);
      if (name === "shelf") { shelfView = segBtn.dataset.val; syncSeg("shelf", shelfView); renderShelf(); }
      return;
    }

    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.dataset.action;

    if (action === "music-play") {
      var playing = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(playing));
      btn.closest(".music").dataset.playing = String(playing);
    } else if (action === "master-mute") {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
    } else if (action === "timer-toggle") {
      if (timer.running) pauseTimer(); else startTimer();
    } else if (action === "timer-reset") {
      resetTimer();
    } else if (action === "timer-step") {
      setTimerMinutes(Math.round(timer.total / 60) + Number(btn.dataset.step));
    } else if (action === "preset") {
      setTimerMinutes(Number(btn.dataset.min));
    } else if (action === "focus") {
      focusAction();
    } else if (action === "shot") {
      flash();
      if (currentTab === "home") setTab("capture");
    } else if (action === "rec-toggle") {
      toggleRec();
    } else if (action === "todo-add") {
      addTodo();
    } else if (action === "todo-clear") {
      todos = todos.filter(function (x) { return !x.d; });
      renderTodoList();
      refreshHeight();
    } else if (action === "shelf-clear") {
      if (shelfView === "file") shelfFiles = []; else clips = [];
      renderShelf();
    } else if (action === "clip-on") {
      clipOn = true;
      renderShelf();
    }
  }

  function onPanelChange(e) {
    var box = e.target.closest("[data-todo]");
    if (!box) return;
    todos[Number(box.dataset.todo)].d = box.checked;
    renderTodoHead();
  }

  function onPanelKey(e) {
    if (e.key === "Enter" && e.target.matches("[data-todo-input]")) { addTodo(); e.preventDefault(); }
  }

  // ---------- Buka dan tutup island ----------
  function openIsland() {
    clearTimeout(closeTimer);
    island.dataset.state = "open";
    island.style.setProperty("--w", WIDTH + "px");
    setTab(currentTab);
  }

  function closeIsland() {
    clearTimeout(closeTimer);
    island.dataset.state = "idle";
    island.style.setProperty("--w", "200px");
    island.style.setProperty("--h", "34px");
    stopRec(); // rekaman demo berhenti saat island menutup
  }

  // Tutup dengan jeda singkat agar tidak berkedip saat kursor lewat tepi
  function scheduleClose() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(closeIsland, 250);
  }

  // Muat di layar kecil: island berukuran tetap 540 px, jadi diskalakan turun bila panggung lebih sempit
  function fit() {
    var scale = Math.min(1, (stage.clientWidth - 8) / (WIDTH + 28));
    wrap.style.setProperty("--fit", String(Math.max(scale, 0.4)));
  }

  // ---------- Event ----------
  function bindEvents() {
    // Mouse: hover membuka, keluar menutup
    wrap.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") { hovering = true; openIsland(); }
    });
    wrap.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse") { hovering = false; scheduleClose(); }
    });

    // Sentuh: ketuk pill untuk membuka, ketuk di luar untuk menutup
    wrap.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" && island.dataset.state !== "open") openIsland();
    });
    document.addEventListener("pointerdown", function (e) {
      if (!wrap.contains(e.target)) closeIsland();
    });

    // Keyboard: fokus membuka, fokus keluar atau Escape menutup
    wrap.addEventListener("focusin", openIsland);
    wrap.addEventListener("focusout", function (e) {
      // Saat isi panel digambar ulang, elemen yang fokus hilang dan relatedTarget kosong: jangan tutup bila kursor masih di atas island
      if (!wrap.contains(e.relatedTarget) && !hovering) scheduleClose();
    });
    wrap.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeIsland(); wrap.blur(); }
    });

    // Klik tab
    tabbar.addEventListener("click", function (e) {
      var btn = e.target.closest(".tab");
      if (btn) setTab(btn.dataset.tab);
    });

    // Panah kiri/kanan pindah tab
    tabbar.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var index = TABS.map(function (t) { return t.id; }).indexOf(currentTab);
      var step = e.key === "ArrowRight" ? 1 : -1;
      var next = TABS[(index + step + TABS.length) % TABS.length];
      setTab(next.id);
      document.getElementById("tab-" + next.id).focus();
      e.preventDefault();
    });

    // Putar roda mouse di tab bar memindahkan tab (seperti di aplikasi)
    tabbar.addEventListener("wheel", function (e) {
      var index = TABS.map(function (t) { return t.id; }).indexOf(currentTab);
      var next = TABS[clamp(index + (e.deltaY > 0 ? 1 : -1), 0, TABS.length - 1)];
      if (next.id !== currentTab) { setTab(next.id); e.preventDefault(); }
    }, { passive: false });

    panels.addEventListener("click", onPanelClick);
    panels.addEventListener("change", onPanelChange);
    panels.addEventListener("keydown", onPanelKey);
    window.addEventListener("resize", fit);

    // Jam hanya berjalan saat demo terlihat di layar
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          startClock();
        } else {
          stopClock();
          pauseTimer();
          closeIsland();
        }
      }).observe(stage);
    } else {
      startClock();
    }
  }

  // ---------- Mulai ----------
  build();
  renderTimer();
  renderBattery();
  fit();
  setTab("home");
  closeIsland();
  updateClock();
  bindEvents();

  // Dipakai i18n.js dan bagian Customize
  // Tur otomatis: ganti tab sendiri sampai pengunjung menyentuh demo
  var tourOn = !matchMedia("(prefers-reduced-motion: reduce)").matches, seen = false, step = 0;
  var tourTabs = ["home", "music", "control", "timer", "capture"];
  function stopTour() { tourOn = false; }
  ["pointerenter", "pointerdown", "keydown", "focusin"].forEach(function (ev) { stage.addEventListener(ev, stopTour, true); });
  if (window.IntersectionObserver) new IntersectionObserver(function (l) { seen = l[0].isIntersecting; }, { threshold: 0.6 }).observe(stage);
  setInterval(function () {
    if (!tourOn || !seen || document.hidden) return;
    openIsland();
    setTab(tourTabs[step++ % tourTabs.length]);
  }, 2800);

  window.NoboDemo = {
    refresh: updateClock,
    icon: icon,
    // Dipanggil dari kartu fitur: gulir ke demo, buka island, tampilkan tab
    showTab: function (id) {
      stopTour();
      stage.scrollIntoView({ block: "center" });
      openIsland();
      setTab(id);
    },
    // Dipanggil dari bagian Customize
    setShape: function (shape) { island.dataset.shape = shape === "notch" ? "notch" : "dynamic"; },
    setScale: function (percent) { wrap.style.setProperty("--scale", String(percent / 100)); },
  };
})();