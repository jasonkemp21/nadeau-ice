/* Staff inbox for the Nadeau's Ice Sculptures concept. Plain JavaScript, no build step.
   With Supabase settings in config.js: staff sign in, and this page reads every request the
   website has saved. Without them: demo mode, showing only requests made in this browser. */

(function () {
  "use strict";

  var CFG = window.NADEAU_CONFIG || {};
  var API = String(CFG.supabaseUrl || "").replace(/\/+$/, "");
  var KEY = String(CFG.supabaseKey || "");
  var SITE = String(CFG.site || "nadeau-ice");
  var CONNECTED = !!(API && KEY);
  var LOCAL_KEY = "nadeau.concept.inbox.v2";
  var SESSION_KEY = "nadeau.admin.session";
  var TIME_ZONE = "America/Chicago";
  var DRY_DAYS = [2, 3, 4, 5, 6];

  var KIND = { quote: "Quote request", dryice: "Dry ice pickup", icehouse: "Ice House inquiry" };
  var KIND_FILTERS = [["all", "All kinds"], ["quote", "Quotes"], ["dryice", "Dry ice"], ["icehouse", "Ice House"]];
  var STATUS = { "new": "New", working: "In progress", done: "Done", archived: "Archived" };
  var STATUS_FILTERS = [["open", "Open"], ["new", "New"], ["working", "In progress"], ["done", "Done"], ["archived", "Archived"], ["all", "Any status"]];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var S = { session: null, rows: [], kind: "all", status: "open", q: "", openId: null, loadedAt: null };
  var wide = window.matchMedia ? window.matchMedia("(min-width: 980px)") : { matches: true };

  /* ---------- helpers ---------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) { Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); }); }
    if (text !== undefined && text !== null) { node.textContent = text; }
    return node;
  }
  function has(v) { return v !== undefined && v !== null && String(v).trim() !== ""; }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function todayIso() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
      var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
      return map.year + "-" + map.month + "-" + map.day;
    } catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function dayOfIso(iso) { var p = String(iso).split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 12)).getUTCDay(); }
  function addDays(iso, n) {
    var p = iso.split("-"), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n, 12));
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }
  function validIso(iso) { return /^\d{4}-\d{2}-\d{2}$/.test(String(iso || "")); }
  function prettyDate(iso) {
    if (!validIso(iso)) { return ""; }
    var p = iso.split("-");
    return DAYS[dayOfIso(iso)] + ", " + MONTHS[+p[1] - 1] + " " + (+p[2]) + ", " + p[0];
  }
  function shortDate(iso) {
    if (!validIso(iso)) { return ""; }
    var p = iso.split("-");
    return DAYS[dayOfIso(iso)].slice(0, 3) + ", " + MONTHS[+p[1] - 1].slice(0, 3) + " " + (+p[2]);
  }
  function daysAway(iso) {
    if (!validIso(iso)) { return ""; }
    var a = Date.UTC.apply(null, todayIso().split("-").map(function (v, i) { return i === 1 ? +v - 1 : +v; }));
    var b = Date.UTC.apply(null, iso.split("-").map(function (v, i) { return i === 1 ? +v - 1 : +v; }));
    var n = Math.round((b - a) / 86400000);
    if (n === 0) { return "Today"; }
    if (n === 1) { return "Tomorrow"; }
    if (n > 1) { return "In " + n + " days"; }
    return n === -1 ? "Yesterday" : Math.abs(n) + " days ago";
  }
  function clockText(dec) {
    var n = parseFloat(dec);
    if (isNaN(n)) { return ""; }
    var h = Math.floor(n), m = Math.round((n - h) * 60), ap = h >= 12 ? "pm" : "am", h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + String(m).padStart(2, "0") : "") + " " + ap;
  }
  function timeAgo(iso) {
    var t = new Date(iso).getTime();
    if (isNaN(t)) { return ""; }
    var mins = Math.round((Date.now() - t) / 60000);
    if (mins < 1) { return "just now"; }
    if (mins < 60) { return mins + " min ago"; }
    var hrs = Math.round(mins / 60);
    if (hrs < 24) { return hrs + " hr ago"; }
    var days = Math.round(hrs / 24);
    return days < 14 ? days + (days === 1 ? " day ago" : " days ago") : new Date(t).toLocaleDateString([], { month: "short", day: "numeric" });
  }
  function fullWhen(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleString([], { weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  }
  function telHref(phone) { var d = digits(phone); return "tel:" + (d.length === 10 ? "+1" + d : d.length === 11 && d[0] === "1" ? "+" + d : d); }
  function showError(msg) { var n = $("#app-error"); n.textContent = msg || ""; n.hidden = !msg; }

  /* ---------- where the requests come from ---------- */

  function readLocal() {
    try { var raw = localStorage.getItem(LOCAL_KEY); var list = raw ? JSON.parse(raw) : []; return Array.isArray(list) ? list : []; }
    catch (e) { return []; }
  }
  function writeLocal(list) { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(list)); } catch (e) { /* not saved */ } }

  var localStore = {
    load: function () { return Promise.resolve(readLocal()); },
    update: function (id, patch) {
      var list = readLocal(), found = null;
      list.forEach(function (r) { if (r.id === id) { Object.keys(patch).forEach(function (k) { r[k] = patch[k]; }); r.updated_at = new Date().toISOString(); found = r; } });
      writeLocal(list);
      return found ? Promise.resolve(found) : Promise.reject(new Error("missing"));
    },
    isStaff: function () { return Promise.resolve(true); }
  };

  function saveSession() { try { if (S.session) { sessionStorage.setItem(SESSION_KEY, JSON.stringify(S.session)); } else { sessionStorage.removeItem(SESSION_KEY); } } catch (e) { /* storage blocked */ } }
  function loadSession() { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (e) { return null; } }

  function auth(grant, body) {
    return fetch(API + "/auth/v1/token?grant_type=" + grant, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok) { var err = new Error("sign in failed"); err.status = res.status; throw err; }
          return { access: data.access_token, refresh: data.refresh_token, expires: Date.now() + (data.expires_in || 3600) * 1000, email: (data.user && data.user.email) || body.email || "" };
        });
      });
  }
  function token() {
    if (!S.session) { return Promise.reject(new Error("signed out")); }
    if (Date.now() > S.session.expires - 60000) {
      var email = S.session.email;
      return auth("refresh_token", { refresh_token: S.session.refresh }).then(function (fresh) {
        fresh.email = fresh.email || email; S.session = fresh; saveSession(); return fresh.access;
      });
    }
    return Promise.resolve(S.session.access);
  }
  function api(path, opts) {
    opts = opts || {};
    return token().then(function (t) {
      var headers = { apikey: KEY, Authorization: "Bearer " + t, "Content-Type": "application/json" };
      Object.keys(opts.headers || {}).forEach(function (k) { headers[k] = opts.headers[k]; });
      return fetch(API + "/rest/v1/" + path, { method: opts.method || "GET", headers: headers, body: opts.body });
    }).then(function (res) {
      if (res.status === 401) { signOut(true); throw new Error("expired"); }
      return res;
    });
  }
  var remoteStore = {
    load: function () {
      return api("site_requests?site=eq." + encodeURIComponent(SITE) + "&select=*&order=created_at.desc&limit=500")
        .then(function (res) { if (!res.ok) { throw new Error("load"); } return res.json(); });
    },
    update: function (id, patch) {
      var body = {}; Object.keys(patch).forEach(function (k) { body[k] = patch[k]; });
      body.updated_at = new Date().toISOString();
      return api("site_requests?id=eq." + encodeURIComponent(id), { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(body) })
        .then(function (res) { if (!res.ok) { throw new Error("save"); } return res.json(); })
        .then(function (rows) { if (!rows || !rows.length) { throw new Error("save"); } return rows[0]; });
    },
    isStaff: function () {
      return api("rpc/is_site_staff", { method: "POST", body: JSON.stringify({ target_site: SITE }) })
        .then(function (res) { return res.ok ? res.json() : false; })
        .then(function (v) { return v === true; });
    }
  };
  var store = CONNECTED ? remoteStore : localStore;

  /* ---------- reading a request ---------- */

  function rowById(id) { for (var i = 0; i < S.rows.length; i++) { if (S.rows[i].id === id) { return S.rows[i]; } } return null; }
  function details(row) { return row && row.details && typeof row.details === "object" ? row.details : {}; }

  function summary(row) {
    var d = details(row);
    if (row.kind === "quote") {
      var bits = [d.event, shortDate(d.date)].filter(has);
      if (d.ref && d.ref.title) { bits.push("wants one like " + d.ref.title); }
      else if (d.ice && d.ice.length) { bits.push(d.ice.join(", ")); }
      return bits.join(", ");
    }
    if (row.kind === "dryice") {
      return [has(d.qty) && has(d.size) ? d.qty + " x " + d.size + " lb" : "", has(d.total) ? "$" + d.total : "", shortDate(d.date), clockText(d.time)].filter(has).join(", ");
    }
    return [d.about, shortDate(d.date), has(d.size) ? "group of " + d.size : ""].filter(has).join(", ");
  }

  function fields(row) {
    var d = details(row), out = [];
    if (row.kind === "quote") {
      out.push(["Event", [d.event, prettyDate(d.date)].filter(has).join(", ")]);
      out.push(["When", daysAway(d.date)]);
      out.push(["Venue or town", d.venue]);
      out.push(["Guests", d.guests]);
      out.push(["Kind of ice", (d.ice || []).join(", ")]);
      out.push(["Catalog number", d.code]);
      out.push(["File", has(d.file) ? d.file + " (name only: files are not uploaded in this concept)" : ""]);
      out.push(["Heard via", d.heard]);
    } else if (row.kind === "dryice") {
      out.push(["Order", has(d.qty) && has(d.size) ? d.qty + " x " + d.size + " lb" : ""]);
      out.push(["Total at pickup", has(d.total) ? "$" + d.total : ""]);
      out.push(["Pickup", [prettyDate(d.date), clockText(d.time)].filter(has).join(" at ")]);
      out.push(["When", daysAway(d.date)]);
    } else {
      out.push(["Asking about", d.about]);
      out.push(["Date in mind", prettyDate(d.date)]);
      out.push(["Group size", d.size]);
    }
    out.push(["Phone", row.phone]);
    out.push(["Email", row.email]);
    return out.filter(function (pair) { return has(pair[1]); });
  }

  function plainText(row) {
    var lines = [(KIND[row.kind] || "Request") + " from " + row.name, "Received " + fullWhen(row.created_at), ""];
    var d = details(row);
    if (d.ref && d.ref.title) { lines.push("Wants one like: " + d.ref.title + (d.ref.cat ? " (" + d.ref.cat + ")" : "")); }
    fields(row).forEach(function (pair) { lines.push(pair[0] + ": " + pair[1]); });
    if (has(row.message)) { lines.push("", "Their note: " + row.message); }
    if (has(row.staff_notes)) { lines.push("", "Staff notes: " + row.staff_notes); }
    return lines.join("\n");
  }

  function visible() {
    var q = S.q.trim().toLowerCase();
    return S.rows.filter(function (row) {
      if (S.kind !== "all" && row.kind !== S.kind) { return false; }
      var st = row.status || "new";
      if (S.status === "open" && !(st === "new" || st === "working")) { return false; }
      if (S.status !== "open" && S.status !== "all" && st !== S.status) { return false; }
      if (!q) { return true; }
      var hay = [row.name, row.email, row.phone, row.message, row.staff_notes, JSON.stringify(details(row))].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1 || (digits(q).length >= 4 && digits(row.phone).indexOf(digits(q)) !== -1);
    });
  }

  /* ---------- painting ---------- */

  function paintStats() {
    var n = { "new": 0, working: 0, done: 0, week: 0 }, cutoff = Date.now() - 7 * 86400000;
    S.rows.forEach(function (r) {
      var st = r.status || "new";
      if (n[st] !== undefined && st !== "week") { n[st] += 1; }
      if (new Date(r.created_at).getTime() >= cutoff) { n.week += 1; }
    });
    $("#n-new").textContent = n["new"]; $("#n-working").textContent = n.working; $("#n-done").textContent = n.done; $("#n-week").textContent = n.week;
    document.title = (n["new"] ? "(" + n["new"] + ") " : "") + "Staff inbox | Nadeau's Ice Sculptures concept";
  }

  function paintPickups() {
    var today = todayIso();
    var list = S.rows.filter(function (r) {
      var st = r.status || "new", d = details(r);
      return r.kind === "dryice" && (st === "new" || st === "working") && validIso(d.date) && d.date >= today;
    }).sort(function (a, b) {
      var da = details(a), db = details(b);
      return da.date === db.date ? (parseFloat(da.time) || 0) - (parseFloat(db.time) || 0) : (da.date < db.date ? -1 : 1);
    }).slice(0, 6);
    var box = $("#pickups"), ul = $("#pickups-list");
    ul.textContent = "";
    box.hidden = !list.length;
    list.forEach(function (r) {
      var d = details(r), li = el("li");
      li.appendChild(el("strong", null, [d.date === today ? "Today" : shortDate(d.date), clockText(d.time)].filter(has).join(", ")));
      var b = el("button", { type: "button" }, [has(d.qty) && has(d.size) ? d.qty + " x " + d.size + " lb" : "", has(d.total) ? "$" + d.total : "", r.name].filter(has).join(", "));
      b.addEventListener("click", function () { openRow(r.id); });
      li.appendChild(b);
      ul.appendChild(li);
    });
  }

  function paintChips() {
    [["#kind-chips", KIND_FILTERS, "kind"], ["#status-chips", STATUS_FILTERS, "status"]].forEach(function (cfg) {
      var holder = $(cfg[0]);
      if (!holder.childElementCount) {
        cfg[1].forEach(function (pair) {
          var b = el("button", { type: "button", "class": "chip", "data-value": pair[0] }, pair[1]);
          b.addEventListener("click", function () { S[cfg[2]] = pair[0]; paint(); });
          holder.appendChild(b);
        });
      }
      Array.prototype.forEach.call(holder.children, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-value") === S[cfg[2]] ? "true" : "false"); });
    });
  }

  function paintList() {
    var rows = visible(), holder = $("#list");
    holder.textContent = "";
    $("#list-count").textContent = rows.length + (rows.length === 1 ? " request" : " requests") + (S.rows.length !== rows.length ? " shown, " + S.rows.length + " in total" : "");
    if (!rows.length) {
      var empty = el("div", { "class": "slab empty" });
      empty.appendChild(el("p", { "class": "slab__title" }, S.rows.length ? "Nothing matches" : "No requests yet"));
      empty.appendChild(el("p", null, S.rows.length ? "Try another filter or clear the search." : (CONNECTED ? "When someone sends a quote request, a dry ice reservation or an Ice House inquiry on the website, it shows up here." : "Send a request from the site on this device, or add samples below to see how they look.")));
      holder.appendChild(empty);
      return;
    }
    rows.forEach(function (r) {
      var st = r.status || "new";
      var b = el("button", { type: "button", "class": "rowcard" + (st === "done" || st === "archived" ? " is-quiet" : ""), "data-id": r.id, "aria-current": r.id === S.openId ? "true" : "false" });
      var top = el("span", { "class": "rowcard__top" });
      top.appendChild(el("span", { "class": "dot dot--" + st, title: STATUS[st] || st }));
      top.appendChild(el("span", { "class": "rowcard__name" }, r.name || "No name"));
      top.appendChild(el("span", { "class": "rowcard__when" }, timeAgo(r.created_at)));
      b.appendChild(top);
      var meta = el("span", { "class": "rowcard__meta" });
      meta.appendChild(el("span", { "class": "tag" }, KIND[r.kind] || r.kind));
      meta.appendChild(el("span", { "class": "tag tag--plain" }, STATUS[st] || st));
      if (r.sample) { meta.appendChild(el("span", { "class": "tag tag--plain" }, "Sample")); }
      b.appendChild(meta);
      b.appendChild(el("span", { "class": "rowcard__sum" }, summary(r)));
      b.addEventListener("click", function () { openRow(r.id); });
      holder.appendChild(b);
    });
  }

  function paintDetail() {
    var box = $("#detail"), row = S.openId ? rowById(S.openId) : null;
    box.textContent = "";
    $("#layout").classList.toggle("has-open", !!row);
    if (!row) {
      var empty = el("div", { "class": "adm-detail__empty" });
      empty.appendChild(el("p", { "class": "slab__title" }, "No request open"));
      empty.appendChild(el("p", null, "Pick a request from the list to read it, change its status or add a note."));
      box.appendChild(empty);
      return;
    }
    var st = row.status || "new", d = details(row);

    var back = el("button", { type: "button", "class": "btn btn--ghost btn--sm adm-back" }, "Back to the list");
    back.addEventListener("click", function () { S.openId = null; paint(); });
    box.appendChild(back);

    var head = el("div", { "class": "dhead" });
    var tags = el("div", { "class": "rowcard__meta" });
    tags.appendChild(el("span", { "class": "tag" }, KIND[row.kind] || row.kind));
    tags.appendChild(el("span", { "class": "tag tag--plain" }, STATUS[st] || st));
    if (row.sample) { tags.appendChild(el("span", { "class": "tag tag--plain" }, "Sample")); }
    head.appendChild(tags);
    head.appendChild(el("h2", null, row.name || "No name"));
    head.appendChild(el("p", { "class": "dhead__when" }, "Received " + fullWhen(row.created_at) + (row.updated_at ? ". Last changed " + fullWhen(row.updated_at) + "." : ".")));
    box.appendChild(head);

    var contact = el("div", { "class": "btnrow" });
    if (has(row.phone) && digits(row.phone).length >= 7) {
      contact.appendChild(el("a", { "class": "btn btn--ice btn--sm", href: telHref(row.phone) }, "Call " + row.phone));
      contact.appendChild(el("a", { "class": "btn btn--ghost btn--sm", href: "sms:" + telHref(row.phone).slice(4) }, "Text"));
    }
    if (has(row.email)) {
      var subject = row.kind === "quote" ? "Your ice quote from Nadeau's" : row.kind === "dryice" ? "Your dry ice order at Nadeau's" : "Your Ice House inquiry";
      contact.appendChild(el("a", { "class": "btn btn--ghost btn--sm", href: "mailto:" + encodeURIComponent(row.email).replace(/%40/g, "@") + "?subject=" + encodeURIComponent(subject) }, "Email"));
    }
    var copy = el("button", { type: "button", "class": "btn btn--ghost btn--sm" }, "Copy details");
    copy.addEventListener("click", function () {
      var text = plainText(row);
      var done = function () { copy.textContent = "Copied"; window.setTimeout(function () { copy.textContent = "Copy details"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, function () { copy.textContent = "Copy failed"; }); }
      else { copy.textContent = "Copy not supported"; }
    });
    contact.appendChild(copy);
    box.appendChild(contact);

    if (d.ref && d.ref.title) {
      var ref = el("div", { "class": "dref" });
      if (/^[a-z0-9-]+$/.test(String(d.ref.id || ""))) {
        ref.appendChild(el("img", { src: "../img/thumb/" + d.ref.id + ".webp", alt: d.ref.title, width: "96", height: "96" }));
      } else { ref.appendChild(el("span")); }
      var refText = el("div");
      refText.appendChild(el("p", { "class": "dref__k" }, "Wants one like this"));
      refText.appendChild(el("p", { "class": "dref__v" }, d.ref.title + (d.ref.cat ? " (" + d.ref.cat + ")" : "")));
      if (/^[a-z0-9-]+$/.test(String(d.ref.id || ""))) {
        refText.appendChild(el("a", { href: "../img/work/" + d.ref.id + ".webp", target: "_blank", rel: "noopener" }, "Open the full photo"));
      }
      ref.appendChild(refText);
      box.appendChild(ref);
    }

    var dl = el("dl", { "class": "kv" });
    fields(row).forEach(function (pair) { dl.appendChild(el("dt", null, pair[0])); dl.appendChild(el("dd", null, String(pair[1]))); });
    box.appendChild(dl);

    if (has(row.message)) {
      var note = el("div", { "class": "dblock" });
      note.appendChild(el("p", { "class": "dblock__h" }, row.kind === "quote" ? "Their description" : "Their note"));
      note.appendChild(el("p", { style: "white-space:pre-wrap;overflow-wrap:anywhere" }, row.message));
      box.appendChild(note);
    }

    var statusBlock = el("div", { "class": "dblock" });
    statusBlock.appendChild(el("p", { "class": "dblock__h" }, "Status"));
    var bar = el("div", { "class": "statusbar", role: "group", "aria-label": "Status" });
    var saved = el("p", { "class": "dsaved", role: "status" });
    Object.keys(STATUS).forEach(function (key) {
      var b = el("button", { type: "button", "class": "chip", "aria-pressed": key === st ? "true" : "false" }, STATUS[key]);
      b.addEventListener("click", function () {
        if (key === (row.status || "new")) { return; }
        save(row.id, { status: key }, saved, "Status set to " + STATUS[key] + ".");
      });
      bar.appendChild(b);
    });
    statusBlock.appendChild(bar);
    box.appendChild(statusBlock);

    var notes = el("div", { "class": "dblock dnotes" });
    notes.appendChild(el("label", { "class": "dblock__h", "for": "staff-notes" }, "Staff notes (only staff see these)"));
    var area = el("textarea", { id: "staff-notes", rows: "4", maxlength: "4000" });
    area.value = row.staff_notes || "";
    notes.appendChild(area);
    var saveBtn = el("button", { type: "button", "class": "btn btn--ghost btn--sm" }, "Save note");
    saveBtn.style.justifySelf = "start";
    saveBtn.addEventListener("click", function () { save(row.id, { staff_notes: area.value.trim() || null }, saved, "Note saved."); });
    notes.appendChild(saveBtn);
    notes.appendChild(saved);
    box.appendChild(notes);
  }

  function notesDirty() {
    var area = $("#staff-notes"), row = S.openId ? rowById(S.openId) : null;
    return !!(area && row && area.value.trim() !== String(row.staff_notes || "").trim());
  }
  function paint(keepDetail) {
    paintStats(); paintPickups(); paintChips(); paintList();
    if (!keepDetail) { paintDetail(); }
  }

  function openRow(id) {
    S.openId = id;
    paint();
    var box = $("#detail");
    if (!wide.matches) { box.scrollTop = 0; box.focus(); }
  }

  function save(id, patch, statusNode, okText) {
    statusNode.classList.remove("is-bad");
    statusNode.textContent = "Saving";
    store.update(id, patch).then(function (fresh) {
      S.rows = S.rows.map(function (r) { return r.id === id ? fresh : r; });
      paint();
      var node = $(".dsaved");
      if (node) { node.textContent = okText; }
    }).catch(function () {
      statusNode.classList.add("is-bad");
      statusNode.textContent = "Could not save. Check your connection and try again.";
    });
  }

  function load(quiet) {
    return store.load().then(function (rows) {
      S.rows = (Array.isArray(rows) ? rows : []).slice().sort(function (x, y) { return String(y.created_at || "").localeCompare(String(x.created_at || "")); });
      S.loadedAt = new Date();
      showError("");
      $("#updated").textContent = "Last checked " + S.loadedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + (CONNECTED ? ". This page checks again every minute." : ".");
      if (S.openId && !rowById(S.openId)) { S.openId = null; }
      if (!S.openId && wide.matches) { var first = visible()[0]; if (first) { S.openId = first.id; } }
      paint(quiet && notesDirty());
    }).catch(function (err) {
      if (err && err.message === "expired") { return; }
      showError("Could not load requests. Check your connection and press Refresh.");
    });
  }

  /* ---------- export ---------- */

  function exportCsv() {
    var rows = visible();
    var head = ["Received", "Kind", "Status", "Name", "Phone", "Email", "Summary", "Their note", "Staff notes"];
    var cell = function (v) {
      var s = String(v === undefined || v === null ? "" : v);
      if (/^[=+\-@\t\r]/.test(s)) { s = "'" + s; }   /* so a spreadsheet reads it as text, never as a formula */
      return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    var lines = [head.join(",")];
    rows.forEach(function (r) {
      var d = details(r), sum = summary(r);
      if (d.ref && d.ref.title && sum.indexOf(d.ref.title) === -1) { sum += ", wants one like " + d.ref.title; }
      lines.push([fullWhen(r.created_at), KIND[r.kind] || r.kind, STATUS[r.status || "new"] || r.status, r.name, r.phone, r.email, sum, r.message, r.staff_notes].map(cell).join(","));
    });
    var blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    var a = el("a", { href: URL.createObjectURL(blob), download: "nadeau-requests-" + todayIso() + ".csv" });
    document.body.appendChild(a); a.click();
    window.setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- demo mode samples ---------- */

  function nextPickupDay() {
    var iso = todayIso();
    for (var i = 0; i < 8; i++) { if (DRY_DAYS.indexOf(dayOfIso(iso)) !== -1 && i > 0) { return iso; } iso = addDays(iso, 1); }
    return todayIso();
  }
  function addSamples() {
    var list = readLocal(), now = Date.now();
    var make = function (minutesAgo, row) {
      row.id = "local-sample-" + now.toString(36) + "-" + minutesAgo;
      row.created_at = new Date(now - minutesAgo * 60000).toISOString();
      row.site = SITE; row.status = row.status || "new"; row.staff_notes = row.staff_notes || null; row.updated_at = null; row.sample = true;
      return row;
    };
    list.unshift(
      make(4, { kind: "quote", name: "Sample Couple", email: "sample@example.com", phone: "(708) 555-0100", message: "Sample entry. One like the blossom bar, with our monogram on the front.", details: { date: addDays(todayIso(), 42), event: "Wedding", venue: "Oak Park", guests: "180", ice: ["Ice bar"], code: "", file: "", heard: "Friend", ref: { id: "bar-blossoms", title: "Bar with frozen blossoms", cat: "Ice bars" } } }),
      make(38, { kind: "dryice", name: "Sample Caller", email: null, phone: "(708) 555-0117", message: null, details: { size: "25", qty: 2, total: 100, date: nextPickupDay(), time: 10 } }),
      make(190, { kind: "icehouse", name: "Sample Teacher", email: null, phone: "(708) 555-0142", message: "Sample entry. Field trip for a fourth grade class.", status: "working", staff_notes: "Sample note. Called back, holding two dates.", details: { about: "Tour", date: "", size: "24" } })
    );
    writeLocal(list);
    load();
  }

  /* ---------- signing in and out ---------- */

  function showGate() { $("#gate").hidden = false; $("#app").hidden = true; $("#who").hidden = true; $("#si-email").focus(); }
  function showApp() {
    $("#gate").hidden = true; $("#app").hidden = false;
    if (CONNECTED && S.session) { $("#who").hidden = false; $("#who-email").textContent = S.session.email || ""; }
  }
  function signOut(expired) {
    if (S.session && !expired) { fetch(API + "/auth/v1/logout", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + S.session.access } }).catch(function () {}); }
    S.session = null; S.rows = []; S.openId = null; S.q = ""; saveSession();
    $("#search").value = "";
    paint();   /* empties the list and the open request, so nothing stays in the page after sign out */
    showGate();
    var err = $("#si-error");
    err.textContent = expired ? "Your sign in ended. Sign in again." : ""; err.hidden = !expired;
  }
  function enter() {
    showApp();
    store.isStaff().then(function (ok) {
      if (!ok) {
        S.rows = []; paint();
        showError("This account is signed in, but it is not on the staff list for this site. Ask whoever manages the site to add this email.");
        return;
      }
      return load();
    }).catch(function (err) {
      if (err && err.message === "expired") { return; }
      showError("Could not reach the database. Check your connection and press Refresh.");
    });
  }

  function wire() {
    $("#refresh").addEventListener("click", function () { load(); });
    $("#export").addEventListener("click", exportCsv);
    $("#search").addEventListener("input", function (e) { S.q = e.target.value; paint(notesDirty()); });
    $("#signout").addEventListener("click", function () { signOut(false); });
    $("#add-samples").addEventListener("click", addSamples);
    var clear = $("#clear-demo"), armed = false;
    clear.addEventListener("click", function () {
      if (!armed) { armed = true; clear.textContent = "Tap again to clear"; window.setTimeout(function () { armed = false; clear.textContent = "Clear demo requests"; }, 4000); return; }
      armed = false; clear.textContent = "Clear demo requests"; writeLocal([]); S.openId = null; load();
    });
    $("#signin").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#si-email").value.trim(), pw = $("#si-pw").value, err = $("#si-error");
      if (!email || !pw) { err.hidden = false; err.textContent = "Enter your email and password."; return; }
      var btn = $('#signin button[type="submit"]');
      btn.disabled = true; err.hidden = true;
      auth("password", { email: email, password: pw }).then(function (session) {
        S.session = session; saveSession();
        $("#si-pw").value = "";
        btn.disabled = false;
        enter();
      }).catch(function (ex) {
        btn.disabled = false; err.hidden = false;
        err.textContent = ex && ex.status === 400 ? "That email and password do not match a staff account." : "Could not reach the sign in service. Check your connection and try again.";
      });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && S.openId && !wide.matches) { S.openId = null; paint(); } });
    window.setInterval(function () { if (CONNECTED && S.session && !document.hidden) { load(true); } }, 60000);
    window.addEventListener("storage", function (e) { if (!CONNECTED && e.key === LOCAL_KEY) { load(true); } });
  }

  wire();
  if (!CONNECTED) {
    $("#demo-banner").hidden = false; $("#demo-tools").hidden = false;
    showApp(); load();
  } else {
    S.session = loadSession();
    if (S.session) { enter(); } else { showGate(); }
  }
})();
