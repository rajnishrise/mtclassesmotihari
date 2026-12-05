# Scheduled blog posts: the playbook

A scheduled task opens a fresh Claude session on each run and asks it to follow this file.
It writes **one** new post for the MT Classes Blog, opens a pull request and merges it, so the
post goes live on www.mtclassesmotihari.com (Vercel deploys `main`).

Schedule (India time): **Monday, Wednesday and Friday at about 8:40 AM**, and **every day in
February and March** (board exam season). To change it, ask Claude in the project.

## 1. Pick today's topic

Look at today's date in India time (Asia/Kolkata) and at `data/blog.js` (newest first) so the
post is not a repeat of an existing one, and the same category does not run twice in a row.

| Day | What to write |
| --- | --- |
| Monday | Class 10 chapter explainer (Maths or Science, alternate weeks): the key ideas, formulas or diagrams, 2–4 solved board-style questions, common mistakes, and links to that chapter's notes page and video. |
| Wednesday | Study skills and exam tips, or a Class 8–9 foundation post (alternate weeks). |
| Friday | Board exam update or PYQ practice, or a post for parents (in Hindi, about once a month), or news from MT Classes only if there is real news in the repo (new notes, videos). |
| Every day in Feb–Mar | Whatever helps students most for the **next** paper on the CBSE date sheet: last-day revision lists, chapter one-pagers, time plans, exam-day checklists, then after the paper what to do next (the second board exam in May, Class 11 stream choice). |

Season guide for the rest of the year: Dec–Jan revision plans, sample papers and pre-boards;
Apr–May the new session, the optional second board exam, results; Jun–Jul a strong start in the
new class; Aug–Nov chapter explainers and half-yearly exams.

Pick from the backlog at the end of this file when it fits, and delete the topic from the backlog
in the same PR. Any other useful topic for CBSE Class 8–10 Maths and Science is fine too.

## 2. Get the facts right

* Every date, rule, mark weightage or syllabus claim must be checked **today** with a web search,
  from official sources first (cbse.gov.in, cbseacademic.nic.in, ncert.nic.in), and listed in the
  `<p class="src">` line at the end with the source and its date. If a fact cannot be confirmed,
  leave it out. Never invent statistics, quotes, results or toppers.
* Maths and Science must follow the current NCERT books (the new rationalised syllabus). Work every
  solved question out fully and check the arithmetic twice.
* No claims about other coaching centres, no fake urgency, no guaranteed marks.

## 3. Write the post

1. Slug: small letters and hyphens with the main search words, e.g. `class-10-light-ray-diagrams`.
2. Copy `tools/blog-post-template.html` to `blog/<slug>.html` and follow the "HOW TO WRITE A NEW
   POST" comment inside it (title, description, og: tags, `data-slug`, `bc-<category>` class,
   breadcrumb, label, h1, dek, date, reading time, class). Remove the comment and every example block
   you do not use. Look at an existing post in `blog/` for the style.
3. Length 700–1,200 words (3–6 min read). Simple English that a Class 9–10 student in Bihar reads
   easily; Hinglish phrases and desi memory tricks are welcome in moderation. Parents' posts in
   simple Hindi, with `lang="hi"` on `<html>` and `lang: "hi"` in `data/blog.js`.
4. Start with `<p class="lead">`. With three or more `<h2>` sections, add the `<nav class="toc">`
   block (see existing posts) and give each `<h2>` a matching `id`.
5. Use the callouts, checklists, tables, formula grid and solved-question blocks from the template.
   End with a `cta-inline` box linking the matching notes page (`../notes/<file>.html`, check the
   file exists and see `data/notes.js`), videos (`../videos.html`), online test (`../exam.html`) or
   other posts. Never link a page that does not exist.
6. Add the post at the **top** of `posts` in `data/blog.js`: slug, title, excerpt, cat, classes,
   date (today, YYYY-MM-DD, India time), mins, kicker, icon, coverTitle (short) and tags. Only one
   post may have `featured: true`; leave the existing featured post alone unless today's post is a
   major board exam update, then move it.

## 4. Build and check

```bash
node tools/seo.mjs
# seo.mjs also rewrites dates on notes and video pages when git history is shallow: keep only the post's changes
git checkout -- notes/ videos.html; git status --short
```

