/* CLASS 10 MATHS — CBSE MCQ TEST SERIES (20 marks per chapter, rationalised syllabus, 14 chapters).
   Each test follows CBSE board Section A: Q1–18 MCQs + Q19–20 Assertion–Reason, 1 mark each.
   p(year, ...)  = MCQ asked in that year's CBSE board paper (Maths Standard 30/1/1).
   b(label, ...) = a longer CBSE board question (2/3/5 marks or case study) turned into an MCQ.
   m(...)        = most expected question (no year claimed).
   Write the RIGHT option FIRST in o (a: 0). Options are shuffled the same way on every device.
   Assertion–Reason questions use ar() and keep the fixed CBSE order. */
(function () {
  const AR_OPTS = [
    "Both A and R are true, and R is the correct explanation of A.",
    "Both A and R are true, but R is not the correct explanation of A.",
    "A is true, but R is false.",
    "A is false, but R is true."
  ];
  const tag = (t) => `<span class="tag gold">${t}</span> `;
  const ar = (A, R, a, e, y) => ({ ar: 1, q: (y ? tag("CBSE " + y) : "") + `<b>Assertion (A):</b> ${A}<br><b>Reason (R):</b> ${R}`, o: AR_OPTS, a, e });
  const m = (q, o, e) => ({ q, o, a: 0, e });
  const p = (y, q, o, e) => m(tag("CBSE " + y) + q, o, e);
  const b = (l, q, o, e) => m(tag("Based on CBSE " + l) + q, o, e);
  const r = (x) => `√${x}`;

  const series = [
  { id: "c10m-ch1", ch: 1, title: "Real Numbers", questions: [
    p(2026, "HCF of 960 and 432 is", ["48", "54", "72", "36"], "960 = 2<sup>6</sup> × 3 × 5 and 432 = 2<sup>4</sup> × 3<sup>3</sup>. HCF = 2<sup>4</sup> × 3 = 48."),
    p(2026, "The number 2 is", ["a prime number", "a composite number", "both prime and composite", "neither prime nor composite"], "2 has exactly two factors, 1 and 2, so it is prime. It is the only even prime."),
    p(2026, "For any natural number n, 6<sup>n</sup> ends with the digit", ["6", "0", "3", "2"], "6 × 6 = 36, 36 × 6 = 216 … the last digit is always 6."),
    p(2025, "If HCF(98, 28) = m and LCM(98, 28) = n, then n − 7m equals", ["98", "0", "28", "198"], "98 = 2 × 7², 28 = 2² × 7. m = 14, n = 196. n − 7m = 196 − 98 = 98."),
    p(2025, `Which of the following is a rational number between ${r(3)} and ${r(5)}?`, ["1.857142", "1.4142387954012…", "2.326666… (6 repeating)", "π"], `${r(3)} ≈ 1.732 and ${r(5)} ≈ 2.236. 1.857142 is terminating (rational) and lies between them. 2.3266… is rational but bigger than ${r(5)}.`),
    p(2025, "(−1)<sup>n</sup> + (−1)<sup>8</sup> = 0 when n is", ["any odd natural number", "any even natural number", "any natural number", "any negative integer"], "(−1)<sup>8</sup> = 1, so we need (−1)<sup>n</sup> = −1, which happens when n is odd."),
    p(2024, "LCM of 18a<sup>2</sup>b<sup>4</sup> and 20a<sup>3</sup>b<sup>2</sup> is", ["180a<sup>3</sup>b<sup>4</sup>", "2a<sup>2</sup>b<sup>2</sup>", "180a<sup>2</sup>b<sup>2</sup>", "12a<sup>2</sup>b<sup>2</sup>"], "LCM(18, 20) = 180; take the highest powers: a<sup>3</sup> and b<sup>4</sup>."),
    b("2023 (2 marks)", "The greatest number that divides 85 and 72 leaving remainders 1 and 2 respectively is", ["14", "7", "28", "2"], "85 − 1 = 84 and 72 − 2 = 70. HCF(84, 70) = 14."),
    b("2024 (3 marks)", "48, 80 and 144 teachers of three subjects are to be seated in rooms. Each room has the same number of teachers, all of one subject. The minimum number of rooms needed is", ["17", "16", "34", "9"], "Teachers per room = HCF(48, 80, 144) = 16. Rooms = (48 + 80 + 144) ÷ 16 = 272 ÷ 16 = 17."),
    b("2024 (2 marks)", "The number 5 × 11 × 17 + 3 × 11 is", ["composite, because it equals 11 × 88", "prime", "neither prime nor composite", "an odd prime"], "5 × 11 × 17 + 3 × 11 = 11(85 + 3) = 11 × 88. It has factors other than 1 and itself."),
    m("If p = ab<sup>2</sup> and q = a<sup>3</sup>b, where a and b are prime numbers, then LCM(p, q) is", ["a<sup>3</sup>b<sup>2</sup>", "ab", "a<sup>2</sup>b<sup>2</sup>", "a<sup>4</sup>b<sup>3</sup>"], "LCM takes the highest power of each prime: a<sup>3</sup> and b<sup>2</sup>."),
    m("The HCF of two numbers is 27 and their LCM is 162. If one number is 54, the other number is", ["81", "36", "45", "162"], "Product of numbers = HCF × LCM. Other number = (27 × 162) ÷ 54 = 81."),
    m("HCF(26, 91) = 13. Then LCM(26, 91) is", ["182", "2366", "91", "338"], "LCM = (26 × 91) ÷ 13 = 182."),
    m("Which of the following is irrational?", [`3 + 2${r(5)}`, `${r(16)}`, `(2 − ${r(3)})(2 + ${r(3)})`, "0.375"], `${r(16)} = 4, (2 − ${r(3)})(2 + ${r(3)}) = 4 − 3 = 1 and 0.375 is terminating. 3 + 2${r(5)} is rational + irrational, so it is irrational.`),
    m("The least number that is divisible by all the numbers from 1 to 10 is", ["2520", "10", "100", "5040"], "LCM(1, 2, …, 10) = 2<sup>3</sup> × 3<sup>2</sup> × 5 × 7 = 2520."),
    m("The prime factorisation of 156 is", ["2<sup>2</sup> × 3 × 13", "2 × 3 × 26", "2<sup>2</sup> × 39", "4 × 3 × 13"], "156 = 2 × 78 = 2 × 2 × 39 = 2<sup>2</sup> × 3 × 13. Every factor must be prime."),
    m("For how many natural numbers n does 4<sup>n</sup> end with the digit 0?", ["For no natural number n", "Only n = 5", "Only n = 10", "For every even n"], "4<sup>n</sup> = 2<sup>2n</sup> has no factor 5, so it can never end with 0."),
    m("HCF of the smallest prime number and the smallest composite number is", ["2", "4", "1", "8"], "Smallest prime = 2, smallest composite = 4. HCF(2, 4) = 2."),
    ar("6<sup>n</sup> can never end with the digit 0 for any natural number n.", "A number ends with 0 only if its prime factorisation contains both 2 and 5.", 0, "6<sup>n</sup> = 2<sup>n</sup> × 3<sup>n</sup> has no 5, and R gives exactly this reason."),
    ar(`5 + ${r(3)} is an irrational number.`, "The sum of a rational number and an irrational number is irrational.", 0, `5 is rational and ${r(3)} is irrational, so the sum is irrational. R is the reason.`)
  ]},
  { id: "c10m-ch2", ch: 2, title: "Polynomials", questions: [
    p(2025, "If α and β are the zeroes of 3x<sup>2</sup> + 6x + k such that α + β + αβ = −2/3, then k is", ["4", "−8", "8", "−4"], "α + β = −6/3 = −2 and αβ = k/3. So −2 + k/3 = −2/3, giving k/3 = 4/3, k = 4."),
    p(2024, `If the sum of the zeroes of 2x<sup>2</sup> − k${r(2)}x + 1 is ${r(2)}, then k is`, ["2", `${r(2)}`, "4", `2${r(2)}`], `Sum = k${r(2)}/2 = ${r(2)}, so k = 2.`),
    p(2024, "If the zeroes of x<sup>2</sup> + px + q are double the zeroes of 4x<sup>2</sup> − 5x − 6, then p is", ["−5/2", "5/2", "−5/4", "5/4"], "Sum of zeroes of 4x<sup>2</sup> − 5x − 6 is 5/4. Doubled: 5/2 = −p, so p = −5/2."),
    p(2023, "If α and β are the zeroes of x<sup>2</sup> + x − 1, then 1/α + 1/β is", ["1", "2", "−1", "−1/2"], "α + β = −1, αβ = −1. 1/α + 1/β = (α + β)/αβ = (−1)/(−1) = 1."),
    p(2023, "A quadratic polynomial whose zeroes are −2/3 and 2/3 is", ["9x<sup>2</sup> − 4", "4x<sup>2</sup> − 9", "9x<sup>2</sup> + 4", "3x<sup>2</sup> − 2"], "Sum = 0, product = −4/9. Polynomial: x<sup>2</sup> − 4/9, or 9x<sup>2</sup> − 4."),
    p(2026, "The graph of y = p(x) lies completely above the x-axis and never touches it. The number of zeroes of p(x) is", ["0", "1", "2", "4"], "Zeroes are the x-coordinates where the graph meets the x-axis. It never meets it, so there are no zeroes."),
    b("2025 (2 marks)", "The zeroes of x<sup>2</sup> + (4/3)x − 4/3 are", ["2/3 and −2", "−2/3 and 2", "4/3 and −1", "1 and −4/3"], "Multiply by 3: 3x<sup>2</sup> + 4x − 4 = (3x − 2)(x + 2). Zeroes: 2/3 and −2."),
    b("2026 (2 marks)", "If α and β are the zeroes of x<sup>2</sup> − 3x − 1, then 1/α + 1/β is", ["−3", "3", "1/3", "−1/3"], "α + β = 3, αβ = −1. (α + β)/αβ = 3/(−1) = −3."),
    m("If 2 is a zero of x<sup>2</sup> + 3x + k, then k is", ["−10", "10", "−2", "5"], "p(2) = 4 + 6 + k = 0, so k = −10."),
    m("The graph of y = ax<sup>2</sup> + bx + c with a &lt; 0 is a parabola that opens", ["downwards", "upwards", "to the right", "to the left"], "If a &lt; 0 the parabola opens downwards; if a &gt; 0 it opens upwards."),
    m("If α and β are the zeroes of x<sup>2</sup> − 5x + 6, then α<sup>2</sup> + β<sup>2</sup> is", ["13", "25", "37", "1"], "α + β = 5, αβ = 6. α<sup>2</sup> + β<sup>2</sup> = (α + β)<sup>2</sup> − 2αβ = 25 − 12 = 13."),
    m("A quadratic polynomial whose sum and product of zeroes are −3 and 2 is", ["x<sup>2</sup> + 3x + 2", "x<sup>2</sup> − 3x + 2", "x<sup>2</sup> + 2x − 3", "x<sup>2</sup> − 3x − 2"], "x<sup>2</sup> − (sum)x + product = x<sup>2</sup> − (−3)x + 2 = x<sup>2</sup> + 3x + 2."),
    m("If the zeroes of x<sup>2</sup> + (a + 1)x + b are 2 and −3, then", ["a = 0, b = −6", "a = −7, b = −1", "a = 5, b = −1", "a = 0, b = 6"], "Sum = −1 = −(a + 1), so a = 0. Product = −6 = b."),
    m("The zeroes of x<sup>2</sup> − 2x − 8 are", ["4 and −2", "−4 and 2", "8 and −1", "2 and 4"], "x<sup>2</sup> − 2x − 8 = (x − 4)(x + 2)."),
    m("If α and β are the zeroes of 2x<sup>2</sup> + 5x − 10, then αβ is", ["−5", "5", "−5/2", "10"], "Product = c/a = −10/2 = −5."),
    m("The graph of y = x<sup>2</sup> − 4 cuts the x-axis at", ["(2, 0) and (−2, 0)", "(0, 2) and (0, −2)", "(4, 0) and (−4, 0)", "(0, −4) only"], "x<sup>2</sup> − 4 = 0 gives x = ±2."),
    m("If the product of the zeroes of ax<sup>2</sup> − 6x − 6 is 4, then a is", ["−3/2", "3/2", "−2/3", "2/3"], "Product = −6/a = 4, so a = −6/4 = −3/2."),
    m("If the sum of the zeroes of kx<sup>2</sup> + 2x + 3k equals their product, then k is", ["−2/3", "2/3", "3/2", "−3/2"], "Sum = −2/k, product = 3k/k = 3. −2/k = 3, so k = −2/3."),
    ar("The graph of a polynomial touches the x-axis at only one point, so it cannot be a quadratic polynomial.", "A polynomial of degree n has at most n zeroes.", 3, "A is false: y = x<sup>2</sup> touches the x-axis only at (0, 0) and is quadratic. R is true.", 2024),
    ar("The polynomial y<sup>2</sup> + 4y + 3 has two zeroes.", "A quadratic polynomial can have at most two zeroes.", 1, "y<sup>2</sup> + 4y + 3 = (y + 1)(y + 3), zeroes −1 and −3, so A is true. R is true but only says “at most two”, so it does not explain why there are exactly two.", 2026)
  ]},
  { id: "c10m-ch3", ch: 3, title: "Pair of Linear Equations in Two Variables", questions: [
    p(2025, "If x = 1, y = 2 is a solution of 2x − 3y + a = 0 and 2x + 3y − b = 0, then", ["b = 2a", "a = 2b", "a + b = 0", "a = b"], "2 − 6 + a = 0 gives a = 4. 2 + 6 − b = 0 gives b = 8. So b = 2a."),
    p(2023, "The value of k for which kx − y = 2 and 6x − 2y = 3 have infinitely many solutions is", ["does not exist", "3", "−3", "2"], "We need k/6 = −1/−2 = 2/3. But 1/2 ≠ 2/3, so no value of k works."),
    p(2026, "If the lines of a pair of linear equations are coincident, the pair has", ["infinitely many solutions", "no solution", "exactly one solution", "exactly two solutions"], "Coincident lines overlap at every point, so every point is a solution."),
    p(2024, "If the graphs of two linear equations intersect at exactly one point, the pair is", ["consistent, with a unique solution", "inconsistent", "dependent, with infinitely many solutions", "consistent, with no solution"], "One point of intersection means exactly one common solution: consistent."),
    b("2024 (2 marks)", "The solution of 7x − 2y = 5 and 8x + 7y = 15 is", ["x = 1, y = 1", "x = 1, y = −1", "x = −1, y = 1", "x = 2, y = 1"], "Check: 7 − 2 = 5 and 8 + 7 = 15. Both are true."),
    b("2023 (3 marks)", "Half the difference of two numbers is 2. The sum of the greater number and twice the smaller is 13. The numbers are", ["7 and 3", "9 and 2", "5 and 4", "8 and 4"], "x − y = 4 and x + 2y = 13. Subtracting: 3y = 9, y = 3, x = 7."),
    b("2024 (3 marks)", "Three years ago Rashmi was thrice as old as Nazma. Ten years later she will be twice as old as Nazma. Their present ages are", ["42 and 16 years", "36 and 14 years", "45 and 18 years", "30 and 12 years"], "R − 3 = 3(N − 3) gives R = 3N − 6. R + 10 = 2(N + 10) gives R = 2N + 10. So N = 16, R = 42."),
    b("2026 (5 marks)", "The lines 2x − 3y + 6 = 0, 2x + 3y − 18 = 0 and the y-axis form a triangle. Its area is", ["6 sq units", "12 sq units", "8 sq units", "4 sq units"], "Vertices: (0, 2), (0, 6) and (3, 4). Base on y-axis = 4, height = 3. Area = ½ × 4 × 3 = 6."),
    b("2025 (5 marks)", "Vijay invested some money at 8% and some at 9% simple interest per year, getting ₹1860 interest a year. If he had swapped the amounts, he would get ₹20 more. The amount invested at 8% is", ["₹12000", "₹10000", "₹11000", "₹9000"], "0.08x + 0.09y = 1860 and 0.09x + 0.08y = 1880. Adding: x + y = 22000. Subtracting: y − x = −2000 → x − y = 2000. So x = 12000."),
    m("The pair x + 2y − 4 = 0 and 2x + 4y − 12 = 0 is", ["inconsistent (no solution)", "consistent with a unique solution", "consistent with infinitely many solutions", "consistent with exactly two solutions"], "1/2 = 2/4 but −4/−12 = 1/3 ≠ 1/2. The lines are parallel."),
    m("For which value of k do 3x + y = 1 and (2k − 1)x + (k − 1)y = 2k + 1 have no solution?", ["2", "1", "−2", "3"], "3/(2k − 1) = 1/(k − 1) gives 3k − 3 = 2k − 1, k = 2. Then 1/(2k + 1) = 1/5 ≠ 1, so no solution."),
    m("The lines x = 3 and y = −2 intersect at the point", ["(3, −2)", "(−2, 3)", "(3, 2)", "(−3, −2)"], "x = 3 is a vertical line and y = −2 a horizontal line; they meet at (3, −2)."),
    m("If 2x + 3y = 12 and 3x + 2y = 13, then x + y is", ["5", "25", "1", "6"], "Adding: 5x + 5y = 25, so x + y = 5."),
    m("The pair a<sub>1</sub>x + b<sub>1</sub>y + c<sub>1</sub> = 0, a<sub>2</sub>x + b<sub>2</sub>y + c<sub>2</sub> = 0 has a unique solution if", ["a<sub>1</sub>/a<sub>2</sub> ≠ b<sub>1</sub>/b<sub>2</sub>", "a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> ≠ c<sub>1</sub>/c<sub>2</sub>", "a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> = c<sub>1</sub>/c<sub>2</sub>", "a<sub>1</sub>/a<sub>2</sub> = c<sub>1</sub>/c<sub>2</sub>"], "Different slopes mean the lines intersect at exactly one point."),
    m("The sum of the digits of a two-digit number is 9. The number formed by reversing the digits is 27 more than the number. The number is", ["36", "63", "45", "27"], "10x + y with x + y = 9 and (10y + x) − (10x + y) = 27, so y − x = 3. x = 3, y = 6."),
    m("A fraction becomes 1/3 when 1 is subtracted from the numerator, and 1/4 when 8 is added to the denominator. The fraction is", ["5/12", "4/9", "3/8", "7/15"], "3(x − 1) = y and 4x = y + 8. So 4x = 3x − 3 + 8, x = 5, y = 12."),
    m("2 pencils and 3 erasers cost ₹9, and 4 pencils and 6 erasers cost ₹18. The number of possible solutions is", ["infinitely many", "exactly one", "none", "exactly two"], "2/4 = 3/6 = 9/18: the lines are coincident."),
    m("Graphically, the pair 2x + y = 6 and 2x − y + 2 = 0 meets the x-axis at", ["(3, 0) and (−1, 0)", "(0, 6) and (0, 2)", "(6, 0) and (2, 0)", "(1, 4) only"], "Put y = 0: 2x = 6 gives x = 3; 2x + 2 = 0 gives x = −1."),
    ar("The pair 3x − 4y = 7 and 6x − 8y = 14 has infinitely many solutions.", "If a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> = c<sub>1</sub>/c<sub>2</sub>, the lines are coincident.", 0, "3/6 = −4/−8 = 7/14 = 1/2, so the lines are coincident. R explains A."),
    ar("The pair x + 2y = 3 and 2x + 4y = 7 has no solution.", "For this pair, a<sub>1</sub>/a<sub>2</sub> ≠ b<sub>1</sub>/b<sub>2</sub>.", 2, "1/2 = 2/4 ≠ 3/7, so the lines are parallel and A is true. R is false because a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub>.")
  ]},
  { id: "c10m-ch4", ch: 4, title: "Quadratic Equations", questions: [
    p(2024, "If ax<sup>2</sup> + bx + c = 0 has real and equal roots, then", ["ac = b<sup>2</sup>/4", `b = ${r("ac")}`, "b<sup>2</sup> = ac", "ac = 4b<sup>2</sup>"], "Equal roots: b<sup>2</sup> − 4ac = 0, so ac = b<sup>2</sup>/4."),
    p(2023, "The least positive value of k for which 2x<sup>2</sup> + kx − 4 = 0 has rational roots is", ["2", "1", "4", `${r(2)}`], "D = k<sup>2</sup> + 32 must be a perfect square. k = 1 gives 33 (no); k = 2 gives 36 = 6<sup>2</sup> (yes)."),
    b("2025 (5 marks)", "The perimeter of a right triangle is 60 cm and its hypotenuse is 25 cm. The other two sides are", ["15 cm and 20 cm", "10 cm and 25 cm", "12 cm and 23 cm", "18 cm and 17 cm"], "x + y = 35 and x<sup>2</sup> + y<sup>2</sup> = 625. x<sup>2</sup> + (35 − x)<sup>2</sup> = 625 gives x<sup>2</sup> − 35x + 300 = 0, x = 15 or 20."),
    b("2025 (5 marks)", "A train travels 480 km at a uniform speed. If the speed were 8 km/h less, it would take 3 hours more. The speed of the train is", ["40 km/h", "48 km/h", "32 km/h", "60 km/h"], "480/(x − 8) − 480/x = 3 gives x<sup>2</sup> − 8x − 1280 = 0 = (x − 40)(x + 32). x = 40."),
    b("2023 (case study)", "A photo is 18 cm × 12 cm. Both sides are increased by x cm so that the area doubles. The equation for x is", ["x<sup>2</sup> + 30x − 216 = 0", "x<sup>2</sup> + 30x − 432 = 0", "x<sup>2</sup> − 30x + 216 = 0", "x<sup>2</sup> + 15x − 216 = 0"], "(18 + x)(12 + x) = 2 × 216 = 432. So 216 + 30x + x<sup>2</sup> = 432, giving x<sup>2</sup> + 30x − 216 = 0."),
    b("2023 (case study)", "In the photo question above, x<sup>2</sup> + 30x − 216 = 0. The new size of the photo is", ["24 cm × 18 cm", "36 cm × 24 cm", "30 cm × 24 cm", "21 cm × 15 cm"], "(x + 36)(x − 6) = 0, so x = 6. New size: 24 cm × 18 cm."),
    b("2024 (case study)", "A floor needs 200 square tiles of side x cm. With tiles of side (x + 1) cm, only 128 tiles are needed. The side of the smaller tile is", ["4 cm", "5 cm", "3 cm", "8 cm"], "200x<sup>2</sup> = 128(x + 1)<sup>2</sup> simplifies to 9x<sup>2</sup> − 32x − 16 = 0 = (x − 4)(9x + 4). x = 4."),
    b("2026 (5 marks)", "Two trains cover 200 km. One train is 10 km/h faster and takes 1 hour less. Their speeds are", ["50 km/h and 40 km/h", "60 km/h and 50 km/h", "40 km/h and 30 km/h", "100 km/h and 90 km/h"], "200/x − 200/(x + 10) = 1 gives x<sup>2</sup> + 10x − 2000 = 0, x = 40. Speeds 40 and 50."),
    b("2026 (5 marks)", "The sum of the areas of two squares is 640 m<sup>2</sup> and the difference of their perimeters is 64 m. Their sides are", ["24 m and 8 m", "20 m and 16 m", "22 m and 6 m", "16 m and 8 m"], "4x − 4y = 64, so x = y + 16. (y + 16)<sup>2</sup> + y<sup>2</sup> = 640 gives y<sup>2</sup> + 16y − 192 = 0, y = 8, x = 24."),
    m("The roots of 2x<sup>2</sup> − 4x + 3 = 0 are", ["not real", "real and equal", "real and distinct", "rational and distinct"], "D = 16 − 24 = −8 &lt; 0, so there are no real roots."),
    m("Which of the following is a quadratic equation?", ["(x + 1)<sup>2</sup> = 2(x − 3)", "x<sup>2</sup> + 3x − 1 = (x − 2)<sup>2</sup>", "(x − 2)(x + 1) = (x − 1)(x + 3)", "x(x + 1) + 8 = (x + 2)(x − 2)"], "(x + 1)<sup>2</sup> = 2(x − 3) gives x<sup>2</sup> + 7 = 0 (degree 2). In the others x<sup>2</sup> cancels out."),
    m("The value of k for which kx<sup>2</sup> − 6x + 1 = 0 has equal roots is", ["9", "3", "6", "36"], "D = 36 − 4k = 0, so k = 9."),
    m("The roots of x<sup>2</sup> − 3x − 10 = 0 are", ["5 and −2", "−5 and 2", "10 and −1", "3 and −10"], "x<sup>2</sup> − 3x − 10 = (x − 5)(x + 2)."),
    m("If 1/2 is a root of x<sup>2</sup> + kx − 5/4 = 0, then k is", ["2", "−2", "1/4", "1/2"], "1/4 + k/2 − 5/4 = 0, so k/2 = 1, k = 2."),
    m("The product of two consecutive positive integers is 306. The integers are", ["17 and 18", "16 and 17", "18 and 19", "15 and 16"], "x(x + 1) = 306 gives x<sup>2</sup> + x − 306 = 0 = (x + 18)(x − 17), so x = 17."),
    m("The sum of a number and its reciprocal is 10/3. The quadratic equation for this is", ["3x<sup>2</sup> − 10x + 3 = 0", "3x<sup>2</sup> + 10x + 3 = 0", "x<sup>2</sup> − 10x + 3 = 0", "10x<sup>2</sup> − 3x + 10 = 0"], "x + 1/x = 10/3. Multiply by 3x: 3x<sup>2</sup> + 3 = 10x."),
    m("The equation x<sup>2</sup> + 4x + k = 0 has real roots if", ["k ≤ 4", "k ≥ 4", "k ≤ 16", "k ≥ 16"], "D = 16 − 4k ≥ 0, so k ≤ 4."),
    m("The roots of 2x<sup>2</sup> − x − 6 = 0 are", ["2 and −3/2", "−2 and 3/2", "3 and −2", "6 and −1"], "2x<sup>2</sup> − 4x + 3x − 6 = (2x + 3)(x − 2)."),
    ar("The equation 4x<sup>2</sup> − 12x + 9 = 0 has two equal real roots.", "If D = b<sup>2</sup> − 4ac = 0, a quadratic equation has two equal real roots.", 0, "D = 144 − 144 = 0, and R is the rule that explains A."),
    ar("The equation x<sup>2</sup> + x + 1 = 0 has two distinct real roots.", "A quadratic equation has two distinct real roots when D &gt; 0.", 3, "D = 1 − 4 = −3 &lt; 0, so A is false (no real roots). R is true.")
  ]}
  ];

  // Seeded shuffle so the right answer is not always in the same place, and is the same on every device.
  function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296); }
  const tests = series.map((t) => ({
    id: t.id, cls: 10, subject: "Maths", series: "c10maths", ch: t.ch, minutes: 30,
    title: `Ch ${t.ch} · ${t.title}`, note: "CBSE board pattern (Section A): Q1–18 MCQs and Q19–20 Assertion–Reason, 1 mark each. Total 20 marks. Gold tags show the CBSE board year a question comes from.",
    questions: t.questions.map((q, i) => {
      if (q.ar) return q;
      const r = rng(t.id + ":" + i), idx = q.o.map((_, k) => k);
      for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      return { q: q.q, o: idx.map((k) => q.o[k]), a: idx.indexOf(q.a), e: q.e };
    })
  }));
  window.MT_TESTS = (window.MT_TESTS || []).concat(tests);
})();
