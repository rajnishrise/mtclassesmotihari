/* MT Classes study kit: shared extras for every notes and NCERT solutions page in /notes.
   Adds a study bar (Contents, Search, Night mode, Top), section-wise reading progress that is
   remembered on this phone, "continue where you left off", open/close all answers, ask a doubt
   on WhatsApp, share, and previous / next chapter links (from data/notes.js).
   Progress lives in localStorage under "mtkit:v1:<page path>" and "mtkit:last"; notes.html reads
   it to show how much of each chapter a student has read. Add it to a page with:
   <script src="/assets/js/notes-kit.js" defer></script> */
(function () {
  if (window.__mtKit) return; window.__mtKit = 1;
  var d = document, html = d.documentElement, body = d.body;
  var PATH = location.pathname.replace(/\/+$/, "");
  var KEY = "mtkit:v1:" + PATH;
  var IS_SOL = /ncert-solutions/.test(PATH);

  function get(k, def) { try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function el(tag, cls, htmlStr) { var e = d.createElement(tag); if (cls) e.className = cls; if (htmlStr != null) e.innerHTML = htmlStr; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function clean(t) { return (t || "").replace(/\s+/g, " ").trim(); }

  /* ---------- page facts ---------- */
  var h1 = d.querySelector("h1");
  var chapter = clean(h1 ? h1.textContent : d.title.split("|")[0]);
  var clsM = PATH.match(/class(\d+)-/), subM = PATH.match(/class\d+-(maths|science)-/);
  var cls = clsM ? clsM[1] : "", subject = subM ? (subM[1] === "maths" ? "Maths" : "Science") : "";

  /* sections: top-level <section id> that have a heading */
  var secs = [];
  d.querySelectorAll("section[id]").forEach(function (s) {
    if (s.parentElement && s.parentElement.closest("section[id]")) return;
    var h = s.querySelector("h2") || s.querySelector("h3");
    if (!h) return;
    var t = clean(h.textContent).replace(/^\d+\s*[.:)]?\s*/, "");
    if (!t) return;
    secs.push({ id: s.id, el: s, t: t });
  });

  var state = get(KEY, null) || {};
  state.done = state.done || [];

  /* ---------- styles ---------- */
  var css = [
    ".kit-dock{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:90;display:flex;gap:2px;padding:5px;border-radius:999px;background:rgba(14,33,72,.94);box-shadow:0 10px 30px -8px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.08) inset;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:transform .25s ease,opacity .25s ease;font-family:'Mukta',system-ui,sans-serif}",
    ".kit-dock.kit-hide{transform:translate(-50%,140%);opacity:0}",
    ".kit-dock button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:62px;height:50px;padding:0 8px;border-radius:999px;color:#fff;font:600 11px/1 'Mukta',system-ui,sans-serif;letter-spacing:.02em;-webkit-tap-highlight-color:transparent}",
    ".kit-dock button:hover,.kit-dock button:focus-visible{background:rgba(255,255,255,.12)}",
    ".kit-dock button:focus-visible{outline:2px solid #F5B82E;outline-offset:1px}",
    ".kit-dock .kit-ic{font-size:19px;line-height:1}",
    ".kit-dock .kit-pct{color:#F5B82E;font-weight:800}",
    ".kit-ring{width:22px;height:22px}",
    ".kit-sheet-bg{position:fixed;inset:0;z-index:95;background:rgba(10,20,45,.5);opacity:0;pointer-events:none;transition:opacity .2s}",
    ".kit-sheet-bg.on{opacity:1;pointer-events:auto}",
    ".kit-sheet{position:fixed;left:50%;bottom:0;z-index:96;width:min(560px,100%);max-height:82vh;display:flex;flex-direction:column;transform:translate(-50%,105%);transition:transform .25s ease;background:#fff;color:#14213D;border-radius:22px 22px 0 0;box-shadow:0 -12px 40px -10px rgba(0,0,0,.4);font:16px/1.45 'Mukta',system-ui,sans-serif;padding-bottom:env(safe-area-inset-bottom,0px)}",
    ".kit-sheet.on{transform:translate(-50%,0)}",
    ".kit-sh-head{padding:14px 18px 10px;border-bottom:1px solid #E5EAF3;position:relative}",
    ".kit-sh-head:before{content:'';position:absolute;left:50%;top:6px;width:40px;height:4px;margin-left:-20px;border-radius:4px;background:#D5DCE8}",
    ".kit-sh-head h3{margin:6px 40px 2px 0;font:800 19px/1.2 'Baloo 2',system-ui,sans-serif;color:#0E2148}",
    ".kit-sh-head p{margin:0;font-size:13.5px;color:#5B6B85}",
    ".kit-x{all:unset;cursor:pointer;position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#EEF2F8;color:#0E2148;font-size:18px}",
    ".kit-bar{height:8px;border-radius:8px;background:#EEF2F8;margin:8px 0 2px;overflow:hidden}",
    ".kit-bar i{display:block;height:100%;width:0;border-radius:8px;background:linear-gradient(90deg,#F5B82E,#E8892B);transition:width .4s}",
    ".kit-sh-body{overflow:auto;-webkit-overflow-scrolling:touch;padding:8px 10px 14px}",
    ".kit-list{list-style:none;margin:0;padding:0}",
    ".kit-list a{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;color:#14213D;text-decoration:none;font-size:15.5px;line-height:1.25}",
    ".kit-list a:hover{background:#F3F6FB}",
    ".kit-list a.cur{background:#FFF6DF;font-weight:700}",
    ".kit-list .kit-tk{flex:0 0 24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;background:#EEF2F8;color:#7A879C}",
    ".kit-list a.rd .kit-tk{background:#1F9D55;color:#fff}",
    ".kit-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 8px 2px}",
    ".kit-acts button,.kit-acts a{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:10px 8px;border-radius:12px;background:#F1F4FA;color:#0E2148;font:700 14px/1.2 'Mukta',system-ui,sans-serif}",
    ".kit-acts .kit-wa{background:#E3F7EA;color:#11743B}",
    ".kit-acts .kit-full{grid-column:1/-1}",
    ".kit-small{font-size:12.5px;color:#7A879C;text-align:center;margin:10px 0 0}",
    ".kit-small button{all:unset;cursor:pointer;text-decoration:underline}",
    ".kit-search{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translate(-50%,-150%);z-index:92;width:min(560px,calc(100% - 20px));display:flex;align-items:center;gap:6px;padding:6px 6px 6px 14px;border-radius:16px;background:#fff;box-shadow:0 12px 34px -8px rgba(0,0,0,.4),0 0 0 1px #E0E6F0;transition:transform .2s;font:15px 'Mukta',system-ui,sans-serif}",
    ".kit-search.on{transform:translate(-50%,0)}",
    ".kit-search input{flex:1;min-width:0;border:0;outline:0;font:500 16px 'Mukta',system-ui,sans-serif;color:#14213D;background:transparent;padding:6px 0}",
    ".kit-search .kit-cnt{font-size:13px;color:#5B6B85;white-space:nowrap}",
    ".kit-search button{all:unset;cursor:pointer;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:#F1F4FA;color:#0E2148;font-size:15px}",
    "mark.kit-hit{background:#FFE58A;color:inherit;border-radius:3px;padding:0 1px}",
    "mark.kit-hit.kit-now{background:#F59E0B;color:#000;box-shadow:0 0 0 2px #F59E0B}",
    ".kit-toast{position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);opacity:0;pointer-events:none;z-index:91;width:min(460px,calc(100% - 24px));display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;border-radius:14px;background:#0E2148;color:#fff;box-shadow:0 12px 30px -8px rgba(0,0,0,.5);font:15px/1.3 'Mukta',system-ui,sans-serif;transition:all .25s}",
    ".kit-toast.on{transform:translate(-50%,0);opacity:1;pointer-events:auto}",
    ".kit-toast span{flex:1}",
    ".kit-toast button{all:unset;cursor:pointer;padding:7px 12px;border-radius:10px;font-weight:700;font-size:14px;background:#F5B82E;color:#0E2148;white-space:nowrap}",
    ".kit-toast button.kit-no{background:transparent;color:#C9D3E5;padding:7px 6px}",
    ".kit-next{margin:34px auto 10px;max-width:1080px;padding:0 16px;font-family:'Mukta',system-ui,sans-serif}",
    ".kit-next-in{border-radius:22px;padding:20px;background:linear-gradient(135deg,#0E2148,#1D3B7A);color:#fff;box-shadow:0 18px 40px -20px rgba(14,33,72,.7)}",
    ".kit-next h2{margin:0 0 4px;font:800 22px/1.2 'Baloo 2',system-ui,sans-serif;color:#fff}",
    ".kit-next p{margin:0 0 14px;color:#C9D3E5;font-size:15px}",
    ".kit-next-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}",
    ".kit-next a{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.1);color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.14);font-weight:700;line-height:1.25}",
    ".kit-next a:hover{background:rgba(255,255,255,.18)}",
    ".kit-next a small{font-weight:500;color:#C9D3E5;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em}",
    ".kit-next a.kit-gold{background:#F5B82E;color:#0E2148;border-color:#F5B82E}",
    ".kit-next a.kit-gold small{color:#5A4300}",
    "body.kit-on{padding-bottom:78px}",
    /* safety fixes for narrow phones */
    ".opts>*{min-width:0}.opt{overflow-wrap:anywhere}",
    /* small back button, top-left corner */
    ".kit-back{position:fixed;left:calc(10px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));z-index:93;display:flex;align-items:center;gap:4px;height:38px;padding:0 13px 0 10px;border-radius:999px;background:rgba(14,33,72,.9);color:#fff;text-decoration:none;font:700 14px/1 'Mukta',system-ui,sans-serif;box-shadow:0 6px 18px -6px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.1) inset;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}",
    ".kit-back:hover,.kit-back:focus-visible{background:#0E2148}.kit-back svg{flex:none}.kit-back.sm{width:38px;padding:0;justify-content:center;font-size:0}",
    ".kit-back{transition:padding .2s}",
    /* night mode: invert the page, then flip pictures back so they keep true colours */
    "html.kit-dark{filter:invert(.9) hue-rotate(180deg);background:#fff}",
    "html.kit-dark img,html.kit-dark video,html.kit-dark picture,html.kit-dark iframe,html.kit-dark .kit-keep{filter:invert(1) hue-rotate(180deg)}",
    "html.kit-dark .kit-dock,html.kit-dark .kit-back,html.kit-dark .kit-toast,html.kit-dark .kit-next-in,html.kit-dark .hero{filter:invert(1) hue-rotate(180deg)}",
    "html.kit-dark .hero img,html.kit-dark .hero video{filter:none}",
    "@media print{.kit-back,.kit-dock,.kit-sheet,.kit-sheet-bg,.kit-search,.kit-toast,.kit-next{display:none!important}body.kit-on{padding-bottom:0!important}html.kit-dark{filter:none!important}html.kit-dark img,html.kit-dark video{filter:none!important}mark.kit-hit{background:none!important}}",
    "@media (prefers-reduced-motion:reduce){.kit-dock,.kit-sheet,.kit-sheet-bg,.kit-search,.kit-toast,.kit-bar i{transition:none!important}}",
    "@media (max-width:360px){.kit-dock button{min-width:54px;padding:0 5px}}"
  ].join("\n");
  var st = el("style"); st.id = "kit-css"; st.textContent = css; d.head.appendChild(st);
  body.classList.add("kit-on");

  /* ---------- night mode (shares the site's mt_theme setting) ---------- */
  function applyTheme(t) { html.classList.toggle("kit-dark", t === "dark"); if (nightBtn) nightBtn.querySelector(".kit-lb").textContent = t === "dark" ? "Day" : "Night"; if (nightBtn) nightBtn.querySelector(".kit-ic").textContent = t === "dark" ? "☀️" : "🌙"; }
  var nightBtn = null;

  /* ---------- back button (top-left) ---------- */
  var back = el("a", "kit-back", '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back');
  back.href = "/notes.html"; back.setAttribute("aria-label", "Go back");
  back.addEventListener("click", function (e) {
    var ref = d.referrer;
    if (ref && ref.indexOf(location.origin) === 0 && history.length > 1) { e.preventDefault(); history.back(); }
  });
  body.appendChild(back);
  var bsm = function () { back.classList.toggle("sm", window.scrollY > 120); };
  window.addEventListener("scroll", bsm, { passive: true }); bsm();

  /* ---------- study bar ---------- */
  var dock = el("nav", "kit-dock"); dock.setAttribute("aria-label", "Study tools");
  dock.innerHTML =
    '<button type="button" data-k="toc" aria-label="Contents and reading progress"><svg class="kit-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5"/><circle class="kit-arc" cx="18" cy="18" r="15" fill="none" stroke="#F5B82E" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 100" transform="rotate(-90 18 18)" pathLength="100"/></svg><span class="kit-lb kit-pct">0%</span></button>' +
    '<button type="button" data-k="find" aria-label="Search in these notes"><span class="kit-ic" aria-hidden="true">🔍</span><span class="kit-lb">Search</span></button>' +
    '<button type="button" data-k="night" aria-label="Night reading mode"><span class="kit-ic" aria-hidden="true">🌙</span><span class="kit-lb">Night</span></button>' +
    '<button type="button" data-k="top" aria-label="Back to top"><span class="kit-ic" aria-hidden="true">⬆️</span><span class="kit-lb">Top</span></button>';
  body.appendChild(dock);
  nightBtn = dock.querySelector('[data-k="night"]');
  applyTheme(get("mt_theme", "light"));

  /* ---------- contents sheet ---------- */
  var bg = el("div", "kit-sheet-bg"), sheet = el("div", "kit-sheet");
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); sheet.setAttribute("aria-label", "Contents");
  var waNum = "917091609997";
  var listHtml = secs.map(function (s, i) {
    return '<li><a href="#' + esc(s.id) + '" data-i="' + i + '"><span class="kit-tk">' + (i + 1) + '</span><span>' + esc(s.t) + "</span></a></li>";
  }).join("");
  sheet.innerHTML =
    '<div class="kit-sh-head"><button type="button" class="kit-x" aria-label="Close">✕</button><h3>' + esc(chapter) + '</h3><p class="kit-sum"></p><div class="kit-bar"><i></i></div></div>' +
    '<div class="kit-sh-body">' + (secs.length ? '<ul class="kit-list">' + listHtml + "</ul>" : "") +
    '<div class="kit-acts">' +
    (d.querySelector("details") ? '<button type="button" data-a="open">📖 Open all answers</button><button type="button" data-a="close">📕 Close all answers</button>' : "") +
    '<a class="kit-wa" data-a="doubt" target="_blank" rel="noopener">💬 Ask a doubt</a><button type="button" data-a="share">🔗 Share notes</button>' +
    '<button type="button" class="kit-full" data-a="print">🖨 Print or save as PDF</button>' +
    "</div>" +
    '<p class="kit-small">Your progress is saved on this phone only. <button type="button" data-a="reset">Reset progress</button></p>' +
    "</div>";
  body.appendChild(bg); body.appendChild(sheet);
  var links = sheet.querySelectorAll(".kit-list a");
  var lastFocus = null;
  function openSheet() { lastFocus = d.activeElement; refreshSheet(); bg.classList.add("on"); sheet.classList.add("on"); var cur = sheet.querySelector(".kit-list a.cur"); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "center" }); sheet.querySelector(".kit-x").focus(); }
  function closeSheet() { bg.classList.remove("on"); sheet.classList.remove("on"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  bg.addEventListener("click", closeSheet);
  sheet.querySelector(".kit-x").addEventListener("click", closeSheet);
  links.forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); closeSheet(); jump(secs[+a.getAttribute("data-i")].el); }); });
  function jump(target) { holdDock = Date.now() + 1500; var y = target.getBoundingClientRect().top + window.pageYOffset - 12; window.scrollTo({ top: y, behavior: "smooth" }); }

  function curSecUrl() { var c = secs[curIdx]; return location.origin + PATH + (c ? "#" + c.id : ""); }
  function refreshSheet() {
    var n = state.done.length, tot = secs.length, pct = state.pct || 0;
    sheet.querySelector(".kit-sum").textContent = (cls ? "Class " + cls + " " + subject + " · " : "") + (tot ? n + " of " + tot + " sections read · " : "") + pct + "% of the page";
    sheet.querySelector(".kit-bar i").style.width = (tot ? Math.round(n / tot * 100) : pct) + "%";
    links.forEach(function (a, i) { a.classList.toggle("rd", state.done.indexOf(secs[i].id) >= 0); a.classList.toggle("cur", i === curIdx); a.querySelector(".kit-tk").textContent = state.done.indexOf(secs[i].id) >= 0 ? "✓" : i + 1; });
    var c = secs[curIdx];
    var msg = "Namaste MT Classes, mera doubt hai:\n" + (cls ? "Class " + cls + " " + subject + " - " : "") + chapter + (c ? "\nTopic: " + c.t : "") + "\n" + curSecUrl() + "\n\nDoubt: ";
    sheet.querySelector('[data-a="doubt"]').href = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(msg);
  }
  sheet.addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b) return;
    var a = b.getAttribute("data-a");
    if (a === "open" || a === "close") { d.querySelectorAll("details").forEach(function (x) { x.open = a === "open"; }); toast(a === "open" ? "All answers are open. Good for quick revision." : "All answers are closed. Try each question first!"); closeSheet(); }
    if (a === "share") {
      var data = { title: chapter + " | MT Classes", text: (cls ? "Class " + cls + " " + subject + ": " : "") + chapter + " notes by MT Classes Motihari", url: location.origin + PATH };
      if (navigator.share) { navigator.share(data).catch(function () {}); }
      else { window.open("https://wa.me/?text=" + encodeURIComponent(data.text + "\n" + data.url), "_blank", "noopener"); }
    }
    if (a === "print") { closeSheet(); d.querySelectorAll("details").forEach(function (x) { x.open = true; }); setTimeout(function () { try { window.print(); } catch (err) {} }, 300); }
    if (a === "reset") { state = { done: [] }; set(KEY, state); refreshSheet(); updateDock(); toast("Progress reset for this chapter."); }
  });

  /* ---------- search ---------- */
  var sbox = el("div", "kit-search"); sbox.setAttribute("role", "search");
  sbox.innerHTML = '<span aria-hidden="true">🔍</span><input type="text" autocomplete="off" placeholder="Search in these notes…" aria-label="Search in these notes" enterkeyhint="search"><span class="kit-cnt" aria-live="polite"></span><button type="button" data-s="prev" aria-label="Previous match">▲</button><button type="button" data-s="next" aria-label="Next match">▼</button><button type="button" data-s="x" aria-label="Close search">✕</button>';
  body.appendChild(sbox);
  var sin = sbox.querySelector("input"), scnt = sbox.querySelector(".kit-cnt"), hits = [], hi = -1, stimer = 0;
  function clearHits() {
    hits.forEach(function (m) { var p = m.parentNode; if (!p) return; p.replaceChild(d.createTextNode(m.textContent), m); p.normalize(); });
    hits = []; hi = -1;
  }
  function runSearch(q) {
    clearHits(); scnt.textContent = "";
    q = q.trim(); if (q.length < 2) return;
    var ql = q.toLowerCase(), nodes = [];
    var w = d.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentElement; if (!p) return NodeFilter.FILTER_REJECT;
      if (p.closest("script,style,noscript,svg,textarea,select,button,.kit-dock,.kit-sheet,.kit-search,.kit-toast,[hidden]")) return NodeFilter.FILTER_REJECT;
      return n.nodeValue.toLowerCase().indexOf(ql) >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    while (w.nextNode() && nodes.length < 400) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      var txt = n.nodeValue, low = txt.toLowerCase(), i = 0, j, frag = d.createDocumentFragment();
      while ((j = low.indexOf(ql, i)) >= 0) {
        if (j > i) frag.appendChild(d.createTextNode(txt.slice(i, j)));
        var m = el("mark", "kit-hit"); m.textContent = txt.slice(j, j + q.length); frag.appendChild(m); hits.push(m);
        i = j + q.length;
      }
      if (i < txt.length) frag.appendChild(d.createTextNode(txt.slice(i)));
      n.parentNode.replaceChild(frag, n);
    });
    if (!hits.length) { scnt.textContent = "No match"; return; }
    go(0);
  }
  function go(i) {
    if (!hits.length) return;
    if (hi >= 0 && hits[hi]) hits[hi].classList.remove("kit-now");
    hi = (i + hits.length) % hits.length;
    var m = hits[hi]; m.classList.add("kit-now");
    var p = m.parentElement; while (p) { if (p.tagName === "DETAILS" && !p.open) p.open = true; p = p.parentElement; }
    holdDock = Date.now() + 1500;
    var y = m.getBoundingClientRect().top + window.pageYOffset - window.innerHeight / 3;
    window.scrollTo({ top: y, behavior: "smooth" });
    scnt.textContent = (hi + 1) + " / " + hits.length;
  }
  function openSearch() { tst.classList.remove("on"); sbox.classList.add("on"); setTimeout(function () { sin.focus(); sin.select(); }, 60); }
  function closeSearch() { sbox.classList.remove("on"); clearHits(); scnt.textContent = ""; }
  sin.addEventListener("input", function () { clearTimeout(stimer); stimer = setTimeout(function () { runSearch(sin.value); }, 250); });
  sin.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (hits.length) go(hi + (e.shiftKey ? -1 : 1)); else runSearch(sin.value); } if (e.key === "Escape") closeSearch(); });
  sbox.addEventListener("click", function (e) { var b = e.target.closest("[data-s]"); if (!b) return; var s = b.getAttribute("data-s"); if (s === "x") closeSearch(); if (s === "next") go(hi + 1); if (s === "prev") go(hi - 1); });

  /* ---------- toast ---------- */
  var tst = el("div", "kit-toast"); tst.setAttribute("role", "status"); body.appendChild(tst);
  var ttimer = 0;
  function toast(msg, btn, onBtn) {
    clearTimeout(ttimer);
    tst.innerHTML = "<span>" + esc(msg) + "</span>" + (btn ? '<button type="button" class="kit-go">' + esc(btn) + '</button><button type="button" class="kit-no" aria-label="Dismiss">✕</button>' : "");
    tst.classList.add("on");
    if (btn) { tst.querySelector(".kit-go").onclick = function () { tst.classList.remove("on"); onBtn(); }; tst.querySelector(".kit-no").onclick = function () { tst.classList.remove("on"); }; }
    ttimer = setTimeout(function () { tst.classList.remove("on"); }, btn ? 9000 : 2600);
  }

  /* ---------- dock buttons ---------- */
  dock.addEventListener("click", function (e) {
    var b = e.target.closest("[data-k]"); if (!b) return;
    var k = b.getAttribute("data-k");
    if (k === "toc") openSheet();
    if (k === "find") { if (sbox.classList.contains("on")) closeSearch(); else openSearch(); }
    if (k === "top") holdDock = Date.now() + 1500, window.scrollTo({ top: 0, behavior: "smooth" });
    if (k === "night") { var t = html.classList.contains("kit-dark") ? "light" : "dark"; set("mt_theme", t); applyTheme(t); }
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sheet.classList.contains("on")) closeSheet();
    var tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "/" && tag !== "input" && tag !== "textarea" && !e.target.isContentEditable) { e.preventDefault(); openSearch(); }
  });

  /* ---------- reading progress ---------- */
  var holdDock = 0, curIdx = -1, saveT = 0, lastY = window.pageYOffset, ticking = false;
  var arc = dock.querySelector(".kit-arc"), pctEl = dock.querySelector(".kit-pct");
  function updateDock() {
    var p = state.pct || 0;
    var shown = secs.length ? Math.round(state.done.length / secs.length * 100) : p;
    arc.setAttribute("stroke-dasharray", shown + " 100");
    pctEl.textContent = shown ? shown + "%" : "Contents";
  }
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset, vh = window.innerHeight, max = Math.max(1, html.scrollHeight - vh);
    var pct = Math.min(100, Math.round(y / max * 100));
    if (pct > (state.pct || 0)) state.pct = pct;
    var ci = -1;
    for (var i = 0; i < secs.length; i++) {
      var r = secs[i].el.getBoundingClientRect();
      if (r.top < vh * 0.35) ci = i;
    }
    curIdx = ci;
    checkDone();
    // hide the bar while reading down, show it when scrolling up or near the end
    if (Date.now() < holdDock) dock.classList.remove("kit-hide");
    else if (y > lastY + 6 && y > 400 && y < max - 60) dock.classList.add("kit-hide");
    else if (y < lastY - 6 || y >= max - 60 || y < 400) dock.classList.remove("kit-hide");
    lastY = y;
    updateDock();
    clearTimeout(saveT);
    saveT = setTimeout(save, 600);
  }
  /* a section counts as read only after the student has spent time on it
     (about 3 s per screen of text, 4 to 25 s) and reached its end, so a quick fling past does not count */
  var dwell = {}, tPrev = Date.now();
  function checkDone() {
    var vh = window.innerHeight, changed = false;
    for (var i = 0; i < secs.length; i++) {
      var s = secs[i]; if (state.done.indexOf(s.id) >= 0) continue;
      var r = s.el.getBoundingClientRect(); if (!r.height) continue;
      var need = Math.max(4000, Math.min(25000, r.height / vh * 3000));
      if (r.bottom < vh * 0.95 && (dwell[s.id] || 0) >= need) { state.done.push(s.id); changed = true; }
    }
    if (changed) { updateDock(); if (state.done.length === secs.length && secs.length > 2) toast("Shabash! You have read every section of this chapter 🎉"); }
  }
  setInterval(function () {
    var now = Date.now(), dt = Math.min(now - tPrev, 2000); tPrev = now;
    if (d.hidden) return;
    var vh = window.innerHeight;
    for (var i = 0; i < secs.length; i++) {
      var r = secs[i].el.getBoundingClientRect();
      if (r.top < vh * 0.75 && r.bottom > vh * 0.25) dwell[secs[i].id] = (dwell[secs[i].id] || 0) + dt;
    }
    checkDone();
  }, 1000);
  function save() {
    if (window.pageYOffset > 200) state.y = window.pageYOffset; state.t = Date.now(); state.sec = curIdx >= 0 && secs[curIdx] ? secs[curIdx].t : "";
    state.title = chapter; state.cls = cls; state.sub = subject; state.sol = IS_SOL;
    state.total = secs.length;
    set(KEY, state);
    if (window.pageYOffset > 300) set("mtkit:last", { path: PATH, title: chapter, cls: cls, sub: subject, sec: state.sec, sol: IS_SOL, t: state.t });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("pagehide", save);

  /* ---------- continue where you left off ---------- */
  var prevY = state.y || 0, prevSec = state.sec;
  updateDock();
  if (!location.hash && prevY > 800 && prevY < html.scrollHeight - 200) {
    setTimeout(function () {
      if (window.pageYOffset > 300) return;
      toast("Continue where you left off" + (prevSec ? ": " + prevSec : "") + "?", "Continue", function () { holdDock = Date.now() + 1500; window.scrollTo({ top: prevY, behavior: "smooth" }); });
    }, 900);
  }
  setTimeout(onScroll, 300);

  /* ---------- previous / next chapter (from data/notes.js) ---------- */
  function buildNext(N) {
    if (!N || !N.books) return;
    var me = null, book = null, idx = -1, pageRows = [];
    N.books.forEach(function (b) {
      b.chapters.forEach(function (ch, i) {
        if (typeof ch !== "object") return;
        var pg = ch.page ? "/" + ch.page : "", sol = ch.solutions ? "/" + ch.solutions : "";
        if (pg === PATH || sol === PATH) { me = ch; book = b; idx = i; }
      });
    });
    if (!me) return;
    var rows = book.chapters.filter(function (ch) { return typeof ch === "object" && ch.page; });
    var pos = rows.indexOf(me), prev = rows[pos - 1], next = rows[pos + 1];
    var cards = [];
    if (IS_SOL && me.page) cards.push('<a class="kit-gold" href="/' + esc(me.page) + '"><small>Chapter notes</small>📘 Read the ' + esc(me.title) + " notes</a>");
    if (!IS_SOL && me.solutions) cards.push('<a class="kit-gold" href="/' + esc(me.solutions) + '"><small>Step by step</small>✅ NCERT Solutions</a>');
    if (next) cards.push('<a href="/' + esc(next.page) + '"><small>Next chapter →</small>' + esc(next.title) + "</a>");
    if (prev) cards.push('<a href="/' + esc(prev.page) + '"><small>← Previous chapter</small>' + esc(prev.title) + "</a>");
    var test = N.test && N.test[me.title];
    if (test) cards.push('<a href="/exam.html#' + esc(test) + '"><small>Online test</small>📝 Test yourself on this chapter</a>');
    if (me.file && !/^https?:/i.test(me.file)) cards.push('<a href="/' + esc(me.file) + '" download><small>Offline</small>⬇ Download the PDF</a>');
    cards.push('<a href="/notes.html#class-' + book.cls + '"><small>All notes</small>📚 Class ' + book.cls + " notes</a>");
    var box = el("aside", "kit-next"); box.setAttribute("aria-label", "What to study next");
    box.innerHTML = '<div class="kit-next-in"><h2>' + (IS_SOL ? "Solutions done? Keep going 🚀" : "Chapter done? Keep going 🚀") + "</h2><p>Class " + book.cls + " " + esc(book.subject) + " · " + esc(book.book) + '</p><div class="kit-next-grid">' + cards.join("") + "</div></div>";
    var all = d.querySelectorAll("section[id]"), last = null;
    all.forEach(function (s) { if (!(s.parentElement && s.parentElement.closest("section[id]"))) last = s; });
    var main = d.querySelector("main");
    if (last && last.parentNode) last.parentNode.insertBefore(box, last.nextSibling);
    else if (main) main.appendChild(box);
    else body.insertBefore(box, dock);
  }
  function loadScript(src, cb) { var s = d.createElement("script"); s.src = src; s.async = true; s.onload = cb; s.onerror = function () {}; d.head.appendChild(s); }
  if (window.MT_CONFIG && window.MT_CONFIG.whatsapp) waNum = window.MT_CONFIG.whatsapp;
  else loadScript("/data/config.js", function () { if (window.MT_CONFIG && window.MT_CONFIG.whatsapp) waNum = String(window.MT_CONFIG.whatsapp).replace(/\D/g, ""); });
  if (window.MT_NOTES) buildNext(window.MT_NOTES); else loadScript("/data/notes.js", function () { buildNext(window.MT_NOTES); });
})();