Keep only: `blog/<slug>.html`, `data/blog.js`, `blog.html`, `index.html`, `sitemap.xml`,
`llms.txt`, `assets/img/blog/<slug>.jpg`, and this file (backlog). Restore anything else.

Share picture (WhatsApp/Google card). It needs Poppins with Devanagari:

```bash
pip install -q pillow fonttools brotli
mkdir -p /tmp/fs /tmp/fonts && cd /tmp/fs && npm pack @fontsource/poppins@5.3.0 -q && tar xzf *.tgz
python3 - <<'PY'
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
for w, n in (("700", "Bold"), ("500", "Medium")):
    parts = []
    for s in ("latin", "devanagari"):
        f = TTFont(f"/tmp/fs/package/files/poppins-{s}-{w}-normal.woff"); f.flavor = None
        p = f"/tmp/fs/{s}{w}.ttf"; f.save(p); parts.append(p)
    Merger().merge(parts).save(f"/tmp/fonts/Poppins-{n}.ttf")
PY
cd - && MT_FONT_DIR=/tmp/fonts python3 tools/blog-cover.py
```

Then run `node tools/seo.mjs` once more (it uses the picture when it exists) and restore the
notes/video pages again. If the picture step fails, skip it: the logo is used instead.

Check the page in Chromium (Playwright is installed): open `blog/<slug>.html` from a local server
(`python3 -m http.server`), look at a screenshot at 390 px and 1280 px wide, make sure there are no
console errors, the post shows on `blog.html`, and every link in the post opens.

## 5. Publish

* Commit message: `Blog: <post title>` (not `SEO:`, which is only for SEO-only commits).
* Open a PR into `main` titled `Blog: <post title>`, with the post URL
  `https://www.mtclassesmotihari.com/blog/<slug>.html` and the sources in the description.
* Merge it yourself (squash) with `gh api -X PUT repos/rajnishrise/mtclassesmotihari/pulls/<n>/merge -f merge_method=squash`.
  If checks fail or the merge is refused, fix and retry; if it still fails, leave the PR open and
  say why in the final message.
* Final message: the post title, its live URL, and one line on what it covers.

## Topic backlog

Delete a line when you use it. Add good ideas you notice.

* Class 10 Light: ray diagrams for concave and convex mirrors and lenses, with sign convention
* Class 10 Human Eye: defects of vision and refraction through a prism, diagram practice
* Class 10 Magnetic Effects of Electric Current: right-hand rules and diagrams
* Class 10 Carbon and its Compounds: naming, functional groups and the reactions to learn
* Class 10 Life Processes: the 10 diagrams that come in the board exam
* Class 10 Heredity: Mendel's crosses explained with Punnett squares
* Class 10 Our Environment: food chains, the 10% law and ozone, in one page
* Class 10 Real Numbers and Polynomials: quick-scoring questions
* Class 10 Quadratic Equations: word problems step by step
* Class 10 Arithmetic Progressions: nth term and sum questions that repeat
* Class 10 Coordinate Geometry: distance and section formula with board questions
* Class 10 Triangles: similarity theorems and the BPT proof
* Class 10 Circles: tangent theorems and proofs
* Class 10 Areas Related to Circles: sector and segment questions
* Class 10 Surface Areas and Volumes: combination of solids
* Class 10 Statistics: mean, median and mode of grouped data without mistakes
* Class 10 Probability: playing-card and dice questions
* How to use the CBSE sample paper and marking scheme for practice
* Competency-based (case study and assertion-reason) questions: how to answer them
* How to draw neat diagrams in the Science paper
* Step marking in Maths: how to write steps that get full marks
* Pre-board exam: how to learn from your mistakes
* Daily study timetable for Class 10 with school and coaching
* Mobile phone and study: a practical plan
* Sleep, food and exam stress: what actually helps
* Class 9 Maths: number systems and the new NCERT book
* Class 9 Science: how to start strong
* Class 8: Maths habits that make Class 9 and 10 easy
* Class 11 stream choice after Class 10: Science, Commerce or Arts
* The second (optional) board exam in May: who should take it
* परीक्षा के तनाव में बच्चे से कैसे बात करें (parents, Hindi)
* बोर्ड रिज़ल्ट के बाद: अभिभावकों के लिए ज़रूरी बातें (parents, Hindi)
