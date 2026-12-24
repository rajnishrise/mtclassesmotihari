/* Solutions of official CBSE board papers (data/papers.js entries with ans: "paper-answers.html?s=<slug>").
   paper-answers.html?s=science-2026-31-1-1 loads data/answers/science-2026-31-1-1.js, which sets
   window.MT_PAPER_ANS = { slug, subject, name, year, code, marks, time, qp, sections: [{ name, items }] }.
   Items use the same shape as data/sample-papers.js: { n, m, q, o | ar, or, oro, a } and { dir }. */
(function () {
  const { $, esc } = MT;
  const root = $("#sp-root");
  const slug = (new URLSearchParams(location.search).get("s") || "").replace(/[^a-z0-9-]/gi, "");
  const fail = () => { root.innerHTML = '<p class="muted">Solutions not found. <a href="papers.html">Back to papers</a></p>'; };
  if (!slug) return fail();
  const sc = document.createElement("script");
  sc.src = `data/answers/${slug}.js`;
  sc.onerror = fail;
  sc.onload = () => (window.MT_PAPER_ANS ? draw(window.MT_PAPER_ANS) : fail());
  document.body.appendChild(sc);
  const L = "ABCD";
  const opts = (o) => `<div class="sp-o">${o.map((x, i) => `<div>(${L[i]}) ${x}</div>`).join("")}</div>`;
  function q(x) {
    let body = x.ar ? `<p><b>Assertion (A):</b> ${x.ar[0]}</p><p><b>Reason (R):</b> ${x.ar[1]}</p>` : `<p>${x.q}</p>` + (x.o ? opts(x.o) : "");
    if (x.or) body += `<div class="sp-or">OR</div><p>${x.or}</p>` + (x.oro ? opts(x.oro) : "");
    return `<div class="sp-q"><span class="qn">${x.n}.</span><div class="qt">${body}<div class="sp-ans"><b class="k">Answer:</b> ${x.a}</div></div><span class="mk">${x.m}</span></div>`;
  }
  function draw(P) {
    const view = `viewer.html?file=${encodeURIComponent(P.qp)}`;
    const others = ((window.MT_PAPERS || {}).papers || []).filter((p) => p.ans && /^paper-answers/.test(p.ans) && p.subject === P.subject && p.year === P.year);
    document.title = `CBSE Class 10 ${P.name} ${P.year} (${P.code}) Solutions | MT Classes Motihari`;
    $("#sp-title").textContent = `Class 10 ${P.name} · CBSE ${P.year} · Set ${P.code} · Solutions`;
    $("#sp-sub").textContent = `Official CBSE board question paper, solved step by step · Max marks ${P.marks} · Time ${P.time}`;
    const nav = others.length > 1 ? `<div class="filters" style="margin-bottom:14px">${others.map((p) => `<a class="pill${p.code === P.code ? " on" : ""}" href="${esc(p.ans)}">Set ${esc(p.code)}</a>`).join("")}</div>` : "";
    const bar = `<div class="sp-bar"><a class="btn sm gold" href="${view}">📝 Question Paper</a><button class="btn sm ghost" onclick="print()">🖨️ Print / Save PDF</button><a class="btn sm ghost" href="papers.html">All papers</a></div>`;
    root.innerHTML = bar + nav +
      `<p class="muted">Solutions written by MT Classes Motihari teachers in the CBSE marking-scheme style. The marks shown with each step (like <span class="sp-ans" style="padding:0;background:none;border:0"><span class="am">1</span></span>) show how the marks are usually split. This is not the official CBSE marking scheme.</p>` +
      P.sections.map((s) => `<div class="sp-sec">${esc(s.name)}</div>` + s.items.map((x) => (x.dir ? `<p class="sp-dir">${x.dir}</p>` : q(x))).join("")).join("") +
      `<div class="sp-bar" style="margin-top:20px"><a class="btn sm gold" href="${view}">📝 Question Paper</a><a class="btn sm ghost" href="papers.html">All papers</a></div>`;
  }
})();
