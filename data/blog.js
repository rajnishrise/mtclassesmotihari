/* MT CLASSES BLOG — one entry per post, newest first. The post itself is the HTML file blog/<slug>.html.
   To add a post: copy tools/blog-post-template.html to blog/<slug>.html, write it, add an entry here,
   then run  node tools/seo.mjs  (and, if you like,  python3 tools/blog-cover.py  for the share picture).
   cat: one of the category ids below · classes: which classes it is for · mins: reading time
   kicker + icon: the big words and emoji on the card picture · lang: "hi" for a post written in Hindi.
   Category colours a/b are also set in assets/css/blog.css (.bc-<id>) — change both together. */
window.MT_BLOG = {
  categories: [
    { id: "board-exam", name: "Board Exam 2027", short: "Board Exam", icon: "🗓️", a: "#0b1f4b", b: "#1d4ed8" },
    { id: "maths", name: "Maths", short: "Maths", icon: "➗", a: "#1e0b4b", b: "#6d28d9" },
    { id: "science", name: "Science", short: "Science", icon: "🔬", a: "#053321", b: "#0f8a55" },
    { id: "exam-tips", name: "Exam Tips", short: "Exam Tips", icon: "✍️", a: "#4b0b2e", b: "#c0266d" },
    { id: "foundation", name: "Class 8–9", short: "Class 8–9", icon: "🧱", a: "#08343f", b: "#0e8aa8" },
    { id: "parents", name: "Parents · अभिभावक", short: "Parents", icon: "👪", a: "#4a1a04", b: "#c2410c" },
    { id: "mt-classes", name: "MT Classes", short: "MT Classes", icon: "🏫", a: "#071538", b: "#16347a" }
  ],
  posts: [
    {
      slug: "class-10-coordinate-geometry-distance-section-formula",
      title: "Class 10 Coordinate Geometry: Distance and Section Formula with Board Questions",
      excerpt: "The distance and section formulas on one card, the six question types that come in the board exam, five fully solved examples and the mistakes that cost marks.",
      cat: "maths",
      classes: [10],
      date: "2026-12-21",
      mins: 5,
      kicker: "distance + section",
      icon: "📍",
      coverTitle: "Class 10 Coordinate Geometry: Distance and Section Formula",
      tags: ["Coordinate Geometry", "distance formula", "section formula", "mid-point", "Class 10 Maths", "board questions"]
    },
    {
      slug: "free-class-10-sample-papers-mcq-tests-board-papers",
      title: "New on MT Classes: Free Class 10 Science Sample Papers, Chapter Tests and 2026 Board Papers",
      excerpt: "Four full 80-mark Science sample papers with step marks, 27 chapter-wise MCQ tests for Maths and Science, and the official CBSE 2026 papers, plus a simple plan to use them before February.",
      cat: "mt-classes",
      classes: [10],
      date: "2026-12-18",
      mins: 5,
      kicker: "Free practice papers",
      icon: "📝",
      coverTitle: "Free Class 10 Sample Papers and MCQ Tests",
      tags: ["sample papers", "Class 10 Science", "MCQ test", "CBSE 2026 papers", "board exam 2027", "practice"]
    },
    {
      slug: "class-9-maths-world-of-numbers-rational-irrational",
      title: "Class 9 Maths The World of Numbers: Rational, Irrational and Recurring Decimals Made Easy",
      excerpt: "The new NCERT Ganita Manjari Chapter 3 in one page: the 2-and-5 test for terminating decimals, recurring decimals to p/q, the √2 proof, five solved questions and common mistakes.",
      cat: "foundation",
      classes: [9],
      date: "2026-12-16",
      mins: 6,
      kicker: "Rational or irrational?",
      icon: "🔢",
      coverTitle: "Class 9 Maths: The World of Numbers",
      tags: ["The World of Numbers", "Ganita Manjari", "Class 9 Maths", "rational numbers", "irrational numbers", "recurring decimals"]
    },
    {
      slug: "class-10-light-ray-diagrams-sign-convention",
      title: "Class 10 Light: Ray Diagrams and Sign Convention for Mirrors and Lenses",
      excerpt: "The New Cartesian sign convention in one picture, the ray rules, where the image forms for every object position, all the formulas and four fully solved mirror and lens numericals.",
      cat: "science",
      classes: [10],
      date: "2026-12-14",
      mins: 6,
      kicker: "Ray diagrams + signs",
      icon: "🔦",
      coverTitle: "Class 10 Light: Ray Diagrams and Sign Convention",
      tags: ["Light Reflection and Refraction", "sign convention", "ray diagrams", "mirror formula", "lens formula", "Class 10 Science"]
    },
    {
      slug: "cbse-class-10-second-board-exam-may-who-should-take",
      title: "CBSE Class 10 Second Board Exam in May: Who Should Take It",
      excerpt: "Up to three subjects, and the better of your two scores counts. The rules in simple words, what happened in 2026, and a clear way to decide if the May exam is right for you.",
      cat: "board-exam",
      classes: [10],
      date: "2026-12-11",
      mins: 5,
      kicker: "Second exam: yes or no?",
      icon: "🔁",
      coverTitle: "CBSE Class 10 Second Board Exam in May: Who Should Take It",
      tags: ["CBSE second board exam", "two board exams", "improvement exam", "Class 10", "board exam 2027", "Essential Repeat"]
    },
    {
      slug: "cbse-class-10-sample-paper-marking-scheme-practice",
      title: "How to Use the CBSE Sample Paper and Marking Scheme for Class 10 Practice",
      excerpt: "The 2026-27 sample papers show exactly how the Maths and Science papers are built. A 4-round method to solve them, mark yourself with the official marking scheme and keep a mistake log.",
      cat: "exam-tips",
      classes: [10],
      date: "2026-12-09",
      mins: 5,
      kicker: "SQP + marking scheme",
      icon: "📝",
      coverTitle: "How to Use the CBSE Sample Paper and Marking Scheme",
      tags: ["CBSE sample paper 2026-27", "marking scheme", "Class 10", "mock test", "step marking", "board exam 2027"]
    },
    {
      slug: "class-10-arithmetic-progressions-nth-term-sum",
      title: "Class 10 Arithmetic Progressions: nth Term and Sum Questions That Keep Repeating",
      excerpt: "The AP formulas on one page, the five question types that repeat in the board exam, four fully solved examples and the mistakes that cost marks.",
      cat: "maths",
      classes: [10],
      date: "2026-12-07",
      mins: 5,
      kicker: "nth term + sum",
      icon: "🔢",
      coverTitle: "Class 10 Arithmetic Progressions: nth Term and Sum",
      tags: ["Arithmetic Progressions", "AP formulas", "nth term", "sum of n terms", "Class 10 Maths", "board questions"]
    },
    {
      slug: "cbse-class-10-board-exam-2027-date-sheet",
      title: "CBSE Class 10 Board Exam 2027: Date Sheet, Exam-Day Rules and the Two-Exam System",
      excerpt: "Maths on 17 February, Science on 22 February. All the main Class 10 dates, exam-day timings, the Science answer-book rule and how the optional second exam in May works.",
      cat: "board-exam",
      classes: [10],
      date: "2026-12-03",
      mins: 5,
      kicker: "Date sheet 2027",
      icon: "🗓️",
      featured: true,
      coverTitle: "CBSE Class 10 Board Exam 2027: Date Sheet and the Two-Exam System",
      tags: ["CBSE 2027", "date sheet", "two board exams", "Class 10", "board exam"]
    },
    {
      slug: "class-10-maths-revision-plan-board-2027",
      title: "Class 10 Maths: A 75-Day Revision Plan for the 17 February Board Exam",
      excerpt: "A week-by-week plan from December to the exam: where the 80 marks come from, what to practise each month, and the chapter-wise traps that cost the most marks.",
      cat: "maths",
      classes: [10],
      date: "2026-12-03",
      mins: 5,
      kicker: "75-day plan",
      icon: "📈",
      tags: ["revision plan", "Class 10 Maths", "board exam 2027", "study timetable", "weightage"]
    },
    {
      slug: "class-10-science-section-wise-strategy",
      title: "Class 10 Science 2027: Section-Wise Strategy for Biology, Chemistry and Physics",
      excerpt: "Biology 30 marks, Chemistry 25, Physics 25. What to revise in each section, the diagrams and numericals to practise, a time plan for the paper and the answer-book rule you must not break.",
      cat: "science",
      classes: [10],
      date: "2026-12-03",
      mins: 5,
      kicker: "Section-wise plan",
      icon: "🔬",
      tags: ["Class 10 Science", "sections", "biology", "chemistry", "physics", "diagrams"]
    },
    {
      slug: "board-exam-parents-guide-hindi",
      title: "बोर्ड परीक्षा में अभिभावक बच्चों का साथ कैसे दें: 10 ज़रूरी बातें",
      excerpt: "पढ़ाई बच्चा करता है, पर माहौल घर बनाता है। नींद, खाना, मोबाइल, तुलना और परीक्षा के दिन की तैयारी पर माता-पिता के लिए आसान और काम की सलाह।",
      cat: "parents",
      classes: [10],
      date: "2026-12-03",
      mins: 5,
      kicker: "अभिभावकों के लिए",
      icon: "👪",
      lang: "hi",
      coverLabel: "अभिभावकों के लिए  ·  कक्षा 10",
      tags: ["parents", "अभिभावक", "board exam", "exam stress", "Hindi"]
    },
    {
      slug: "class-10-electricity-formulas-solved-numericals",
      title: "Class 10 Electricity: Every Formula and 6 Solved Board-Style Numericals",
      excerpt: "Ohm's law, resistivity, series and parallel, power and heating effect: all the Electricity formulas on one page, with six solved numericals and the mistakes students make most often.",
      cat: "science",
      classes: [10],
      date: "2026-12-03",
      mins: 5,
      kicker: "Formula sheet",
      icon: "⚡",
      tags: ["Electricity", "Ohm's law", "numericals", "Class 10 Physics", "formulas"]
    },
    {
      slug: "class-10-trigonometry-formulas-table",
      title: "Class 10 Trigonometry on One Page: Ratios, Table of Values and Identities",
      excerpt: "Trigonometry carries 12 marks in Class 10 Maths. The six ratios, the table of values with a 30-second trick, the three identities and a four-step method for heights and distances, with solved examples.",
      cat: "maths",
      classes: [10],
      date: "2026-12-03",
      mins: 4,
      kicker: "One-page revision",
      icon: "📐",
      tags: ["trigonometry", "table of values", "identities", "heights and distances", "Class 10 Maths"]
    },
    {
      slug: "answer-writing-mistakes-board-exam",
      title: "12 Answer-Writing Mistakes That Cost Marks in CBSE Board Exams",
      excerpt: "Knowing the answer is only half the job. The twelve presentation mistakes teachers see most often in board-style answer sheets, and a simple fix for each.",
      cat: "exam-tips",
      classes: [9, 10],
      date: "2026-12-03",
      mins: 3,
      kicker: "12 mistakes",
      icon: "✍️",
      tags: ["answer writing", "exam tips", "step marking", "presentation", "board exam"]
    },
    {
      slug: "new-ncert-books-class-8-9-strong-foundation",
      title: "New NCERT Books for Class 8 and 9: What Changed and How to Build a Strong Foundation",
      excerpt: "Ganita Prakash and Curiosity in Class 8, Ganita Manjari and Exploration in Class 9: what is different about the new books, and seven simple habits that help students learn from them.",
      cat: "foundation",
      classes: [8, 9],
      date: "2026-12-03",
      mins: 3,
      kicker: "New NCERT books",
      icon: "📚",
      coverTitle: "New NCERT Books for Class 8 and 9: What Changed and How to Build a Strong Base",
      tags: ["new NCERT books", "Ganita Manjari", "Exploration", "Ganita Prakash", "Curiosity", "Class 8", "Class 9"]
    },
    {
      slug: "welcome-to-mt-classes-blog",
      title: "Welcome to the MT Classes Blog",
      excerpt: "MT Classes in S.K. Nagar, Motihari teaches CBSE Maths and Science to Classes 8, 9 and 10. Our blog brings exam updates, study plans, formula sheets and guides for parents, in simple English and Hindi.",
      cat: "mt-classes",
      classes: [8, 9, 10],
      date: "2026-12-03",
      mins: 2,
      kicker: "Welcome!",
      icon: "🏫",
      tags: ["MT Classes", "Motihari", "coaching", "batch timings", "free demo class"]
    }
  ]
};
