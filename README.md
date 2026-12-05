# MT Classes, Motihari — Website

Website for **MT Classes** (Maths & Science, Classes 8–10, CBSE). Plain HTML, CSS and JavaScript — no build step, free to host on GitHub Pages.

| Page | What it does |
|---|---|
| `index.html` | Home: courses, board-exam countdown, notice board, FAQ |
| `classes.html` | Batch timings, weekly schedule, live-class link |
| `notes.html` | Chapter-wise notes (PDFs) and quick-revision notes that open on the site |
| `viewer.html` | Reads a notes PDF inside the site (PDF.js in `assets/vendor/pdfjs`) |
| `videos.html` | YouTube lessons (loads the player only when tapped) |
| `blog.html` | Blog: board exam updates, study plans, formula sheets, guides for parents. Posts are in `blog/` |
| `exam.html` | Timed MCQ tests, instant score, solutions, WhatsApp share |
| `attendance.html` | Teacher marks attendance; parents check with roll number + code |
| `contact.html` | Admission enquiry (sent on WhatsApp), map, optional UPI fee card |

Also included: dark mode, installable as a phone app (PWA), mobile-first design.

## 1. Put it online (GitHub Pages)

1. Create a new **public** repository on GitHub, e.g. `mt-classes`.
2. Upload **everything inside this folder** (keep the folder structure). On a computer: *Add file → Upload files* and drag all files and folders in.
3. Go to **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, choose branch `main` and folder `/ (root)`, then **Save**.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/mt-classes/`.

Or with git:

```bash
git init && git add . && git commit -m "MT Classes website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mt-classes.git
git push -u origin main
```

## 2. Put in your own details

Everything you need to edit is in the **`data/`** folder:

| File | Edit this for |
|---|---|
| `data/config.js` | Phone, WhatsApp number, address, YouTube channel, live-class link, UPI ID, board-exam date |
| `data/content.js` | Batches and timings, notices, FAQ, toppers, reviews |
| `data/notes.js` | Chapter lists, PDF links, quick-revision notes |
| `data/videos.js` | YouTube video IDs |
| `data/questions.js` | Online-test questions |
| `data/blog.js` | The list of blog posts (title, short summary, category, class) |

**Sample values to replace before going live:** phone and WhatsApp number, batch timings, notices.
Toppers and reviews are empty on purpose — add real ones and those sections appear automatically.
Class 9 and Class 8 Science chapter lists are short placeholders (new NCERT books) — add your own chapter list.

## 3. Make attendance and results truly online (Google Sheets, free)

Without this step the site runs in **demo mode**: attendance and results are saved only on the device used.

1. Create a new Google Sheet (e.g. "MT Classes Data").
2. **Extensions → Apps Script**. Delete the sample code, paste everything from `backend/Code.gs`, and save.
3. Choose the function **`setup`** in the toolbar and click **Run** (allow the permissions). This creates four tabs: Students, Attendance, Results, Enquiries.
4. **Project Settings (gear icon) → Script properties** → change `TEACHER_PIN` to your own secret PIN (6+ characters).
5. **Deploy → New deployment → type: Web app** → *Execute as: Me*, *Who has access: Anyone* → **Deploy**. Copy the web-app URL.
6. Paste that URL into `backendUrl` in `data/config.js` and upload the file again.
7. Fill the **Students** tab: `Roll | Name | Class | Batch | Code | Phone`.
   - `Batch` must match a batch `id` from `data/content.js` (`C8`, `C9`, `C10`). For two batches write `C10,C9`.
   - `Code` is the private code a parent types to see attendance (for example the last 4 digits of their phone number).

If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version**.

## Good to know

- **Student privacy:** never put real student names or phone numbers in this repository — it is public. Keep them only in the Google Sheet. `data/students-demo.js` contains made-up demo entries.
- **Online tests are for practice.** The answers are inside `data/questions.js`, which a curious student can open. For marked exams use a supervised test.
- **Demo teacher PIN** (`1234` in `config.js`) is only for demo mode and is visible to everyone. In online mode the real PIN lives in Apps Script and is never in this repository.
- **Custom domain:** in *Settings → Pages* add your domain; GitHub creates the `CNAME` file for you.
- Colours are set at the top of `assets/css/style.css` (navy and gold).

## Blog

`blog.html` lists the posts from `data/blog.js`; each post is its own page in `blog/` (plain HTML, so Google and WhatsApp see the full text and title). The newest three posts also appear on the home page.

To add a post:

1. Copy `tools/blog-post-template.html` to `blog/your-post-slug.html` and write the post. The comment at the top of the template lists what to change and the ready-made blocks (key-point boxes, tables, formula cards, solved questions, note links).
2. Add the post at the top of `posts` in `data/blog.js` (slug, title, short excerpt, category, classes, date, reading time).
3. Run `node tools/seo.mjs` — it adds the search-engine tags (BlogPosting data) and puts the post in `sitemap.xml` and `llms.txt`.
4. Optional: run `python3 tools/blog-cover.py` (needs Python with Pillow) to make the 1200×630 share picture shown on WhatsApp and Google. Without it, the logo is used.

A scheduled task also writes and publishes a new post every Monday, Wednesday and Friday (daily in February and March) by following [`tools/BLOG-AUTOPOST.md`](tools/BLOG-AUTOPOST.md), which also holds the topic backlog.

Posts written in Hindi set `lang: "hi"` in `data/blog.js` and `<html lang="hi">` in the page. Blog posts are pages inside a folder, so they set `data-root="../"` on `<body>`; `assets/js/app.js` uses it to keep the menu links working.

## Video download PIN

Lesson videos (`videos/*.mp4`) play on the site for everyone, but downloading them needs a PIN.
Set the PIN in Vercel: **Project → Settings → Environment Variables**, add `VIDEO_PIN` (for example a 6-digit number) for Production, then redeploy.
The PIN is never stored in this repository. To change it, edit the variable and redeploy.
`api/video-pin.js` checks the PIN and gives a 10-minute download link; `middleware.js` blocks opening a video file directly without one.

## Search engines and AI answers (SEO / AEO)

After adding or changing a page, a notes page (`notes/*.html` listed in `data/notes.js`) or a video in `data/videos.js`, run:

```bash
node tools/seo.mjs
```

It rewrites the `<!-- SEO:START -->` … `<!-- SEO:END -->` block in every page's `<head>` (canonical link, Open Graph tags and JSON-LD structured data: institute, FAQ, notes as LearningResource, videos as VideoObject) and regenerates `sitemap.xml`, `robots.txt` and `llms.txt`. Never edit those blocks or files by hand. The site address it uses is `https://www.mtclassesmotihari.com`.
