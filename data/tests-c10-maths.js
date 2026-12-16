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
  ]},
  { id: "c10m-ch5", ch: 5, title: "Arithmetic Progressions", questions: [
    p(2025, "If the sum of the first m terms of an AP is 2m<sup>2</sup> + 3m, then its second term is", ["9", "10", "12", "4"], "S<sub>1</sub> = 5 and S<sub>2</sub> = 8 + 6 = 14. a<sub>2</sub> = S<sub>2</sub> − S<sub>1</sub> = 9."),
    p(2023, "If p − 1, p + 1 and 2p + 3 are in AP, then p is", ["0", "−4", "4", "2"], "2(p + 1) = (p − 1) + (2p + 3) gives 2p + 2 = 3p + 2, so p = 0."),
    p(2024, "In an AP, a = 7, a<sub>n</sub> = 84 and S<sub>n</sub> = 2093/2. Then n is", ["23", "21", "22", "24"], "S<sub>n</sub> = n(a + l)/2 = n(91)/2 = 2093/2, so n = 2093 ÷ 91 = 23."),
    p(2026, `The common difference of the AP ${r(2)}, 2${r(2)}, 3${r(2)}, … is`, [`${r(2)}`, "1", "2", `2${r(2)}`], `d = 2${r(2)} − ${r(2)} = ${r(2)}.`),
    b("2025 (case study)", "In a charity run, a runner covers 300 m in the first round and 50 m more in each next round. The distance covered in the 8th round is", ["650 m", "700 m", "600 m", "750 m"], "a<sub>8</sub> = 300 + 7 × 50 = 650 m."),
    b("2025 (case study)", "In the same charity run (300 m in round 1, +50 m every round), the total distance in 10 rounds is", ["5250 m", "5000 m", "5500 m", "4750 m"], "S<sub>10</sub> = 10/2 × (2 × 300 + 9 × 50) = 5 × 1050 = 5250 m."),
    b("2023 (5 marks)", "In an AP, a<sub>11</sub> : a<sub>17</sub> = 3 : 4. Then a<sub>5</sub> : a<sub>21</sub> is", ["3 : 7", "3 : 4", "1 : 3", "5 : 21"], "(a + 10d)/(a + 16d) = 3/4 gives a = 8d. a<sub>5</sub> : a<sub>21</sub> = 12d : 28d = 3 : 7."),
    b("2023 (5 marks)", "250 logs are stacked with 22 in the bottom row, 21 in the next, 20 in the next and so on. The number of rows is", ["20", "25", "22", "18"], "n/2 [44 − (n − 1)] = 250 gives n<sup>2</sup> − 45n + 500 = 0, so n = 20 or 25. n = 25 would give a negative top row, so n = 20 (top row has 3 logs)."),
    b("2024 (5 marks)", "In an AP, a<sub>1</sub> + a<sub>8</sub> = 32 and a<sub>1</sub> × a<sub>8</sub> = 60, with a<sub>1</sub> &lt; a<sub>8</sub>. The sum of the first 20 terms is", ["800", "−160", "760", "840"], "a<sub>1</sub> and a<sub>8</sub> are 2 and 30, so a = 2 and 7d = 28, d = 4. S<sub>20</sub> = 10(4 + 76) = 800."),
    b("2024 (5 marks)", "An AP has 40 terms. The sum of its first 9 terms is 153 and the sum of its last 6 terms is 687. The sum of all 40 terms is", ["2540", "2450", "2640", "2340"], "a + 4d = 17 and 6a + 219d = 687 give d = 3, a = 5. S<sub>40</sub> = 20(10 + 39 × 3) = 2540."),
    m("The 11th term of the AP −3, −1/2, 2, … is", ["22", "28", "−38", "−48"], "d = 5/2. a<sub>11</sub> = −3 + 10 × 5/2 = 22."),
    m("Which term of the AP 3, 8, 13, 18, … is 78?", ["16th", "15th", "17th", "14th"], "3 + (n − 1)5 = 78 gives n − 1 = 15, n = 16."),
    m("The sum of the first 15 multiples of 8 is", ["960", "1200", "840", "1020"], "8(1 + 2 + … + 15) = 8 × 120 = 960."),
    m("The 30th term of the AP 10, 7, 4, … is", ["−77", "97", "−87", "77"], "a<sub>30</sub> = 10 + 29(−3) = −77."),
    m("How many two-digit numbers are divisible by 7?", ["13", "14", "12", "15"], "14, 21, …, 98: (98 − 14)/7 + 1 = 13."),
    m("If 2x, x + 10 and 3x + 2 are in AP, then x is", ["6", "4", "5", "8"], "2(x + 10) = 2x + 3x + 2 gives 20 − 2 = 3x, x = 6."),
    m("The sum of the first 10 terms of the AP 2, 7, 12, … is", ["245", "255", "235", "490"], "S<sub>10</sub> = 5(4 + 9 × 5) = 5 × 49 = 245."),
    m("The 10th term from the end of the AP 4, 9, 14, …, 254 is", ["209", "214", "204", "49"], "From the end: 254 − 9 × 5 = 209."),
    ar("If S<sub>n</sub> = 3n<sup>2</sup> + 5n for an AP, then its common difference is 6.", "The nth term of an AP is a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub>.", 0, "a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub> = 6n + 2, so d = 6. R is the method that gives A."),
    ar("−5, −5/2, 0, 5/2, … is an AP with common difference 5/2.", "In an AP the common difference must be positive.", 2, "A is true. R is false: d can be positive, negative or zero.")
  ]},
  { id: "c10m-ch6", ch: 6, title: "Triangles", questions: [
    p(2026, "If ΔABC ~ ΔDEF, 2AB = DE and BC = 8 cm, then EF is", ["16 cm", "4 cm", "8 cm", "12 cm"], "DE/AB = 2, so EF = 2 × BC = 16 cm."),
    p(2025, "In ΔABC and ΔDEF, ∠B = ∠E, ∠F = ∠C and AB = 3DE. Then the two triangles are", ["similar but not congruent", "congruent but not similar", "neither congruent nor similar", "congruent as well as similar"], "Two angles equal gives AA similarity. AB = 3DE, so they are not the same size."),
    b("2025 (2 marks)", "ΔABC ~ ΔPQR with AB = 6 cm, BC = 4 cm, AC = 8 cm and PR = 6 cm. Then PQ + QR is", ["7.5 cm", "10 cm", "9 cm", "12 cm"], "Ratio = PR/AC = 6/8 = 3/4. PQ = 4.5 cm, QR = 3 cm. Sum = 7.5 cm."),
    b("2026 (2 marks)", "In ΔABC, DE ∥ BC with AD = x, DB = x − 2, AE = x + 2 and EC = x − 1. Then x is", ["4", "2", "3", "5"], "By BPT, x/(x − 2) = (x + 2)/(x − 1). x<sup>2</sup> − x = x<sup>2</sup> − 4, so x = 4."),
    b("2026 (2 marks)", "ΔABC ~ ΔXYZ with AB = 4 cm, BC = 6 cm, AC = y, XY = x, YZ = 7.2 cm and XZ = 6 cm. Then x and y are", ["4.8 cm and 5 cm", "5 cm and 4.8 cm", "4.8 cm and 7.2 cm", "3.3 cm and 5 cm"], "Ratio BC/YZ = 6/7.2 = 5/6. 4/x = 5/6 gives x = 4.8; y/6 = 5/6 gives y = 5."),
    b("2023 (2 marks)", "In ΔABC, M is on BC with BM = 3 cm and MC = 5 cm. A line parallel to BC cuts AB at X, AM at Y and AC at Z. If AZ = 3 cm and ZC = 2 cm, then XY is", ["1.8 cm", "1.2 cm", "3 cm", "2.4 cm"], "AX/XB = AZ/ZC = 3/2, so AX/AB = 3/5. In ΔABM, XY ∥ BM, so XY = (3/5) × 3 = 9/5 = 1.8 cm."),
    b("2024 (2 marks)", "In quadrilateral ABCD, diagonal BD bisects both ∠B and ∠D. Then", ["AB = BC", "AB = CD", "AC = BD", "AD = BC"], "ΔABD and ΔCBD have ∠ABD = ∠CBD, ∠ADB = ∠CDB and common side BD, so they are congruent (ASA). Hence AB = BC."),
    b("2024 (5 marks)", "PA, QB and RC are each perpendicular to line AC, with B between A and C, PA = x, QB = y and RC = z. If P, Q and C are collinear and A, Q and R are collinear, then", ["1/x + 1/z = 1/y", "x + z = y", "1/x + 1/y = 1/z", "xz = y<sup>2</sup>"], "ΔCBQ ~ ΔCAP gives y/x = BC/AC; ΔABQ ~ ΔACR gives y/z = AB/AC. Adding: y/x + y/z = 1."),
    b("2023, 2024, 2026 (5 marks)", "The Basic Proportionality Theorem says that a line drawn parallel to one side of a triangle, cutting the other two sides at distinct points,", ["divides those two sides in the same ratio", "bisects those two sides", "is half of the third side", "makes the two sides equal"], "This theorem (Thales) was asked as a 5-mark proof in 2023, 2024 and 2026."),
    b("2025 (5 marks)", "In ΔABC, AD ⊥ BC and AD<sup>2</sup> = BD × DC. Then ∠BAC is", ["90°", "60°", "45°", "120°"], "AD/BD = DC/AD with ∠ADB = ∠ADC gives ΔADB ~ ΔCDA (SAS). So ∠BAD = ∠C and ∠BAC = ∠BAD + ∠DAC = ∠C + ∠DAC = 90°."),
    m("In ΔABC, DE ∥ BC. If AD = 2 cm, DB = 3 cm and AE = 4 cm, then EC is", ["6 cm", "8 cm", "4.5 cm", "1.5 cm"], "AD/DB = AE/EC gives 2/3 = 4/EC, EC = 6 cm."),
    m("If ΔABC ~ ΔDEF, ∠A = 47° and ∠E = 63°, then ∠C is", ["70°", "47°", "63°", "110°"], "∠B = ∠E = 63°. ∠C = 180° − 47° − 63° = 70°."),
    m("All ______ triangles are similar.", ["equilateral", "isosceles", "right-angled", "scalene"], "All equilateral triangles have angles 60°, 60°, 60°."),
    m("In ΔABC, DE ∥ BC with AD/DB = 3/5. If AC = 5.6 cm, then AE is", ["2.1 cm", "3.5 cm", "1.8 cm", "2.8 cm"], "AE/AC = 3/8, so AE = 5.6 × 3/8 = 2.1 cm."),
    m("A 6 m pole casts a 4 m shadow. At the same time a tower casts a 28 m shadow. The height of the tower is", ["42 m", "36 m", "18.7 m", "48 m"], "Similar triangles: h/28 = 6/4, h = 42 m."),
    m("ΔABC ~ ΔPQR and their perimeters are 30 cm and 20 cm. If AB = 9 cm, then PQ is", ["6 cm", "13.5 cm", "4.5 cm", "12 cm"], "Perimeters are in the ratio of sides: PQ = 9 × 20/30 = 6 cm."),
    m("ABCD is a trapezium with AB ∥ DC and AB = 2 CD. Its diagonals meet at O. Then OA : OC is", ["2 : 1", "1 : 2", "1 : 1", "4 : 1"], "ΔAOB ~ ΔCOD (AA), so OA/OC = AB/CD = 2."),
    m("If ΔABC ~ ΔQRP, then the angle equal to ∠A is", ["∠Q", "∠R", "∠P", "none of these"], "The order of letters gives the matching: A ↔ Q, B ↔ R, C ↔ P."),
    ar("Two similar triangles are always congruent.", "Two congruent triangles are always similar.", 3, "A is false: similar triangles can be of different sizes. R is true."),
    ar("A triangle with sides 3 cm, 4 cm, 5 cm is similar to a triangle with sides 6 cm, 8 cm, 10 cm.", "If the corresponding sides of two triangles are in the same ratio, the triangles are similar (SSS).", 0, "3/6 = 4/8 = 5/10, so by SSS similarity A is true, and R explains it.")
  ]},
  { id: "c10m-ch7", ch: 7, title: "Coordinate Geometry", questions: [
    p(2025, "The mid-point of the line segment joining P(−4, 5) and Q(4, 6) lies on", ["the y-axis", "the x-axis", "the origin", "neither axis"], "Mid-point = (0, 11/2). Its x-coordinate is 0."),
    p(2026, "The mid-point of the line segment joining (5, −4) and (6, 4) lies on", ["the x-axis", "the y-axis", "the origin", "the line y = x"], "Mid-point = (11/2, 0). Its y-coordinate is 0."),
    p(2023, "The ratio in which the x-axis divides the segment joining A(3, 6) and B(−12, −3) is", ["2 : 1", "1 : 2", "−2 : 1", "1 : −2"], "On the x-axis y = 0: (k(−3) + 6)/(k + 1) = 0, so k = 2. Ratio 2 : 1."),
    p(2023, `The distance between (0, 2${r(5)}) and (−2${r(5)}, 0) is`, [`2${r(10)}`, `4${r(10)}`, `2${r(20)}`, "0"], `${r("(20 + 20)")} = ${r(40)} = 2${r(10)}.`),
    p(2024, "AD is a median of ΔABC with A(5, −6), B(6, 4) and C(0, 0). The length AD is", [`${r(68)} units`, `2${r(15)} units`, `${r(101)} units`, "10 units"], `D = (3, 2). AD = ${r("(4 + 64)")} = ${r(68)}.`),
    p(2024, "If the distance between (3, −5) and (x, −5) is 15 units, then x is", ["−12 or 18", "12 or −18", "18 only", "−12 only"], "|x − 3| = 15, so x = 18 or −12."),
    p(2024, "The centre of a circle is (2, 0) and one end of a diameter is (6, 0). The other end is", ["(−2, 0)", "(4, 0)", "(0, 0)", "(−6, 0)"], "Centre is the mid-point: (6 + x)/2 = 2, x = −2."),
    b("2025 (2 marks)", "A circle with centre (2a, a − 7) passes through (11, −9) and has diameter 10√2 units. Then a is", ["3 or 5", "−3 or −5", "3 only", "5 or 7"], "Radius 5√2: (2a − 11)<sup>2</sup> + (a + 2)<sup>2</sup> = 50 gives a<sup>2</sup> − 8a + 15 = 0, a = 3 or 5."),
    b("2025 (3 marks)", "The y-axis divides the segment joining (5, −6) and (−1, −4) in the ratio", ["5 : 1", "1 : 5", "5 : 6", "6 : 1"], "x = (−k + 5)/(k + 1) = 0 gives k = 5. The point is (0, −13/3)."),
    b("2026 (3 marks)", "The x-axis divides the segment joining (−6, 5) and (−4, −1) at the point", ["(−13/3, 0)", "(−5, 0)", "(−26/3, 0)", "(13/3, 0)"], "y: (−k + 5) = 0 gives k = 5. x = (5(−4) + (−6))/6 = −26/6 = −13/3."),
    b("2024 (3 marks)", "The point (8/5, y) divides the segment joining (1, 2) and (2, 3). The ratio and y are", ["3 : 2 and 13/5", "2 : 3 and 12/5", "3 : 2 and 12/5", "2 : 3 and 13/5"], "(2k + 1)/(k + 1) = 8/5 gives k = 3/2, ratio 3 : 2. y = (3 × 3 + 2 × 2)/5 = 13/5."),
    b("2023 (3 marks)", "(−5, 3) and (5, 3) are two vertices of an equilateral triangle, and the origin lies inside it. The third vertex is", [`(0, 3 − 5${r(3)})`, `(0, 3 + 5${r(3)})`, `(5${r(3)}, 0)`, `(0, −5${r(3)})`], `Side = 10, height = 5${r(3)}. The third vertex is on x = 0, below y = 3 so that the origin is inside.`),
    m("The distance of the point (−6, 8) from the origin is", ["10", "14", "2", "√28"], "√(36 + 64) = 10."),
    m("The point on the x-axis that is equidistant from (2, −5) and (−2, 9) is", ["(−7, 0)", "(7, 0)", "(−2, 0)", "(0, −7)"], "(x − 2)<sup>2</sup> + 25 = (x + 2)<sup>2</sup> + 81 gives −8x = 56, x = −7."),
    m("The mid-point of the segment joining (2, 3) and (4, 7) is", ["(3, 5)", "(6, 10)", "(1, 2)", "(3, 4)"], "((2 + 4)/2, (3 + 7)/2) = (3, 5)."),
    m("If (a/3, 4) is the mid-point of the segment joining (−6, 5) and (−2, 3), then a is", ["−12", "−4", "12", "−6"], "Mid-point x = −4 = a/3, so a = −12."),
    m("The points A(−1, 0), B(3, 1), C(2, 2) and D(−2, 1) are the vertices of a", ["parallelogram", "square", "rectangle", "rhombus"], "Mid-points of AC and BD are both (1/2, 1), so the diagonals bisect each other. AB ≠ BC and AC ≠ BD, so it is only a parallelogram."),
    m("The distance between (a cos θ, 0) and (0, a sin θ) is", ["a", "a<sup>2</sup>", "2a", "a(cos θ + sin θ)"], "√(a<sup>2</sup>cos<sup>2</sup>θ + a<sup>2</sup>sin<sup>2</sup>θ) = √a<sup>2</sup> = a."),
    ar("The point P(0, 2) is the point where the line 3x + 2y = 4 meets the y-axis.", "The distance of P(0, 2) from the x-axis is 2 units.", 1, "Put x = 0: y = 2, so A is true. R is also true but does not explain A.", 2023),
    ar("The point (0, 4) lies on the y-axis.", "The x-coordinate of every point on the y-axis is zero.", 0, "Both are true and R is exactly why (0, 4) is on the y-axis.")
  ]},
  { id: "c10m-ch8", ch: 8, title: "Introduction to Trigonometry", questions: [
    p(2025, "If 7 + 4 sin θ = 9 and 0° &lt; θ &lt; 90°, then θ is", ["30°", "45°", "60°", "90°"], "4 sin θ = 2, sin θ = 1/2, θ = 30°."),
    p(2023, "If 2 tan A = 3, then (4 sin A + 3 cos A)/(4 sin A − 3 cos A) is", ["3", "7/√13", "1/3", "7/3"], "Divide by cos A: (4 tan A + 3)/(4 tan A − 3) = (6 + 3)/(6 − 3) = 3."),
    p(2024, "If sec θ − tan θ = m, then sec θ + tan θ is", ["1/m", "m", "1 − m", "m<sup>2</sup>"], "(sec θ − tan θ)(sec θ + tan θ) = sec<sup>2</sup>θ − tan<sup>2</sup>θ = 1."),
    p(2024, "If cos(α + β) = 0, then cos((α + β)/2) is", ["1/√2", "1/2", "0", "√2"], "α + β = 90°, so cos 45° = 1/√2."),
    p(2026, "If sin θ = a/b, then cos θ is", ["√(b<sup>2</sup> − a<sup>2</sup>)/b", "b/√(b<sup>2</sup> − a<sup>2</sup>)", "√(b<sup>2</sup> − a<sup>2</sup>)/a", "a/√(b<sup>2</sup> − a<sup>2</sup>)"], "Opposite = a, hypotenuse = b, adjacent = √(b<sup>2</sup> − a<sup>2</sup>)."),
    p(2026, "If cos A = 1/2, then sin<sup>2</sup>A + 2 cos<sup>2</sup>A is", ["5/4", "3/4", "1", "7/4"], "sin<sup>2</sup>A = 3/4, cos<sup>2</sup>A = 1/4. 3/4 + 2/4 = 5/4."),
    b("2023 (2 marks)", "If sin α = 1/√2 and cot β = √3, then cosec α + cosec β is", ["√2 + 2", "2√2", "√2 + 1", "2 + 1/√2"], "α = 45°, β = 30°. cosec 45° + cosec 30° = √2 + 2."),
    b("2024 (2 marks)", "The value of 2√2 cos 45° sin 30° + 2√3 cos 30° is", ["4", "3", "2 + √3", "5"], "2√2 × (1/√2) × (1/2) = 1 and 2√3 × (√3/2) = 3. Total 4."),
    b("2025 (2 marks)", "If x cos 60° + y cos 0° + sin 30° − cot 45° = 5, then", ["x + 2y = 11", "x + y = 11", "2x + y = 11", "x + 2y = 9"], "x/2 + y + 1/2 − 1 = 5. Multiply by 2: x + 2y − 1 = 10, so x + 2y = 11."),
    b("2025 (2 marks)", "The value of tan<sup>2</sup>60° / (sin<sup>2</sup>60° + cos<sup>2</sup>30°) is", ["2", "1", "3/2", "4"], "3 ÷ (3/4 + 3/4) = 3 ÷ 3/2 = 2."),
    b("2026 (2 marks)", "If tan θ = 24/7, then sin θ + cos θ is", ["31/25", "17/25", "24/25", "1"], "Hypotenuse = 25. sin θ = 24/25, cos θ = 7/25. Sum = 31/25."),
    b("2026 (2 marks)", "If cot θ = 7/8, then (1 + sin θ)(1 − sin θ) / [(1 + cos θ)(1 − cos θ)] is", ["49/64", "64/49", "7/8", "8/7"], "= cos<sup>2</sup>θ / sin<sup>2</sup>θ = cot<sup>2</sup>θ = 49/64."),
    b("2024, 2025 (3 marks)", "tan θ/(1 − cot θ) + cot θ/(1 − tan θ) is equal to", ["1 + sec θ cosec θ", "1 + tan θ cot θ", "sec θ + cosec θ", "sin θ cos θ"], "Write in tan θ and simplify: (tan<sup>2</sup>θ + tan θ + 1)/tan θ = 1 + tan θ + cot θ = 1 + sec θ cosec θ."),
    b("2026 (3 marks)", "tan A/(1 + sec A) − tan A/(1 − sec A) is equal to", ["2 cosec A", "2 sec A", "2 cot A", "2 sin A"], "Take the LCM: tan A[(1 − sec A) − (1 + sec A)]/(1 − sec<sup>2</sup>A) = (−2 tan A sec A)/(−tan<sup>2</sup>A) = 2 sec A/tan A = 2/sin A = 2 cosec A."),
    m("(1 + tan<sup>2</sup>A)/(1 + cot<sup>2</sup>A) is equal to", ["tan<sup>2</sup>A", "cot<sup>2</sup>A", "sec<sup>2</sup>A", "1"], "sec<sup>2</sup>A / cosec<sup>2</sup>A = sin<sup>2</sup>A/cos<sup>2</sup>A = tan<sup>2</sup>A."),
    m("9 sec<sup>2</sup>A − 9 tan<sup>2</sup>A is equal to", ["9", "1", "8", "0"], "9(sec<sup>2</sup>A − tan<sup>2</sup>A) = 9 × 1 = 9."),
    m("sin 30° cos 60° + cos 30° sin 60° is equal to", ["1", "0", "1/2", "√3/2"], "1/4 + 3/4 = 1."),
    m("(sec A + tan A)(1 − sin A) is equal to", ["cos A", "sin A", "sec A", "1"], "(1 + sin A)/cos A × (1 − sin A) = cos<sup>2</sup>A/cos A = cos A."),
    ar("sin θ = 4/3 is not possible for any acute angle θ.", "For an acute angle θ, 0 &lt; sin θ &lt; 1.", 0, "sin θ = opposite/hypotenuse and the hypotenuse is the longest side, so sin θ &lt; 1. R explains A."),
    ar("sin(A + B) = sin A + sin B for all angles A and B.", "For A = 60° and B = 30°, sin(A + B) = 1.", 3, "A is false: sin 60° + sin 30° = (√3 + 1)/2 ≠ 1 = sin 90°. R is true.")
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
