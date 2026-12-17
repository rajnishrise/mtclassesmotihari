/* Video lessons from the M T CLASSES YouTube channel (@MTClassesMotihari).
   Every video plays inside the website and gets its own thumbnail made by the site.

   To add a video, copy one line and change it:
     id      = the 11 characters after "v=" in the YouTube link
               e.g. https://www.youtube.com/watch?v=AbCdEfGhIjK  ->  "AbCdEfGhIjK"
               (a full YouTube link or youtu.be link also works)
     cls     = 8, 9 or 10
     subject = "Physics", "Chemistry", "Biology" or "Maths"
     chapter = chapter name (used for the chapter filter and the thumbnail)
     title   = what the lesson is about (shown big on the thumbnail)
     part    = optional, e.g. 3  ->  shows "Part 3" on the thumbnail
   A video file hosted on this website (not YouTube) uses src instead:
     { src: "videos/file.mp4", poster: "videos/file.jpg", id: "short-name", cls: 9, ... }
   Newest videos go at the top. */
window.MT_VIDEOS = [
  // Class 9 · Math of Space: Surface Area and Volume · DETAILED lesson Part 6, hosted on this site
  { src: "videos/class9-maths-surface-area-and-volume-part6-detailed.mp4", poster: "videos/class9-maths-surface-area-and-volume-part6-detailed.jpg", id: "class9-maths-surface-area-and-volume-part6-detailed", cls: 9, subject: "Maths", chapter: "Math of Space: Surface Area and Volume", part: 6, title: "Surface Area and Volume, detailed Part 6: end exercises 12 to 22 and quiz (10 min)" },
  // Class 9 · Math of Space: Surface Area and Volume · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class9-maths-surface-area-and-volume-part5-detailed.mp4", poster: "videos/class9-maths-surface-area-and-volume-part5-detailed.jpg", id: "class9-maths-surface-area-and-volume-part5-detailed", cls: 9, subject: "Maths", chapter: "Math of Space: Surface Area and Volume", part: 5, title: "Surface Area and Volume, detailed Part 5: end exercises 1 to 11 (9 min)" },
  // Class 9 · Math of Space: Surface Area and Volume · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-maths-surface-area-and-volume-part4-detailed.mp4", poster: "videos/class9-maths-surface-area-and-volume-part4-detailed.jpg", id: "class9-maths-surface-area-and-volume-part4-detailed", cls: 9, subject: "Maths", chapter: "Math of Space: Surface Area and Volume", part: 4, title: "Surface Area and Volume, detailed Part 4: Exercise 14.4, scaling, guesstimates (9 min)" },
  // Class 9 · Math of Space: Surface Area and Volume · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-surface-area-and-volume-part3-detailed.mp4", poster: "videos/class9-maths-surface-area-and-volume-part3-detailed.jpg", id: "class9-maths-surface-area-and-volume-part3-detailed", cls: 9, subject: "Maths", chapter: "Math of Space: Surface Area and Volume", part: 3, title: "Surface Area and Volume, detailed Part 3: Exercise 14.3, pyramids, spheres, hemispheres (10 min)" },
  // Class 9 · Math of Space: Surface Area and Volume · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-surface-area-and-volume-part2-detailed.mp4", poster: "videos/class9-maths-surface-area-and-volume-part2-detailed.jpg", id: "class9-maths-surface-area-and-volume-part2-detailed", cls: 9, subject: "Maths", chapter: "Math of Space: Surface Area and Volume", part: 2, title: "Surface Area and Volume, detailed Part 2: cylinders, Exercise 14.2, cones (9 min)" },
  // Class 9 · Math of Space: Surface Area and Volume · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-surface-area-and-volume-part1-detailed.mp4", poster: "videos/class9-maths-surface-area-and-volume-part1-detailed.jpg", id: "class9-maths-surface-area-and-volume-part1-detailed", cls: 9, subject: "Maths", chapter: "Math of Space: Surface Area and Volume", part: 1, title: "Surface Area and Volume, detailed Part 1: cuboids and cubes, Exercise 14.1 (11 min)" },
  // Class 9 · Two Variables, One Line · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class9-maths-two-variables-one-line-part5-detailed.mp4", poster: "videos/class9-maths-two-variables-one-line-part5-detailed.jpg", id: "class9-maths-two-variables-one-line-part5-detailed", cls: 9, subject: "Maths", chapter: "Two Variables, One Line", part: 5, title: "Two Variables, One Line, detailed Part 5: end exercises 1 to 16 and quiz (15 min)" },
  // Class 9 · Two Variables, One Line · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-maths-two-variables-one-line-part4-detailed.mp4", poster: "videos/class9-maths-two-variables-one-line-part4-detailed.jpg", id: "class9-maths-two-variables-one-line-part4-detailed", cls: 9, subject: "Maths", chapter: "Two Variables, One Line", part: 4, title: "Two Variables, One Line, detailed Part 4: Exercise Set 13.5 (12 min)" },
  // Class 9 · Two Variables, One Line · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-two-variables-one-line-part3-detailed.mp4", poster: "videos/class9-maths-two-variables-one-line-part3-detailed.jpg", id: "class9-maths-two-variables-one-line-part3-detailed", cls: 9, subject: "Maths", chapter: "Two Variables, One Line", part: 3, title: "Two Variables, One Line, detailed Part 3: substitution, elimination, ratio test, graphs (12 min)" },
  // Class 9 · Two Variables, One Line · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-two-variables-one-line-part2-detailed.mp4", poster: "videos/class9-maths-two-variables-one-line-part2-detailed.jpg", id: "class9-maths-two-variables-one-line-part2-detailed", cls: 9, subject: "Maths", chapter: "Two Variables, One Line", part: 2, title: "Two Variables, One Line, detailed Part 2: slope, y = mx + d, pairs of equations, Exercises 13.3 and 13.4 (13 min)" },
  // Class 9 · Two Variables, One Line · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-two-variables-one-line-part1-detailed.mp4", poster: "videos/class9-maths-two-variables-one-line-part1-detailed.jpg", id: "class9-maths-two-variables-one-line-part1-detailed", cls: 9, subject: "Maths", chapter: "Two Variables, One Line", part: 1, title: "Two Variables, One Line, detailed Part 1: standard form, solutions and graphs, Exercises 13.1 and 13.2 (16 min)" },
  // Class 9 · Quadrilaterals · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class9-maths-quadrilaterals-part5-detailed.mp4", poster: "videos/class9-maths-quadrilaterals-part5-detailed.jpg", id: "class9-maths-quadrilaterals-part5-detailed", cls: 9, subject: "Maths", chapter: "Quadrilaterals", part: 5, title: "Quadrilaterals, detailed Part 5: end exercises 10 to 24 and quiz (15 min)" },
  // Class 9 · Quadrilaterals · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-maths-quadrilaterals-part4-detailed.mp4", poster: "videos/class9-maths-quadrilaterals-part4-detailed.jpg", id: "class9-maths-quadrilaterals-part4-detailed", cls: 9, subject: "Maths", chapter: "Quadrilaterals", part: 4, title: "Quadrilaterals, detailed Part 4: tiling, Exercise 12.4, end exercises 1 to 9 (14 min)" },
  // Class 9 · Quadrilaterals · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-quadrilaterals-part3-detailed.mp4", poster: "videos/class9-maths-quadrilaterals-part3-detailed.jpg", id: "class9-maths-quadrilaterals-part3-detailed", cls: 9, subject: "Maths", chapter: "Quadrilaterals", part: 3, title: "Quadrilaterals, detailed Part 3: Midpoint Theorem, centroid, Varignon, Exercise 12.3 (14 min)" },
  // Class 9 · Quadrilaterals · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-quadrilaterals-part2-detailed.mp4", poster: "videos/class9-maths-quadrilaterals-part2-detailed.jpg", id: "class9-maths-quadrilaterals-part2-detailed", cls: 9, subject: "Maths", chapter: "Quadrilaterals", part: 2, title: "Quadrilaterals, detailed Part 2: parallelogram theorems, Exercise 12.2 (14 min)" },
  // Class 9 · Quadrilaterals · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-quadrilaterals-part1-detailed.mp4", poster: "videos/class9-maths-quadrilaterals-part1-detailed.jpg", id: "class9-maths-quadrilaterals-part1-detailed", cls: 9, subject: "Maths", chapter: "Quadrilaterals", part: 1, title: "Quadrilaterals, detailed Part 1: definition, convex and non-convex, Exercise 12.1 (11 min)" },
  // Class 9 · The World of Algorithms · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-world-of-algorithms-part3-detailed.mp4", poster: "videos/class9-maths-world-of-algorithms-part3-detailed.jpg", id: "class9-maths-world-of-algorithms-part3-detailed", cls: 9, subject: "Maths", chapter: "The World of Algorithms", part: 3, title: "The World of Algorithms, detailed Part 3: Euclid, Aryabhata and end exercises (18 min)" },
  // Class 9 · The World of Algorithms · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-world-of-algorithms-part2-detailed.mp4", poster: "videos/class9-maths-world-of-algorithms-part2-detailed.jpg", id: "class9-maths-world-of-algorithms-part2-detailed", cls: 9, subject: "Maths", chapter: "The World of Algorithms", part: 2, title: "The World of Algorithms, detailed Part 2: gcd from divisors, Exercises 11.2 and 11.3 (15 min)" },
  // Class 9 · The World of Algorithms · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-world-of-algorithms-part1-detailed.mp4", poster: "videos/class9-maths-world-of-algorithms-part1-detailed.jpg", id: "class9-maths-world-of-algorithms-part1-detailed", cls: 9, subject: "Maths", chapter: "The World of Algorithms", part: 1, title: "The World of Algorithms, detailed Part 1: the addition algorithm, Exercise 11.1 (13 min)" },
  // Class 9 · How Quantities Combine: Understanding Data · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-maths-how-quantities-combine-understanding-data-part4-detailed.mp4", poster: "videos/class9-maths-how-quantities-combine-understanding-data-part4-detailed.jpg", id: "class9-maths-how-quantities-combine-understanding-data-part4-detailed", cls: 9, subject: "Maths", chapter: "How Quantities Combine: Understanding Data", part: 4, title: "How Quantities Combine, detailed Part 4: end-of-chapter exercises 1 to 16 (15 min)" },
  // Class 9 · How Quantities Combine: Understanding Data · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-how-quantities-combine-understanding-data-part3-detailed.mp4", poster: "videos/class9-maths-how-quantities-combine-understanding-data-part3-detailed.jpg", id: "class9-maths-how-quantities-combine-understanding-data-part3-detailed", cls: 9, subject: "Maths", chapter: "How Quantities Combine: Understanding Data", part: 3, title: "How Quantities Combine, detailed Part 3: cluster, stacked and 100% bar charts, pie charts (14 min)" },
  // Class 9 · How Quantities Combine: Understanding Data · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-how-quantities-combine-understanding-data-part2-detailed.mp4", poster: "videos/class9-maths-how-quantities-combine-understanding-data-part2-detailed.jpg", id: "class9-maths-how-quantities-combine-understanding-data-part2-detailed", cls: 9, subject: "Maths", chapter: "How Quantities Combine: Understanding Data", part: 2, title: "How Quantities Combine, detailed Part 2: custom weights, ratings, Exercises 10.2 and 10.3 (15 min)" },
  // Class 9 · How Quantities Combine: Understanding Data · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-how-quantities-combine-understanding-data-part1-detailed.mp4", poster: "videos/class9-maths-how-quantities-combine-understanding-data-part1-detailed.jpg", id: "class9-maths-how-quantities-combine-understanding-data-part1-detailed", cls: 9, subject: "Maths", chapter: "How Quantities Combine: Understanding Data", part: 1, title: "How Quantities Combine, detailed Part 1: average of averages, weighted mean, Exercise 10.1 (17 min)" },
  // Class 9 · Propositions and their Converses · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-propositions-and-converses-part3-detailed.mp4", poster: "videos/class9-maths-propositions-and-converses-part3-detailed.jpg", id: "class9-maths-propositions-and-converses-part3-detailed", cls: 9, subject: "Maths", chapter: "Propositions and their Converses", part: 3, title: "Propositions and their Converses, detailed Part 3: Exercise Set 9.1, all 17 questions step by step (18 min)" },
  // Class 9 · Propositions and their Converses · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-propositions-and-converses-part2-detailed.mp4", poster: "videos/class9-maths-propositions-and-converses-part2-detailed.jpg", id: "class9-maths-propositions-and-converses-part2-detailed", cls: 9, subject: "Maths", chapter: "Propositions and their Converses", part: 2, title: "Propositions and their Converses, detailed Part 2: four true/false cases, converse of the Pythagoras theorem, if and only if, the incentre puzzle (13 min)" },
  // Class 9 · Propositions and their Converses · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-propositions-and-converses-part1-detailed.mp4", poster: "videos/class9-maths-propositions-and-converses-part1-detailed.jpg", id: "class9-maths-propositions-and-converses-part1-detailed", cls: 9, subject: "Maths", chapter: "Propositions and their Converses", part: 1, title: "Propositions and their Converses, detailed Part 1: propositions, converses, counterexamples (Fermat vs Euler), Examples 2 to 4 (13 min)" },
  // Class 9 · Work, Energy and Simple Machines · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-science-work-energy-and-simple-machines-part4-detailed.mp4", poster: "videos/class9-science-work-energy-and-simple-machines-part4-detailed.jpg", id: "class9-science-work-energy-and-simple-machines-part4-detailed", cls: 9, subject: "Physics", chapter: "Work, Energy and Simple Machines", part: 4, title: "Work, Energy and Simple Machines, detailed Part 4: power and all 15 textbook exercises solved (22 min)" },
  // Class 9 · Work, Energy and Simple Machines · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-science-work-energy-and-simple-machines-part3-detailed.mp4", poster: "videos/class9-science-work-energy-and-simple-machines-part3-detailed.jpg", id: "class9-science-work-energy-and-simple-machines-part3-detailed", cls: 9, subject: "Physics", chapter: "Work, Energy and Simple Machines", part: 3, title: "Work, Energy and Simple Machines, detailed Part 3: potential energy and conservation of mechanical energy (16 min)" },
  // Class 9 · Work, Energy and Simple Machines · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-science-work-energy-and-simple-machines-part2-detailed.mp4", poster: "videos/class9-science-work-energy-and-simple-machines-part2-detailed.jpg", id: "class9-science-work-energy-and-simple-machines-part2-detailed", cls: 9, subject: "Physics", chapter: "Work, Energy and Simple Machines", part: 2, title: "Work, Energy and Simple Machines, detailed Part 2: work-energy theorem, forms of energy and kinetic energy (14 min)" },
  // Class 9 · Work, Energy and Simple Machines · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-science-work-energy-and-simple-machines-part1-detailed.mp4", poster: "videos/class9-science-work-energy-and-simple-machines-part1-detailed.jpg", id: "class9-science-work-energy-and-simple-machines-part1-detailed", cls: 9, subject: "Physics", chapter: "Work, Energy and Simple Machines", part: 1, title: "Work, Energy and Simple Machines, detailed Part 1: work, the joule, zero, positive and negative work (16 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 5 (Hinglish audio), hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part5-detailed-hinglish.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part5-detailed-hinglish.jpg", id: "class10-science-how-do-organisms-reproduce-part5-detailed-hinglish", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 5, title: "All exercise questions, mind map and quiz, Hinglish (9 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part5-detailed.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part5-detailed.jpg", id: "class10-science-how-do-organisms-reproduce-part5-detailed", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 5, title: "All exercise questions, mind map and quiz (8 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 4 (Hinglish audio), hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part4-detailed-hinglish.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part4-detailed-hinglish.jpg", id: "class10-science-how-do-organisms-reproduce-part4-detailed-hinglish", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 4, title: "Human reproduction and reproductive health, Hinglish (9 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part4-detailed.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part4-detailed.jpg", id: "class10-science-how-do-organisms-reproduce-part4-detailed", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 4, title: "Human reproduction and reproductive health (8 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 3 (Hinglish audio), hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part3-detailed-hinglish.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part3-detailed-hinglish.jpg", id: "class10-science-how-do-organisms-reproduce-part3-detailed-hinglish", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 3, title: "Sexual reproduction in flowering plants, Hinglish (7 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part3-detailed.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part3-detailed.jpg", id: "class10-science-how-do-organisms-reproduce-part3-detailed", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 3, title: "Sexual reproduction in flowering plants (6 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 2 (Hinglish audio), hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part2-detailed-hinglish.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part2-detailed-hinglish.jpg", id: "class10-science-how-do-organisms-reproduce-part2-detailed-hinglish", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 2, title: "Vegetative propagation, spores, in-text questions, Hinglish (8 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part2-detailed.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part2-detailed.jpg", id: "class10-science-how-do-organisms-reproduce-part2-detailed", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 2, title: "Vegetative propagation, spores, in-text questions (7 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 1 (Hinglish audio), hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part1-detailed-hinglish.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part1-detailed-hinglish.jpg", id: "class10-science-how-do-organisms-reproduce-part1-detailed-hinglish", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 1, title: "DNA copying, variation, fission, fragmentation, regeneration, budding, Hinglish (9 min)" },
  // Class 10 · How do Organisms Reproduce? · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-part1-detailed.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-part1-detailed.jpg", id: "class10-science-how-do-organisms-reproduce-part1-detailed", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", part: 1, title: "DNA copying, variation, fission, fragmentation, regeneration, budding (7 min)" },
  // Class 10 · Control and Coordination · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-control-and-coordination-part4-detailed.mp4", poster: "videos/class10-science-control-and-coordination-part4-detailed.jpg", id: "class10-science-control-and-coordination-part4-detailed", cls: 10, subject: "Biology", chapter: "Control and Coordination", part: 4, title: "Exercise questions 1 to 12, mind map and quiz (8 min)" },
  // Class 10 · Control and Coordination · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-control-and-coordination-part3-detailed.mp4", poster: "videos/class10-science-control-and-coordination-part3-detailed.jpg", id: "class10-science-control-and-coordination-part3-detailed", cls: 10, subject: "Biology", chapter: "Control and Coordination", part: 3, title: "Hormones, endocrine glands and feedback control (7 min)" },
  // Class 10 · Control and Coordination · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-control-and-coordination-part2-detailed.mp4", poster: "videos/class10-science-control-and-coordination-part2-detailed.jpg", id: "class10-science-control-and-coordination-part2-detailed", cls: 10, subject: "Biology", chapter: "Control and Coordination", part: 2, title: "Human brain, muscles, and coordination in plants (9 min)" },
  // Class 10 · Control and Coordination · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-control-and-coordination-part1-detailed.mp4", poster: "videos/class10-science-control-and-coordination-part1-detailed.jpg", id: "class10-science-control-and-coordination-part1-detailed", cls: 10, subject: "Biology", chapter: "Control and Coordination", part: 1, title: "Neurons, synapse, reflex action and reflex arc (6 min)" },
  // Class 10 · Triangles · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-maths-triangles-part4-detailed.mp4", poster: "videos/class10-maths-triangles-part4-detailed.jpg", id: "class10-maths-triangles-part4-detailed", cls: 10, subject: "Maths", chapter: "Triangles", part: 4, title: "Exercise 6.3 Questions 3 to 16, mind map and quiz (17 min)" },
  // Class 10 · Triangles · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-maths-triangles-part3-detailed.mp4", poster: "videos/class10-maths-triangles-part3-detailed.jpg", id: "class10-maths-triangles-part3-detailed", cls: 10, subject: "Maths", chapter: "Triangles", part: 3, title: "Similarity criteria AAA, SSS, SAS, Examples 4 to 8 (15 min)" },
  // Class 10 · Triangles · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-maths-triangles-part2-detailed.mp4", poster: "videos/class10-maths-triangles-part2-detailed.jpg", id: "class10-maths-triangles-part2-detailed", cls: 10, subject: "Maths", chapter: "Triangles", part: 2, title: "Exercise 6.2, all 10 questions, with board questions (12 min)" },
  // Class 10 · Triangles · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-maths-triangles-part1-detailed.mp4", poster: "videos/class10-maths-triangles-part1-detailed.jpg", id: "class10-maths-triangles-part1-detailed", cls: 10, subject: "Maths", chapter: "Triangles", part: 1, title: "Similar figures, BPT and its converse, Examples 1 to 3 (12 min)" },
  // Class 10 · Life Processes · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class10-science-life-processes-part5-detailed.mp4", poster: "videos/class10-science-life-processes-part5-detailed.jpg", id: "class10-science-life-processes-part5-detailed", cls: 10, subject: "Biology", chapter: "Life Processes", part: 5, title: "Excretion, all NCERT exercise questions, summary and quiz (10 min)" },
  // Class 10 · Life Processes · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-life-processes-part4-detailed.mp4", poster: "videos/class10-science-life-processes-part4-detailed.jpg", id: "class10-science-life-processes-part4-detailed", cls: 10, subject: "Biology", chapter: "Life Processes", part: 4, title: "Transportation: heart, blood vessels, xylem and phloem (9 min)" },
  // Class 10 · Life Processes · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-life-processes-part3-detailed.mp4", poster: "videos/class10-science-life-processes-part3-detailed.jpg", id: "class10-science-life-processes-part3-detailed", cls: 10, subject: "Biology", chapter: "Life Processes", part: 3, title: "Respiration, ATP and the human respiratory system (8 min)" },
  // Class 10 · Life Processes · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-life-processes-part2-detailed.mp4", poster: "videos/class10-science-life-processes-part2-detailed.jpg", id: "class10-science-life-processes-part2-detailed", cls: 10, subject: "Biology", chapter: "Life Processes", part: 2, title: "Nutrition in animals and the human digestive system (8 min)" },
  // Class 10 · Life Processes · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-life-processes-part1-detailed.mp4", poster: "videos/class10-science-life-processes-part1-detailed.jpg", id: "class10-science-life-processes-part1-detailed", cls: 10, subject: "Biology", chapter: "Life Processes", part: 1, title: "Life processes, nutrition and photosynthesis, Activities 5.1 and 5.2 (8 min)" },
  // Class 10 · Arithmetic Progressions · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class10-maths-arithmetic-progressions-part5-detailed.mp4", poster: "videos/class10-maths-arithmetic-progressions-part5-detailed.jpg", id: "class10-maths-arithmetic-progressions-part5-detailed", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", part: 5, title: "Exercise 5.3 Q4 to Q20, CBSE board questions, summary and quiz (13 min)" },
  // Class 10 · Arithmetic Progressions · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-maths-arithmetic-progressions-part4-detailed.mp4", poster: "videos/class10-maths-arithmetic-progressions-part4-detailed.jpg", id: "class10-maths-arithmetic-progressions-part4-detailed", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", part: 4, title: "Sum of n terms, Examples 11 to 16, Exercise 5.3 Q1 to Q3 (13 min)" },
  // Class 10 · Arithmetic Progressions · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-maths-arithmetic-progressions-part3-detailed.mp4", poster: "videos/class10-maths-arithmetic-progressions-part3-detailed.jpg", id: "class10-maths-arithmetic-progressions-part3-detailed", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", part: 3, title: "Exercise 5.2 Q4 to Q20 solved (10 min)" },
  // Class 10 · Arithmetic Progressions · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-maths-arithmetic-progressions-part2-detailed.mp4", poster: "videos/class10-maths-arithmetic-progressions-part2-detailed.jpg", id: "class10-maths-arithmetic-progressions-part2-detailed", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", part: 2, title: "nth term of an AP, Examples 3 to 10, Exercise 5.2 Q1 to Q3 (10 min)" },
  // Class 10 · Arithmetic Progressions · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-maths-arithmetic-progressions-part1-detailed.mp4", poster: "videos/class10-maths-arithmetic-progressions-part1-detailed.jpg", id: "class10-maths-arithmetic-progressions-part1-detailed", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", part: 1, title: "What an AP is, general form, all of Exercise 5.1 (13 min)" },
  // Class 10 · Carbon and its Compounds · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-carbon-and-its-compounds-part4-detailed.mp4", poster: "videos/class10-science-carbon-and-its-compounds-part4-detailed.jpg", id: "class10-science-carbon-and-its-compounds-part4-detailed", cls: 10, subject: "Chemistry", chapter: "Carbon and its Compounds", part: 4, title: "Ethanoic acid, soaps and detergents, NCERT exercise, summary and quiz (12 min)" },
  // Class 10 · Carbon and its Compounds · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-carbon-and-its-compounds-part3-detailed.mp4", poster: "videos/class10-science-carbon-and-its-compounds-part3-detailed.jpg", id: "class10-science-carbon-and-its-compounds-part3-detailed", cls: 10, subject: "Chemistry", chapter: "Carbon and its Compounds", part: 3, title: "Chemical properties of carbon compounds and ethanol, Activities 4.3 to 4.6 (11 min)" },
  // Class 10 · Carbon and its Compounds · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-carbon-and-its-compounds-part2-detailed.mp4", poster: "videos/class10-science-carbon-and-its-compounds-part2-detailed.jpg", id: "class10-science-carbon-and-its-compounds-part2-detailed", cls: 10, subject: "Chemistry", chapter: "Carbon and its Compounds", part: 2, title: "Hydrocarbons, isomers, functional groups, homologous series and naming (10 min)" },
  // Class 10 · Carbon and its Compounds · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-carbon-and-its-compounds-part1-detailed.mp4", poster: "videos/class10-science-carbon-and-its-compounds-part1-detailed.jpg", id: "class10-science-carbon-and-its-compounds-part1-detailed", cls: 10, subject: "Chemistry", chapter: "Carbon and its Compounds", part: 1, title: "Covalent bonding and allotropes of carbon (8 min)" },
  // Class 10 · Quadratic Equations · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-maths-quadratic-equations-part4-detailed.mp4", poster: "videos/class10-maths-quadratic-equations-part4-detailed.jpg", id: "class10-maths-quadratic-equations-part4-detailed", cls: 10, subject: "Maths", chapter: "Quadratic Equations", part: 4, title: "CBSE board questions 2023 to 2026, case studies, summary and quiz (10 min)" },
  // Class 10 · Quadratic Equations · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-maths-quadratic-equations-part3-detailed.mp4", poster: "videos/class10-maths-quadratic-equations-part3-detailed.jpg", id: "class10-maths-quadratic-equations-part3-detailed", cls: 10, subject: "Maths", chapter: "Quadratic Equations", part: 3, title: "Quadratic formula, discriminant and nature of roots, all of Exercise 4.3 (10 min)" },
  // Class 10 · Quadratic Equations · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-maths-quadratic-equations-part2-detailed.mp4", poster: "videos/class10-maths-quadratic-equations-part2-detailed.jpg", id: "class10-maths-quadratic-equations-part2-detailed", cls: 10, subject: "Maths", chapter: "Quadratic Equations", part: 2, title: "Solving by factorisation, Examples 4 to 6, all of Exercise 4.2 (11 min)" },
  // Class 10 · Quadratic Equations · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-maths-quadratic-equations-part1-detailed.mp4", poster: "videos/class10-maths-quadratic-equations-part1-detailed.jpg", id: "class10-maths-quadratic-equations-part1-detailed", cls: 10, subject: "Maths", chapter: "Quadratic Equations", part: 1, title: "Quadratic equations, roots and forming equations, all of Exercise 4.1 (11 min)" },
  // Class 10 · Metals and Non-metals · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-metals-and-non-metals-part4-detailed.mp4", poster: "videos/class10-science-metals-and-non-metals-part4-detailed.jpg", id: "class10-science-metals-and-non-metals-part4-detailed", cls: 10, subject: "Chemistry", chapter: "Metals and Non-metals", part: 4, title: "Corrosion, alloys, all NCERT exercise questions, summary and quiz (12 min)" },
  // Class 10 · Metals and Non-metals · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-metals-and-non-metals-part3-detailed.mp4", poster: "videos/class10-science-metals-and-non-metals-part3-detailed.jpg", id: "class10-science-metals-and-non-metals-part3-detailed", cls: 10, subject: "Chemistry", chapter: "Metals and Non-metals", part: 3, title: "Ionic compounds and extraction of metals: roasting, reduction, thermit, electrolysis, refining (12 min)" },
  // Class 10 · Metals and Non-metals · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-metals-and-non-metals-part2-detailed.mp4", poster: "videos/class10-science-metals-and-non-metals-part2-detailed.jpg", id: "class10-science-metals-and-non-metals-part2-detailed", cls: 10, subject: "Chemistry", chapter: "Metals and Non-metals", part: 2, title: "Metals with water and acids, displacement and the reactivity series (9 min)" },
  // Class 10 · Metals and Non-metals · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-metals-and-non-metals-part1-detailed.mp4", poster: "videos/class10-science-metals-and-non-metals-part1-detailed.jpg", id: "class10-science-metals-and-non-metals-part1-detailed", cls: 10, subject: "Chemistry", chapter: "Metals and Non-metals", part: 1, title: "Physical properties of metals and non-metals, oxides, Activities 3.1 to 3.8 (10 min)" },
  // Class 10 · Pair of Linear Equations in Two Variables · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-maths-pair-of-linear-equations-part4-detailed.mp4", poster: "videos/class10-maths-pair-of-linear-equations-part4-detailed.jpg", id: "class10-maths-pair-of-linear-equations-part4-detailed", cls: 10, subject: "Maths", chapter: "Pair of Linear Equations in Two Variables", part: 4, title: "Elimination method, all of Exercise 3.3, board questions, summary and quiz (12 min)" },
  // Class 10 · Pair of Linear Equations in Two Variables · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-maths-pair-of-linear-equations-part3-detailed.mp4", poster: "videos/class10-maths-pair-of-linear-equations-part3-detailed.jpg", id: "class10-maths-pair-of-linear-equations-part3-detailed", cls: 10, subject: "Maths", chapter: "Pair of Linear Equations in Two Variables", part: 3, title: "Substitution method, Examples 7 to 9, all of Exercise 3.2 (14 min)" },
  // Class 10 · Pair of Linear Equations in Two Variables · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-maths-pair-of-linear-equations-part2-detailed.mp4", poster: "videos/class10-maths-pair-of-linear-equations-part2-detailed.jpg", id: "class10-maths-pair-of-linear-equations-part2-detailed", cls: 10, subject: "Maths", chapter: "Pair of Linear Equations in Two Variables", part: 2, title: "Exercise 3.1 Q3 to Q7, finding k, CBSE graph questions (11 min)" },
  // Class 10 · Pair of Linear Equations in Two Variables · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-maths-pair-of-linear-equations-part1-detailed.mp4", poster: "videos/class10-maths-pair-of-linear-equations-part1-detailed.jpg", id: "class10-maths-pair-of-linear-equations-part1-detailed", cls: 10, subject: "Maths", chapter: "Pair of Linear Equations in Two Variables", part: 1, title: "Pair of linear equations as lines, the ratio test, Exercise 3.1 Q1 and Q2 (8 min)" },
  // Class 10 · Acids, Bases and Salts · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-acids-bases-and-salts-part4-detailed.mp4", poster: "videos/class10-science-acids-bases-and-salts-part4-detailed.jpg", id: "class10-science-acids-bases-and-salts-part4-detailed", cls: 10, subject: "Chemistry", chapter: "Acids, Bases and Salts", part: 4, title: "All NCERT exercise questions, CBSE board questions, summary and quiz (12 min)" },
  // Class 10 · Acids, Bases and Salts · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-acids-bases-and-salts-part3-detailed.mp4", poster: "videos/class10-science-acids-bases-and-salts-part3-detailed.jpg", id: "class10-science-acids-bases-and-salts-part3-detailed", cls: 10, subject: "Chemistry", chapter: "Acids, Bases and Salts", part: 3, title: "pH in daily life and important salts: NaOH, bleaching powder, baking soda, washing soda, plaster of Paris (11 min)" },
  // Class 10 · Acids, Bases and Salts · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-acids-bases-and-salts-part2-detailed.mp4", poster: "videos/class10-science-acids-bases-and-salts-part2-detailed.jpg", id: "class10-science-acids-bases-and-salts-part2-detailed", cls: 10, subject: "Chemistry", chapter: "Acids, Bases and Salts", part: 2, title: "Acids and bases in water, the pH scale, strong and weak acids (9 min)" },
  // Class 10 · Acids, Bases and Salts · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-acids-bases-and-salts-part1-detailed.mp4", poster: "videos/class10-science-acids-bases-and-salts-part1-detailed.jpg", id: "class10-science-acids-bases-and-salts-part1-detailed", cls: 10, subject: "Chemistry", chapter: "Acids, Bases and Salts", part: 1, title: "Indicators and reactions of acids and bases, Activities 2.1 to 2.7 (11 min)" },
  // Class 10 · Polynomials · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-maths-polynomials-part4-detailed.mp4", poster: "videos/class10-maths-polynomials-part4-detailed.jpg", id: "class10-maths-polynomials-part4-detailed", cls: 10, subject: "Maths", chapter: "Polynomials", part: 4, title: "Cubic polynomials, CBSE board practice, mistakes, summary and quiz (12 min)" },
  // Class 10 · Polynomials · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-maths-polynomials-part3-detailed.mp4", poster: "videos/class10-maths-polynomials-part3-detailed.jpg", id: "class10-maths-polynomials-part3-detailed", cls: 10, subject: "Maths", chapter: "Polynomials", part: 3, title: "Polynomial from zeroes, Exercise 2.2 Q2, α β questions and CBSE board questions (12 min)" },
  // Class 10 · Polynomials · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-maths-polynomials-part2-detailed.mp4", poster: "videos/class10-maths-polynomials-part2-detailed.jpg", id: "class10-maths-polynomials-part2-detailed", cls: 10, subject: "Maths", chapter: "Polynomials", part: 2, title: "Finding zeroes, relationship with coefficients, Exercise 2.2 Q1 (13 min)" },
  // Class 10 · Polynomials · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-maths-polynomials-part1-detailed.mp4", poster: "videos/class10-maths-polynomials-part1-detailed.jpg", id: "class10-maths-polynomials-part1-detailed", cls: 10, subject: "Maths", chapter: "Polynomials", part: 1, title: "Polynomials, degree, zeroes and graphs, Exercise 2.1 (12 min)" },
  // Class 10 · Chemical Reactions and Equations · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-science-chemical-reactions-and-equations-part4-detailed.mp4", poster: "videos/class10-science-chemical-reactions-and-equations-part4-detailed.jpg", id: "class10-science-chemical-reactions-and-equations-part4-detailed", cls: 10, subject: "Chemistry", chapter: "Chemical Reactions and Equations", part: 4, title: "All 20 end-of-chapter NCERT questions solved, real CBSE board questions 2023–2026 and a chapter summary (16 min)" },
  // Class 10 · Chemical Reactions and Equations · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-science-chemical-reactions-and-equations-part3-detailed.mp4", poster: "videos/class10-science-chemical-reactions-and-equations-part3-detailed.jpg", id: "class10-science-chemical-reactions-and-equations-part3-detailed", cls: 10, subject: "Chemistry", chapter: "Chemical Reactions and Equations", part: 3, title: "Displacement, double displacement and redox reactions, corrosion and rancidity, with in-text questions (10 min)" },
  // Class 10 · Chemical Reactions and Equations · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-science-chemical-reactions-and-equations-part2-detailed.mp4", poster: "videos/class10-science-chemical-reactions-and-equations-part2-detailed.jpg", id: "class10-science-chemical-reactions-and-equations-part2-detailed", cls: 10, subject: "Chemistry", chapter: "Chemical Reactions and Equations", part: 2, title: "Combination and decomposition reactions, exothermic and endothermic reactions, with every activity and in-text question (11 min)" },
  // Class 10 · Chemical Reactions and Equations · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-science-chemical-reactions-and-equations-part1-detailed.mp4", poster: "videos/class10-science-chemical-reactions-and-equations-part1-detailed.jpg", id: "class10-science-chemical-reactions-and-equations-part1-detailed", cls: 10, subject: "Chemistry", chapter: "Chemical Reactions and Equations", part: 1, title: "What a chemical reaction is (Activities 1.1–1.3), writing and balancing equations step by step, state symbols and in-text questions (13 min)" },
  // Class 10 · Real Numbers · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class10-maths-real-numbers-part4-detailed.mp4", poster: "videos/class10-maths-real-numbers-part4-detailed.jpg", id: "class10-maths-real-numbers-part4-detailed", cls: 10, subject: "Maths", chapter: "Real Numbers", part: 4, title: "Exercise 1.2 proofs, real CBSE board questions 2023–2026, chapter summary and quiz (10 min)" },
  // Class 10 · Real Numbers · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class10-maths-real-numbers-part3-detailed.mp4", poster: "videos/class10-maths-real-numbers-part3-detailed.jpg", id: "class10-maths-real-numbers-part3-detailed", cls: 10, subject: "Maths", chapter: "Real Numbers", part: 3, title: "Irrational numbers and how to prove √2, √3, 5 − √3 and 3√2 are irrational, step by step (10 min)" },
  // Class 10 · Real Numbers · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class10-maths-real-numbers-part2-detailed.mp4", poster: "videos/class10-maths-real-numbers-part2-detailed.jpg", id: "class10-maths-real-numbers-part2-detailed", cls: 10, subject: "Maths", chapter: "Real Numbers", part: 2, title: "Exercise 1.1 fully solved: prime factors, HCF and LCM, HCF × LCM = product, numbers ending in 0, composite numbers and the circular path (14 min)" },
  // Class 10 · Real Numbers · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class10-maths-real-numbers-part1-detailed.mp4", poster: "videos/class10-maths-real-numbers-part1-detailed.jpg", id: "class10-maths-real-numbers-part1-detailed", cls: 10, subject: "Maths", chapter: "Real Numbers", part: 1, title: "The family of real numbers, prime factorisation, the Fundamental Theorem of Arithmetic and HCF/LCM, with every textbook example solved (14 min)" },
  // Class 9 · Reproduction: How Life Continues · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-science-reproduction-how-life-continues-part4-detailed.mp4", poster: "videos/class9-science-reproduction-how-life-continues-part4-detailed.jpg", id: "class9-science-reproduction-how-life-continues-part4-detailed", cls: 9, subject: "Biology", chapter: "Reproduction: How Life Continues", part: 4, title: "Reproduction: How Life Continues, detailed Part 4: menstrual cycle, pregnancy, reproductive health and all remaining questions (13 min)" },
  // Class 9 · Reproduction: How Life Continues · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-science-reproduction-how-life-continues-part3-detailed.mp4", poster: "videos/class9-science-reproduction-how-life-continues-part3-detailed.jpg", id: "class9-science-reproduction-how-life-continues-part3-detailed", cls: 9, subject: "Biology", chapter: "Reproduction: How Life Continues", part: 3, title: "Reproduction: How Life Continues, detailed Part 3: fertilisation in animals, human reproductive system, gametes and fertilisation (10 min)" },
  // Class 9 · Reproduction: How Life Continues · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-science-reproduction-how-life-continues-part2-detailed.mp4", poster: "videos/class9-science-reproduction-how-life-continues-part2-detailed.jpg", id: "class9-science-reproduction-how-life-continues-part2-detailed", cls: 9, subject: "Biology", chapter: "Reproduction: How Life Continues", part: 2, title: "Reproduction: How Life Continues, detailed Part 2: meiosis and variation, parts of a flower, pollination, fertilisation and seeds (17 min)" },
  // Class 9 · Reproduction: How Life Continues · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-science-reproduction-how-life-continues-part1-detailed.mp4", poster: "videos/class9-science-reproduction-how-life-continues-part1-detailed.jpg", id: "class9-science-reproduction-how-life-continues-part1-detailed", cls: 9, subject: "Biology", chapter: "Reproduction: How Life Continues", part: 1, title: "Reproduction: How Life Continues, detailed Part 1: asexual vs sexual, cutting, grafting, layering, tissue culture, budding, spores and mitosis (14 min)" },
  // Class 9 · Journey Inside the Atom · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-science-journey-inside-the-atom-part4-detailed.mp4", poster: "videos/class9-science-journey-inside-the-atom-part4-detailed.jpg", id: "class9-science-journey-inside-the-atom-part4-detailed", cls: 9, subject: "Chemistry", chapter: "Journey Inside the Atom", part: 4, title: "Journey Inside the Atom, detailed Part 4: valency, isotopes, average atomic mass, isobars and all remaining questions (19 min)" },
  // Class 9 · Journey Inside the Atom · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-science-journey-inside-the-atom-part3-detailed.mp4", poster: "videos/class9-science-journey-inside-the-atom-part3-detailed.jpg", id: "class9-science-journey-inside-the-atom-part3-detailed", cls: 9, subject: "Chemistry", chapter: "Journey Inside the Atom", part: 3, title: "Journey Inside the Atom, detailed Part 3: symbols, atomic number, mass number and electronic configuration (13 min)" },
  // Class 9 · Journey Inside the Atom · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-science-journey-inside-the-atom-part2-detailed.mp4", poster: "videos/class9-science-journey-inside-the-atom-part2-detailed.jpg", id: "class9-science-journey-inside-the-atom-part2-detailed", cls: 9, subject: "Chemistry", chapter: "Journey Inside the Atom", part: 2, title: "Journey Inside the Atom, detailed Part 2: Rutherford's nucleus, Bohr's shells, proton and neutron (13 min)" },
  // Class 9 · Journey Inside the Atom · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-science-journey-inside-the-atom-part1-detailed.mp4", poster: "videos/class9-science-journey-inside-the-atom-part1-detailed.jpg", id: "class9-science-journey-inside-the-atom-part1-detailed", cls: 9, subject: "Chemistry", chapter: "Journey Inside the Atom", part: 1, title: "Journey Inside the Atom, detailed Part 1: early ideas, the electron, Thomson's model and the gold foil experiment (9 min)" },
  // Class 9 · Atomic Foundations of Matter · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-science-atomic-foundations-of-matter-part4-detailed.mp4", poster: "videos/class9-science-atomic-foundations-of-matter-part4-detailed.jpg", id: "class9-science-atomic-foundations-of-matter-part4-detailed", cls: 9, subject: "Chemistry", chapter: "Atomic Foundations of Matter", part: 4, title: "Atomic Foundations of Matter, detailed Part 4: criss-cross formulae, ionic vs covalent, molecular and formula unit mass (14 min)" },
  // Class 9 · Atomic Foundations of Matter · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-science-atomic-foundations-of-matter-part3-detailed.mp4", poster: "videos/class9-science-atomic-foundations-of-matter-part3-detailed.jpg", id: "class9-science-atomic-foundations-of-matter-part3-detailed", cls: 9, subject: "Chemistry", chapter: "Atomic Foundations of Matter", part: 3, title: "Atomic Foundations of Matter, detailed Part 3: ions, ionic bonds and naming ionic compounds (10 min)" },
  // Class 9 · Atomic Foundations of Matter · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-science-atomic-foundations-of-matter-part2-detailed.mp4", poster: "videos/class9-science-atomic-foundations-of-matter-part2-detailed.jpg", id: "class9-science-atomic-foundations-of-matter-part2-detailed", cls: 9, subject: "Chemistry", chapter: "Atomic Foundations of Matter", part: 2, title: "Atomic Foundations of Matter, detailed Part 2: Dalton's atomic theory, molecules, covalent bonds and naming (14 min)" },
  // Class 9 · Atomic Foundations of Matter · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-science-atomic-foundations-of-matter-part1-detailed.mp4", poster: "videos/class9-science-atomic-foundations-of-matter-part1-detailed.jpg", id: "class9-science-atomic-foundations-of-matter-part1-detailed", cls: 9, subject: "Chemistry", chapter: "Atomic Foundations of Matter", part: 1, title: "Atomic Foundations of Matter, detailed Part 1: law of conservation of mass, law of constant proportions, Activities 9.1 to 9.3 (14 min)" },
  // Class 9 · Tissues in Action · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-science-tissues-in-action-part4-detailed.mp4", poster: "videos/class9-science-tissues-in-action-part4-detailed.jpg", id: "class9-science-tissues-in-action-part4-detailed", cls: 9, subject: "Biology", chapter: "Tissues in Action", part: 4, title: "Tissues in Action, detailed Part 4: bones, muscles, joints, totipotency and all remaining questions (16 min)" },
  // Class 9 · Tissues in Action · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-science-tissues-in-action-part3-detailed.mp4", poster: "videos/class9-science-tissues-in-action-part3-detailed.jpg", id: "class9-science-tissues-in-action-part3-detailed", cls: 9, subject: "Biology", chapter: "Tissues in Action", part: 3, title: "Tissues in Action, detailed Part 3: epithelial, connective, muscular and nervous tissue (11 min)" },
  // Class 9 · Tissues in Action · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-science-tissues-in-action-part2-detailed.mp4", poster: "videos/class9-science-tissues-in-action-part2-detailed.jpg", id: "class9-science-tissues-in-action-part2-detailed", cls: 9, subject: "Biology", chapter: "Tissues in Action", part: 2, title: "Tissues in Action, detailed Part 2: epidermis, cork, simple tissues, xylem and phloem, tissue systems (14 min)" },
  // Class 9 · Tissues in Action · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-science-tissues-in-action-part1-detailed.mp4", poster: "videos/class9-science-tissues-in-action-part1-detailed.jpg", id: "class9-science-tissues-in-action-part1-detailed", cls: 9, subject: "Biology", chapter: "Tissues in Action", part: 1, title: "Tissues in Action, detailed Part 1: what a tissue is, the three meristems and differentiation (11 min)" },
  // Class 9 · Simple Machines · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-science-simple-machines-part3-detailed.mp4", poster: "videos/class9-science-simple-machines-part3-detailed.jpg", id: "class9-science-simple-machines-part3-detailed", cls: 9, subject: "Physics", chapter: "Simple Machines", part: 3, title: "Simple Machines, detailed Part 3: classes of levers, efficiency and all textbook questions (18 min)" },
  // Class 9 · Simple Machines · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-science-simple-machines-part2-detailed.mp4", poster: "videos/class9-science-simple-machines-part2-detailed.jpg", id: "class9-science-simple-machines-part2-detailed", cls: 9, subject: "Physics", chapter: "Simple Machines", part: 2, title: "Simple Machines, detailed Part 2: inclined plane, wedge, screw and the lever (15 min)" },
  // Class 9 · Simple Machines · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-science-simple-machines-part1-detailed.mp4", poster: "videos/class9-science-simple-machines-part1-detailed.jpg", id: "class9-science-simple-machines-part1-detailed", cls: 9, subject: "Physics", chapter: "Simple Machines", part: 1, title: "Simple Machines, detailed Part 1: load, effort, mechanical advantage, the golden rule, pulleys (14 min)" },
  // Class 9 · Probability · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-probability-part3-detailed.mp4", poster: "videos/class9-maths-probability-part3-detailed.jpg", id: "class9-maths-probability-part3-detailed", cls: 9, subject: "Maths", chapter: "Probability", part: 3, title: "Probability, detailed Part 3: end-of-chapter Questions 9 to 16, formula sheet (9 min)" },
  // Class 9 · Probability · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-probability-part2-detailed.mp4", poster: "videos/class9-maths-probability-part2-detailed.jpg", id: "class9-maths-probability-part2-detailed", cls: 9, subject: "Maths", chapter: "Probability", part: 2, title: "Probability, detailed Part 2: compound events, tree diagrams, Exercises 7.3 and 7.4 (12 min)" },
  // Class 9 · Probability · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-probability-part1-detailed.mp4", poster: "videos/class9-maths-probability-part1-detailed.jpg", id: "class9-maths-probability-part1-detailed", cls: 9, subject: "Maths", chapter: "Probability", part: 1, title: "Probability, detailed Part 1: randomness, probability scale, experimental vs theoretical, Exercises 7.1 and 7.2 (15 min)" },
  // Class 9 · Perimeter and Area · DETAILED lesson Part 5, hosted on this site
  { src: "videos/class9-maths-perimeter-and-area-part5-detailed.mp4", poster: "videos/class9-maths-perimeter-and-area-part5-detailed.jpg", id: "class9-maths-perimeter-and-area-part5-detailed", cls: 9, subject: "Maths", chapter: "Perimeter and Area", part: 5, title: "Perimeter and Area, detailed Part 5: end-of-chapter Questions 15 to 27, formula sheet (14 min)" },
  // Class 9 · Perimeter and Area · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-maths-perimeter-and-area-part4-detailed.mp4", poster: "videos/class9-maths-perimeter-and-area-part4-detailed.jpg", id: "class9-maths-perimeter-and-area-part4-detailed", cls: 9, subject: "Maths", chapter: "Perimeter and Area", part: 4, title: "Perimeter and Area, detailed Part 4: end-of-chapter Questions 1 to 14 (11 min)" },
  // Class 9 · Perimeter and Area · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-perimeter-and-area-part3-detailed.mp4", poster: "videos/class9-maths-perimeter-and-area-part3-detailed.jpg", id: "class9-maths-perimeter-and-area-part3-detailed", cls: 9, subject: "Maths", chapter: "Perimeter and Area", part: 3, title: "Perimeter and Area, detailed Part 3: area of a circle, sector, segment, Exercise 6.3 (14 min)" },
  // Class 9 · Perimeter and Area · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-perimeter-and-area-part2-detailed.mp4", poster: "videos/class9-maths-perimeter-and-area-part2-detailed.jpg", id: "class9-maths-perimeter-and-area-part2-detailed", cls: 9, subject: "Maths", chapter: "Perimeter and Area", part: 2, title: "Perimeter and Area, detailed Part 2: triangle areas, Heron, Brahmagupta, Exercise 6.2 (23 min)" },
  // Class 9 · Perimeter and Area · DETAILED lesson Part 1, hosted on this site
  { src: "videos/class9-maths-perimeter-and-area-part1-detailed.mp4", poster: "videos/class9-maths-perimeter-and-area-part1-detailed.jpg", id: "class9-maths-perimeter-and-area-part1-detailed", cls: 9, subject: "Maths", chapter: "Perimeter and Area", part: 1, title: "Perimeter and Area, detailed Part 1: perimeter, π, arc length, Exercise 6.1 (22 min)" },
  // Class 9 · Circles · DETAILED lesson Part 4, hosted on this site
  { src: "videos/class9-maths-circles-part4-detailed.mp4", poster: "videos/class9-maths-circles-part4-detailed.jpg", id: "class9-maths-circles-part4-detailed", cls: 9, subject: "Maths", chapter: "Circles", part: 4, title: "All 26 end-of-chapter exercises solved step by step, plus the twelve theorems and formula revision (20 min)" },
  // Class 9 · Circles · DETAILED lesson Part 3, hosted on this site
  { src: "videos/class9-maths-circles-part3-detailed.mp4", poster: "videos/class9-maths-circles-part3-detailed.jpg", id: "class9-maths-circles-part3-detailed", cls: 9, subject: "Maths", chapter: "Circles", part: 3, title: "Arcs, angle at the centre = 2 × angle at the circle, angles in the same segment, angle in a semicircle, cyclic quadrilaterals (Theorems 9 to 12) and Exercise 5.6 (16 min)" },
  // Class 9 · Circles · DETAILED lesson Part 2, hosted on this site
  { src: "videos/class9-maths-circles-part2-detailed.mp4", poster: "videos/class9-maths-circles-part2-detailed.jpg", id: "class9-maths-circles-part2-detailed", cls: 9, subject: "Maths", chapter: "Circles", part: 2, title: "Theorems 2 to 8 on chords with full proofs, the chord-length formula, and Exercises 5.2 to 5.5 solved step by step (21 min)" },
  // Class 9 · Circles · DETAILED lesson Part 1 (5.1–5.3, Theorem 1, Exercise 5.1), hosted on this site
  { src: "videos/class9-maths-circles-part1-detailed.mp4", poster: "videos/class9-maths-circles-part1-detailed.jpg", id: "class9-maths-circles-part1-detailed", cls: 9, subject: "Maths", chapter: "Circles", part: 1, title: "Circle, chord, diameter, symmetry, Theorem 1 and the circumcircle, with every Think & Reflect and Exercise 5.1 question solved (19 min)" },
  // Class 9 · Sequences and Progressions · DETAILED lesson Part 4 (end-of-chapter exercises), hosted on this site
  { src: "videos/class9-maths-sequences-part4-detailed.mp4", poster: "videos/class9-maths-sequences-part4-detailed.jpg", id: "class9-maths-sequences-part4-detailed", cls: 9, subject: "Maths", chapter: "Sequences and Progressions", part: 4, title: "All 15 end-of-chapter exercises solved step by step, plus the Chapter 8 formula sheet (14 min)" },
  // Class 9 · Sequences and Progressions · DETAILED lesson Part 3 (8.6 GP + Exercise 8.3), hosted on this site
  { src: "videos/class9-maths-sequences-part3-detailed.mp4", poster: "videos/class9-maths-sequences-part3-detailed.jpg", id: "class9-maths-sequences-part3-detailed", cls: 9, subject: "Maths", chapter: "Sequences and Progressions", part: 3, title: "Geometric progressions in detail: tₙ = arⁿ⁻¹, AP or GP, Sierpiński fractals, GP curves, AP vs GP race, the bouncing ball and every Exercise 8.3 question solved (16 min)" },
  // Class 9 · Sequences and Progressions · DETAILED lesson Part 2 (8.4–8.5 + Exercise 8.2), hosted on this site
  { src: "videos/class9-maths-sequences-part2-detailed.mp4", poster: "videos/class9-maths-sequences-part2-detailed.jpg", id: "class9-maths-sequences-part2-detailed", cls: 9, subject: "Maths", chapter: "Sequences and Progressions", part: 2, title: "Arithmetic progressions in detail: tₙ = a + (n − 1)d, straight-line graphs, taxi fares, Gauss's and Āryabhaṭa's sum 1 + 2 + … + n, and every Exercise 8.2 question solved (16 min)" },
  // Class 9 · Sequences and Progressions · DETAILED lesson Part 1 (8.1–8.3 + Exercise 8.1), hosted on this site
  { src: "videos/class9-maths-sequences-part1-detailed.mp4", poster: "videos/class9-maths-sequences-part1-detailed.jpg", id: "class9-maths-sequences-part1-detailed", cls: 9, subject: "Maths", chapter: "Sequences and Progressions", part: 1, title: "Sequences in detail: patterns, tₙ notation, explicit and recursive rules, Virahānka numbers and every Exercise 8.1 question solved (20 min)" },
  // Class 10 · Ch 10 The Human Eye and the Colourful World · animated lesson hosted on this site
  { src: "videos/class10-science-human-eye-colourful-world.mp4", poster: "videos/class10-science-human-eye-colourful-world.jpg", id: "class10-science-human-eye-colourful-world", cls: 10, subject: "Physics", chapter: "The Human Eye and the Colourful World", title: "Human Eye: accommodation, myopia, hypermetropia, prism, VIBGYOR, rainbow, twinkling stars, blue sky and red sunset (animated lesson)" },
  // Class 10 · Ch 9 Light: Reflection and Refraction · animated lesson hosted on this site
  { src: "videos/class10-science-light-reflection-refraction.mp4", poster: "videos/class10-science-light-reflection-refraction.jpg", id: "class10-science-light-reflection-refraction", cls: 10, subject: "Physics", chapter: "Light: Reflection and Refraction", title: "Light: laws of reflection, concave and convex mirrors, mirror formula, refraction, refractive index, lenses and power (animated lesson)" },
  // Class 8 · Ch 9 Solutes, Solvents and Solutions · animated lesson hosted on this site
  { src: "videos/class8-science-solutes-solvents-solutions.mp4", poster: "videos/class8-science-solutes-solvents-solutions.jpg", id: "class8-science-solutes-solvents-solutions", cls: 8, subject: "Chemistry", chapter: "Solutes, Solvents and Solutions", title: "Solutions: ORS, saturated solutions, heat and solubility, oxygen in ponds, density and why ice floats (animated lesson)" },
  // Class 8 · Ch 8 Nature of Matter · animated lesson hosted on this site
  { src: "videos/class8-science-nature-of-matter.mp4", poster: "videos/class8-science-nature-of-matter.jpg", id: "class8-science-nature-of-matter", cls: 8, subject: "Chemistry", chapter: "Nature of Matter", title: "Nature of Matter: mixtures, alloys, air, pure substances, breaking water, elements, compounds and iron + sulfur (animated lesson)" },
  // Class 9 · Sequences and Progressions · animated lesson hosted on this site
  { src: "videos/class9-maths-sequences-and-progressions.mp4", poster: "videos/class9-maths-sequences-and-progressions.jpg", id: "class9-maths-sequences-and-progressions", cls: 9, subject: "Maths", chapter: "Sequences and Progressions", title: "Sequences and Progressions: number machines, Virahānka numbers, AP, Āryabhaṭa's sum, GP, fractals and the bouncing ball (animated lesson)" },
  // Class 9 · Probability · animated lesson hosted on this site
  { src: "videos/class9-maths-probability.mp4", poster: "videos/class9-maths-probability.jpg", id: "class9-maths-probability", cls: 9, subject: "Maths", chapter: "Probability", title: "Probability: the 0 to 1 scale, experiments vs reasoning, gambler's fallacy, sample spaces and tree diagrams (animated lesson)" },
  // Class 9 · Perimeter and Area · animated lesson hosted on this site
  { src: "videos/class9-maths-perimeter-and-area.mp4", poster: "videos/class9-maths-perimeter-and-area.jpg", id: "class9-maths-perimeter-and-area", cls: 9, subject: "Maths", chapter: "Perimeter and Area", title: "Perimeter and Area: π, arc length, race-track stagger, Heron's formula, Brahmagupta and sectors (animated lesson)" },
  // Class 9 · Circles · animated lesson hosted on this site
  { src: "videos/class9-maths-circles.mp4", poster: "videos/class9-maths-circles.jpg", id: "class9-maths-circles", cls: 9, subject: "Maths", chapter: "Circles", title: "Circles: chords, perpendicular from centre, angle at centre = 2 × angle at circle, cyclic quadrilaterals (animated lesson)" },
  // Class 10 · Ch 14 Probability · animated lesson hosted on this site
  { src: "videos/class10-maths-probability.mp4", poster: "videos/class10-maths-probability.jpg", id: "class10-maths-probability", cls: 10, subject: "Maths", chapter: "Probability", title: "Probability: coins, dice, cards, marbles, P(not E) and two-dice sums (animated lesson)" },
  // Class 10 · Ch 13 Statistics · animated lesson hosted on this site
  { src: "videos/class10-maths-statistics.mp4", poster: "videos/class10-maths-statistics.jpg", id: "class10-maths-statistics", cls: 10, subject: "Maths", chapter: "Statistics", title: "Statistics: mean by three methods, mode and median of grouped data (animated lesson)" },
  // Class 10 · Ch 12 Surface Areas and Volumes · animated lesson hosted on this site
  { src: "videos/class10-maths-surface-areas-and-volumes.mp4", poster: "videos/class10-maths-surface-areas-and-volumes.jpg", id: "class10-maths-surface-areas-and-volumes", cls: 10, subject: "Maths", chapter: "Surface Areas and Volumes", title: "Surface Areas and Volumes: combined solids, paint vs pour, toy, capsule and scooped cylinder (animated lesson)" },
  // Class 10 · Ch 11 Areas Related to Circles · animated lesson hosted on this site
  { src: "videos/class10-maths-areas-related-to-circles.mp4", poster: "videos/class10-maths-areas-related-to-circles.jpg", id: "class10-maths-areas-related-to-circles", cls: 10, subject: "Maths", chapter: "Areas Related to Circles", title: "Areas Related to Circles: sectors, arc length, segments, the clock hand and the hungry goat (animated lesson)" },
  // Class 10 · Ch 10 Circles · animated lesson hosted on this site
  { src: "videos/class10-maths-circles.mp4", poster: "videos/class10-maths-circles.jpg", id: "class10-maths-circles", cls: 10, subject: "Maths", chapter: "Circles", title: "Circles: secants, tangents, tangent ⟂ radius, equal tangents and the 180° rule (animated lesson)" },
  // Class 10 · AC, DC and Household Circuits · animated lesson hosted on this site
  { src: "videos/class10-science-ac-dc-household-circuits.mp4", poster: "videos/class10-science-ac-dc-household-circuits.jpg", id: "ac-dc-household-circuits", cls: 10, subject: "Physics", chapter: "AC, DC and Household Circuits", title: "AC, DC and Household Circuits: 50 Hz, three wires, earthing, short circuit, fuse and MCB (animated lesson)" },
  // Class 10 · Extraction of Metals and Corrosion · animated lesson hosted on this site
  { src: "videos/class10-science-extraction-of-metals-and-corrosion.mp4", poster: "videos/class10-science-extraction-of-metals-and-corrosion.jpg", id: "extraction-of-metals", cls: 10, subject: "Chemistry", chapter: "Extraction of Metals and Corrosion", title: "Extraction of Metals: ores, activity series, reduction, electrolysis, refining and rust (animated lesson)" },
  // Class 10 · Ch 4 Carbon and its Compounds · animated lesson hosted on this site
  { src: "videos/class10-science-carbon-and-its-compounds.mp4", poster: "videos/class10-science-carbon-and-its-compounds.jpg", id: "carbon-and-its-compounds", cls: 10, subject: "Chemistry", chapter: "Carbon and its Compounds", title: "Carbon and its Compounds: covalent bonds, allotropes, naming, reactions, ethanol, ethanoic acid and soap (animated lesson)" },
  // Class 10 · Ch 8 Heredity · animated lesson hosted on this site
  { src: "videos/class10-science-heredity.mp4", poster: "videos/class10-science-heredity.jpg", id: "heredity", cls: 10, subject: "Biology", chapter: "Heredity", title: "Heredity: variation, Mendel's experiments, genes and sex determination (animated lesson)" },
  // Class 10 · Ch 7 How do Organisms Reproduce? · animated lesson hosted on this site
  { src: "videos/class10-science-how-do-organisms-reproduce-ncert.mp4", poster: "videos/class10-science-how-do-organisms-reproduce-ncert.jpg", id: "how-do-organisms-reproduce", cls: 10, subject: "Biology", chapter: "How do Organisms Reproduce?", title: "How do Organisms Reproduce?: DNA copying, fission to flowers, and human reproduction (animated lesson)" },
  // Class 10 · Ch 6 Control and Coordination · animated lesson hosted on this site
  { src: "videos/class10-science-control-and-coordination.mp4", poster: "videos/class10-science-control-and-coordination.jpg", id: "control-and-coordination", cls: 10, subject: "Biology", chapter: "Control and Coordination", title: "Control and Coordination: neurons, reflex arc, brain, plant movements and hormones (animated lesson)" },
  // Class 10 · Ch 5 Life Processes · animated lesson hosted on this site
  { src: "videos/class10-science-life-processes.mp4", poster: "videos/class10-science-life-processes.jpg", id: "life-processes", cls: 10, subject: "Biology", chapter: "Life Processes", title: "Life Processes: nutrition, respiration, transport and excretion (animated lesson)" },
  // Class 8 · Ch 3 Health: The Ultimate Treasure · animated lesson hosted on this site
  { src: "videos/class8-science-health-ultimate-treasure.mp4", poster: "videos/class8-science-health-ultimate-treasure.jpg", id: "health-ultimate-treasure", cls: 8, subject: "Biology", chapter: "Health: The Ultimate Treasure", title: "Health: The Ultimate Treasure: healthy habits, germs and vectors, vaccines and antibiotics (animated lesson)" },
  // Class 9 · Ch 11 Reproduction: How Life Continues · animated lesson hosted on this site
  { src: "videos/class9-science-reproduction-how-life-continues.mp4", poster: "videos/class9-science-reproduction-how-life-continues.jpg", id: "reproduction-how-life-continues", cls: 9, subject: "Biology", chapter: "Reproduction: How Life Continues", title: "Reproduction: How Life Continues: budding, mitosis and meiosis, flowers, pollination and human reproduction (animated lesson)" },
  // Class 9 · Tissues in Action · animated lesson hosted on this site
  { src: "videos/class9-science-tissues-in-action.mp4", poster: "videos/class9-science-tissues-in-action.jpg", id: "tissues-in-action", cls: 9, subject: "Biology", chapter: "Tissues in Action", title: "Tissues in Action: meristems, xylem and phloem, blood, muscles, neurons and joints (animated lesson)" },

  // Class 8 · Ch 1 Exploring the Investigative World of Science · animated lesson hosted on this site
  { src: "videos/class8-science-investigative-world.mp4", poster: "videos/class8-science-investigative-world.jpg", id: "investigative-world", cls: 8, subject: "Science", chapter: "Investigative World of Science", title: "Exploring the Investigative World of Science: fair tests, variables and the Moon (animated lesson)" },

  // Class 8 · Ch 2 The Invisible Living World · animated lesson hosted on this site
  { src: "videos/class8-science-invisible-living-world.mp4", poster: "videos/class8-science-invisible-living-world.jpg", id: "invisible-living-world", cls: 8, subject: "Biology", chapter: "The Invisible Living World", title: "The Invisible Living World: cells, microbes, yeast, curd and Rhizobium (animated lesson)" },

  // Class 9 · Simple Machines · animated lesson hosted on this site
  { src: "videos/class9-science-simple-machines.mp4", poster: "videos/class9-science-simple-machines.jpg", id: "simple-machines", cls: 9, subject: "Physics", chapter: "Simple Machines", title: "Simple Machines: pulley, inclined plane and lever (animated lesson)" },

  // Class 9 · Inside the Atom · animated lesson hosted on this site
  { src: "videos/class9-science-journey-inside-the-atom.mp4", poster: "videos/class9-science-journey-inside-the-atom.jpg", id: "journey-inside-the-atom", cls: 9, subject: "Chemistry", chapter: "Journey Inside the Atom", title: "Journey Inside the Atom: atomic models, shells, valency and isotopes (animated lesson)" },

  // Class 9 · Atomic Foundations of Matter · animated lesson hosted on this site
  { src: "videos/class9-science-atomic-foundations-of-matter.mp4", poster: "videos/class9-science-atomic-foundations-of-matter.jpg", id: "atomic-foundations-of-matter", cls: 9, subject: "Chemistry", chapter: "Atomic Foundations of Matter", title: "Atomic Foundations of Matter: laws, bonds, formulae and molecular mass (animated lesson)" },

  // Class 9 · Motion · NCERT Exemplar
  { id: "eXg2PoaHYAs", cls: 9,  subject: "Physics", chapter: "Motion", title: "NCERT Exemplar solutions", part: 4 },
  { id: "-ETVQ3KBGIE", cls: 9,  subject: "Physics", chapter: "Motion", title: "NCERT Exemplar solutions", part: 3 },
  { id: "VWLhKsY3Ttk", cls: 9,  subject: "Physics", chapter: "Motion", title: "NCERT Exemplar solutions", part: 2 },
  { id: "QkIanr2q7cw", cls: 9,  subject: "Physics", chapter: "Motion", title: "NCERT Exemplar solutions", part: 1 },

  // Class 10 · Arithmetic Progressions
  { id: "Het8DOQ7TB4", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", title: "Sum of n terms of an AP" },
  { id: "OH8_0XE-yJY", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", title: "Important questions on the nth term" },
  { id: "YyxokB3DVOU", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", title: "nth term of an AP" },
  { id: "RKEE41-R-Zc", cls: 10, subject: "Maths", chapter: "Arithmetic Progressions", title: "Introduction to Arithmetic Progressions" },

  // Class 10 · Life Processes
  { id: "9SN5I8dxW38", cls: 10, subject: "Biology", chapter: "Life Processes", title: "Photosynthesis" },

  // Class 10 · Light: Reflection and Refraction
  { id: "D1WBOjzm8BU", cls: 10, subject: "Physics", chapter: "Light", title: "Image formation by a concave lens" },
  { id: "xd4rlp3xGJg", cls: 10, subject: "Physics", chapter: "Light", title: "Image formation by a convex lens" },
  { id: "Z-woo_0jwcU", cls: 10, subject: "Physics", chapter: "Light", title: "Rules of image formation by a lens" },
  { id: "GfxeaAEnY1A", cls: 10, subject: "Physics", chapter: "Light", title: "Lenses: the basics" },
  { id: "C4LUvGXrYdY", cls: 10, subject: "Physics", chapter: "Light", title: "Refractive index: numericals" },
  { id: "gCVO_J9UzA0", cls: 10, subject: "Physics", chapter: "Light", title: "Refractive index" },
  { id: "rWruyBsl_CI", cls: 10, subject: "Physics", chapter: "Light", title: "Effects of refraction of light" },
  { id: "-HTRDeK_JLU", cls: 10, subject: "Physics", chapter: "Light", title: "Refraction of light: the basics" },
  { id: "fb45iS8Gk6M", cls: 10, subject: "Physics", chapter: "Light", title: "Refraction of light", part: 10 },

  // Class 9 · Motion
  { id: "rW-24bdpC1o", cls: 9,  subject: "Physics", chapter: "Motion", title: "Uniform circular motion" },
  { id: "9-VbsSX8rQY", cls: 9,  subject: "Physics", chapter: "Motion", title: "Direction of motion from a velocity–time graph" },
  { id: "Mxqn35Pg-V4", cls: 9,  subject: "Physics", chapter: "Motion", title: "Numericals on displacement and velocity–time graphs" },
  { id: "ePe0bwQYBA4", cls: 9,  subject: "Physics", chapter: "Motion", title: "Equations of motion: graphical method" },

  // Class 10 · Light
  { id: "t-fxeF1fFJs", cls: 10, subject: "Physics", chapter: "Light", title: "NCERT numericals on reflection of light" },

  // Class 9 · Motion
  { id: "fEY1u5VVgHE", cls: 9,  subject: "Physics", chapter: "Motion", title: "Graphical representation of motion" },
  { id: "sL72ETp88fg", cls: 9,  subject: "Physics", chapter: "Motion", title: "Displacement in the nth second" },
  { id: "xxGhPrO7XB0", cls: 9,  subject: "Physics", chapter: "Motion", title: "Equations of motion: algebraic method" },
  { id: "BHhEYR9zJMY", cls: 9,  subject: "Physics", chapter: "Motion", title: "Acceleration explained" },

  // Class 10 · Light
  { id: "z4iuxhUI-3s", cls: 10, subject: "Physics", chapter: "Light", title: "How to solve numericals on reflection", part: 8 },

  // Class 9 · Motion
  { id: "DKUc8YdTazU", cls: 9,  subject: "Physics", chapter: "Motion", title: "Speed and velocity" },

  // Class 10 · Light
  { id: "-BqpCNinhZY", cls: 10, subject: "Physics", chapter: "Light", title: "Mirror formula and magnification" },

  // Class 9 · Motion
  { id: "-jc2RTQQm_Y", cls: 9,  subject: "Physics", chapter: "Motion", title: "Introduction to motion", part: 1 },

  // Class 10 · Light
  { id: "A9KWC8e1e88", cls: 10, subject: "Physics", chapter: "Light", title: "Sign convention for spherical mirrors", part: 6 },
  { id: "h3WztqSxAg8", cls: 10, subject: "Physics", chapter: "Light", title: "Uses of concave and convex mirrors", part: 5 },
  { id: "YZGaYOqfA6k", cls: 10, subject: "Physics", chapter: "Light", title: "Image formation by a convex mirror", part: 4 },
  { id: "ARSFrIO4aUo", cls: 10, subject: "Physics", chapter: "Light", title: "Image formation by a concave mirror", part: 3 },
  { id: "ZUJoEb1pA1k", cls: 10, subject: "Physics", chapter: "Light", title: "Spherical mirrors", part: 2 },
  { id: "AKqUPjwraQk", cls: 10, subject: "Physics", chapter: "Light", title: "Reflection of light: introduction", part: 1 },

  // Class 10 · Magnetic Effects of Electric Current (revision)
  { id: "6oYQOJH5148", cls: 10, subject: "Physics", chapter: "Magnetic Effects", title: "AC vs DC: alternating and direct current" },
  { id: "9iWcymREWIg", cls: 10, subject: "Physics", chapter: "Magnetic Effects", title: "Domestic electric circuits (revision)" },
  { id: "gK2eEPAhfkc", cls: 10, subject: "Physics", chapter: "Magnetic Effects", title: "Force on a current-carrying conductor (revision)" },
  { id: "k3YfdnZ45P0", cls: 10, subject: "Physics", chapter: "Magnetic Effects", title: "Solenoid and electromagnet (revision)" },
  { id: "Ix9BXjYz57s", cls: 10, subject: "Physics", chapter: "Magnetic Effects", title: "Oersted's experiment (revision)" },
  { id: "poH3qn6-_xI", cls: 10, subject: "Physics", chapter: "Magnetic Effects", title: "Magnetic field lines (revision)", part: 1 },

  // Class 10 · Electricity (revision)
  { id: "VZrLEO7sPDU", cls: 10, subject: "Physics", chapter: "Electricity", title: "Heating effect of electric current (revision)" },
  { id: "WxMVihzRfJ4", cls: 10, subject: "Physics", chapter: "Electricity", title: "Mixed combination of resistances (revision)" },
  { id: "eIp0-qbvo7Y", cls: 10, subject: "Physics", chapter: "Electricity", title: "Series and parallel combination (revision)" },
  { id: "KmEm3Pyx6Pg", cls: 10, subject: "Physics", chapter: "Electricity", title: "Resistance and resistivity" },
  { id: "Pet5TWnfMKY", cls: 10, subject: "Physics", chapter: "Electricity", title: "Electricity revision", part: 1 }
];
