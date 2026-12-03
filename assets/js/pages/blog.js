/* blog.html: category filter, search and the list of posts (data/blog.js). */
(function () {
  const { $, esc } = MT, BL = MT.blog;
  if (!BL) return;
  const list = $("#blog-list"), pills = $("#b-cats"), search = $("#b-search"), count = $("#b-count");
  const posts = BL.posts;
  let cat = "all", q = "";

  const readHash = () => {
    const m = location.hash.match(/cat=([\w-]+)/);
    cat = m && BL.cats[m[1]] ? m[1] : "all";
  };
  const norm = (s) => String(s || "").toLowerCase();
  const matches = (p) => {
    if (cat !== "all" && p.cat !== cat) return false;
    if (!q) return true;
    const c = BL.cats[p.cat] || {};
    const hay = norm([p.title, p.excerpt, c.name, (p.tags || []).join(" "), BL.classLabel(p)].join(" "));
    return q.split(/\s+/).every((w) => hay.includes(w));
  };

  const renderPills = (showActive) => {
    const n = (id) => posts.filter((p) => id === "all" || p.cat === id).length;
    const keep = pills.scrollLeft;
    pills.innerHTML = [{ id: "all", name: "All posts" }].concat(BL.categories.filter((c) => n(c.id)))
      .map((c) => `<button class="pill${c.id === cat ? " on" : ""}" data-cat="${esc(c.id)}" aria-pressed="${c.id === cat}">${c.icon ? esc(c.icon) + " " : ""}${esc(c.name)}<span class="n">${n(c.id)}</span></button>`).join("");
    pills.scrollLeft = keep;
    // on phones the pills scroll sideways: bring the chosen one into view
    const on = pills.querySelector(".pill.on");
    if (showActive && on && pills.scrollWidth > pills.clientWidth) pills.scrollLeft = Math.max(0, on.offsetLeft - pills.offsetLeft - 24);
  };

  const render = (showActive) => {
    renderPills(showActive);
    const found = posts.filter(matches);
    const showFeatured = cat === "all" && !q;
    const feat = showFeatured ? posts.find((p) => p.featured) || posts[0] : null;
    const rest = feat ? found.filter((p) => p !== feat) : found;
    const label = cat === "all" ? "" : ` in ${BL.cats[cat].name}`;
    count.textContent = found.length ? `${found.length} ${found.length === 1 ? "post" : "posts"}${label}${q ? ` matching “${search.value.trim()}”` : ""}` : "";
    if (!found.length) {
      list.innerHTML = `<div class="card bempty"><b>No posts found</b><p class="muted">Try another word, or <button class="btn sm ghost" data-reset>show all posts</button></p></div>`;
      return;
    }
    list.innerHTML = (feat ? BL.card(feat, { featured: true }) : "") + `<div class="bgrid">${rest.map((p) => BL.card(p)).join("")}</div>`;
  };

  pills.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    cat = b.dataset.cat;
    history.replaceState(null, "", cat === "all" ? location.pathname + location.search : "#cat=" + cat);
    render();
  });
  search.addEventListener("input", () => { q = norm(search.value.trim()); render(); });
  list.addEventListener("click", (e) => {
    if (!e.target.closest("[data-reset]")) return;
    cat = "all"; q = ""; search.value = "";
    history.replaceState(null, "", location.pathname + location.search);
    render();
  });
  window.addEventListener("hashchange", () => { readHash(); render(true); });

  readHash();
  render(true);
})();
