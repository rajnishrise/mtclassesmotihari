/* Class 10 previous year papers (data/papers.js). Question paper and answers are separate PDFs,
   each opening on its own page in the site reader. */
(function () {
  const { $, esc } = MT, P = window.MT_PAPERS || { papers: [] };
  let sub = "All";
  const view = (f) => `viewer.html?file=${encodeURIComponent(f)}`;
  function draw() {
    const subs = ["All"].concat([...new Set(P.papers.map((p) => p.subject))]);
    $("#f-sub").innerHTML = subs.length > 2 ? subs.map((s) => `<button class="pill ${s === sub ? "on" : ""}" data-s="${esc(s)}">${esc(s)}</button>`).join("") : "";
    const list = P.papers.filter((p) => sub === "All" || p.subject === sub);
    const years = [...new Set(list.map((p) => p.year))].sort((a, b) => b - a);
    $("#papers-root").innerHTML = years.length ? years.map((y) => `<h3 style="margin-top:22px">CBSE Board ${y}</h3>` + list.filter((p) => p.year === y).map((p, i, a) => (i === 0 || a[i - 1].name !== p.name ? `<h4 style="margin:16px 0 8px">${esc(p.name)}</h4>` : "") + `
      <div class="note"><span class="n">${String(y).slice(2)}</span><span class="t"><span class="tag ${p.subject === "Maths" ? "m" : "s"}">${esc(p.subject)}</span> ${esc(p.name)}<small>Set code ${esc(p.code)}${p.note ? " · " + esc(p.note) : ""}</small></span><span class="act">
        <a class="btn sm gold" href="${view(p.qp)}">📝 Question Paper</a>
        ${p.ans ? `<a class="btn sm" href="${/\.pdf$/i.test(p.ans) ? view(p.ans) : esc(p.ans)}">✅ Answers</a>` : '<span class="tag">Answers coming soon</span>'}</span></div>`).join("")).join("")
      : '<p class="muted">Papers are being added. Please check back soon.</p>';
  }
  document.addEventListener("click", (e) => { const s = e.target.closest("[data-s]"); if (s) { sub = s.dataset.s; draw(); } });
  draw();
  const SP = window.MT_SAMPLE_PAPERS || [], sr = $("#sample-root");
  if (sr) sr.innerHTML = SP.map((p, i) => `<div class="note"><span class="n">${i + 1}</span><span class="t"><span class="tag s">${esc(p.subject)}</span> ${esc(p.title)}<small>${p.marks} marks · ${esc(p.time)} · Biology, Chemistry, Physics sections</small></span><span class="act">
      <a class="btn sm gold" href="sample-paper.html?p=${encodeURIComponent(p.id)}">📝 Question Paper</a>
      <a class="btn sm" href="sample-paper.html?p=${encodeURIComponent(p.id)}&v=ans">✅ Answers</a></span></div>`).join("") + (SP.length < 4 ? `<p class="muted" style="font-size:.9rem">More sample papers coming soon (${SP.length} of 4 ready).</p>` : "");
})();
