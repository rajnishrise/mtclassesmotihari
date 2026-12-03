/* Blog helpers shared by the home page, blog.html and every post page (needs data/blog.js and app.js). */
(function () {
  const MT = window.MT, B = window.MT_BLOG;
  if (!MT || !B) return;
  const esc = MT.esc;
  const R = document.body.dataset.root || "";               // "../" on pages inside /blog
  const cats = {};
  B.categories.forEach((c) => (cats[c.id] = c));
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const HI_MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];

  const isHi = (p) => p.lang === "hi";
  const classLabel = (p) => {
    const w = isHi(p) ? "कक्षा" : p.classes.length > 2 ? "Classes" : "Class";
    return p.classes.length > 2 ? `${w} ${p.classes[0]}–${p.classes[p.classes.length - 1]}` : `${w} ${p.classes.join(" & ")}`;
  };
  const date = (p) => {
    const [y, m, d] = p.date.split("-");
    return `${+d} ${(isHi(p) ? HI_MONTHS : MONTHS)[m - 1]} ${y}`;
  };
  const mins = (p) => (isHi(p) ? `${p.mins} मिनट` : `${p.mins} min read`);
  const url = (p) => `${R}blog/${p.slug}.html`;

  const cover = (p) => {
    const c = cats[p.cat] || {};
    const lang = isHi(p) ? ' lang="hi"' : "";
    return `<div class="bcw"><div class="bcover bc-${esc(p.cat)}" aria-hidden="true">
      <span class="bc-top"><span class="bc-cat">${esc(c.short || "")}</span><span class="bc-cls"${lang}>${esc(classLabel(p))}</span></span>
      <span class="bc-kick"${lang}>${esc(p.kicker || c.name || "")}</span>
      <span class="bc-bot"><img src="${R}assets/img/logo.png" alt="" loading="lazy">MT Classes Blog</span>
      <span class="bc-ico">${esc(p.icon || c.icon || "")}</span></div></div>`;
  };

  // A post card. opts: { featured, reveal }
  const card = (p, opts = {}) => {
    const c = cats[p.cat] || {};
    const lang = isHi(p) ? ' lang="hi"' : "";
    const meta = `<div class="bmeta"><span class="c">${esc(c.icon || "")} ${esc(c.name || "")}</span><time datetime="${esc(p.date)}">${esc(date(p))}</time><span>${esc(mins(p))}</span></div>`;
    if (opts.featured) return `<a class="card bcard featured${opts.reveal ? " reveal" : ""}" href="${url(p)}">${cover(p)}
      <div class="bbody"><span class="feat">★ Featured</span><h3${lang}>${esc(p.title)}</h3><p class="muted"${lang}>${esc(p.excerpt)}</p>${meta}</div></a>`;
    return `<a class="card bcard${opts.reveal ? " reveal" : ""}" href="${url(p)}">${cover(p)}
      <h3${lang}>${esc(p.title)}</h3><p class="muted"${lang}>${esc(p.excerpt)}</p>${meta}</a>`;
  };

  MT.blog = { posts: B.posts, categories: B.categories, cats, url, card, cover, classLabel, date, R };
})();
