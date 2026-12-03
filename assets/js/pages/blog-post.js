/* Every blog post (blog/*.html): reading bar, share buttons, related posts and live batch timings. */
(function () {
  const { $, esc } = MT, BL = MT.blog, D = window.MT_CONTENT || {};
  const art = $("article.post");
  if (!art || !BL) return;
  const hi = document.documentElement.lang === "hi";
  const post = BL.posts.find((p) => p.slug === art.dataset.slug);

  // reading progress bar
  const bar = $("#read-progress"), body = $(".post-body");
  if (bar && body) {
    const update = () => {
      const r = body.getBoundingClientRect(), total = r.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1)));
      bar.style.width = (done * 100).toFixed(1) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // share: always the public address of the post
  const canon = document.querySelector('link[rel="canonical"]');
  const link = canon ? canon.href : location.href.split("#")[0];
  const title = post ? post.title : document.title;
  const share = $("#post-share");
  if (share) {
    const wa = "https://wa.me/?text=" + encodeURIComponent(title + "\n" + link);
    share.innerHTML = `<span>${hi ? "इस लेख को शेयर करें" : "Found this useful? Share it"}</span>
      <a class="btn wa sm" href="${wa}" target="_blank" rel="noopener">💬 WhatsApp</a>
      <button class="btn ghost sm" type="button" data-copy>🔗 ${hi ? "लिंक कॉपी करें" : "Copy link"}</button>
      ${navigator.share ? `<button class="btn ghost sm" type="button" data-share>↗ ${hi ? "और" : "More"}</button>` : ""}`;
    share.addEventListener("click", async (e) => {
      if (e.target.closest("[data-copy]")) {
        try { await navigator.clipboard.writeText(link); MT.toast(hi ? "लिंक कॉपी हो गया" : "Link copied"); }
        catch (err) { window.prompt(hi ? "यह लिंक कॉपी करें:" : "Copy this link:", link); }
      } else if (e.target.closest("[data-share]")) {
        try { await navigator.share({ title, text: post ? post.excerpt : "", url: link }); } catch (err) {}
      }
    });
  }

  // related posts: same category first, then the newest others
  const rel = $("#related");
  if (rel && post) {
    const others = BL.posts.filter((p) => p !== post);
    const picks = others.filter((p) => p.cat === post.cat).concat(others.filter((p) => p.cat !== post.cat)).slice(0, 3);
    rel.innerHTML = picks.map((p) => BL.card(p)).join("");
  }

  // batch timings stay in step with data/content.js
  const bt = $("#batch-table");
  if (bt && D.batches && D.batches.length) {
    bt.innerHTML = `<table><thead><tr><th>Batch</th><th>Days</th><th>Time</th></tr></thead><tbody>${D.batches
      .slice().sort((a, b) => a.cls - b.cls)
      .map((b) => `<tr><td>${esc(b.name)}</td><td>${esc(b.days)}</td><td>${esc(b.time)}</td></tr>`).join("")}</tbody></table>`;
  }

  // the free demo button opens WhatsApp with a ready message
  const demo = $("#demo-cta");
  if (demo && MT.wa) { demo.href = MT.wa("Hello " + MT_CONFIG.name + ", I read your blog and want to book a free demo class."); demo.target = "_blank"; demo.rel = "noopener"; }
})();
