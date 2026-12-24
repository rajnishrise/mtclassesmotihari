/* SEO + AEO builder for the MT Classes website.
   Run after adding or changing pages, notes, videos or blog posts:   node tools/seo.mjs
   It (re)writes, from the data/ files and the pages themselves:
     - the block between <!-- SEO:START --> and <!-- SEO:END --> in every page's <head>
       (canonical link, Open Graph / Twitter tags and JSON-LD structured data)
     - sitemap.xml, robots.txt and llms.txt
   Safe to run again and again: it only replaces its own blocks. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = "https://www.mtclassesmotihari.com";
const ORG_ID = SITE + "/#organization";

// ---- load data/*.js (they set window.MT_*) ----
const win = {};
for (const f of ["config", "content", "notes", "videos", "blog", "papers"]) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data", f + ".js"), "utf8"), { window: win });
}
const C = win.MT_CONFIG, CONTENT = win.MT_CONTENT, NOTES = win.MT_NOTES, VIDEOS = win.MT_VIDEOS;
const PAPERS = win.MT_PAPERS || { cls: 10, papers: [] };
const BLOG = win.MT_BLOG || { categories: [], posts: [] };

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const write = (p, s) => fs.writeFileSync(path.join(ROOT, p), s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = (s) => String(s).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const url = (p) => SITE + "/" + (p === "index.html" ? "" : p);
// Commits made only by this script start with "SEO:" and are skipped, so dates show real content changes.
const gitDate = (p) => {
  try { return execFileSync("git", ["log", "-1", "--no-merges", "--invert-grep", "--grep=^SEO:", "--grep=^Add SEO and AEO foundations", "--format=%cI", "--", p], { cwd: ROOT }).toString().trim(); } catch { return ""; }
};
const today = new Date().toISOString();
const lastmod = (p) => (gitDate(p) || today).slice(0, 10);
const tagOf = (html, re) => { const m = html.match(re); return m ? unesc(m[1].trim()) : ""; };
const pageTitle = (html) => tagOf(html, /<title>([\s\S]*?)<\/title>/i);
const pageDesc = (html) => tagOf(html, /<meta name="description" content="([^"]*)"/i);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(p) }))
});

// ---- the institute ----
const org = {
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": ORG_ID,
  name: "MT Classes Motihari",
  alternateName: ["MT Classes", "M T Classes"],
  url: SITE + "/",
  logo: SITE + "/assets/img/logo-512.png",
  image: SITE + "/assets/img/logo-512.png",
  description: "CBSE Maths and Science coaching for Classes 8, 9 and 10 in S.K. Nagar, Motihari, Bihar, with chapter-wise notes, animated video lessons, online tests and online attendance.",
  slogan: C.hindiLine,
  telephone: C.phone.replace(/\s+/g, ""),
  email: C.email || undefined,
  priceRange: "₹",
  address: { "@type": "PostalAddress", streetAddress: "S.K. Nagar (Sri Krishna Nagar)", addressLocality: "Motihari", addressRegion: "Bihar", postalCode: "845401", addressCountry: "IN" },
  ...(C.geo ? { geo: { "@type": "GeoCoordinates", latitude: C.geo.lat, longitude: C.geo.lng } } : {}),
  hasMap: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.plusCode || C.mapQuery),
  areaServed: [{ "@type": "City", name: "Motihari" }, { "@type": "AdministrativeArea", name: "East Champaran" }],
  founder: { "@type": "Person", name: C.founder.name, jobTitle: C.founder.role },
  sameAs: [C.youtubeChannel].filter(Boolean),
  knowsAbout: ["CBSE Class 10 Maths", "CBSE Class 10 Science", "Class 9 Maths", "Class 9 Science", "Class 8 Maths", "Class 8 Science", "NCERT solutions"],
  contactPoint: { "@type": "ContactPoint", telephone: C.phone.replace(/\s+/g, ""), contactType: "admissions", areaServed: "IN", availableLanguage: ["Hindi", "English"] },
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Coaching batches",
    itemListElement: CONTENT.batches.map((b) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Course", name: `Class ${b.cls} Maths and Science coaching (CBSE)`, description: `${b.name} batch, ${b.days}, ${b.time}, at MT Classes, S.K. Nagar, Motihari.`, provider: { "@id": ORG_ID } }
    }))
  }
};
const website = { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "MT Classes Motihari", inLanguage: "en-IN", publisher: { "@id": ORG_ID } };

// ---- notes ----
const chapters = [];
for (const b of NOTES.books) for (const ch of b.chapters) {
  if (typeof ch === "object" && ch.page) chapters.push({ ...ch, cls: b.cls, subject: b.subject, book: b.book });
}
const noteMeta = (ch) => {
  const html = read(ch.page);
  return { title: pageTitle(html), desc: pageDesc(html) };
};
const learningResource = (ch) => {
  const m = noteMeta(ch);
  return {
    "@type": "LearningResource",
    "@id": url(ch.page) + "#notes",
    name: `${ch.title}: Class ${ch.cls} ${ch.subject} notes`,
    headline: m.title,
    description: m.desc || ch.label || "",
    url: url(ch.page),
    learningResourceType: ["Notes", "Interactive resource", "Practice questions"],
    educationalLevel: `Class ${ch.cls}`,
    educationalAlignment: { "@type": "AlignmentObject", alignmentType: "educationalSubject", educationalFramework: "CBSE / NCERT", targetName: `${ch.subject}, ${ch.book}` },
    about: { "@type": "Thing", name: ch.title },
    teaches: ch.title,
    isBasedOn: { "@type": "Book", name: ch.book, publisher: { "@type": "Organization", name: "NCERT" } },
    inLanguage: "en",
    isAccessibleForFree: true,
    audience: { "@type": "EducationalAudience", educationalRole: "student" },
    dateModified: gitDate(ch.page) || undefined,
    provider: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(ch.file ? { encoding: { "@type": "MediaObject", contentUrl: url(ch.file), encodingFormat: "application/pdf" } } : {})
  };
};

// ---- videos (only the ones hosted on this site; YouTube already indexes its own) ----
const siteVideos = VIDEOS.filter((v) => v.src && fs.existsSync(path.join(ROOT, v.src)));
const videoObject = (v) => ({
  "@type": "VideoObject",
  "@id": url("videos.html") + "#watch=" + v.id,
  name: `${v.chapter} | Class ${v.cls} ${v.subject} animated lesson`,
  description: v.title,
  thumbnailUrl: v.poster ? url(v.poster) : SITE + "/assets/img/logo-512.png",
  uploadDate: gitDate(v.src) || today,
  contentUrl: url(v.src),
  embedUrl: url("videos.html") + "#watch=" + v.id,
  inLanguage: "hi",
  isFamilyFriendly: true,
  isAccessibleForFree: true,
  educationalLevel: `Class ${v.cls}`,
  publisher: { "@id": ORG_ID }
});

// ---- blog (data/blog.js; each post is blog/<slug>.html, share picture assets/img/blog/<slug>.jpg) ----
const BCATS = Object.fromEntries(BLOG.categories.map((c) => [c.id, c]));
const postPage = (p) => `blog/${p.slug}.html`;
const POSTS = BLOG.posts.filter((p) => {
  if (fs.existsSync(path.join(ROOT, postPage(p)))) return true;
  console.warn(`data/blog.js lists ${p.slug} but ${postPage(p)} does not exist: skipped`);
  return false;
});
const postCover = (p) => fs.existsSync(path.join(ROOT, "assets", "img", "blog", p.slug + ".jpg")) ? `${SITE}/assets/img/blog/${p.slug}.jpg` : "";
const orgRef = { "@type": "Organization", "@id": ORG_ID, name: "MT Classes Motihari", url: SITE + "/", logo: SITE + "/assets/img/logo-512.png" };
const blogPosting = (p) => ({
  "@type": "BlogPosting",
  "@id": url(postPage(p)) + "#post",
  headline: p.title,
  description: p.excerpt,
  url: url(postPage(p)),
  mainEntityOfPage: url(postPage(p)),
  image: postCover(p) || SITE + "/assets/img/logo-512.png",
  datePublished: p.date,
  dateModified: p.updated || p.date,
  inLanguage: p.lang === "hi" ? "hi-IN" : "en-IN",
  articleSection: (BCATS[p.cat] || {}).name,
  keywords: (p.tags || []).join(", "),
  educationalLevel: p.classes.map((c) => `Class ${c}`).join(", "),
  isAccessibleForFree: true,
  author: orgRef,
  publisher: orgRef,
  isPartOf: { "@id": url("blog.html") + "#blog" }
});

// ---- pages ----
const PAGES = [
  { p: "index.html", crumbs: null },
  { p: "notes.html", crumbs: "Notes" },
  { p: "papers.html", crumbs: "Class 10 previous year papers" },
  { p: "videos.html", crumbs: "Video lessons" },
  { p: "blog.html", crumbs: "Blog" },
  { p: "exam.html", crumbs: "Online test" },
  { p: "classes.html", crumbs: "Classes and timings" },
  { p: "contact.html", crumbs: "Contact and admission" },
  { p: "attendance.html", crumbs: "Attendance" },
  { p: "viewer.html", noindex: true },
  { p: "404.html", noindex: true }
];

const headBlock = ({ p, title, desc, type = "website", image, noindex, graph, card = "summary", locale = "en_IN", extra = [] }) => {
  const lines = ["<!-- SEO:START (made by tools/seo.mjs, do not edit by hand) -->"];
  if (noindex) lines.push('<meta name="robots" content="noindex, follow">');
  else {
    lines.push(`<link rel="canonical" href="${url(p)}">`);
    lines.push('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">');
    lines.push(`<meta property="og:url" content="${url(p)}">`);
  }
  lines.push(`<meta property="og:type" content="${type}">`);
  lines.push('<meta property="og:site_name" content="MT Classes Motihari">');
  lines.push(`<meta property="og:locale" content="${locale}">`);
  lines.push(`<meta property="og:image" content="${image || SITE + "/assets/img/logo-512.png"}">`);
  lines.push(`<meta name="twitter:card" content="${card}">`);
  lines.push(`<meta name="twitter:title" content="${esc(title)}">`);
  lines.push(`<meta name="twitter:description" content="${esc(desc)}">`);
  lines.push(...extra);
  if (graph && !noindex) lines.push(ld({ "@context": "https://schema.org", "@graph": graph }));
  lines.push("<!-- SEO:END -->");
  return lines.join("\n");
};
const inject = (html, block) => {
  const re = /<!-- SEO:START[\s\S]*?<!-- SEO:END -->\n?/;
  if (re.test(html)) return html.replace(re, block + "\n");
  return html.replace(/<\/head>/i, block + "\n</head>");
};
const ensureOg = (html, title, desc) => {
  // Notes pages were written without og:title / og:description: add them next to the description.
  if (!/property="og:title"/.test(html)) html = html.replace(/(<meta name="description"[^>]*>)/i, `$1\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(desc)}">`);
  return html;
};

for (const pg of PAGES) {
  let html = read(pg.p);
  const title = pageTitle(html), desc = pageDesc(html);
  const graph = [];
  if (pg.p === "index.html") {
    graph.push(org, website, { "@type": "WebPage", "@id": url(pg.p) + "#webpage", url: url(pg.p), name: title, description: desc, isPartOf: { "@id": SITE + "/#website" }, about: { "@id": ORG_ID } });
    graph.push({ "@type": "FAQPage", "@id": url(pg.p) + "#faq", mainEntity: CONTENT.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  } else {
    graph.push({ "@type": "WebPage", "@id": url(pg.p) + "#webpage", url: url(pg.p), name: title, description: desc, isPartOf: { "@id": SITE + "/#website" }, publisher: { "@id": ORG_ID } });
    if (pg.crumbs) graph.push(breadcrumb([["Home", "index.html"], [pg.crumbs, pg.p]]));
  }
  if (pg.p === "notes.html") graph.push({ "@type": "ItemList", name: "Chapter-wise notes for Class 8, 9 and 10 Maths and Science", itemListElement: chapters.map((ch, i) => ({ "@type": "ListItem", position: i + 1, url: url(ch.page), name: `Class ${ch.cls} ${ch.subject}: ${ch.title}` })) });
  if (pg.p === "videos.html") graph.push({ "@type": "ItemList", name: "Animated video lessons", itemListElement: siteVideos.map((v, i) => ({ "@type": "ListItem", position: i + 1, item: videoObject(v) })) });
  if (pg.p === "blog.html") graph.push({ "@type": "Blog", "@id": url(pg.p) + "#blog", name: "MT Classes Blog", url: url(pg.p), description: desc, inLanguage: "en-IN", publisher: orgRef,
    blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", "@id": url(postPage(p)) + "#post", headline: p.title, url: url(postPage(p)), datePublished: p.date, image: postCover(p) || undefined })) });
  if (pg.p === "contact.html" || pg.p === "classes.html") graph.push({ "@id": ORG_ID, "@type": org["@type"], name: org.name, url: org.url, telephone: org.telephone, address: org.address, geo: org.geo, hasMap: org.hasMap });
  write(pg.p, inject(html, headBlock({ ...pg, title, desc, graph })));
}

for (const ch of chapters) {
  let html = read(ch.page);
  const title = pageTitle(html), desc = pageDesc(html);
  html = ensureOg(html, title, desc);
  const vid = siteVideos.find((v) => ch.page.includes(v.src.replace(/^videos\/|\.mp4$/g, "")));
  const graph = [
    learningResource(ch),
    breadcrumb([["Home", "index.html"], ["Notes", "notes.html"], [`Class ${ch.cls} ${ch.subject}: ${ch.title}`, ch.page]])
  ];
  if (vid) graph[0].video = videoObject(vid);
  write(ch.page, inject(html, headBlock({ p: ch.page, title, desc, type: "article", graph })));
}

// Step-by-step NCERT solutions pages (solutions: on a chapter in data/notes.js)
const solPages = chapters.filter((ch) => ch.solutions);
for (const ch of solPages) {
  let html = read(ch.solutions);
  const title = pageTitle(html), desc = pageDesc(html);
  html = ensureOg(html, title, desc);
  const graph = [
    { ...learningResource(ch), "@id": url(ch.solutions) + "#solutions", name: `${ch.title}: Class ${ch.cls} ${ch.subject} NCERT solutions`, headline: title, description: desc, url: url(ch.solutions), learningResourceType: ["Solutions", "Worked examples", "Practice questions"], dateModified: gitDate(ch.solutions) || undefined, encoding: undefined, isPartOf: { "@id": url(ch.page) + "#notes" } },
    breadcrumb([["Home", "index.html"], ["Notes", "notes.html"], [`Class ${ch.cls} ${ch.subject}: ${ch.title}`, ch.page], ["NCERT Solutions", ch.solutions]])
  ];
  write(ch.solutions, inject(html, headBlock({ p: ch.solutions, title, desc, type: "article", graph })));
}

// Blog posts: BlogPosting data, the share picture (large card) and article dates
for (const p of POSTS) {
  const pp = postPage(p);
  let html = read(pp);
  const title = pageTitle(html), desc = pageDesc(html);
  html = ensureOg(html, title, desc);
  const cover = postCover(p);
  const extra = [`<meta property="article:published_time" content="${p.date}">`, `<meta property="article:modified_time" content="${p.updated || p.date}">`];
  if (cover) extra.push('<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', `<meta property="og:image:alt" content="${esc(p.title)}">`);
  const graph = [blogPosting(p), breadcrumb([["Home", "index.html"], ["Blog", "blog.html"], [p.title, pp]])];
  write(pp, inject(html, headBlock({ p: pp, title, desc, type: "article", image: cover, card: cover ? "summary_large_image" : "summary", locale: p.lang === "hi" ? "hi_IN" : "en_IN", extra, graph })));
}

// ---- plain HTML copies of lists that the page scripts draw, so crawlers and AI bots
//      that don't run JavaScript still see them. The scripts replace them on load. ----
const prerender = (p, id, inner) => {
  const html = read(p);
  const re = new RegExp(`(id="${id}"[^>]*>)(?:<!--PRERENDER-->[\\s\\S]*?<!--/PRERENDER-->)?(</div>)`);
  if (!re.test(html)) throw new Error(`#${id} not found in ${p}`);
  write(p, html.replace(re, (_, a, b) => `${a}<!--PRERENDER-->${inner}<!--/PRERENDER-->${b}`));
};
prerender("index.html", "faqs", CONTENT.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join(""));
prerender("notes.html", "notes-root", NOTES.books.map((b) => `<h2 style="margin-top:22px;font-size:1.2rem">Class ${b.cls} ${b.subject} notes (${esc(b.book)})</h2>` +
  b.chapters.map((ch, i) => {
    const t = typeof ch === "string" ? ch : ch.title;
    const link = ch.page || (ch.file && /^https?:/i.test(ch.file) ? ch.file : "");
    const pdf = (ch.file && !/^https?:/i.test(ch.file) ? ` <a class="btn sm ghost" href="${esc(ch.file)}">PDF</a>` : "") + (ch.solutions ? ` <a class="btn sm ghost" href="${esc(ch.solutions)}">NCERT Solutions</a>` : "");
    return `<div class="note"><span class="n">${i + 1}</span><span class="t">${link ? `<a href="${esc(link)}">${esc(t)}</a>` : esc(t)}${ch.label ? `<small>${esc(ch.label)}</small>` : ""}</span><span class="act">${pdf}</span></div>`;
  }).join("")).join(""));
prerender("papers.html", "papers-root", [...new Set(PAPERS.papers.map((p) => p.year))].sort((a, b) => b - a).map((y) => `<h3 style="margin-top:22px">CBSE Board ${y}</h3>` +
  PAPERS.papers.filter((p) => p.year === y).map((p) => `<div class="note"><span class="t">${esc(p.subject)}: ${esc(p.name)}<small>Set code ${esc(p.code)}</small></span><span class="act"><a class="btn sm ghost" href="${esc(p.qp)}">Question Paper PDF</a>${p.ans ? ` <a class="btn sm ghost" href="${esc(p.ans)}">${/\.pdf$/i.test(p.ans) ? "Answers PDF" : "Solutions"}</a>` : ""}</span></div>`).join("")).join(""));
prerender("videos.html", "videos", VIDEOS.map((v) => {
  const href = v.src ? `videos.html#watch=${v.id}` : `https://www.youtube.com/watch?v=${String(v.id).replace(/^.*(?:v=|youtu\.be\/)/, "").slice(0, 11)}`;
  return `<a class="card" href="${esc(href)}"><h3>Class ${v.cls} ${esc(v.subject)}: ${esc(v.chapter)}${v.part ? ` (Part ${v.part})` : ""}</h3><p class="muted">${esc(v.title)}</p></a>`;
}).join(""));
const postCard = (p) => `<a class="card bcard" href="${esc(postPage(p))}"${p.lang === "hi" ? ' lang="hi"' : ""}><h3>${esc(p.title)}</h3><p class="muted">${esc(p.excerpt)}</p></a>`;
prerender("blog.html", "blog-list", `<div class="bgrid">${POSTS.map(postCard).join("")}</div>`);
prerender("index.html", "blog-latest", POSTS.slice(0, 3).map(postCard).join(""));

// ---- sitemap.xml ----
const indexable = PAGES.filter((p) => !p.noindex).map((p) => p.p).concat(chapters.map((c) => c.page), solPages.map((c) => c.solutions), POSTS.map(postPage));
const prio = (p) => (p === "index.html" ? "1.0" : p.startsWith("notes/") ? "0.8" : p === "notes.html" || p === "videos.html" ? "0.9" : p === "blog.html" ? "0.8" : p.startsWith("blog/") ? "0.7" : "0.6");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${url(p)}</loc><lastmod>${lastmod(p)}</lastmod><priority>${prio(p)}</priority></url>`).join("\n")}
</urlset>
`);

// ---- robots.txt ----
write("robots.txt", `# MT Classes Motihari: all study pages are open to search engines and AI answer engines.
User-agent: *
Allow: /
Disallow: /api/
Disallow: /viewer.html
Disallow: /tools/

Sitemap: ${SITE}/sitemap.xml
`);

// ---- llms.txt (a plain summary that AI assistants can read) ----
const byClass = {};
for (const ch of chapters) (byClass[ch.cls] ||= []).push(ch);
write("llms.txt", `# MT Classes Motihari

> MT Classes is a coaching institute in S.K. Nagar, Motihari (East Champaran, Bihar, India) that teaches CBSE Maths and Science to students of Classes 8, 9 and 10. Director: ${C.founder.name}. The website has free chapter-wise notes with NCERT answers and CBSE board questions, animated video lessons, free online MCQ tests and online attendance for parents.

- Phone / WhatsApp: ${C.phone}
- Email: ${C.email}
- Address: ${C.address} (Google Maps plus code ${C.plusCode})
- Batches: ${CONTENT.batches.map((b) => `${b.name} (${b.days}, ${b.time})`).join("; ")}
- YouTube: ${C.youtubeChannel}

## Main pages

- [Home](${url("index.html")}): about the institute, courses and FAQ
- [Notes](${url("notes.html")}): chapter-wise notes for Class 8, 9 and 10 Maths and Science
- [Class 10 previous year papers](${url("papers.html")}): official CBSE board question papers for Maths and Science, with answers (marking scheme) on a separate page
- [Video lessons](${url("videos.html")}): animated chapter lessons
- [Online test](${url("exam.html")}): free timed MCQ tests with instant results and solutions
- [Blog](${url("blog.html")}): board exam updates, study plans, formula sheets and guides for parents (some in Hindi)
- [Classes and timings](${url("classes.html")})
- [Contact and admission](${url("contact.html")})
${POSTS.length ? `
## Blog posts

${POSTS.map((p) => `- [${p.title}](${url(postPage(p))}): ${p.excerpt}`).join("\n")}
` : ""}
${Object.keys(byClass).sort((a, b) => b - a).map((cls) => `## Class ${cls} notes

${byClass[cls].map((ch) => `- [${ch.subject}: ${ch.title}](${url(ch.page)}): ${noteMeta(ch).desc || ch.label || ""}` + (ch.solutions ? `\n- [${ch.subject}: ${ch.title}, NCERT solutions step by step](${url(ch.solutions)}): ${pageDesc(read(ch.solutions))}` : "")).join("\n")}
`).join("\n")}
## FAQ

${CONTENT.faqs.map((f) => `- **${f.q}** ${f.a}`).join("\n")}
`);

console.log(`SEO updated: ${PAGES.length} site pages, ${chapters.length} notes pages, ${siteVideos.length} videos, ${solPages.length} solutions pages, ${POSTS.length} blog posts, ${indexable.length} URLs in sitemap.xml`);
