/* =====================================================================
   THE WICKERY — SITE ENGINE
   You shouldn't need to edit this file. Settings are in js/config.js and
   all text/products are in js/content.js.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.WICKERY_CONFIG || {};
  var SITE = window.WICKERY_SITE || {};
  var TEAM = window.WICKERY_TEAM || {};
  var PRODUCTS = (window.WICKERY_PRODUCTS || []).slice().sort(function (a, b) { return a.day - b.day; });
  var TOTAL = PRODUCTS.length;
  var ACCESS_KEY = "greenhaus-wickery-access";
  var PAGE = document.body.getAttribute("data-page");

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- promo-code access ---------- */
  function norm(code) {
    code = String(code || "").trim();
    return CFG.PROMO_CODE_CASE_SENSITIVE ? code : code.toLowerCase();
  }
  function storage() {
    try {
      var s = CFG.REMEMBER_VISITOR === false ? window.sessionStorage : window.localStorage;
      s.setItem("__wk", "1"); s.removeItem("__wk");
      return s;
    } catch (e) { return null; }
  }
  function hasAccess() {
    var s = storage();
    if (!s) return true; // browser blocks storage: let them in rather than loop forever
    return s.getItem(ACCESS_KEY) === norm(CFG.PROMO_CODE);
  }
  function grantAccess() {
    var s = storage();
    if (s) s.setItem(ACCESS_KEY, norm(CFG.PROMO_CODE));
  }
  function revokeAccess() {
    try { localStorage.removeItem(ACCESS_KEY); } catch (e) {}
    try { sessionStorage.removeItem(ACCESS_KEY); } catch (e) {}
  }

  /* ---------- daily reveal ---------- */
  function today() {
    if (CFG.PREVIEW_DATE) {
      var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(CFG.PREVIEW_DATE).trim());
      if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12);
    }
    return new Date();
  }
  function catalogYear() { return CFG.CATALOG_YEAR || today().getFullYear(); }
  function unlockedCount() {
    if (!CFG.DATE_LOCK_ENABLED) return TOTAL;
    var now = today(), y = catalogYear();
    if (now < new Date(y, 11, 1)) return 0;          // before Dec 1
    if (now >= new Date(y, 11, 25)) return TOTAL;    // Christmas onward
    return Math.min(now.getDate(), TOTAL);
  }
  function isUnlocked(p) { return p.day <= unlockedCount(); }
  function visibleProducts() { return PRODUCTS.filter(isUnlocked); }
  function closedMessage() { return SITE.COLLECTION + " opens on December 1, " + catalogYear() + "."; }

  /* ---------- product helpers ---------- */
  function productURL(p) { return "product.html?day=" + p.day; }
  function productRef(p) { return p.reference || "GH-WK" + pad(p.day); }
  function productImages(p) { return p.images && p.images.length ? p.images : [""]; }

  /* ---------- images with automatic placeholders ---------- */
  // If an image file is missing, a woven placeholder appears instead,
  // showing the file name it's expecting.
  // Videos (.mp4 / .mov / .webm) work too.
  // mode: "slide" = product-page viewer, "thumb" = small thumbnail, otherwise grid/feature.
  function isVideo(src) { return /\.(mp4|m4v|mov|webm)$/i.test(src || ""); }
  function media(src, alt, label, cls, variant, mode) {
    var video = isVideo(src);
    var ph = '<div class="ph' + (variant ? " ph--" + variant : "") + '">' +
      '<span class="ph__label">' + esc(label) + "</span>" +
      '<span class="ph__note">' + (video ? "Video" : "Photo") + " coming soon</span>" +
      (src ? '<span class="ph__sub">' + esc(src).replace(/\//g, "/<wbr>") + "</span>" : "") +
      "</div>";
    var url = src ? esc(encodeURI(src)) : ""; // handles spaces in file names
    var el = "";
    if (src && video) {
      if (mode === "slide") {
        el = '<video src="' + url + '#t=0.1" controls muted playsinline loop preload="metadata" data-wk></video>';
      } else if (mode === "thumb") {
        el = '<video src="' + url + '#t=0.1" muted playsinline preload="metadata" tabindex="-1" data-wk></video>' +
          '<span class="media__play" aria-hidden="true"></span>';
      } else {
        el = '<video src="' + url + '" autoplay muted playsinline loop preload="metadata" data-wk></video>';
      }
    } else if (src) {
      el = '<img src="' + url + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" data-wk>';
    }
    // The placeholder sits underneath; the photo/video covers it once it loads.
    return '<div class="media ' + (cls || "") + (video ? " media--video" : "") + '">' + ph + el + "</div>";
  }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && (t.tagName === "IMG" || t.tagName === "VIDEO") && t.hasAttribute("data-wk")) {
      var play = t.parentNode.querySelector(".media__play");
      if (play) play.parentNode.removeChild(play);
      t.parentNode.removeChild(t);
    }
  }, true);

  /* ---------- icons ---------- */
  var ICON = {
    menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5h18M3 15.5h18"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    heart: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/></svg>',
    user: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    bag: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 13H6.2L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    left: '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };

  /* ---------- shared chrome: header, menu drawer, footer ---------- */
  function headerHTML(overHero) {
    return '<header class="hdr' + (overHero ? " hdr--over" : "") + '" id="hdr">' +
      '<div class="hdr__left"><button class="hdr__btn" id="menu-open" aria-controls="drawer" aria-expanded="false">' +
        ICON.menu + '<span class="hide-sm">Menu</span></button>' +
        '<a class="hdr__link hide-sm" href="about.html">About Us</a></div>' +
      '<a class="wordmark hdr__logo" href="catalog.html">' + esc(SITE.COMPANY) + "</a>" +
      '<div class="hdr__right">' +
        '<button class="hdr__icon hide-sm" data-msg="wishlist" aria-label="Wish list">' + ICON.heart + "</button>" +
        '<button class="hdr__icon hide-sm" data-msg="account" aria-label="Account">' + ICON.user + "</button>" +
        '<button class="hdr__icon" data-msg="cart" aria-label="Shopping bag">' + ICON.bag + "</button>" +
      "</div></header>" + drawerHTML();
  }

  function drawerHTML() {
    var vis = visibleProducts();
    var items = vis.length
      ? vis.map(function (p) {
          return '<li><a href="' + productURL(p) + '"><span class="drawer__day">Day ' + p.day + "</span>" +
            '<span class="drawer__name">' + esc(p.name) + "</span></a></li>";
        }).join("")
      : '<li class="drawer__empty">' + esc(closedMessage()) + "</li>";
    return '<div class="drawer" id="drawer" aria-hidden="true">' +
      '<div class="drawer__scrim" data-close></div>' +
      '<nav class="drawer__panel" aria-label="The collection">' +
        '<button class="drawer__close" data-close>' + ICON.close + "<span>Close</span></button>" +
        '<p class="drawer__collection">' + esc(SITE.COLLECTION) + "</p>" +
        '<a class="drawer__all" href="catalog.html#collection">View the full collection</a>' +
        '<a class="drawer__all drawer__about" href="about.html">About Us · ' + esc(TEAM.TITLE || "The Team") + "</a>" +
        '<ul class="drawer__list">' + items + "</ul>" +
        '<button class="drawer__exit" id="exit">Exit ' + esc(SITE.COLLECTION) + "</button>" +
      "</nav></div>";
  }

  function footerHTML() {
    var cols = (SITE.FOOTER_COLUMNS || []).map(function (c) {
      return '<div class="ftr__col"><h4>' + esc(c.title) + "</h4><ul>" +
        (c.items || []).map(function (i) {
          return typeof i === "object"
            ? '<li><a href="' + esc(i.href) + '">' + esc(i.text) + "</a></li>"
            : "<li>" + esc(i) + "</li>";
        }).join("") + "</ul></div>";
    }).join("");
    return '<footer class="ftr">' +
      '<div class="ftr__cols">' + cols + "</div>" +
      '<p class="wordmark ftr__mark">' + esc(SITE.COMPANY) + "</p>" +
      '<div class="ftr__legal"><span>' + esc(SITE.COLLECTION) + " · Holiday " + catalogYear() + "</span>" +
      "<span>" + esc(SITE.FOOTER_LEGAL) + "</span></div>" +
      "</footer>";
  }

  /* ---------- catalog (home) page ---------- */
  function renderCatalog() {
    var vis = visibleProducts();
    var latest = vis[vis.length - 1];
    var lockOn = !!CFG.DATE_LOCK_ENABLED;

    var hero =
      '<section class="hero">' +
        '<div class="hero__bg" style="background-image:url(\'' + esc(encodeURI(SITE.HERO_BACKGROUND || "")) + '\')"></div>' +
        '<div class="hero__text">' +
          '<p class="eyebrow hero__eyebrow">' + String(SITE.HERO_EYEBROW || "").split(" · ").map(function (part) {
            return '<span class="hero__eyebrow-part">' + esc(part) + "</span>";
          }).join('<span class="hero__eyebrow-dot"> · </span>') + "</p>" +
          '<h1 class="hero__title">' + esc(SITE.COLLECTION) + "</h1>" +
          '<a class="link-under" href="#collection">' + esc(SITE.HERO_CTA) + "</a>" +
        "</div>" +
      "</section>";

    var letter =
      '<section class="letter reveal">' +
        '<p class="eyebrow">' + esc(SITE.LETTER_EYEBROW) + "</p>" +
        '<h2 class="section-title">' + esc(SITE.LETTER_TITLE) + "</h2>" +
        '<div class="letter__body">' + (SITE.LETTER_HTML || "") + "</div>" +
        (SITE.LETTER_SIGNATURE ? '<p class="letter__sign">' + esc(SITE.LETTER_SIGNATURE) + "</p>" : "") +
      "</section>";

    var feature = "";
    if (latest) {
      feature =
        '<section class="feature reveal">' +
          '<a class="feature__media" href="' + productURL(latest) + '">' +
            media(productImages(latest)[0], latest.name, "Day " + latest.day, "media--portrait") +
          "</a>" +
          '<div class="feature__text">' +
            '<p class="eyebrow">Day ' + latest.day + " · " + (lockOn ? "Today's Reveal" : "Latest Reveal") + "</p>" +
            '<h2 class="feature__name">' + esc(latest.name) + "</h2>" +
            (latest.tagline ? '<p class="feature__tagline">' + esc(latest.tagline) + "</p>" : "") +
            '<a class="link-under" href="' + productURL(latest) + '">Discover</a>' +
          "</div>" +
        "</section>";
    }

    var tiles = vis.map(function (p) {
      return '<a class="tile reveal" href="' + productURL(p) + '">' +
        media(productImages(p)[0], p.name, "Day " + p.day, "media--square") +
        '<div class="tile__info">' +
          '<span class="tile__day">Day ' + p.day + "</span>" +
          '<span class="tile__name">' + esc(p.name) + "</span>" +
          '<span class="tile__price">' + esc(p.price) + "</span>" +
        "</div></a>";
    }).join("");

    var countText = lockOn && vis.length < TOTAL
      ? vis.length + " of " + TOTAL + " pieces revealed"
      : TOTAL + " pieces";

    var note = "";
    if (vis.length === 0) {
      note = '<p class="collection__note">' + esc(closedMessage()) + " Please return then.</p>";
    } else if (lockOn && vis.length < TOTAL) {
      var next = vis.length + 1;
      note = '<p class="collection__note">A new piece is unveiled each day. Day ' + next +
        " arrives on December " + next + ".</p>";
    }

    var collection =
      '<section class="collection" id="collection">' +
        '<div class="section-head">' +
          '<p class="eyebrow">' + esc(SITE.COLLECTION_SUBTITLE) + "</p>" +
          '<h2 class="section-title">' + esc(SITE.COLLECTION_TITLE) + "</h2>" +
          '<p class="section-count">' + countText + "</p>" +
        "</div>" +
        (tiles ? '<div class="grid">' + tiles + "</div>" : "") +
        note +
      "</section>";

    var people = (TEAM.MEMBERS || []).map(function (m) {
      return '<a class="team-band__person" href="about.html">' +
        media(m.photo, m.name, m.name, "media--portrait") +
        '<span class="team-band__name">' + esc(m.name) + "</span>" +
        '<span class="team-band__role">' + esc(m.title) + "</span>" +
      "</a>";
    }).join("");
    var team = people
      ? '<section class="team-band reveal">' +
          '<div class="team-band__text">' +
            '<p class="eyebrow">About Us</p>' +
            '<h2 class="section-title">' + esc(TEAM.TITLE) + "</h2>" +
          "</div>" +
          '<div class="team-band__people">' + people + "</div>" +
          '<div class="team-band__cta"><a class="link-under" href="about.html">Meet the Team</a></div>' +
        "</section>"
      : "";

    $("#app").innerHTML = headerHTML(true) + "<main>" + hero + letter + feature + collection + team + "</main>" + footerHTML();
  }

  /* ---------- product page ---------- */
  function renderProduct() {
    var day = parseInt(new URLSearchParams(location.search).get("day"), 10);
    var p = PRODUCTS.filter(function (x) { return x.day === day; })[0];
    var body;

    if (!p || !isUnlocked(p)) {
      var msg = p
        ? "Day " + p.day + " will be unveiled on December " + p.day + "."
        : "We couldn't find that piece.";
      body =
        '<section class="notice">' +
          '<p class="eyebrow">' + esc(SITE.COLLECTION) + "</p>" +
          '<h1 class="section-title">' + (p ? "Not Yet Unveiled" : "Piece Not Found") + "</h1>" +
          "<p>" + esc(msg) + "</p>" +
          '<a class="btn btn--dark" href="catalog.html">Return to the Collection</a>' +
        "</section>";
      $("#app").innerHTML = headerHTML(false) + '<main class="has-hdr">' + body + "</main>" + footerHTML();
      return;
    }

    document.title = p.name + " · Day " + p.day + " | " + SITE.COMPANY + " " + SITE.COLLECTION;

    var imgs = productImages(p);
    var multi = imgs.length > 1;
    var slides = imgs.map(function (src, i) {
      return '<div class="viewer__slide" role="group" aria-label="Image ' + (i + 1) + " of " + imgs.length + '">' +
        media(src, p.name + (multi ? " — view " + (i + 1) : ""),
          "Day " + p.day + (multi ? " · View " + (i + 1) : ""), "media--pdp", "", "slide") + "</div>";
    }).join("");
    var gallery =
      '<div class="viewer">' +
        '<div class="viewer__track" id="viewer-track" tabindex="0" aria-label="Product images">' + slides + "</div>" +
        (multi
          ? '<button class="viewer__arrow viewer__arrow--prev" data-step="-1" aria-label="Previous image">' + ICON.left + "</button>" +
            '<button class="viewer__arrow viewer__arrow--next" data-step="1" aria-label="Next image">' + ICON.right + "</button>" +
            '<span class="viewer__count" id="viewer-count">1 / ' + imgs.length + "</span>"
          : "") +
      "</div>" +
      (multi
        ? '<div class="thumbs">' + imgs.map(function (src, i) {
            return '<button class="thumb' + (i === 0 ? " is-active" : "") + '" data-index="' + i + '" aria-label="Show image ' + (i + 1) + '">' +
              media(src, "", String(i + 1), "media--thumb", "", "thumb") + "</button>";
          }).join("") + "</div>"
        : "");

    // Extra price lines, e.g. Horn of Plenty's individual fruits
    var options = (p.priceOptions || []).length
      ? '<ul class="pdp__options">' + p.priceOptions.map(function (o) {
          return o.price
            ? "<li><span>" + esc(o.label) + "</span><span>" + esc(o.price) + "</span></li>"
            : '<li class="pdp__options-note"><span>' + esc(o.label) + "</span></li>";
        }).join("") + "</ul>"
      : "";
    var priceNote = p.priceNote ? '<p class="pdp__price-note">' + esc(p.priceNote) + "</p>" : "";

    var details = (p.details || []).length
      ? "<ul>" + p.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>"
      : "";

    var prev = PRODUCTS.filter(function (x) { return x.day === p.day - 1; })[0];
    var next = PRODUCTS.filter(function (x) { return x.day === p.day + 1; })[0];
    if (next && !isUnlocked(next)) next = null;

    body =
      '<div class="pdp">' +
        '<div class="pdp__gallery">' + gallery + "</div>" +
        '<aside class="pdp__panel"><div class="pdp__sticky">' +
          '<nav class="crumbs"><a href="catalog.html">' + esc(SITE.COLLECTION) + "</a><span>/</span><span>Day " + p.day + "</span></nav>" +
          '<p class="pdp__ref">' + esc(productRef(p)) + "</p>" +
          '<h1 class="pdp__name">' + esc(p.name) + "</h1>" +
          (p.price ? '<p class="pdp__price">' + esc(p.price) + "</p>" : "") + priceNote + options +
          (p.tagline ? '<p class="pdp__tagline">' + esc(p.tagline) + "</p>" : "") +
          '<button class="btn btn--dark btn--block" data-cart>Place in Cart</button>' +
          '<p class="pdp__service">Complimentary gift wrapping · Delivered by sleigh</p>' +
          '<div class="acc">' +
            '<details open><summary>Product Details</summary><div class="acc__body">' + (p.description || "") + details + "</div></details>" +
            "<details><summary>Gifting</summary><div class=\"acc__body\">" + (SITE.GIFTING_HTML || "") + "</div></details>" +
            "<details><summary>Delivery &amp; Returns</summary><div class=\"acc__body\">" + (SITE.DELIVERY_HTML || "") + "</div></details>" +
          "</div>" +
        "</div></aside>" +
      "</div>" +
      '<nav class="pager">' +
        '<div class="pager__prev">' + (prev
          ? '<a href="' + productURL(prev) + '">' + ICON.left + '<span><small>Day ' + prev.day + "</small>" + esc(prev.name) + "</span></a>"
          : "") + "</div>" +
        '<a class="link-under pager__all" href="catalog.html#collection">All Pieces</a>' +
        '<div class="pager__next">' + (next
          ? '<a href="' + productURL(next) + '"><span><small>Day ' + next.day + "</small>" + esc(next.name) + "</span>" + ICON.right + "</a>"
          : "") + "</div>" +
      "</nav>";

    $("#app").innerHTML = headerHTML(false) + '<main class="has-hdr">' + body + "</main>" + footerHTML();
    if (multi) wireViewer(imgs.length);
  }

  /* ---------- about us page ---------- */
  function renderAbout() {
    document.title = TEAM.TITLE + " | " + SITE.COMPANY + " " + SITE.COLLECTION;
    var members = (TEAM.MEMBERS || []).map(function (m) {
      return '<article class="member reveal">' +
        media(m.photo, m.name, m.name, "media--portrait member__photo") +
        '<div class="member__text">' +
          '<h2 class="member__name">' + esc(m.name) + "</h2>" +
          '<p class="member__title">' + esc(m.title) + "</p>" +
          '<p class="member__bio">' + esc(m.bio) + "</p>" +
        "</div>" +
      "</article>";
    }).join("");
    var body =
      '<section class="about-hero">' +
        '<div class="hero__bg" style="background-image:url(\'' + esc(encodeURI(SITE.HERO_BACKGROUND || "")) + '\')"></div>' +
        '<div class="about-hero__text">' +
          '<p class="eyebrow">About Us</p>' +
          '<h1 class="about-hero__title">' + esc(TEAM.TITLE) + "</h1>" +
        "</div>" +
      "</section>" +
      '<section class="team">' + members + "</section>" +
      (TEAM.REMEMBRANCE_HTML
        ? '<section class="remembrance reveal">' +
            '<div class="remembrance__rule"></div>' +
            '<h2 class="remembrance__title">' + esc(TEAM.REMEMBRANCE_TITLE || "In Remembrance") + "</h2>" +
            (TEAM.REMEMBRANCE_PHOTO ? media(TEAM.REMEMBRANCE_PHOTO, "Nunzia Green", "Nunzia", "remembrance__photo") : "") +
            '<div class="remembrance__body">' + TEAM.REMEMBRANCE_HTML + "</div>" +
          "</section>"
        : "") +
      (TEAM.CLOSING ? '<p class="team__closing">' + esc(TEAM.CLOSING) + "</p>" : "") +
      '<div class="team__back"><a class="link-under" href="catalog.html#collection">Return to the Collection</a></div>';
    $("#app").innerHTML = headerHTML(false) + '<main class="has-hdr">' + body + "</main>" + footerHTML();
  }

  /* ---------- product image viewer (arrows, thumbnails, swipe) ---------- */
  function wireViewer(count) {
    var track = $("#viewer-track"), counter = $("#viewer-count");
    var thumbs = $all(".thumb"), current = 0;

    function go(i) {
      i = (i + count) % count; // wrap around
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
      mark(i);
    }
    var slideEls = $all(".viewer__slide");
    function mark(i) {
      current = i;
      // pause any video that has slid out of view
      slideEls.forEach(function (s, n) {
        var v = s.querySelector("video");
        if (v && n !== i && !v.paused) v.pause();
      });
      counter.textContent = (i + 1) + " / " + count;
      thumbs.forEach(function (t, n) { t.classList.toggle("is-active", n === i); });
    }

    $all("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () { go(current + parseInt(b.getAttribute("data-step"), 10)); });
    });
    thumbs.forEach(function (t) {
      t.addEventListener("click", function () { go(parseInt(t.getAttribute("data-index"), 10)); });
    });
    // keep thumbnails in sync when swiping on a phone
    var tick;
    track.addEventListener("scroll", function () {
      clearTimeout(tick);
      tick = setTimeout(function () {
        var i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== current) mark(i);
      }, 60);
    }, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
    });
    window.addEventListener("resize", function () { track.scrollLeft = current * track.clientWidth; });
  }

  /* ---------- interactions ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    void t.offsetWidth;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 3400);
  }

  function wireChrome() {
    var drawer = $("#drawer"), opener = $("#menu-open");
    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      opener.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("no-scroll", open);
      if (open) $(".drawer__close", drawer).focus(); else opener.focus();
    }
    opener.addEventListener("click", function () { setDrawer(true); });
    $all("[data-close]", drawer).forEach(function (b) { b.addEventListener("click", function () { setDrawer(false); }); });
    $all("a", drawer).forEach(function (a) { a.addEventListener("click", function () { setDrawer(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });
    $("#exit").addEventListener("click", function () { revokeAccess(); location.href = "index.html"; });

    $all("[data-msg]").forEach(function (b) {
      b.addEventListener("click", function () {
        toast((SITE.ICON_MESSAGES || {})[b.getAttribute("data-msg")] || "");
      });
    });
    $all("[data-cart]").forEach(function (b) {
      b.addEventListener("click", function () { toast(SITE.CART_MESSAGE); });
    });

    // Header sits transparently over the hero image, then turns white on scroll.
    var hdr = $("#hdr"), hero = $(".hero");
    if (hdr.classList.contains("hdr--over") && hero) {
      var onScroll = function () {
        hdr.classList.toggle("hdr--over", window.scrollY < hero.offsetHeight - hdr.offsetHeight);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Gentle fade-in as things scroll into view.
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      $all(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      $all(".reveal").forEach(function (el) { el.classList.add("is-in"); });
    }

    // Reminder banner so a test date never goes live by accident.
    if (CFG.DATE_LOCK_ENABLED && CFG.PREVIEW_DATE) {
      var b = document.createElement("div");
      b.className = "preview-flag";
      b.textContent = "Test mode: pretending today is " + today().toDateString() +
        ". Set PREVIEW_DATE back to null in js/config.js before sharing.";
      document.body.appendChild(b);
    }

    // Jump to #collection if the URL asks for it (content is drawn by script).
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
    }
  }

  /* ---------- entry (promo code) page ---------- */
  function initGate() {
    if (storage() && hasAccess()) { location.replace("catalog.html"); return; }

    var form = $("#gate-form"), input = $("#promo"), err = $("#gate-error"), gate = $(".gate");
    document.body.classList.remove("is-guarded");
    input.focus();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (norm(input.value) === norm(CFG.PROMO_CODE)) {
        grantAccess();
        err.textContent = "";
        gate.classList.add("is-leaving");
        setTimeout(function () { location.href = "catalog.html"; }, 450);
      } else {
        err.textContent = input.value.trim()
          ? "This promo code is not recognized. Please try again."
          : "Please enter your promo code.";
        gate.classList.remove("shake"); void gate.offsetWidth; gate.classList.add("shake");
        input.select();
      }
    });
    input.addEventListener("input", function () { err.textContent = ""; });
  }

  /* ---------- start ---------- */
  if (PAGE === "gate") { initGate(); return; }

  if (!hasAccess()) { location.replace("index.html"); return; }
  if ("IntersectionObserver" in window) document.documentElement.classList.add("js-reveal");
  if (PAGE === "catalog") renderCatalog();
  else if (PAGE === "product") renderProduct();
  else if (PAGE === "about") renderAbout();
  wireChrome();
  document.body.classList.remove("is-guarded");
})();
