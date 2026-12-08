(function () {
  const { $, esc } = MT, N = MT_NOTES;
  // Hash links: #class-10, #maths, #science or #class-10-maths
  const fromHash = () => { const h = location.hash.toLowerCase(), m = h.match(/class-(\d+)/), s = h.match(/maths|science/);
    return { c: m ? +m[1] : 0, s: s ? (s[0] === "maths" ? "Maths" : "Science") : "" }; };
  const setHash = () => { try { history.replaceState(null, "", "#class-" + cls + (sub === "All" ? "" : "-" + sub.toLowerCase())); } catch (err) {} };
  const h0 = fromHash();
  let cls = h0.c || 10, sub = h0.s || "All", term = "";
  const root = $("#notes-root");
  // Reading progress saved by the study kit on each notes page (assets/js/notes-kit.js).
  const kit = (path) => { try { return JSON.parse(localStorage.getItem("mtkit:v1:/" + path)) || null; } catch (e) { return null; } };
  const readPct = (path) => { const k = path && kit(path); if (!k || !k.total) return 0; return Math.min(100, Math.round(((k.done || []).length / k.total) * 100)); };
  const badge = (path, what) => { const p = readPct(path); return p ? `<span class="kit-badge${p === 100 ? " full" : ""}" title="${what} read on this phone">${p === 100 ? "✓ Read" : p + "% read"}</span>` : ""; };
  function resume() {
    let last = null; try { last = JSON.parse(localStorage.getItem("mtkit:last")); } catch (e) {}
    if (!last || !last.path || Date.now() - (last.t || 0) > 45 * 864e5) return "";
    const pct = readPct(last.path.replace(/^\//, ""));
    return `<a class="kit-resume" href="${esc(last.path)}"><span class="kit-r-ic">📖</span><span><small>Continue reading</small><b>${last.cls ? "Class " + esc(last.cls) + " " + esc(last.sub || "") + ": " : ""}${esc(last.title || "Notes")}${last.sol ? " (NCERT Solutions)" : ""}</b>${last.sec ? `<em>${esc(last.sec)}${pct ? " · " + pct + "% read" : ""}</em>` : ""}</span><span class="kit-r-go">→</span></a>`;
  }
  function draw() {
    $("#f-class").innerHTML = [10, 9, 8].map((c) => `<button class="pill ${c === cls ? "on" : ""}" data-c="${c}">Class ${c}</button>`).join("");
    $("#f-sub").innerHTML = ["All", "Maths", "Science"].map((s) => `<button class="pill ${s === sub ? "on" : ""}" data-s="${s}">${s}</button>`).join("");
    const books = N.books.filter((b) => b.cls === cls && (sub === "All" || b.subject === sub));
    let html = "";
    books.forEach((b) => {
      const rows = b.chapters.map((ch, i) => ({ t: typeof ch === "string" ? ch : ch.title, label: ch.label, file: ch.file, page: ch.page, sol: ch.solutions, n: i + 1 })).filter((r) => r.t.toLowerCase().includes(term));
      if (!rows.length) return;
      html += `<h3 style="margin-top:22px"><span class="tag ${b.subject === "Maths" ? "m" : "s"}">${b.subject}</span> ${esc(b.book)}</h3>` + rows.map((r) => {
        const quick = N.quick[r.t], test = N.test[r.t];
        return `<div class="note"><span class="n">${r.n}</span><span class="t">${esc(r.t)}${badge(r.page, "Notes")}${r.sol ? badge(r.sol, "Solutions").replace(/(\d+% read|✓ Read)/, "Solutions $1") : ""}${r.label ? `<small>${esc(r.label)}</small>` : ""}</span><span class="act">
          ${quick ? `<button class="btn sm" data-read="${esc(r.t)}">📖 Quick notes</button>` : ""}
          ${r.file && !/^https?:/i.test(r.file) ? `<a class="btn sm gold" href="${r.page ? esc(r.page) : `viewer.html?file=${encodeURIComponent(r.file)}`}">📄 Read notes</a><a class="btn sm ghost" href="${esc(r.file)}" download aria-label="Download ${esc(r.t)} notes PDF">⬇ PDF</a>` : ""}
          ${r.file && /^https?:/i.test(r.file) ? `<a class="btn sm gold" href="${esc(r.file)}" target="_blank" rel="noopener">📄 Open notes</a>` : ""}
          ${r.sol ? `<a class="btn sm ghost" href="${esc(r.sol)}">✅ NCERT Solutions</a>` : ""}
          ${test ? `<a class="btn sm ghost" href="exam.html#${test}">📝 Test</a>` : ""}
          ${!quick && !r.file ? '<span class="tag">Coming soon</span>' : ""}</span></div>`;
      }).join("");
    });
    root.innerHTML = (term ? "" : resume()) + (html || '<p class="muted">No chapters found.</p>');
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-c]"), s = e.target.closest("[data-s]"), r = e.target.closest("[data-read]");
    if (c) { cls = +c.dataset.c; draw(); setHash(); } if (s) { sub = s.dataset.s; draw(); setHash(); }
    if (r) { const t = r.dataset.read;
      MT.modal(`<div class="reader"><span class="tag gold">Quick revision</span><h2 style="margin-top:8px">${esc(t)}</h2>${N.quick[t]}
        <div class="cta no-print"><button class="btn" id="print-btn">🖨 Print</button><button class="btn ghost" data-close>Close</button></div></div>`);
      $("#print-btn").onclick = () => { try { window.print(); } catch (err) { MT.toast("Printing is not available here"); } }; }
  });
  $("#search").addEventListener("input", (e) => { term = e.target.value.trim().toLowerCase(); draw(); });
  window.addEventListener("hashchange", () => { const h = fromHash(); if ((h.c && h.c !== cls) || (h.s && h.s !== sub)) { cls = h.c || cls; sub = h.s || sub; draw(); } });
  draw();
})();
