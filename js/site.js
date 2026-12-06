/* Nadeau's Ice Sculptures concept site. Plain JavaScript, no build step.
   Edit SITE for the phone, dry ice prices and pickup hours.
   Edit CATS and PIECES to change the portfolio. */

(function () {
  "use strict";

  /* ---------- 1. Facts to edit ---------- */

  var SITE = {
    phoneDisplay: "(708) 366-3333",
    timeZone: "America/Chicago",
    /* Dry ice pickup. Days use 0 for Sunday. Hours are decimal: 9 is 9 am, 16 is 4 pm. */
    dryDays: [2, 3, 4, 5, 6],
    dryOpen: 9,
    dryClose: 16,
    dryPrices: { "10": 25, "25": 50, "50": 95 }
  };

  var CATS = [
    { id: "celebration", label: "Celebration" },
    { id: "bridal", label: "Bridal" },
    { id: "promotion", label: "Promotion" },
    { id: "holidays", label: "Holidays" },
    { id: "platters", label: "Serving platters" },
    { id: "bars", label: "Ice bars" },
    { id: "beverage", label: "Beverage" },
    { id: "wow", label: "Wow factor" },
    { id: "games", label: "Fun and games" }
  ];

  /* One line per photo. id is the file name in img/work and img/thumb.
     w and h are the large image size. tw and th are the thumbnail size. */
  var PIECES = [
    { id: "skyline-blue", cat: "wow", title: "Skyline in ice", alt: "City skyline carved in ice, lit blue, in front of a neon sign", w: 1400, h: 1399, tw: 720, th: 720 },
    { id: "linked-hearts", cat: "bridal", title: "Linked hearts", alt: "Two linked hearts carved in clear ice on a black background", w: 1324, h: 1324, tw: 720, th: 720 },
    { id: "logo-mountains", cat: "promotion", title: "Logo in color, with mountains", alt: "Ice sculpture with a red logo and cans frozen inside, flanked by carved mountains", w: 1400, h: 1400, tw: 720, th: 720 },
    { id: "bar-blossoms", cat: "bars", title: "Bar with frozen blossoms", alt: "Ice bar with pink blossoms frozen inside the front panels, lit from below", w: 1400, h: 1085, tw: 720, th: 558 },
    { id: "castle", cat: "bridal", title: "Castle, lit from inside", alt: "Ice castle with towers, lit blue and purple from inside", w: 933, h: 1400, tw: 480, th: 720 },
    { id: "seafood-tiers", cat: "platters", title: "Three tier seafood display", alt: "Three ice trays of shrimp raised on carved ice stands, on a black background", w: 1400, h: 1400, tw: 720, th: 720 },
    { id: "snowflake-panel", cat: "holidays", title: "Snowflake panel", alt: "Clear ice panel etched with snowflakes on a black background", w: 1221, h: 1400, tw: 628, th: 720 },
    { id: "checkerboard", cat: "games", title: "Ice checkerboard", alt: "Checkerboard made of ice with red and black pieces", w: 1400, h: 933, tw: 720, th: 480 },

    { id: "angel-wings", cat: "celebration", title: "Wings with a halo", alt: "Clear ice wings with a gold halo, on a black background", w: 1400, h: 1050, tw: 720, th: 540 },
    { id: "dragon-45", cat: "celebration", title: "Dragon for 45 years", alt: "Carved ice dragon on a base that reads 45 years", w: 1280, h: 960, tw: 720, th: 540 },
    { id: "ninety-years", cat: "celebration", title: "90 years, etched", alt: "Ice panel etched with Celebrating 90 Years, lit from below", w: 1287, h: 1400, tw: 662, th: 720 },
    { id: "fifty-rocks", cat: "celebration", title: "50 Rocks", alt: "Tall ice piece with a large 50 and the word Rocks, lit pink and blue", w: 1050, h: 1400, tw: 540, th: 720 },

    { id: "carriage", cat: "bridal", title: "Carriage centerpiece", alt: "Ice carriage with a heart shaped window, lit white on a round table", w: 1400, h: 788, tw: 720, th: 405 },
    { id: "flowers-in-ice", cat: "bridal", title: "Flowers frozen in the block", alt: "Tall block of clear ice with blue and purple flowers frozen inside", w: 933, h: 1400, tw: 480, th: 720 },
    { id: "claddagh", cat: "bridal", title: "Claddagh", alt: "Claddagh ring design carved in ice on a bed of crushed ice", w: 960, h: 1280, tw: 540, th: 720 },
    { id: "floral-panel", cat: "bridal", title: "Monogram with frozen flowers", alt: "Ice panel with a script monogram and white flowers frozen inside, lit warm", w: 1050, h: 1400, tw: 540, th: 720 },
    { id: "vase-flowers", cat: "bridal", title: "Ice vase, real flowers", alt: "Carved ice vase holding a large bouquet of bright flowers", w: 933, h: 1400, tw: 480, th: 720 },

    { id: "logo-blue-uplight", cat: "promotion", title: "Etched logo, blue uplight", alt: "Ice sculpture with an etched logo under carved mountains, lit blue from below", w: 1400, h: 1050, tw: 720, th: 540 },
    { id: "logo-ballroom", cat: "promotion", title: "Anniversary logo in a ballroom", alt: "House shaped ice sculpture with a color 30 years logo, in a ballroom set for dinner", w: 1400, h: 1050, tw: 720, th: 540 },
    { id: "logo-letters", cat: "promotion", title: "Logo cut from the block", alt: "Two large letters carved from clear ice on a ridged base", w: 1400, h: 1050, tw: 720, th: 540 },

    { id: "gold-tree", cat: "holidays", title: "Gold filigree tree", alt: "Ice tree with gold filigree and a gold star, on a black background", w: 1044, h: 1400, tw: 537, th: 720 },
    { id: "blue-star", cat: "holidays", title: "Blue star", alt: "Ice star filled with blue, on a carved base", w: 908, h: 1400, tw: 467, th: 720 },
    { id: "reindeer", cat: "holidays", title: "Reindeer", alt: "Reindeer carved in clear ice with a red nose, on evergreen branches", w: 1020, h: 1400, tw: 525, th: 720 },
    { id: "reindeer-greeting", cat: "holidays", title: "Season's Greetings", alt: "Ice reindeer head with a red nose above the words Season's Greetings", w: 972, h: 1224, tw: 572, th: 720 },
    { id: "midnight-clock", cat: "holidays", title: "Clock for midnight", alt: "Ice clock showing midnight above the year, for New Year's Eve", w: 813, h: 1400, tw: 418, th: 720 },

    { id: "platter-purple", cat: "platters", title: "Buffet display with a logo", alt: "Ice serving display with bowls of food and a carved logo, lit purple", w: 1400, h: 1049, tw: 720, th: 540 },
    { id: "platter-tiered", cat: "platters", title: "Tiered tower", alt: "Tall tiered ice tower on a round table ringed with greens", w: 719, h: 1280, tw: 404, th: 720 },
    { id: "platter-blue", cat: "platters", title: "Lit tray with a script name", alt: "Ice serving tray lit blue with a name in script across the back", w: 1400, h: 1050, tw: 720, th: 540 },

    { id: "bar-blue", cat: "bars", title: "Bar with etched dancers", alt: "Ice bar with dancing couples etched across the front, lit blue", w: 1400, h: 979, tw: 720, th: 504 },
    { id: "bar-columns", cat: "bars", title: "Bar with fluted columns", alt: "Ice bar with fluted columns, a carved top piece and an ice punch bowl", w: 1400, h: 1276, tw: 720, th: 656 },
    { id: "bar-frost", cat: "bars", title: "Bar with ice crystals", alt: "Ice bar with a logo frozen inside and carved ice crystals on top", w: 851, h: 851, tw: 720, th: 720 },
    { id: "bar-magenta", cat: "bars", title: "Monogram bar, magenta uplight", alt: "Ice bar with a carved monogram and a spiral top piece, in magenta light", w: 1400, h: 1129, tw: 720, th: 581 },
    { id: "bar-pink", cat: "bars", title: "Bar with vines frozen inside", alt: "Ice bar with green vines frozen inside the end panels, in pink light", w: 1400, h: 1034, tw: 720, th: 532 },

    { id: "hero-diamond-luge", cat: "beverage", title: "Diamond bottle display", alt: "Diamond shaped ice sculpture on a faceted column holding two bottles, lit blue", w: 1400, h: 1400, tw: 720, th: 720 },
    { id: "drink-luge-pour", cat: "beverage", title: "Drink luge, mid pour", alt: "A drink being poured down a carved ice luge into a glass", w: 734, h: 734, tw: 720, th: 720 },
    { id: "bottle-fan", cat: "beverage", title: "Bottle fan", alt: "Curved ice display holding five bottles in a fan, on a black background", w: 720, h: 540, tw: 720, th: 540 },
    { id: "rainbow-luge", cat: "beverage", title: "Rainbow bottle shelf", alt: "Ice display with a color rainbow above a shelf of bottles", w: 1050, h: 1400, tw: 540, th: 720 },
    { id: "bottle-color", cat: "beverage", title: "Bottle in full color", alt: "Ice bottle filled with color on a base with a restaurant name", w: 933, h: 1400, tw: 480, th: 720 },

    { id: "skyline-green", cat: "wow", title: "Towers, green uplight", alt: "Cluster of ice towers lit green and yellow from inside", w: 1400, h: 1400, tw: 720, th: 720 },
    { id: "giant-letters", cat: "wow", title: "Block letters, outdoors", alt: "Large block letters carved from ice, standing outdoors in front of columns", w: 893, h: 650, tw: 720, th: 524 },
    { id: "hanging-ice", cat: "wow", title: "Wall of hanging ice", alt: "Hundreds of ice pieces hanging in rows to form a wall", w: 788, h: 1400, tw: 405, th: 720 },
    { id: "bar-install", cat: "wow", title: "Bar installation, mid build", alt: "Crew assembling a large U shaped ice bar in a draped event space", w: 1400, h: 931, tw: 720, th: 479 },
    { id: "stacked-blocks", cat: "wow", title: "Stacked slab display", alt: "Slabs of ice stacked at angles into a tall display, lit from inside", w: 1400, h: 1400, tw: 720, th: 720 },

    { id: "ring-toss", cat: "games", title: "Ring toss towers", alt: "Ice towers used as a ring toss game, lit blue", w: 682, h: 1024, tw: 480, th: 720 },
    { id: "ice-pong", cat: "games", title: "Ice pong table", alt: "Long ice table set with red cups for a pong game, lit blue", w: 934, h: 1400, tw: 480, th: 720 },
    { id: "ice-shuffle", cat: "games", title: "Lit game table", alt: "Ice game table with colorful fish shapes frozen inside, lit from below", w: 960, h: 720, tw: 720, th: 540 }
  ];

  var STORE_KEY = "nadeau.concept.inbox";
  var LED_KEY = "nadeau.concept.led";
  var VIEWS = ["home", "work", "quote", "dry-ice", "ice-house", "faq", "admin"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 2. Small helpers ---------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) { Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); }); }
    if (text !== undefined && text !== null) { node.textContent = text; }
    return node;
  }
  function pieceById(id) { for (var i = 0; i < PIECES.length; i++) { if (PIECES[i].id === id) { return PIECES[i]; } } return null; }
  function catLabel(id) { for (var i = 0; i < CATS.length; i++) { if (CATS[i].id === id) { return CATS[i].label; } } return ""; }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || "").trim()); }
  function money(n) { return "$" + n; }

  function chicagoNow() {
    var out = { iso: "", day: 0, dec: 0 };
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: SITE.timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var hour = parseInt(map.hour, 10) % 24;
      out.iso = map.year + "-" + map.month + "-" + map.day;
      out.day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
      out.dec = hour + parseInt(map.minute, 10) / 60;
    } catch (e) {
      var d = new Date();
      out.iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      out.day = d.getDay();
      out.dec = d.getHours() + d.getMinutes() / 60;
    }
    return out;
  }
  function dayOfIso(iso) { var p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 12)).getUTCDay(); }
  function addDays(iso, n) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n, 12));
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }
  function prettyDate(iso) {
    if (!iso) { return ""; }
    var p = iso.split("-");
    return DAYS[dayOfIso(iso)] + ", " + MONTHS[+p[1] - 1] + " " + (+p[2]) + ", " + p[0];
  }
  function clockText(dec) {
    var h = Math.floor(dec), m = Math.round((dec - h) * 60);
    var ap = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + String(m).padStart(2, "0") : "") + " " + ap;
  }
  function showError(node, msg) { node.textContent = msg; node.hidden = !msg; }

  /* ---------- 3. Inbox storage ---------- */

  function loadInbox() {
    try { var raw = localStorage.getItem(STORE_KEY); var list = raw ? JSON.parse(raw) : []; return Array.isArray(list) ? list : []; }
    catch (e) { return memoryInbox; }
  }
  var memoryInbox = [];
  function saveInbox(list) {
    memoryInbox = list;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* stays in memory for this visit */ }
  }
  function addToInbox(entry) {
    var list = loadInbox();
    entry.id = "r" + Date.now().toString(36) + Math.floor(Math.random() * 1000);
    entry.at = new Date().toISOString();
    entry.status = "new";
    list.unshift(entry);
    saveInbox(list);
    paintInbox();
  }

  /* ---------- 4. Uplight color ---------- */

  function setLed(name, save) {
    root.setAttribute("data-led", name);
    $all("[data-led-set]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-led-set") === name ? "true" : "false"); });
    if (save) { try { localStorage.setItem(LED_KEY, name); } catch (e) { /* not saved */ } }
  }
  function wireLed() {
    setLed(root.getAttribute("data-led") || "glacier", false);
    $all("[data-led-set]").forEach(function (b) {
      b.addEventListener("click", function () { setLed(b.getAttribute("data-led-set"), true); });
    });
  }

  /* ---------- 5. Snow in the hero ---------- */

  function wireSnow() {
    var canvas = $("#snow"), hero = $("#hero");
    if (!canvas || !hero || reduceMotion || !canvas.getContext) { return; }
    var ctx = canvas.getContext("2d");
    var flakes = [], w = 0, h = 0, dpr = 1, running = false, visible = true, raf = 0;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(36, Math.min(110, Math.round(w / 13)));
      flakes = [];
      for (var i = 0; i < count; i++) {
        flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 0.5 + Math.random() * 1.9, v: 0.12 + Math.random() * 0.5, sway: Math.random() * Math.PI * 2, a: 0.18 + Math.random() * 0.6 });
      }
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v; f.sway += 0.008; f.x += Math.sin(f.sway) * 0.22;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.globalAlpha = f.a;
        ctx.fillStyle = "#eaf6ff";
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = running ? window.requestAnimationFrame(frame) : 0;
    }
    function update() {
      var should = visible && !document.hidden && $(".view.is-active") === hero.closest(".view");
      if (should && !running) { running = true; raf = window.requestAnimationFrame(frame); }
      else if (!should && running) { running = false; if (raf) { window.cancelAnimationFrame(raf); } }
    }
    size();
    var resizeTimer = 0;
    window.addEventListener("resize", function () { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(size, 160); });
    document.addEventListener("visibilitychange", update);
    window.addEventListener("hashchange", function () { window.setTimeout(update, 30); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; update(); }).observe(hero);
    }
    update();

    /* A light that follows the pointer through the hero. */
    var pending = false, px = 0, py = 0;
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") { return; }
      var rect = hero.getBoundingClientRect();
      px = ((e.clientX - rect.left) / rect.width) * 100; py = ((e.clientY - rect.top) / rect.height) * 100;
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(function () { hero.style.setProperty("--mx", px.toFixed(1) + "%"); hero.style.setProperty("--my", py.toFixed(1) + "%"); pending = false; });
      }
    });
  }

  /* ---------- 6. Frost that clears on scroll ---------- */

  var frostObserver = null;
  function wireFrost() {
    if (reduceMotion || !("IntersectionObserver" in window)) { return; }
    root.classList.add("frost-fx");
    frostObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-clear"); frostObserver.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $all(".frosty").forEach(function (node) { frostObserver.observe(node); });
  }
  function frost(node) { if (frostObserver) { frostObserver.observe(node); } }

  /* ---------- 7. Portfolio grid and lightbox ---------- */

  var currentCat = "all";
  var lightboxList = PIECES;
  var lightboxIndex = 0;
  var refPiece = null;

  function tileFor(piece, list) {
    var b = el("button", { type: "button", "class": "tile frosty", "data-piece": piece.id });
    b.appendChild(el("img", { src: "img/thumb/" + piece.id + ".webp", alt: piece.alt, width: String(piece.tw), height: String(piece.th), loading: "lazy" }));
    var cap = el("span", { "class": "tile__cap" });
    cap.appendChild(el("span", { "class": "tile__cat" }, catLabel(piece.cat)));
    cap.appendChild(document.createTextNode(piece.title));
    b.appendChild(cap);
    b.addEventListener("click", function () { openLightbox(piece.id, list); });
    return b;
  }

  function buildChips() {
    var holder = $("#work-chips");
    if (!holder) { return; }
    var all = [{ id: "all", label: "All" }].concat(CATS);
    all.forEach(function (c) {
      var b = el("button", { type: "button", "class": "chip", "data-cat": c.id, "aria-pressed": "false" }, c.label);
      b.addEventListener("click", function () { location.hash = c.id === "all" ? "#work" : "#work/" + c.id; });
      holder.appendChild(b);
    });
  }

  function paintGrid(cat) {
    var grid = $("#work-grid");
    if (!grid) { return; }
    currentCat = cat;
    var list = cat === "all" ? PIECES : PIECES.filter(function (p) { return p.cat === cat; });
    grid.textContent = "";
    list.forEach(function (p) { var t = tileFor(p, list); grid.appendChild(t); frost(t); });
    $all("#work-chips .chip").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === cat ? "true" : "false"); });
    $("#work-count").textContent = cat === "all" ? "Showing all " + list.length + " pieces." : "Showing " + list.length + " in " + catLabel(cat) + ".";
  }

  function paintLightbox() {
    var piece = lightboxList[lightboxIndex];
    var img = $("#lightbox-img");
    img.src = "img/work/" + piece.id + ".webp";
    img.alt = piece.alt;
    img.width = piece.w; img.height = piece.h;
    $("#lightbox-cat").textContent = catLabel(piece.cat);
    $("#lightbox-title").textContent = piece.title;
    $("#lightbox-pos").textContent = (lightboxIndex + 1) + " of " + lightboxList.length;
  }
  function openLightbox(id, list) {
    lightboxList = list && list.length ? list : PIECES;
    lightboxIndex = 0;
    for (var i = 0; i < lightboxList.length; i++) { if (lightboxList[i].id === id) { lightboxIndex = i; } }
    paintLightbox();
    var box = $("#lightbox");
    if (typeof box.showModal === "function") { if (!box.open) { box.showModal(); } } else { box.setAttribute("open", ""); }
    $("#lightbox-quote").focus();
  }
  function closeLightbox() { var box = $("#lightbox"); if (box.open && box.close) { box.close(); } else { box.removeAttribute("open"); } }
  function stepLightbox(n) { lightboxIndex = (lightboxIndex + n + lightboxList.length) % lightboxList.length; paintLightbox(); }

  function wireLightbox() {
    var box = $("#lightbox");
    if (!box) { return; }
    $("#lightbox-prev").addEventListener("click", function () { stepLightbox(-1); });
    $("#lightbox-next").addEventListener("click", function () { stepLightbox(1); });
    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox-quote").addEventListener("click", function () {
      setRef(lightboxList[lightboxIndex].id);
      closeLightbox();
      resetDone("quote");
      location.hash = "#quote";
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { stepLightbox(-1); }
      if (e.key === "ArrowRight") { stepLightbox(1); }
    });
    box.addEventListener("click", function (e) { if (e.target === box) { closeLightbox(); } });
    /* Tiles written in the page (the home showcase). */
    $all(".showcase .tile[data-piece]").forEach(function (t) {
      t.addEventListener("click", function () { openLightbox(t.getAttribute("data-piece"), PIECES); });
    });
  }

  /* ---------- 8. Quote ---------- */

  function setRef(id) {
    var piece = id ? pieceById(id) : null;
    refPiece = piece ? piece.id : null;
    var card = $("#quote-ref");
    if (!card) { return; }
    if (!piece) { card.hidden = true; return; }
    $("#quote-ref-img").src = "img/thumb/" + piece.id + ".webp";
    $("#quote-ref-img").alt = piece.alt;
    $("#quote-ref-title").textContent = piece.title + " (" + catLabel(piece.cat) + ")";
    card.hidden = false;
  }
  function resetDone(kind) {
    var form = $("#" + kind + "-form"), done = $("#" + kind + "-done");
    if (form) { form.hidden = false; }
    if (done) { done.hidden = true; }
  }
  function checkIce(value) {
    $all('#quote-form input[name="ice"]').forEach(function (box) { if (box.value === value) { box.checked = true; } });
  }

  function wireStarter() {
    var form = $("#starter-form");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var date = $("#s-date").value, event = $("#s-event").value, ice = $("#s-ice").value;
      if (date) { $("#q-date").value = date; }
      if (event) { $("#q-event").value = event; }
      if (ice) { checkIce(ice); }
      resetDone("quote");
      location.hash = "#quote";
    });
  }

  function wireQuote() {
    var form = $("#quote-form");
    if (!form) { return; }
    $("#quote-ref-clear").addEventListener("click", function () { setRef(null); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var now = chicagoNow();
      var date = $("#q-date").value, event = $("#q-event").value;
      var name = $("#q-name").value.trim(), phone = $("#q-phone").value.trim(), email = $("#q-email").value.trim();
      var ice = $all('#quote-form input[name="ice"]:checked').map(function (b) { return b.value; });
      var code = $("#q-code").value.trim(), desc = $("#q-desc").value.trim();
      var err = "", focus = null;
      if (!date) { err = "Pick the event date."; focus = "#q-date"; }
      else if (date < now.iso) { err = "That date has passed. Pick today or later."; focus = "#q-date"; }
      else if (!event) { err = "Choose the type of event."; focus = "#q-event"; }
      else if (!ice.length && !refPiece && !code && !desc) { err = "Tell Nadeau's what you have in mind: pick a kind of ice, attach a piece from the portfolio, or describe it."; focus = "#q-desc"; }
      else if (!name) { err = "Add your name."; focus = "#q-name"; }
      else if (digits(phone).length < 10) { err = "Add a phone number with the area code."; focus = "#q-phone"; }
      else if (!isEmail(email)) { err = "Add an email address so Nadeau's can send the quote."; focus = "#q-email"; }
      showError($("#quote-error"), err);
      if (err) { if (focus) { $(focus).focus(); } return; }

      var heard = $('#quote-form input[name="heard"]:checked');
      var file = $("#q-file");
      addToInbox({
        type: "quote", ref: refPiece, date: date, event: event,
        venue: $("#q-venue").value.trim(), guests: $("#q-guests").value.trim(),
        ice: ice, code: code, desc: desc,
        file: file.files && file.files[0] ? file.files[0].name : "",
        name: name, phone: phone, email: email, heard: heard ? heard.value : ""
      });
      var piece = refPiece ? pieceById(refPiece) : null;
      $("#quote-summary").textContent = name + ", " + event.toLowerCase() + " on " + prettyDate(date) + (piece ? ". Piece attached: " + piece.title + "." : ".");
      form.hidden = true;
      var done = $("#quote-done");
      done.hidden = false; done.focus();
      form.reset(); setRef(null);
    });
    $("#quote-again").addEventListener("click", function () { resetDone("quote"); $("#q-date").focus(); });
  }

  /* ---------- 9. Dry ice ---------- */

  function dryStatus() {
    var now = chicagoNow();
    var openToday = SITE.dryDays.indexOf(now.day) !== -1;
    if (openToday && now.dec >= SITE.dryOpen && now.dec < SITE.dryClose) {
      return { open: true, text: "Dry ice pickup is open now, until " + clockText(SITE.dryClose) };
    }
    for (var i = 0; i < 8; i++) {
      var day = (now.day + i) % 7;
      if (SITE.dryDays.indexOf(day) === -1) { continue; }
      if (i === 0 && now.dec >= SITE.dryClose) { continue; }
      var when = i === 0 ? "today" : (i === 1 ? "tomorrow" : DAYS[day]);
      return { open: false, text: "Dry ice pickup opens " + when + " at " + clockText(SITE.dryOpen) };
    }
    return { open: false, text: "Dry ice pickup Tuesday to Saturday, 9 am to 4 pm" };
  }
  function paintDryStatus() {
    var s = dryStatus();
    $all("[data-dry-status]").forEach(function (node) { node.textContent = s.text; node.setAttribute("data-open", s.open ? "true" : "false"); });
  }
  function nextDryDate() {
    var now = chicagoNow(), iso = now.iso;
    for (var i = 0; i < 8; i++) {
      var ok = SITE.dryDays.indexOf(dayOfIso(iso)) !== -1;
      if (ok && !(i === 0 && now.dec > SITE.dryClose - 1)) { return iso; }
      iso = addDays(iso, 1);
    }
    return now.iso;
  }
  function paintDryTotal() {
    var size = $("#d-size").value;
    var qty = Math.max(1, Math.min(20, parseInt($("#d-qty").value, 10) || 1));
    $("#d-total").textContent = money(SITE.dryPrices[size] * qty);
    $("#d-weight").textContent = "for " + (parseInt(size, 10) * qty) + " lb";
  }
  function wireDry() {
    var form = $("#dry-form");
    if (!form) { return; }
    var time = $("#d-time");
    for (var t = SITE.dryOpen; t <= SITE.dryClose - 0.5; t += 0.5) {
      var opt = el("option", { value: String(t) }, clockText(t));
      if (t === 11) { opt.selected = true; }
      time.appendChild(opt);
    }
    var date = $("#d-date");
    date.min = chicagoNow().iso;
    date.value = nextDryDate();
    $("#d-size").addEventListener("change", paintDryTotal);
    $("#d-qty").addEventListener("input", paintDryTotal);
    paintDryTotal();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var now = chicagoNow();
      var d = date.value, tm = parseFloat(time.value);
      var qty = parseInt($("#d-qty").value, 10);
      var name = $("#d-name").value.trim(), phone = $("#d-phone").value.trim();
      var err = "", focus = null;
      if (!d) { err = "Pick a pickup day."; focus = "#d-date"; }
      else if (d < now.iso) { err = "That day has passed. Pick today or later."; focus = "#d-date"; }
      else if (SITE.dryDays.indexOf(dayOfIso(d)) === -1) { err = "Dry ice pickup runs Tuesday to Saturday. " + DAYS[dayOfIso(d)] + " is not a pickup day."; focus = "#d-date"; }
      else if (d === now.iso && tm <= now.dec) { err = "That time has passed. Pick a later time or another day."; focus = "#d-time"; }
      else if (!qty || qty < 1 || qty > 20) { err = "Enter 1 to 20 bags. For more, call " + SITE.phoneDisplay + "."; focus = "#d-qty"; }
      else if (!name) { err = "Add the name for the order."; focus = "#d-name"; }
      else if (digits(phone).length < 10) { err = "Add a phone number with the area code."; focus = "#d-phone"; }
      showError($("#dry-error"), err);
      if (err) { if (focus) { $(focus).focus(); } return; }
      var size = $("#d-size").value;
      var total = SITE.dryPrices[size] * qty;
      addToInbox({ type: "dryice", size: size, qty: qty, total: total, date: d, time: tm, name: name, phone: phone });
      $("#dry-summary").textContent = name + ": " + qty + " x " + size + " lb, " + money(total) + ", pickup " + prettyDate(d) + " at " + clockText(tm) + ".";
      form.hidden = true;
      var done = $("#dry-done");
      done.hidden = false; done.focus();
      $("#d-name").value = ""; $("#d-phone").value = "";
    });
    $("#dry-again").addEventListener("click", function () { resetDone("dry"); $("#d-size").focus(); });
  }

  /* ---------- 10. Ice House inquiry ---------- */

  function wireHouse() {
    var form = $("#house-form");
    if (!form) { return; }
    $all("[data-icehouse]").forEach(function (a) {
      a.addEventListener("click", function () { $("#h-type").value = a.getAttribute("data-icehouse"); resetDone("house"); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var now = chicagoNow();
      var d = $("#h-date").value, name = $("#h-name").value.trim(), contact = $("#h-contact").value.trim();
      var err = "", focus = null;
      if (d && d < now.iso) { err = "That date has passed. Pick today or later, or leave it blank."; focus = "#h-date"; }
      else if (!name) { err = "Add your name."; focus = "#h-name"; }
      else if (!(isEmail(contact) || digits(contact).length >= 10)) { err = "Add a phone number with the area code, or an email address."; focus = "#h-contact"; }
      showError($("#house-error"), err);
      if (err) { if (focus) { $(focus).focus(); } return; }
      var type = $("#h-type").value;
      addToInbox({ type: "icehouse", about: type, date: d, size: $("#h-size").value.trim(), name: name, contact: contact, notes: $("#h-notes").value.trim() });
      $("#house-summary").textContent = name + ", " + type.toLowerCase() + (d ? ", " + prettyDate(d) : "") + ".";
      form.hidden = true;
      var done = $("#house-done");
      done.hidden = false; done.focus();
      form.reset();
    });
    $("#house-again").addEventListener("click", function () { resetDone("house"); $("#h-type").focus(); });
  }

  /* ---------- 11. Melt slider ---------- */

  function wireMelt() {
    var range = $("#melt-hours");
    if (!range) { return; }
    function paint() {
      var h = parseInt(range.value, 10);
      $("#melt-out").textContent = h + (h === 1 ? " hour" : " hours");
      $(".melt").style.setProperty("--melt", ((h - 1) / 14).toFixed(3));
      $("#melt-msg").textContent = h <= 8
        ? "A " + h + " hour event fits inside the 8 hours Nadeau's gives as the low end."
        : h + " hours is inside the 8 to 15 hour range. Tell the team about your room and timing.";
    }
    range.addEventListener("input", paint);
    paint();
  }

  /* ---------- 12. Demo inbox ---------- */

  var TYPE_LABEL = { quote: "Quote request", dryice: "Dry ice pickup", icehouse: "Ice House inquiry" };

  function row(dl, k, v) { if (v === undefined || v === null || v === "") { return; } dl.appendChild(el("dt", null, k)); dl.appendChild(el("dd", null, String(v))); }

  function paintInbox() {
    var holder = $("#inbox");
    if (!holder) { return; }
    var list = loadInbox();
    var open = list.filter(function (r) { return r.status !== "handled"; }).length;
    $("#admin-count").textContent = list.length ? list.length + " in the inbox, " + open + " not handled yet." : "";
    holder.textContent = "";
    if (!list.length) {
      var empty = el("div", { "class": "slab empty" });
      empty.appendChild(el("p", { "class": "slab__title" }, "Nothing here yet"));
      empty.appendChild(el("p", null, "Send a quote request, a dry ice reservation or an Ice House inquiry and it shows up here. Or add samples to see how they look."));
      holder.appendChild(empty);
      return;
    }
    list.forEach(function (r) {
      var card = el("article", { "class": "slab ticket" + (r.status === "handled" ? " is-handled" : "") });
      var top = el("div", { "class": "ticket__top" });
      top.appendChild(el("span", { "class": "badge" }, TYPE_LABEL[r.type] || "Request"));
      if (r.sample) { top.appendChild(el("span", { "class": "badge badge--sample" }, "Sample")); }
      if (r.status === "handled") { top.appendChild(el("span", { "class": "badge badge--sample" }, "Handled")); }
      top.appendChild(el("span", { "class": "ticket__who" }, r.name || ""));
      var when = new Date(r.at);
      top.appendChild(el("span", { "class": "ticket__when" }, isNaN(when) ? "" : when.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })));
      card.appendChild(top);

      if (r.type === "quote" && r.ref && pieceById(r.ref)) {
        var piece = pieceById(r.ref);
        var ref = el("div", { "class": "ticket__ref" });
        ref.appendChild(el("img", { src: "img/thumb/" + piece.id + ".webp", alt: piece.alt, width: "56", height: "56" }));
        ref.appendChild(el("span", null, "Wants one like: " + piece.title + " (" + catLabel(piece.cat) + ")"));
        card.appendChild(ref);
      }

      var dl = el("dl");
      if (r.type === "quote") {
        row(dl, "Event", r.event + (r.date ? ", " + prettyDate(r.date) : ""));
        row(dl, "Venue", r.venue); row(dl, "Guests", r.guests);
        row(dl, "Ice", (r.ice || []).join(", ")); row(dl, "Catalog", r.code);
        row(dl, "Notes", r.desc); row(dl, "File", r.file ? r.file + " (name only, demo)" : "");
        row(dl, "Phone", r.phone); row(dl, "Email", r.email); row(dl, "Heard via", r.heard);
      } else if (r.type === "dryice") {
        row(dl, "Order", r.qty + " x " + r.size + " lb, " + money(r.total));
        row(dl, "Pickup", prettyDate(r.date) + " at " + clockText(r.time));
        row(dl, "Phone", r.phone);
      } else {
        row(dl, "About", r.about); row(dl, "Date", r.date ? prettyDate(r.date) : ""); row(dl, "Group", r.size);
        row(dl, "Contact", r.contact); row(dl, "Notes", r.notes);
      }
      card.appendChild(dl);

      var actions = el("div", { "class": "ticket__actions" });
      actions.appendChild(el("button", { type: "button", "class": "btn btn--ghost btn--sm", "data-act": "toggle", "data-id": r.id }, r.status === "handled" ? "Mark as new" : "Mark handled"));
      actions.appendChild(el("button", { type: "button", "class": "btn btn--ghost btn--sm", "data-act": "delete", "data-id": r.id }, "Delete"));
      card.appendChild(actions);
      holder.appendChild(card);
    });
  }

  function wireInbox() {
    var holder = $("#inbox");
    if (!holder) { return; }
    holder.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button[data-act]") : null;
      if (!btn) { return; }
      var id = btn.getAttribute("data-id"), list = loadInbox();
      if (btn.getAttribute("data-act") === "delete") { list = list.filter(function (r) { return r.id !== id; }); }
      else { list = list.map(function (r) { if (r.id === id) { r.status = r.status === "handled" ? "new" : "handled"; } return r; }); }
      saveInbox(list); paintInbox();
    });
    $("#admin-sample").addEventListener("click", function () {
      var soon = addDays(chicagoNow().iso, 21);
      addToInbox({ type: "icehouse", about: "Tour", date: "", size: "24", name: "Sample Teacher", contact: "(708) 555-0142", notes: "Sample entry. Field trip for a fourth grade class.", sample: true });
      addToInbox({ type: "dryice", size: "25", qty: 2, total: 100, date: nextDryDate(), time: 10, name: "Sample Caller", phone: "(708) 555-0117", sample: true });
      addToInbox({ type: "quote", ref: "bar-blossoms", date: soon, event: "Wedding", venue: "Oak Park", guests: "180", ice: ["Ice bar"], code: "", desc: "Sample entry. One like the blossom bar, with our monogram.", file: "", name: "Sample Couple", phone: "(708) 555-0100", email: "sample@example.com", heard: "Friend", sample: true });
    });
    var clear = $("#admin-clear"), armed = false;
    clear.addEventListener("click", function () {
      if (!armed) {
        armed = true; clear.textContent = "Tap again to clear";
        window.setTimeout(function () { armed = false; clear.textContent = "Clear inbox"; }, 4000);
        return;
      }
      armed = false; clear.textContent = "Clear inbox";
      saveInbox([]); paintInbox();
    });
    paintInbox();
  }

  /* ---------- 13. About this concept ---------- */

  function wireConcept() {
    var dialog = $("#concept");
    if (!dialog) { return; }
    function open() { if (typeof dialog.showModal === "function") { if (!dialog.open) { dialog.showModal(); } } else { dialog.setAttribute("open", ""); } }
    function close() { if (dialog.open && dialog.close) { dialog.close(); } else { dialog.removeAttribute("open"); } }
    $("#open-concept").addEventListener("click", open);
    $("#close-concept").addEventListener("click", close);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) { close(); } });
    $all("[data-close-concept]", dialog).forEach(function (a) { a.addEventListener("click", close); });
    var tabs = $all('[role="tab"]', dialog);
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") { next = tabs[(i + 1) % tabs.length]; }
        if (e.key === "ArrowLeft") { next = tabs[(i - 1 + tabs.length) % tabs.length]; }
        if (next) { e.preventDefault(); select(next); next.focus(); }
      });
    });
  }

  /* ---------- 14. Page switcher ---------- */

  function parseHash() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var parts = raw.split("/");
    var view = VIEWS.indexOf(parts[0]) !== -1 ? parts[0] : "home";
    return { view: view, param: parts[1] || "" };
  }
  var firstRoute = true;
  function showRoute() {
    var route = parseHash();
    $all(".view").forEach(function (v) { v.classList.toggle("is-active", v.getAttribute("data-view") === route.view); });
    $all("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === route.view) { a.setAttribute("aria-current", "page"); } else { a.removeAttribute("aria-current"); }
    });
    var active = $('.view[data-view="' + route.view + '"]');
    if (active && active.getAttribute("data-title")) { document.title = active.getAttribute("data-title"); }
    if (route.view === "work") {
      var cat = "all";
      CATS.forEach(function (c) { if (c.id === route.param) { cat = c.id; } });
      if (cat !== currentCat || !$("#work-grid").childElementCount) { paintGrid(cat); }
    }
    if (route.view === "admin") { paintInbox(); }
    if (!firstRoute) {
      window.scrollTo(0, 0);
      var h = active ? $("h1", active) : null;
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
    firstRoute = false;
  }

  function wireMisc() {
    var skip = $(".skip");
    if (skip) { skip.addEventListener("click", function (e) { e.preventDefault(); var m = $("#main"); m.focus(); m.scrollIntoView(); }); }
    $all("[data-quote-ice]").forEach(function (a) {
      a.addEventListener("click", function () { checkIce(a.getAttribute("data-quote-ice")); resetDone("quote"); });
    });
    var qd = $("#q-date"), sd = $("#s-date"), hd = $("#h-date"), today = chicagoNow().iso;
    [qd, sd, hd].forEach(function (n) { if (n) { n.min = today; } });
  }

  /* ---------- 15. Start ---------- */

  wireLed();
  buildChips();
  wireFrost();
  wireLightbox();
  wireStarter();
  wireQuote();
  wireDry();
  wireHouse();
  wireMelt();
  wireInbox();
  wireConcept();
  wireMisc();
  paintDryStatus();
  window.setInterval(paintDryStatus, 60000);
  showRoute();
  window.addEventListener("hashchange", showRoute);
  wireSnow();
})();
