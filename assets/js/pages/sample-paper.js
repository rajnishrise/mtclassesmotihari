/* Sample paper reader (data/sample-papers.js).
   sample-paper.html?p=sci-1        -> question paper only
   sample-paper.html?p=sci-1&v=ans  -> answers page (each question with its answer) */
(function () {
  const { $, esc } = MT, ALL = window.MT_SAMPLE_PAPERS || [];
  const qs = new URLSearchParams(location.search);
  const P = ALL.find((x) => x.id === qs.get("p")) || ALL[0];
  const ans = qs.get("v") === "ans";
  const root = $("#sp-root");
  if (!P) { root.innerHTML = '<p class="muted">Paper not found. <a href="papers.html">Back to papers</a></p>'; return; }
  const AR = ["Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
    "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
    "Assertion (A) is true, but Reason (R) is false.", "Assertion (A) is false, but Reason (R) is true."];
  const L = "ABCD";
  const tag = (t) => !t ? "" : `<span class="sp-tag${/^CBSE/.test(t) ? "" : " x"}">${esc(t)}</span>`;
  const opts = (o) => `<div class="sp-o">${o.map((x, i) => `<div>(${L[i]}) ${x}</div>`).join("")}</div>`;
  function q(x) {
    let body = "";
    if (x.ar) body = `<p><b>Assertion (A):</b> ${x.ar[0]}</p><p><b>Reason (R):</b> ${x.ar[1]}</p>`;
    else body = `<p>${x.q}</p>` + (x.o ? opts(x.o) : "");
    if (x.or) body += `<div class="sp-or">OR</div><p>${x.or}</p>` + (x.oro ? opts(x.oro) : "");
    const a = ans ? `<div class="sp-ans"><b class="k">Answer:</b> ${x.a}</div>` : "";
    return `<div class="sp-q"><span class="qn">${x.n}.</span><div class="qt">${x.tag ? `<div style="margin-bottom:4px">${tag(x.tag)}</div>` : ""}${body}${a}</div><span class="mk">${x.m}</span></div>`;
  }
  document.title = `${P.title} – Class 10 ${P.subject}${ans ? " (Answers)" : ""} | MT Classes Motihari`;
  $("#sp-title").textContent = `Class 10 ${P.subject} · ${P.title}${ans ? " · Answers" : ""}`;
  $("#sp-sub").textContent = `CBSE board pattern (2026) · Max marks ${P.marks} · Time ${P.time}`;
  const other = `sample-paper.html?p=${encodeURIComponent(P.id)}${ans ? "" : "&v=ans"}`;
  const nav = ALL.map((x) => `<a class="pill${x.id === P.id ? " on" : ""}" href="sample-paper.html?p=${encodeURIComponent(x.id)}${ans ? "&v=ans" : ""}">${esc(x.title)}</a>`).join("");
  root.innerHTML = `
    <div class="sp-bar">${ans ? `<a class="btn sm gold" href="${other}">📝 Question Paper</a>` : `<a class="btn sm" href="${other}">✅ Answers &amp; marking</a>`}
      <button class="btn sm ghost" onclick="print()">🖨️ Print / Save PDF</button><a class="btn sm ghost" href="papers.html">All papers</a></div>
    <div class="filters" style="margin-bottom:14px">${nav}</div>
    ${ans ? '<p class="muted">Answers follow the CBSE marking-scheme style: write the key points and steps shown here to get full marks.</p>' :
      `<div class="sp-ins"><b>General instructions</b><ol>${P.instructions.map((s) => `<li>${s}</li>`).join("")}</ol>
       <p style="margin:8px 0 0;font-size:.85rem" class="muted">Tags: <span class="sp-tag">CBSE 2025</span> = asked in a CBSE board paper that year (same or very close), <span class="sp-tag x">Expected</span> = most expected question for the next board exam.</p></div>`}
    ${P.sections.map((s) => `<div class="sp-sec">${esc(s.name)}</div>` + s.items.map((x) => x.dir ? `<p class="sp-dir">${x.dir}</p>` : q(x)).join("")).join("")}
    <p class="muted" style="margin-top:24px;font-size:.85rem">Prepared by MT Classes Motihari from CBSE previous year board questions and the most expected questions, in the latest CBSE pattern. ${ans ? "" : "Attempt it in 3 hours, then open the answers."}</p>
    <div class="sp-bar" style="margin-top:14px"><a class="btn sm ${ans ? "gold" : ""}" href="${other}">${ans ? "📝 Question Paper" : "✅ Answers &amp; marking"}</a></div>`;
})();
