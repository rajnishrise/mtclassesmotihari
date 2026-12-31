/* New Year 2027 theme for the homepage hero.
   Shows from 31 Dec 2026 to 7 Jan 2027 (dates in India, IST), then switches itself off.
   On 31 Dec it counts down to midnight IST; from 1 Jan it says "Happy New Year 2027".
   Preview on any day with  index.html?theme=newyear  (add &ny=eve to preview the countdown). */
(function () {
  const IST = 5.5 * 36e5;
  const START = Date.UTC(2026, 11, 31) - IST;   // 31 Dec 2026, 00:00 IST
  const MIDNIGHT = Date.UTC(2027, 0, 1) - IST;  // 1 Jan 2027, 00:00 IST
  const END = Date.UTC(2027, 0, 8) - IST;       // 8 Jan 2027, 00:00 IST (off from then)
  const now = Date.now();
  const preview = /[?&]theme=newyear\b/.test(location.search);
  const previewEve = /[?&]ny=eve\b/.test(location.search);
  const hero = document.querySelector(".hero");
  if (!hero || !(preview || (now >= START && now < END))) return;

  const css = `
  .hero.ny{background:radial-gradient(700px 380px at 88% -12%,rgba(245,179,1,.38) 0,transparent 60%),radial-gradient(640px 420px at -6% 112%,rgba(124,58,237,.42) 0,transparent 60%),linear-gradient(135deg,#050d26 0%,#0b1f55 50%,#1b1050 100%)}
  .hero.ny h1,.hero.ny p.lead{color:#fff}
  .hero.ny h1 span{color:#ffd95a;text-shadow:0 0 18px rgba(255,217,90,.45)}
  .hero.ny .hi{color:#ffd95a}
  .hero.ny .wrap{position:relative;z-index:2}
  .ny-banner{display:inline-flex;align-items:center;gap:12px;flex-wrap:wrap;background:rgba(255,255,255,.12);border:1px solid rgba(255,217,90,.6);backdrop-filter:blur(6px);border-radius:99px;padding:6px 18px 6px 6px;margin-bottom:14px;font:700 1.05rem Poppins,sans-serif;color:#fff;box-shadow:0 8px 26px rgba(0,0,0,.3),0 0 24px rgba(255,217,90,.18)}
  .ny-banner img{width:46px;height:46px;border-radius:50%;object-fit:cover;background:#fff;box-shadow:0 0 0 2px #ffd95a}
  .ny-banner em{font-style:normal;color:#ffd95a}
  .ny-clock{display:inline-flex;gap:4px;font-variant-numeric:tabular-nums}
  .ny-clock b{background:rgba(0,0,0,.35);border-radius:8px;padding:2px 7px;color:#ffd95a}
  .ny-year{display:block;font:800 clamp(3rem,8vw,5.6rem)/1 Poppins,sans-serif;letter-spacing:.04em;background:linear-gradient(90deg,#ffd95a,#fff3c4,#f5b301,#ffd95a);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nyShine 4s linear infinite;margin:2px 0 8px;filter:drop-shadow(0 4px 14px rgba(245,179,1,.35))}
  .ny-note{margin-top:14px;font-size:.98rem;color:#fff;opacity:.95;max-width:560px}
  .hero.ny .art .glass{background:rgba(255,255,255,.14);border-color:rgba(255,217,90,.45)}
  .hero.ny .art small,.hero.ny .art b{color:#fff}
  .hero.ny .bar i{background:#ffd95a}
  .hero.ny .fx{color:rgba(255,255,255,.28)}
  .hero.ny .chip{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.4);color:#fff}
  .ny-sky{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}
  .ny-sky canvas{position:absolute;inset:0;width:100%;height:100%}
  .ny-sky span{position:absolute;font-size:1.7rem;opacity:.85;animation:nyTwinkle 3s ease-in-out infinite}
  .ny-sky i{position:absolute;width:7px;height:12px;border-radius:2px;top:-16px;animation:nyFall linear infinite}
  @keyframes nyShine{to{background-position:-200% 0}}
  @keyframes nyTwinkle{50%{transform:scale(1.18) rotate(8deg);opacity:.5}}
  @keyframes nyFall{to{transform:translate(40px,110vh) rotate(540deg)}}
  @media(max-width:860px){.ny-sky span{font-size:1.25rem}.ny-banner{font-size:.95rem}.ny-banner img{width:38px;height:38px}}
  @media(prefers-reduced-motion:reduce){.ny-sky span,.ny-sky i,.ny-year{animation:none}}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  hero.classList.add("ny");

  const hi = hero.querySelector(".hi");
  const h1 = hero.querySelector("h1");
  const cta = hero.querySelector(".cta");
  const banner = document.createElement("div");
  banner.className = "ny-banner";
  const year = document.createElement("span");
  year.className = "ny-year";
  year.textContent = "2027";
  const note = document.createElement("p");
  note.className = "ny-note";
  if (hi) { hi.parentNode.insertBefore(banner, hi); }
  if (h1) { h1.parentNode.insertBefore(year, h1); }
  if (cta) { cta.parentNode.insertBefore(note, cta); }

  const logo = '<img src="assets/img/mt-classes-logo.jpg" alt="MT Classes logo" width="46" height="46">';
  const pad = (n) => String(n).padStart(2, "0");
  let timer = null;
  let W = 0, H = 0, parts = [], last = 0;

  function showNewYear() {
    banner.innerHTML = logo + "🎉 <em>Happy New Year 2027!</em>";
    if (hi) hi.textContent = "नव वर्ष 2027 की हार्दिक शुभकामनाएँ! 🎆";
    note.textContent = "✨ MT Classes wishes all students and parents a happy, healthy and successful 2027. New year, new goals: let's make this board exam year your best one! 📚";
  }
  function showEve(left) {
    const s = Math.max(0, Math.floor(left / 1000));
    banner.innerHTML = logo + "🎆 <em>Countdown to 2027</em><span class=\"ny-clock\"><b>" + pad(Math.floor(s / 3600)) + "</b>:<b>" + pad(Math.floor(s / 60) % 60) + "</b>:<b>" + pad(s % 60) + "</b></span>";
  }

  if (previewEve || (!preview && now < MIDNIGHT)) {
    if (hi) hi.textContent = "नया साल, नई उम्मीदें, नई मंज़िलें! 🌟";
    note.textContent = "🎇 Saying goodbye to 2026 with thanks to every student and parent. MT Classes wishes you a bright and successful 2027!";
    const target = previewEve ? Date.now() + 15000 : MIDNIGHT;
    const tick = () => {
      const left = target - Date.now();
      if (left <= 0) { clearInterval(timer); showNewYear(); burst(true); return; }
      showEve(left);
    };
    tick();
    timer = setInterval(tick, 1000);
  } else {
    showNewYear();
  }

  // decorations, confetti and fireworks (decorative only)
  const sky = document.createElement("div");
  sky.className = "ny-sky";
  sky.setAttribute("aria-hidden", "true");
  let html = "<canvas></canvas>";
  const deco = [["🎆", "3%", "72%"], ["✨", "44%", "5%"], ["🎉", "92%", "7%"], ["🌟", "95%", "80%"], ["🎇", "28%", "90%"]];
  deco.forEach(([ic, l, t], i) => { html += `<span style="left:${l};top:${t};animation-delay:-${i * 0.7}s">${ic}</span>`; });
  const cols = ["#ffd95a", "#f5b301", "#ffffff", "#7dd3fc", "#f472b6", "#a78bfa"];
  for (let i = 0; i < 26; i++) {
    html += `<i style="left:${(i * 37) % 100}%;background:${cols[i % cols.length]};opacity:${0.55 + (i % 4) * 0.1};animation-duration:${8 + (i % 6) * 1.6}s;animation-delay:-${(i * 1.7) % 12}s"></i>`;
  }
  sky.innerHTML = html;
  hero.insertBefore(sky, hero.firstChild);

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = sky.querySelector("canvas");
  const ctx = cv.getContext && cv.getContext("2d");
  if (!ctx || reduce) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size();
  addEventListener("resize", size);
  function boom(x, y) {
    const c = cols[(Math.random() * cols.length) | 0];
    const n = 46;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2, v = 1.6 + Math.random() * 2.2;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c });
    }
  }
  function burst(big) {
    const n = big ? 8 : 1;
    for (let k = 0; k < n; k++) setTimeout(() => boom(W * (0.15 + Math.random() * 0.7), H * (0.12 + Math.random() * 0.4)), k * 260);
  }
  let visible = true;
  if ("IntersectionObserver" in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(hero);
  function frame(t) {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (t - last > 1500) { last = t; burst(false); }
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter((p) => p.life > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.012;
      ctx.globalAlpha = Math.max(0, p.life) * 0.85;
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.1, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(frame);
})();
