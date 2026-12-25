/* Christmas (25 December) theme for the homepage hero.
   Shows only when the date in India (IST) is 25 Dec, so it switches itself on at
   midnight IST and off again the next midnight. No need to remove this file.
   Preview on any day with  index.html?theme=christmas  */
(function () {
  const ist = new Date(Date.now() + 5.5 * 36e5); // shift to IST, then read UTC fields
  const isDay = ist.getUTCMonth() === 11 && ist.getUTCDate() === 25;
  const preview = /[?&]theme=christmas\b/.test(location.search);
  const hero = document.querySelector(".hero");
  if (!hero || !(isDay || preview)) return;

  const css = `
  .hero.xm{background:radial-gradient(700px 360px at 90% -10%,rgba(255,215,0,.35) 0,transparent 60%),radial-gradient(600px 420px at -5% 110%,rgba(16,185,129,.45) 0,transparent 60%),linear-gradient(135deg,#7f1d1d 0%,#b91c1c 40%,#065f46 100%)}
  .hero.xm h1,.hero.xm p.lead{color:#fff}
  .hero.xm h1 span{color:#ffd95a;text-shadow:0 2px 0 rgba(0,0,0,.2)}
  .hero.xm .hi{color:#ffd95a}
  .hero.xm .wrap{position:relative;z-index:2}
  .xm-banner{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.45);backdrop-filter:blur(6px);border-radius:99px;padding:8px 16px;margin-bottom:14px;font:700 1.05rem Poppins,sans-serif;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.22)}
  .xm-banner em{font-style:normal;color:#ffd95a}
  .xm-note{margin-top:14px;font-size:.95rem;color:#fff;opacity:.95;max-width:540px}
  .hero.xm .art .glass{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.5)}
  .hero.xm .art small,.hero.xm .art b{color:#fff}
  .hero.xm .bar i{background:#ffd95a}
  .hero.xm .fx{color:rgba(255,255,255,.3)}
  .hero.xm .chip{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.45);color:#fff}
  .xm-sky{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}
  .xm-sky i{position:absolute;top:-14px;border-radius:50%;background:#fff;animation:xmSnow linear infinite}
  .xm-sky span{position:absolute;font-size:1.8rem;opacity:.85;animation:xmTwinkle 3s ease-in-out infinite}
  @keyframes xmSnow{to{transform:translate(30px,110vh)}}
  @keyframes xmTwinkle{50%{transform:scale(1.15);opacity:.5}}
  @media(max-width:860px){.xm-sky span{font-size:1.3rem}.xm-banner{font-size:.95rem}.xm-date{display:none}}
  @media(prefers-reduced-motion:reduce){.xm-sky i,.xm-sky span{animation:none}}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  hero.classList.add("xm");

  const hi = hero.querySelector(".hi");
  if (hi) {
    hi.textContent = "क्रिसमस की हार्दिक शुभकामनाएँ! 🎄";
    const b = document.createElement("div");
    b.className = "xm-banner";
    b.innerHTML = "🎅 <em>Merry Christmas!</em><span class=\"xm-date\">🎄 25 December</span>";
    hi.parentNode.insertBefore(b, hi);
  }
  const cta = hero.querySelector(".cta");
  if (cta) {
    const n = document.createElement("p");
    n.className = "xm-note";
    n.textContent = "🎁 MT Classes wishes all students and parents a joyful Christmas and a bright New Year. Keep learning, keep shining! ✨";
    cta.parentNode.insertBefore(n, cta);
  }

  // falling snow and twinkling decorations (decorative only)
  const sky = document.createElement("div");
  sky.className = "xm-sky";
  sky.setAttribute("aria-hidden", "true");
  let html = "";
  const deco = [["🎄", "3%", "70%"], ["⭐", "46%", "6%"], ["🔔", "92%", "8%"], ["🎁", "94%", "78%"], ["❄️", "30%", "88%"]];
  deco.forEach(([ic, l, t], i) => { html += `<span style="left:${l};top:${t};animation-delay:-${i * 0.7}s">${ic}</span>`; });
  for (let i = 0; i < 40; i++) {
    const s = 3 + (i % 4) * 2;
    html += `<i style="left:${(i * 29) % 100}%;width:${s}px;height:${s}px;opacity:${0.5 + (i % 5) * 0.1};animation-duration:${7 + (i % 6) * 1.5}s;animation-delay:-${(i * 1.3) % 10}s"></i>`;
  }
  sky.innerHTML = html;
  hero.insertBefore(sky, hero.firstChild);
})();
