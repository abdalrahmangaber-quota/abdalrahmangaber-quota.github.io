/* ==========================================================================
   0xΛBDØ_, interface behaviour
   Vanilla JS. Renders the sections from data.js, handles navigation, the two
   themes, English/Arabic RTL, the project detail overlay and the lab demos.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  var state = {
    lang: "en",
    theme: "dark",
    filter: "all",
    status: "all",
    q: "",
    section: "home"
  };
  try {
    state.lang = localStorage.getItem("lang") === "ar" ? "ar" : "en";
    state.theme = localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch (e) {}

  function t(key) {
    var d = I18N[state.lang] || I18N.en;
    return d[key] !== undefined ? d[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  }
  function tx(obj) {
    if (!obj) return "";
    return obj[state.lang] || obj.en || "";
  }
  function projectById(id) {
    for (var i = 0; i < DATA.projects.length; i++) if (DATA.projects[i].id === id) return DATA.projects[i];
    return null;
  }

  /* ------------------------------------------------------------------ icons */
  var ICONS = {
    home: '<path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    user: '<circle cx="12" cy="8.5" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c.8-3.6 3.8-5.6 7.5-5.6s6.7 2 7.5 5.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    layers: '<path d="M12 3.5l8 4.2-8 4.3-8-4.3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 12.2l8 4.3 8-4.3M4 16.4l8 4.3 8-4.3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    branch: '<circle cx="6.5" cy="6" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="6.5" cy="18" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="9.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 8.2v7.6M17.5 11.7c0 3-3.2 3.4-6.2 3.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    flask: '<path d="M9.5 3.5h5M10.5 3.5v5.2L5.4 18a2 2 0 001.7 3h9.8a2 2 0 001.7-3l-5.1-9.3V3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.6 14.5h8.8" stroke="currentColor" stroke-width="1.5"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 7l7.5 5.5L19.5 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    users: '<circle cx="9" cy="8.6" r="3.1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.2 19.4c.7-3 3-4.6 5.8-4.6s5.1 1.6 5.8 4.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M16 6.2a2.9 2.9 0 010 5.6M17.4 14.9c2 .5 3.3 2 3.7 4.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
  };

  var NAV = [
    { id: "home", key: "nav_home", icon: "home" },
    { id: "about", key: "nav_about", icon: "user" },
    { id: "projects", key: "nav_projects", icon: "grid" },
    { id: "stack", key: "nav_stack", icon: "layers" },
    { id: "journey", key: "nav_journey", icon: "branch" },
    { id: "lab", key: "nav_lab", icon: "flask" },
    { id: "teams", key: "nav_teams", icon: "users" },
    { id: "contact", key: "nav_contact", icon: "mail" }
  ];

  /* ------------------------------------------------------------- theme/lang */
  function applyTheme() {
    if (state.theme === "light") root.setAttribute("data-theme", "light");
    else root.setAttribute("data-theme", "dark");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#f4f5f2" : "#05060a");
    $$("#themeBtn, #themeBtnM").forEach(function (b) {
      b.setAttribute("aria-label", state.theme === "light" ? t("theme_dark") : t("theme_light"));
    });
  }
  function toggleTheme() {
    state.theme = state.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", state.theme); } catch (e) {}
    applyTheme();
  }

  function applyLang() {
    root.setAttribute("lang", state.lang);
    root.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var v = t(key);
      if (v !== key) el.textContent = v;
    });
    $$(".langLabel, #langLabel").forEach(function (el) { el.textContent = t("lang_switch"); });
    $$("#langBtn, #langBtnM").forEach(function (b) { b.setAttribute("aria-label", t("lang_label")); });
    var si = $("#searchInput");
    if (si) { si.placeholder = t("search_ph"); si.setAttribute("aria-label", t("search_label")); }
    var sc = $("#searchClear");
    if (sc) sc.setAttribute("aria-label", t("search_clear"));
    document.title = state.lang === "ar"
      ? "0xΛBDØ_، عبدالرحمن جابر · مطور سوفتوير"
      : "0xΛBDØ_, Abdalrahman Gaber · Software developer";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", state.lang === "ar"
      ? "عبدالرحمن (عبده) جابر، مطور سوفتوير وطالب تكنولوجيا المعلومات في مصر. تطبيقات Flutter وأندرويد، خدمات باك إند، ألعاب C#، جرافيكس، وفيرموير ESP32."
      : "Abdalrahman (Abdo) Gaber, software developer and IT student in Egypt. Flutter and Android apps, backend services, C# games, computer graphics, ESP32 firmware and hardware-connected systems.");
    applyTheme();
    renderAll();
  }
  function toggleLang() {
    state.lang = state.lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", state.lang); } catch (e) {}
    applyLang();
    setTimeout(function () { typeHero(true); }, 60);
  }

  /* --------------------------------------------------------------- sidebar */
  function renderNav() {
    var nav = $("#railNav");
    nav.innerHTML = NAV.map(function (n, i) {
      return '<a class="navlink" href="#' + n.id + '" data-nav="' + n.id + '" aria-label="' + t(n.key) + '">' +
        '<span class="navlink__ico"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' + ICONS[n.icon] + "</svg></span>" +
        '<span class="navlink__label">' + t(n.key) + "</span>" +
        '<span class="navlink__num mono">' + (i === 0 ? "00" : String(i).padStart(2, "0")) + "</span>" +
        '<span class="navlink__tip">' + t(n.key) + "</span>" +
        "</a>";
    }).join("");
  }

  function setActive(id) {
    state.section = id;
    $$(".navlink").forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === id);
    });
  }

  // Deterministic fallback for the rail highlight: the observer below can miss
  // a section when the page is rebuilt (language switch), so recompute from the
  // scroll position whenever the nav is re-rendered.
  function syncActive() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var cut = y + window.innerHeight * 0.42;
    var id = NAV[0].id;
    NAV.forEach(function (n) {
      var el = document.getElementById(n.id);
      if (el && el.offsetTop <= cut) id = n.id;
    });
    setActive(id);
  }

  function initSpy() {
    // A scroll listener is authoritative here: an IntersectionObserver can
    // miss the section you land on when the jump is instant (anchor click,
    // language re-render, scroll restore), which left the rail on a stale item.
    var raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; syncActive(); });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    syncActive();
  }

  function initRail() {
    var rail = $("#rail"), toggle = $("#railToggle");
    var collapsed = false;
    try { collapsed = localStorage.getItem("rail") === "collapsed"; } catch (e) {}
    if (collapsed) { rail.classList.add("is-collapsed"); document.body.classList.add("rail-collapsed"); }
    toggle.addEventListener("click", function () {
      rail.classList.toggle("is-collapsed");
      var isC = rail.classList.contains("is-collapsed");
      document.body.classList.toggle("rail-collapsed", isC);
      toggle.setAttribute("aria-expanded", isC ? "false" : "true");
      toggle.setAttribute("aria-label", isC ? t("nav_expand") : t("nav_collapse"));
      try { localStorage.setItem("rail", isC ? "collapsed" : "open"); } catch (e) {}
    });

    var menu = $("#menuBtn"), scrim = $("#scrim");
    function closeDrawer() {
      rail.classList.remove("is-open");
      scrim.hidden = true;
      menu.setAttribute("aria-expanded", "false");
    }
    menu.addEventListener("click", function () {
      var open = !rail.classList.contains("is-open");
      rail.classList.toggle("is-open", open);
      scrim.hidden = !open;
      menu.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { var f = rail.querySelector(".navlink"); if (f) f.focus(); }
    });
    scrim.addEventListener("click", closeDrawer);
    $("#railNav").addEventListener("click", function (e) {
      if (e.target.closest(".navlink")) closeDrawer();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });
  }

  /* -------------------------------------------------------------- art SVGs */
  function artSVG(kind, seed, big) {
    var s = (seed * 37) % 100;
    var rot = ((seed * 29) % 60) - 30;
    var flip = seed % 2 === 0;
    var g1 = flip ? "var(--acc)" : "var(--cyan)";
    var g2 = flip ? "var(--cyan)" : "var(--acc)";
    var g = '<defs><linearGradient id="g' + seed + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + g1 + '" stop-opacity=".9"/>' +
      '<stop offset="1" stop-color="' + g2 + '" stop-opacity=".3"/></linearGradient></defs>';
    var body = "", i, a, x, y;
    var open = '<g transform="rotate(' + rot + ' 50 50)">', close = "</g>";

    if (kind === "orbit") {
      body = '<circle cx="50" cy="50" r="' + (10 + (seed % 4) * 2) + '" fill="none" stroke="url(#g' + seed + ')" stroke-width="1"/>';
      var rings = 3 + (seed % 3);
      for (i = 0; i < rings; i++) {
        a = (i / rings) * Math.PI * 2 + s / 90;
        body += '<ellipse cx="50" cy="50" rx="' + (22 + i * 8) + '" ry="' + (9 + i * 5) + '" fill="none" stroke="var(--line2)" stroke-width=".7" transform="rotate(' + (i * 34 + s) + ' 50 50)"/>';
        x = 50 + Math.cos(a) * (22 + i * 8); y = 50 + Math.sin(a) * (9 + i * 5);
        body += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.7" fill="var(--cyan)"/>';
      }
      body = open + body + close;
    } else if (kind === "grid") {
      var step = 10 + (seed % 4) * 2;
      for (i = 0; i <= 100; i += step) {
        body += '<line x1="' + i + '" y1="6" x2="' + i + '" y2="94" stroke="var(--line2)" stroke-width=".55"/>';
        body += '<line x1="6" y1="' + i + '" x2="94" y2="' + i + '" stroke="var(--line2)" stroke-width=".55"/>';
      }
      var blocks = 3 + (seed % 4);
      for (i = 0; i < blocks; i++) {
        x = 12 + ((s * (i + 3)) % (78 - step)); y = 12 + ((s * (i + 5)) % (78 - step));
        body += '<rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + (step * (1 + (i % 2))) + '" height="' + (step * (1 + (i % 3))) + '" fill="url(#g' + seed + ')" opacity="' + (0.22 + i * 0.15).toFixed(2) + '"/>';
      }
      var pth = "M8 " + (70 - seed % 30);
      for (i = 0; i < 6; i++) pth += " L" + (10 + i * 16) + " " + (20 + ((s * (i + 2)) % 60));
      body += '<path d="' + pth + '" fill="none" stroke="var(--acc)" stroke-width="1" opacity=".85"/>';
    } else if (kind === "pulse") {
      var amp = 16 + (seed % 5) * 5, ph = s / 14, d = "M6 55 ";
      for (i = 0; i < 16; i++) {
        x = 6 + i * 5.9;
        y = 52 + Math.sin((i + ph) * 0.85) * (i === 7 ? amp : amp * 0.32);
        d += "L" + x.toFixed(1) + " " + y.toFixed(1) + " ";
      }
      body = '<path d="' + d + '" fill="none" stroke="url(#g' + seed + ')" stroke-width="1.7" stroke-linejoin="round"/>' +
        '<line x1="6" y1="52" x2="94" y2="52" stroke="var(--line2)" stroke-width=".6" stroke-dasharray="2 3"/>';
    } else if (kind === "wave") {
      var bars = 14 + (seed % 7), bw = 90 / bars, ph2 = seed * 1.7;
      for (i = 0; i < bars; i++) {
        var hh = 6 + Math.abs(Math.sin(i * 0.62 + ph2)) * (i % 3 === 0 ? 46 : 24) + (seed % 5);
        body += '<rect x="' + (6 + i * bw).toFixed(1) + '" y="' + (52 - hh / 2).toFixed(1) + '" width="' + (bw * 0.44).toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="' + (bw * 0.22).toFixed(1) + '" fill="' + (i % 4 === 0 ? "var(--cyan)" : "var(--acc)") + '" opacity="' + (0.3 + (hh / 60) * 0.65).toFixed(2) + '"/>';
      }
    } else if (kind === "poly") {
      var n = 5 + (seed % 4), pts = [];
      for (i = 0; i < n; i++) {
        a = (i / n) * Math.PI * 2 - Math.PI / 2;
        var r = 20 + ((i * 13 + s) % 24);
        pts.push((50 + Math.cos(a) * r).toFixed(1) + "," + (50 + Math.sin(a) * r).toFixed(1));
      }
      body = open + '<polygon points="' + pts.join(" ") + '" fill="url(#g' + seed + ')" fill-opacity=".14" stroke="url(#g' + seed + ')" stroke-width="1.2"/>' +
        '<polygon points="' + pts.slice(0, 3).join(" ") + '" fill="none" stroke="var(--cyan)" stroke-width=".7" opacity=".75"/>' + close;
    } else if (kind === "link") {
      var r2 = 8 + (seed % 4);
      body = open + '<circle cx="' + (34 - (seed % 4)) + '" cy="50" r="' + r2 + '" fill="none" stroke="url(#g' + seed + ')" stroke-width="1.3"/>' +
        '<circle cx="' + (66 + (seed % 4)) + '" cy="50" r="' + (r2 + 2) + '" fill="none" stroke="var(--cyan)" stroke-width="1.3"/>' +
        '<line x1="45" y1="50" x2="55" y2="50" stroke="var(--acc)" stroke-width="1.3"/>' +
        '<line x1="34" y1="' + (39 - (seed % 5)) + '" x2="34" y2="16" stroke="var(--line2)" stroke-width=".8"/>' +
        '<line x1="66" y1="' + (61 + (seed % 5)) + '" x2="66" y2="84" stroke="var(--line2)" stroke-width=".8"/>' +
        '<circle cx="34" cy="14" r="2" fill="var(--acc)"/><circle cx="66" cy="86" r="2" fill="var(--cyan)"/>' + close;
    } else if (kind === "arch") {
      var hw = 16 + (seed % 6) * 2;
      body = '<path d="M' + (50 - hw - 6) + ' 80V50a' + (hw + 6) + ' ' + (hw + 6) + ' 0 0 1 ' + (hw + 6) * 2 + ' 0v30" fill="none" stroke="url(#g' + seed + ')" stroke-width="1.4"/>' +
        '<path d="M' + (50 - hw) + ' 80V52a' + hw + ' ' + hw + ' 0 0 1 ' + hw * 2 + ' 0v28" fill="none" stroke="var(--line2)" stroke-width=".8"/>' +
        '<line x1="10" y1="80" x2="90" y2="80" stroke="var(--acc)" stroke-width="1.2"/>';
      for (i = 0; i < 4 + (seed % 3); i++) body += '<circle cx="' + (18 + i * (64 / (3 + (seed % 3)))) + '" cy="80" r="1.6" fill="var(--cyan)"/>';
    } else if (kind === "cube") {
      var k = 0.72 + (seed % 5) * 0.07;
      body = open + '<g transform="scale(' + k.toFixed(2) + ') translate(' + (50 * (1 - k) / k).toFixed(1) + ' ' + (50 * (1 - k) / k).toFixed(1) + ')" fill="none" stroke="url(#g' + seed + ')" stroke-width="' + (1.2 / k).toFixed(2) + '">' +
        '<path d="M50 20L78 36v28L50 80 22 64V36z"/><path d="M50 20v30M50 50l28-14M50 50L22 36M50 50v30"/></g>' +
        '<circle cx="50" cy="50" r="2" fill="var(--cyan)"/>' + close;
    } else {
      for (i = 0; i < 4; i++) {
        var rr = 22 + i * (6 + seed % 5);
        body += '<path d="M' + (50 - rr) + ' 84a' + rr + ' ' + rr + ' 0 0 1 ' + rr * 2 + ' 0" fill="none" stroke="' + (i === 0 ? "url(#g" + seed + ")" : "var(--line2)") + '" stroke-width="' + (i === 0 ? 1.5 : 0.8) + '"/>';
      }
      body += '<circle cx="50" cy="84" r="2.4" fill="var(--acc)"/>';
    }
    // card art is 16:9, so the 100x100 drawing is scaled into the middle band
    // that a "slice" fit actually shows; the square detail art needs no scaling
    var wrap = big ? body : '<g transform="translate(50 50) scale(0.6) translate(-50 -50)">' + body + "</g>";
    return '<svg class="art' + (big ? " art--big" : "") + '" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + g + wrap + "</svg>";
  }

  /* --------------------------------------------------------------- projects */
  function statusLabel(s) { return t("status_" + s); }

  function matchCount(catId, statusId) {
    return DATA.projects.filter(function (p) {
      var okCat = catId === "all" || p.cats.indexOf(catId) > -1;
      var okSt = statusId === "all" || p.status === statusId;
      return okCat && okSt;
    }).length;
  }

  function chipRow(list, active, attr, counter) {
    return list.map(function (c) {
      var on = active === c.id;
      return '<button class="chip' + (on ? " is-on" : "") + '" data-' + attr + '="' + c.id + '" aria-pressed="' + on + '">' +
        "<span>" + t(c.key) + "</span><b>" + counter(c.id) + "</b></button>";
    }).join("");
  }

  function renderFilters() {
    var box = $("#filters");
    if (!box) return;
    box.innerHTML =
      '<div class="filters__row"><span class="filters__label mono">' + t("filter_cat") + "</span>" +
      '<div class="chips" role="group" aria-label="' + t("filter_cat") + '">' +
      chipRow(DATA.cats, state.filter, "filter", function (id) { return matchCount(id, state.status); }) + "</div></div>" +
      '<div class="filters__row"><span class="filters__label mono">' + t("filter_status") + "</span>" +
      '<div class="chips chips--status" role="group" aria-label="' + t("filter_status") + '">' +
      chipRow(DATA.statuses, state.status, "status", function (id) { return matchCount(state.filter, id); }) + "</div></div>";
    $$("[data-filter]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        state.filter = b.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
    });
    $$("[data-status]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        state.status = b.getAttribute("data-status");
        renderFilters();
        renderProjects();
      });
    });
  }

  function searchHay(p) {
    var d = tx(p);
    var parts = [p.name, p.latin || "", p.id].concat(p.stack || [], p.platforms || []);
    p.cats.forEach(function (c) { parts.push(t("cat_" + c)); });
    parts.push(d.tag, d.overview, d.problem, d.idea, d.architecture);
    parts = parts.concat(d.features || []);
    return parts.join(" ").toLowerCase();
  }

  function renderProjects() {
    var grid = $("#projectsGrid");
    if (!grid) return;
    var q = (state.q || "").trim().toLowerCase();
    var list = DATA.projects.filter(function (p) {
      if (state.filter !== "all" && p.cats.indexOf(state.filter) < 0) return false;
      if (state.status !== "all" && p.status !== state.status) return false;
      return !q || searchHay(p).indexOf(q) > -1;
    });
    var meta = $("#projectsMeta");
    if (meta) meta.textContent = list.length === DATA.projects.length
      ? DATA.projects.length + " " + t("strip_projects")
      : list.length + " / " + DATA.projects.length;
    if (!list.length) {
      grid.innerHTML = '<p class="empty mono">' + t("search_empty") + "</p>";
      return;
    }
    grid.innerHTML = list.map(function (p, i) {
      var cats = p.cats.length ? p.cats.map(function (c) { return t("cat_" + c); }).join(" · ") : t("cat_unknown");
      var plat = (p.platforms || []).join(" · ");
      var chips = (p.stack || []).slice(0, 3).map(function (s) { return "<i>" + s + "</i>"; }).join("");
      return '<article class="card' + (p.featured ? " card--wide" : "") + ' reveal" data-id="' + p.id + '" style="--i:' + (i % 6) + '">' +
        '<button class="card__hit" type="button" data-open="' + p.id + '" aria-label="' + p.name + ', ' + t("view_details") + '">' +
        '<span class="card__art">' + artSVG(p.art, p.num) + '<span class="card__num mono">' + String(p.num).padStart(2, "0") + "</span></span>" +
        '<span class="card__body">' +
        '<span class="card__cats mono">' + cats + "</span>" +
        '<span class="card__name">' + p.name + "</span>" +
        (p.latin ? '<span class="card__latin mono">' + p.latin + "</span>" : "") +
        '<span class="card__tag">' + tx(p).tag + "</span>" +
        (plat ? '<span class="card__plat mono" dir="ltr">' + plat + "</span>" : "") +
        '<span class="card__foot"><span class="stack-tags">' + chips + "</span>" +
        '<span class="badge badge--' + p.status + '"><i></i>' + statusLabel(p.status) + "</span></span>" +
        "</span></button></article>";
    }).join("");
    $$("[data-open]", grid).forEach(function (b) {
      b.addEventListener("click", function () { openDetail(b.getAttribute("data-open")); });
    });
    observeReveals();
  }


  /* ---------------------------------------------------------------- detail */
  var detail = $("#detail");
  var lastFocus = null;

  function historyFor(id) {
    return (DATA.timeline || []).filter(function (e) { return e.ids.indexOf(id) > -1; });
  }

  function openDetail(id) {
    var p = projectById(id);
    if (!p) return;
    lastFocus = document.activeElement;
    $("#detailPath").textContent = "projects/" + p.id;
    $("#detailNum").textContent = "PROJECT " + String(p.num).padStart(2, "0");
    $("#detailName").textContent = p.name;
    $("#detailTag").textContent = tx(p).tag;
    $("#detailArt").innerHTML = artSVG(p.art, p.num, true);
    $("#detailStatus").innerHTML = '<span class="badge badge--' + p.status + '"><i></i>' + statusLabel(p.status) + "</span>";

    var d = tx(p);
    var n = 0;
    var html = "";

    if (p.note) html += '<p class="dcallout">' + tx(p.note) + "</p>";

    function open(title) {
      n++;
      return '<section class="dblock"><h4 class="dblock__h"><span class="mono">' + String(n).padStart(2, "0") + "</span>" + title + "</h4>";
    }
    function shut() { return "</section>"; }
    function para(text) { return '<p class="dblock__p">' + text + "</p>"; }
    function empty() { return '<p class="dblock__p is-empty">' + t("not_documented") + "</p>"; }
    function chips(list) {
      return '<div class="stack-tags stack-tags--big">' + list.map(function (s) { return '<i dir="ltr">' + s + "</i>"; }).join("") + "</div>";
    }

    html += open(t("detail_overview")) + (d.overview ? para(d.overview) : empty()) + shut();

    var obj = "";
    if (d.problem) obj += para(d.problem);
    if (d.idea) obj += '<p class="dblock__p dblock__p--sub">' + d.idea + "</p>";
    html += open(t("detail_objective")) + (obj || empty()) + shut();

    html += open(t("detail_features")) + (d.features && d.features.length
      ? '<ul class="dlist">' + d.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>"
      : empty()) + shut();

    html += open(t("detail_architecture")) + (d.architecture ? para(d.architecture) : empty()) + shut();

    html += open(t("detail_stack")) + ((p.stack || []).length ? chips(p.stack) : empty()) + shut();

    html += open(t("detail_platform")) + ((p.platforms || []).length ? chips(p.platforms) : empty()) + shut();

    html += open(t("detail_status")) +
      '<div class="dstatus"><span class="badge badge--' + p.status + '"><i></i>' + statusLabel(p.status) + "</span></div>" +
      (p.status === "verify" ? '<p class="dblock__p is-empty">' + t("note_verify") + "</p>" : "") + shut();

    var hist = historyFor(p.id);
    html += open(t("detail_history")) + (hist.length
      ? '<ol class="dhist">' + hist.map(function (e) {
          return '<li><span class="mono" dir="ltr">' + e.date + "</span><span>" + tx(e) + "</span></li>";
        }).join("") + "</ol>"
      : '<p class="dblock__p is-empty">' + t("no_history") + "</p>") + shut();

    var vers = (DATA.versions || {})[p.id] || [];
    html += open(t("detail_versions")) + (vers.length
      ? vers.map(function (v) {
          return '<div class="dver"><h5 class="dver__label">' + tx(v.label) + '</h5><ul class="dlist">' +
            (v[state.lang] || v.en).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
        }).join("")
      : '<p class="dblock__p is-empty">' + t("no_versions") + "</p>") + shut();

    html += open(t("detail_media")) +
      '<div class="dmedia"><span class="mono">' + t("media_none") + "</span></div>" +
      '<p class="dblock__p is-empty">' + t("media_art") + "</p>" + shut();

    html += open(t("detail_github")) + (p.github
      ? '<a class="btn btn--sm" href="' + p.github + '" target="_blank" rel="noopener" dir="ltr">' + p.github.replace(/^https?:\/\//, "") + " ↗</a>"
      : '<p class="dblock__p is-empty">' + t("no_repo") + "</p>") + shut();

    html += open(t("detail_demo")) + (p.demo
      ? '<a class="btn btn--sm" href="' + p.demo + '" target="_blank" rel="noopener" dir="ltr">' + p.demo.replace(/^https?:\/\//, "") + " ↗</a>"
      : '<p class="dblock__p is-empty">' + t("no_demo") + "</p>") + shut();

    $("#detailBody").innerHTML = html;
    $("#detailLinks").innerHTML = "";

    detail.hidden = false;
    var dscroll = $(".detail__scroll");
    if (dscroll) dscroll.scrollTop = 0;
    document.body.classList.add("no-scroll");
    setTimeout(function () { $(".detail__panel").focus(); }, 30);
  }


  function closeDetail() {
    if (detail.hidden) return;
    detail.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  /* ----------------------------------------------------------------- stack */
  function renderStack() {
    var box = $("#stackGrid");
    box.innerHTML = DATA.stack.map(function (g) {
      return '<div class="stackgroup reveal"><h4 class="stackgroup__title">' + tx(g.title) + "</h4><div class=\"techs\">" +
        g.items.map(function (it) {
          var used = it.ids.map(function (id) { var p = projectById(id); return p ? p.name : ""; }).filter(Boolean);
          return '<div class="tech"><div class="tech__top"><span class="tech__name">' + it.name + "</span>" +
            '<span class="tech__count mono">' + used.length + "</span></div>" +
            '<div class="tech__used">' + it.ids.map(function (id) {
              var p = projectById(id);
              return p ? '<button class="mini" data-open="' + p.id + '">' + p.name + "</button>" : "";
            }).join("") + "</div></div>";
        }).join("") + "</div></div>";
    }).join("");
    $$("[data-open]", box).forEach(function (b) {
      b.addEventListener("click", function () { openDetail(b.getAttribute("data-open")); });
    });
  }

  /* --------------------------------------------------------------- timeline */
  function renderTimeline() {
    var ol = $("#timeline");
    ol.innerHTML = DATA.timeline.map(function (e) {
      return '<li class="tl reveal"><span class="tl__date mono">' + e.date + '</span>' +
        '<div class="tl__body"><p class="tl__text">' + tx(e) + '</p><div class="tl__links">' +
        e.ids.map(function (id) {
          var p = projectById(id);
          return p ? '<button class="mini" data-open="' + p.id + '">' + p.name + "</button>" : "";
        }).join("") + "</div></div></li>";
    }).join("");
    $$("[data-open]", ol).forEach(function (b) {
      b.addEventListener("click", function () { openDetail(b.getAttribute("data-open")); });
    });
  }

  function renderTeams() {
    var box = $("#teamsGrid");
    if (!box) return;
    box.innerHTML = DATA.teams.map(function (tm, i) {
      var projs = (tm.ids || []).map(function (id) {
        var p = projectById(id);
        return p ? '<button class="mini" data-open="' + p.id + '">' + p.name + "</button>" : "";
      }).join("");
      return '<article class="teamcard reveal" style="--i:' + i + '">' +
        '<div class="teamcard__top"><h4 class="teamcard__name">' + tm.name + "</h4>" +
        '<span class="teamcard__role mono">' + tx(tm.role) + "</span></div>" +
        '<p class="teamcard__body">' + tx(tm.body) + "</p>" +
        '<p class="teamcard__mine"><span class="teamcard__lbl mono">' + t("teams_mine") + "</span>" + tx(tm.mine) + "</p>" +
        (projs ? '<div class="teamcard__links">' + projs + "</div>" : "") +
        "</article>";
    }).join("");
    $$("[data-open]", box).forEach(function (b) {
      b.addEventListener("click", function () { openDetail(b.getAttribute("data-open")); });
    });
  }

  function renderAll() {
    renderNav();
    renderFilters();
    renderProjects();
    renderStack();
    renderTimeline();
    renderTeams();
    // counts are always derived, never typed into the markup
    var sp = $("#stripProjects"), ss = $("#stripStacks"), spl = $("#stripPlatforms");
    if (sp) sp.textContent = DATA.projects.length;
    if (ss) ss.textContent = DATA.stack.length;
    if (spl) {
      var plats = {};
      DATA.projects.forEach(function (p) { (p.platforms || []).forEach(function (x) { plats[x] = 1; }); });
      spl.textContent = Object.keys(plats).length;
    }
    // re-attach the reveal observer: a language switch rebuilds these sections
    // with fresh elements, and without this the stack and timeline stayed at
    // opacity 0 for the rest of the session
    observeReveals();
    syncActive();
    applyAvailability();
  }


  function applyAvailability() {
    var el = $("#avail");
    if (!el) return;
    var key = "availability_" + (DATA.meta.availability || "open");
    el.querySelector("[data-i18n]").textContent = t(key);
    el.classList.toggle("avail--closed", DATA.meta.availability === "closed");
    el.classList.toggle("avail--limited", DATA.meta.availability === "limited");
  }

  /* --------------------------------------------------------------- reveals */
  var ro = null;
  function observeReveals() {
    if (reduce) { $$(".reveal").forEach(function (e) { e.classList.add("in"); }); return; }
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(function (e) { e.classList.add("in"); }); return; }
    if (!ro) {
      ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
    }
    $$(".reveal:not(.in)").forEach(function (e) { ro.observe(e); });
  }

  /* ---------------------------------------------------------- hero terminal */
  var heroLines = [
    { c: "whoami", o: { en: "abdo gaber، software developer, IT student", ar: "عبده جابر، مطور سوفتوير وطالب تكنولوجيا المعلومات" } },
    { c: "ls projects/ | wc -l", o: { en: "", ar: "" } },
    { c: "cat stack.txt", o: { en: "Dart · Kotlin · C# · Python · JS · C++", ar: "Dart · Kotlin · C# · Python · JS · C++" } },
    { c: "uptime", o: { en: "3rd year IT · Luxor University", ar: "سنة تالتة تكنولوجيا المعلومات · جامعة الأقصر" } },
    { c: "./build --hardware", o: { en: "esp32 + android + node → linked", ar: "esp32 + android + node → متوصلين" } }
  ];

  function typeHero(reset) {
    var body = $("#heroTermBody");
    if (!body) return;
    heroLines[1].o.en = heroLines[1].o.ar = String(DATA.projects.length);
    body.innerHTML = "";
    if (reduce) {
      heroLines.forEach(function (l) {
        body.insertAdjacentHTML("beforeend", '<div class="tline"><span class="tp">$</span> <span class="tc">' + l.c + '</span></div><div class="tline tout">' + tx(l.o) + "</div>");
      });
      body.insertAdjacentHTML("beforeend", '<div class="tline"><span class="tp">$</span> <span class="tcur"></span></div>');
      return;
    }
    var li = 0;
    function next() {
      if (li >= heroLines.length) {
        body.insertAdjacentHTML("beforeend", '<div class="tline"><span class="tp">$</span> <span class="tcur"></span></div>');
        return;
      }
      var l = heroLines[li++];
      var line = document.createElement("div");
      line.className = "tline";
      line.innerHTML = '<span class="tp">$</span> <span class="tc"></span>';
      body.appendChild(line);
      var tc = line.querySelector(".tc"), i = 0;
      var iv = setInterval(function () {
        tc.textContent = l.c.slice(0, ++i);
        if (i >= l.c.length) {
          clearInterval(iv);
          setTimeout(function () {
            body.insertAdjacentHTML("beforeend", '<div class="tline tout">' + tx(l.o) + "</div>");
            setTimeout(next, 130);
          }, 160);
        }
      }, 26);
    }
    next();
  }

  /* ------------------------------------------------------------ hero canvas */
  function initCanvas() {
    var cv = $("#heroCanvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var nodes = [], raf = null, w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var visible = true;

    function size() {
      var r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function build() {
      var count = Math.max(18, Math.min(46, Math.round((w * h) / 26000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
          r: Math.random() * 1.5 + 0.7
        });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      var cs = getComputedStyle(root);
      var acc = cs.getPropertyValue("--acc").trim() || "#3be39b";
      var cyan = cs.getPropertyValue("--cyan").trim() || "#35d6f2";
      var i, j, a, b, d;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          d = (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);
          if (d < 20000) {
            ctx.globalAlpha = (1 - d / 20000) * 0.34;
            ctx.strokeStyle = i % 3 === 0 ? cyan : acc;
            ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      for (i = 0; i < nodes.length; i++) {
        ctx.fillStyle = i % 4 === 0 ? cyan : acc;
        ctx.globalAlpha = 0.75;
        ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, nodes[i].r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }
    function start() { if (!raf && visible && !reduce) raf = requestAnimationFrame(draw); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    size();
    window.addEventListener("resize", function () { size(); });
    if (reduce) {
      draw(); stop();
    } else {
      start();
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
          visible = es[0].isIntersecting;
          if (visible) start(); else stop();
        }, { threshold: 0 }).observe(cv);
      }
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop(); else start();
      });
    }
  }

  /* ------------------------------------------------------------ lab terminal */
  var labOut = null;
  function labPrint(html, cls) {
    var d = document.createElement("div");
    d.className = "tline " + (cls || "tout");
    d.innerHTML = html;
    labOut.appendChild(d);
    labOut.parentElement.scrollTop = labOut.parentElement.scrollHeight;
  }
  function labBanner() {
    labPrint('<span class="tdim">0xΛBDØ_ shell · ' + (state.lang === "ar" ? "اكتب help" : "type help") + "</span>");
  }
  function runCmd(raw) {
    var cmd = raw.trim();
    if (!cmd) return;
    labPrint('<span class="tp">$</span> <span class="tc">' + cmd.replace(/[<>&]/g, "") + "</span>");
    var parts = cmd.toLowerCase().split(/\s+/);
    var ar = state.lang === "ar";
    switch (parts[0]) {
      case "help":
        labPrint("help · whoami · projects · stack · status · contact · theme · lang · clear");
        break;
      case "whoami":
        labPrint(ar ? "عبدالرحمن جابر، مطور سوفتوير، طالب تكنولوجيا المعلومات بجامعة الأقصر" : "Abdalrahman Gaber، software developer, IT student at Luxor University");
        break;
      case "projects":
        labPrint(DATA.projects.map(function (p) { return '<span class="tdim">' + String(p.num).padStart(2, "0") + "</span> " + p.name; }).join("<br>"));
        break;
      case "stack":
        labPrint(DATA.stack.map(function (g) { return "<span class=\"tdim\">" + tx(g.title) + ":</span> " + g.items.map(function (i) { return i.name; }).join(", "); }).join("<br>"));
        break;
      case "status":
        labPrint(ar
          ? DATA.projects.length + " مشروع · " + DATA.stack.length + " مجموعات تقنيات · " + t("availability_" + (DATA.meta.availability || "open"))
          : DATA.projects.length + " projects · " + DATA.stack.length + " tech groups · " + t("availability_" + (DATA.meta.availability || "open")).toLowerCase());
        break;
      case "contact":
        labPrint('<a href="mailto:' + DATA.meta.email + '">' + DATA.meta.email + "</a> · <a href=\"" + DATA.meta.github + '" target="_blank" rel="noopener">github</a>');
        break;
      case "theme":
        toggleTheme(); labPrint(ar ? "تم تبديل الثيم" : "theme toggled");
        break;
      case "lang":
        toggleLang(); labPrint("language switched");
        break;
      case "clear":
        labOut.innerHTML = ""; labBanner();
        break;
      case "sudo":
        labPrint(ar ? "مش هنا 😄" : "not here 😄", "tdim");
        break;
      default:
        labPrint((ar ? "أمر غير معروف: " : "command not found: ") + parts[0].replace(/[<>&]/g, "") + ' · <span class="tdim">' + (ar ? "اكتب help" : "type help") + "</span>");
    }
  }

  /* --------------------------------------------------------- rasterizer demo */
  function initRaster() {
    var cv = $("#rasCanvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function fit() {
      var r = cv.getBoundingClientRect();
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: r.width, h: r.height };
    }

    // Bresenham: returns the pixels of a line
    function bres(x0, y0, x1, y1) {
      var pts = [], dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
      var sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy;
      for (;;) {
        pts.push([x0, y0]);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x0 += sx; }
        if (e2 < dx) { err += dx; y0 += sy; }
      }
      return pts;
    }
    // Midpoint circle: returns the 8-way symmetric pixels of one octant pass
    function midCircle(cx, cy, r) {
      var pts = [], x = r, y = 0, err = 1 - r;
      while (x >= y) {
        [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]].forEach(function (p) {
          pts.push([cx + p[0], cy + p[1]]);
        });
        y++;
        if (err < 0) err += 2 * y + 1;
        else { x--; err += 2 * (y - x) + 1; }
      }
      return pts;
    }

    var t0 = 0;
    function render(progress) {
      var dim = fit();
      var cs = getComputedStyle(root);
      var acc = cs.getPropertyValue("--acc").trim();
      var cyan = cs.getPropertyValue("--cyan").trim();
      var line = cs.getPropertyValue("--line2").trim();
      ctx.clearRect(0, 0, dim.w, dim.h);
      // faint grid, drawn as 1px dots
      ctx.fillStyle = line;
      for (var gx = 0; gx < dim.w; gx += 16) for (var gy = 0; gy < dim.h; gy += 16) {
        ctx.globalAlpha = 0.35; ctx.fillRect(gx, gy, 1, 1);
      }
      ctx.globalAlpha = 1;
      var cx = dim.w / 2, cy = dim.h / 2;
      var maxR = Math.min(dim.w, dim.h) * 0.36;

      var circles = [0.42, 0.66, 0.9];
      circles.forEach(function (k, ci) {
        var pts = midCircle(cx, cy, Math.round(maxR * k));
        var n = Math.floor(pts.length * Math.min(1, progress * 1.2 - ci * 0.1));
        ctx.fillStyle = ci === 2 ? cyan : acc;
        for (var i = 0; i < n; i++) {
          ctx.globalAlpha = 0.9 - ci * 0.15;
          ctx.fillRect(pts[i][0], pts[i][1], 1.5, 1.5);
        }
      });
      var spokes = 9;
      for (var s = 0; s < spokes; s++) {
        var a = (s / spokes) * Math.PI * 2 + 0.2;
        var x1 = cx + Math.cos(a) * maxR, y1 = cy + Math.sin(a) * maxR;
        var pts2 = bres(Math.round(cx), Math.round(cy), Math.round(x1), Math.round(y1));
        var n2 = Math.floor(pts2.length * Math.min(1, progress * 1.4));
        ctx.fillStyle = acc;
        for (var j = 0; j < n2; j++) {
          ctx.globalAlpha = 0.45;
          ctx.fillRect(pts2[j][0], pts2[j][1], 1.4, 1.4);
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = cyan;
      ctx.fillRect(cx - 1.5, cy - 1.5, 3, 3);
    }

    function run() {
      var dur = reduce ? 0 : 1500;
      if (!dur) { render(1); return; }
      var start = performance.now();
      function step(now) {
        var p = Math.min(1, (now - start) / dur);
        render(p);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    var btn = $("#rasRedraw");
    if (btn) btn.addEventListener("click", run);
    window.addEventListener("resize", function () { render(1); });
    var started = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && !started) { started = true; run(); }
      }, { threshold: 0.2 }).observe(cv);
    } else { run(); }
  }

  /* ------------------------------------------------------------------ misc */
  function initCopy() {
    var btn = $("#copyBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var mail = btn.getAttribute("data-mail");
      var label = btn.querySelector("span");
      var ok = function () {
        var old = label.textContent;
        label.textContent = t("contact_copied");
        btn.classList.add("is-done");
        setTimeout(function () { label.textContent = old; btn.classList.remove("is-done"); }, 1600);
      };
      var legacy = function () {
        var ta = document.createElement("textarea");
        ta.value = mail; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch (e) {}
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(ok, legacy);
      else legacy();
    });
  }

  function initForm() {
    var form = $("#contactForm");
    if (!form) return;
    var preview = $("#formPreview");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#fName"), email = $("#fEmail"), msg = $("#fMsg");
      var bad = [];
      function mark(el, ok) {
        el.closest(".field").classList.toggle("is-bad", !ok);
        if (!ok) bad.push(el.id);
      }
      mark(name, name.value.trim().length > 1);
      mark(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
      mark(msg, msg.value.trim().length > 8);
      if (bad.length) {
        preview.hidden = true;
        document.getElementById(bad[0]).focus();
        return;
      }
      preview.hidden = false;
      preview.textContent = t("contact_form_preview") + "\n" + name.value.trim() + " <" + email.value.trim() + ">\n\n" + msg.value.trim() +
        "\n\n، " + (state.lang === "ar" ? "مش هيتبعت فعلًا: مفيش خدمة إيميل متوصلة." : "Not sent: no mail service is connected yet.");
    });
    $$("#contactForm input, #contactForm textarea").forEach(function (el) {
      el.addEventListener("input", function () { el.closest(".field").classList.remove("is-bad"); });
    });
  }

  function initProgress() {
    var bar = $("#progBar");
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? h.scrollTop / max : 0;
      if (bar) bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------- init */
  function init() {
    applyLang();
    initRail();
    initSpy();
    initCanvas();
    initCopy();
    initForm();
    initProgress();
    typeHero(true);

    labOut = $("#labTerm");
    if (labOut) {
      labBanner();
      var form = $("#labForm"), input = $("#labInput");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        runCmd(input.value);
        input.value = "";
      });
      $("#labTerm").addEventListener("click", function () { input.focus(); });
    }
    initRaster();

    $$("#themeBtn, #themeBtnM").forEach(function (b) { b.addEventListener("click", toggleTheme); });
    $$("#langBtn, #langBtnM").forEach(function (b) { b.addEventListener("click", toggleLang); });
    $("#detailClose").addEventListener("click", closeDetail);
    $$("[data-close]").forEach(function (el) { el.addEventListener("click", closeDetail); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDetail();
    });

    // pending links: real behaviour is a clear message, never a dead end
    ["#railLinkedin", "#linkedinBtn", "#cvBtn"].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var note = $("#pendingNote");
        if (note) {
          note.classList.add("is-flash");
          setTimeout(function () { note.classList.remove("is-flash"); }, 1200);
        }
      });
    });

    var si = $("#searchInput");
    if (si) {
      si.addEventListener("input", function () { state.q = si.value; renderProjects(); });
      si.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { si.value = ""; state.q = ""; renderProjects(); }
      });
    }
    var sc = $("#searchClear");
    if (sc) sc.addEventListener("click", function () {
      if (!si) return;
      si.value = ""; state.q = ""; renderProjects(); si.focus();
    });

    var boot = $("#boot");
    if (boot) {
      var ready = function () { document.body.classList.add("is-ready"); };
      if (reduce) ready();
      else {
        setTimeout(ready, 420);
        window.addEventListener("load", function () { setTimeout(ready, 180); });
        setTimeout(ready, 2400);
      }
    }

    $("#year").textContent = new Date().getFullYear();
    observeReveals();
    window.addEventListener("load", function () { observeReveals(); });
    setTimeout(observeReveals, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
