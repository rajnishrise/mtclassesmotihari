/* CLASS 10 SCIENCE — CBSE MCQ TEST SERIES (20 marks per chapter).
   Each test follows CBSE board Section A: Q1–18 MCQs + Q19–20 Assertion–Reason, 1 mark each.
   Questions are written in the style of CBSE previous-year board questions.
   Write the RIGHT option FIRST in o (a: 0). Options are shuffled the same way on every device,
   so answers stay fixed. Assertion–Reason questions use ar: 1 and keep the fixed CBSE order. */
(function () {
  const AR_OPTS = [
    "Both A and R are true, and R is the correct explanation of A.",
    "Both A and R are true, but R is not the correct explanation of A.",
    "A is true, but R is false.",
    "A is false, but R is true."
  ];
  const ar = (A, R, a, e) => ({ ar: 1, q: `<b>Assertion (A):</b> ${A}<br><b>Reason (R):</b> ${R}`, o: AR_OPTS, a, e });
  const m = (q, o, e) => ({ q, o, a: 0, e });

  const series = [
  { id: "c10s-ch1", ch: 1, title: "Chemical Reactions and Equations", questions: [
    m("The reaction Fe + CuSO<sub>4</sub> → FeSO<sub>4</sub> + Cu is an example of", ["Displacement reaction", "Combination reaction", "Decomposition reaction", "Double displacement reaction"], "The more reactive iron displaces copper from copper sulphate."),
    m("Which of the following is a balanced chemical equation?", ["3Fe + 4H<sub>2</sub>O → Fe<sub>3</sub>O<sub>4</sub> + 4H<sub>2</sub>", "Fe + H<sub>2</sub>O → Fe<sub>3</sub>O<sub>4</sub> + H<sub>2</sub>", "3Fe + H<sub>2</sub>O → Fe<sub>3</sub>O<sub>4</sub> + H<sub>2</sub>", "2Fe + 3H<sub>2</sub>O → Fe<sub>3</sub>O<sub>4</sub> + 3H<sub>2</sub>"], "Count atoms: 3 Fe, 8 H and 4 O on each side."),
    m("Silver chloride turns grey when kept in sunlight. This reaction is used in", ["Black and white photography", "Making antacids", "Galvanisation of iron", "Making plaster of Paris"], "2AgCl → 2Ag + Cl<sub>2</sub> in sunlight (photolytic decomposition). Silver salts are used in black and white photography."),
    m("On heating lead nitrate, brown fumes are given out. These fumes are of", ["Nitrogen dioxide (NO<sub>2</sub>)", "Oxygen (O<sub>2</sub>)", "Nitrous oxide (N<sub>2</sub>O)", "Lead oxide (PbO)"], "2Pb(NO<sub>3</sub>)<sub>2</sub> → 2PbO + 4NO<sub>2</sub> + O<sub>2</sub>. NO<sub>2</sub> is the brown gas."),
    m("Which statements about the reaction of quicklime with water are correct?<br>(i) It is a combination reaction. (ii) It is endothermic. (iii) Slaked lime is formed. (iv) Heat is given out.", ["(i), (iii) and (iv)", "(i) and (ii)", "(ii) and (iii)", "(iii) and (iv) only"], "CaO + H<sub>2</sub>O → Ca(OH)<sub>2</sub> + heat: a combination reaction that is exothermic and forms slaked lime."),
    m("In the electrolysis of water, the volumes of hydrogen and oxygen collected are in the ratio", ["2 : 1", "1 : 1", "1 : 2", "8 : 1"], "2H<sub>2</sub>O → 2H<sub>2</sub> + O<sub>2</sub>, so hydrogen is double the volume of oxygen."),
    m("When sodium sulphate solution is mixed with barium chloride solution, a white precipitate forms. The precipitate is", ["Barium sulphate", "Sodium chloride", "Barium chloride", "Sodium sulphate"], "Na<sub>2</sub>SO<sub>4</sub> + BaCl<sub>2</sub> → BaSO<sub>4</sub>↓ + 2NaCl. Insoluble BaSO<sub>4</sub> is the white precipitate (double displacement)."),
    m("In the reaction CuO + H<sub>2</sub> → Cu + H<sub>2</sub>O, the substance oxidised is", ["H<sub>2</sub>", "CuO", "Cu", "H<sub>2</sub>O"], "Hydrogen gains oxygen to become water, so H<sub>2</sub> is oxidised. CuO loses oxygen and is reduced."),
    m("In the reaction ZnO + C → Zn + CO, the reducing agent is", ["C", "ZnO", "Zn", "CO"], "Carbon takes oxygen away from ZnO. The substance that reduces another (and is itself oxidised) is the reducing agent."),
    m("Chips packets are flushed with nitrogen gas mainly to", ["Prevent the oil in chips from getting rancid", "Make the chips crispy", "Increase the weight of the packet", "Kill germs in the chips"], "Nitrogen keeps oxygen out, so fats and oils are not oxidised (rancidity)."),
    m("The chemical formula of rust is", ["Fe<sub>2</sub>O<sub>3</sub>·xH<sub>2</sub>O", "FeO", "Fe<sub>3</sub>O<sub>4</sub>", "FeSO<sub>4</sub>"], "Rust is hydrated iron(III) oxide, formed when iron reacts with oxygen and moisture."),
    m("Copper powder heated in a china dish in air turns black. The black substance is", ["Copper(II) oxide", "Copper sulphate", "Copper carbonate", "Copper(I) chloride"], "2Cu + O<sub>2</sub> → 2CuO. Copper(II) oxide is black."),
    m("Which of the following is an endothermic process?", ["Decomposition of calcium carbonate on heating", "Respiration", "Dilution of sulphuric acid", "Burning of natural gas"], "CaCO<sub>3</sub> → CaO + CO<sub>2</sub> needs heat to be supplied. The others give out heat."),
    m("An iron nail is kept in copper sulphate solution for 20 minutes. What is observed?", ["The nail gets a brown coating and the blue solution turns light green", "The nail turns black and the solution turns colourless", "The nail dissolves and the solution turns blue", "No change takes place"], "Iron displaces copper. Brown copper deposits on the nail and green FeSO<sub>4</sub> forms."),
    m("A magnesium ribbon is cleaned with sandpaper before burning it in air in order to", ["Remove the layer of magnesium oxide on its surface", "Make it shiny for better light", "Add more magnesium to it", "Remove moisture from it"], "Mg gets coated with MgO in air. This layer must be removed so that Mg burns readily."),
    m("In the equation x Pb(NO<sub>3</sub>)<sub>2</sub> → y PbO + z NO<sub>2</sub> + O<sub>2</sub>, the values of x, y and z are", ["2, 2, 4", "1, 1, 2", "2, 4, 2", "4, 2, 2"], "2Pb(NO<sub>3</sub>)<sub>2</sub> → 2PbO + 4NO<sub>2</sub> + O<sub>2</sub> balances Pb, N and O."),
    m("Zinc granules added to dilute hydrochloric acid give a gas that burns with a pop sound. The gas and the type of reaction are", ["Hydrogen; displacement", "Oxygen; combination", "Chlorine; decomposition", "Hydrogen; double displacement"], "Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>. Zinc displaces hydrogen from the acid."),
    m("Which of the following is a chemical change?", ["Burning of LPG", "Melting of ice", "Boiling of water", "Dissolving common salt in water"], "Burning forms new substances (CO<sub>2</sub> and water). The others only change the physical state or mix."),
    ar("A chemical equation should always be balanced.", "Mass can neither be created nor destroyed in a chemical reaction.", 0, "Balancing makes the number of each atom equal on both sides, which follows the law of conservation of mass."),
    ar("Painting an iron gate prevents it from rusting.", "Rusting of iron needs only oxygen and not moisture.", 2, "Paint keeps both air and moisture away. Rusting needs BOTH oxygen and water, so R is false.")
  ]},

  { id: "c10s-ch2", ch: 2, title: "Acids, Bases and Salts", questions: [
    m("A solution turns red litmus blue. Its pH is likely to be", ["10", "1", "4", "5"], "Bases turn red litmus blue and have pH more than 7."),
    m("The chemical formula of baking soda is", ["NaHCO<sub>3</sub>", "Na<sub>2</sub>CO<sub>3</sub>", "NaOH", "Na<sub>2</sub>CO<sub>3</sub>·10H<sub>2</sub>O"], "Baking soda is sodium hydrogencarbonate."),
    m("The chemical formula of plaster of Paris is", ["CaSO<sub>4</sub>·½H<sub>2</sub>O", "CaSO<sub>4</sub>·2H<sub>2</sub>O", "CaSO<sub>4</sub>", "CaCO<sub>3</sub>"], "Plaster of Paris is calcium sulphate hemihydrate. Gypsum is CaSO<sub>4</sub>·2H<sub>2</sub>O."),
    m("Bleaching powder is made by the action of chlorine on", ["Dry slaked lime", "Quicklime in water", "Limestone", "Sodium hydroxide solution"], "Ca(OH)<sub>2</sub> + Cl<sub>2</sub> → CaOCl<sub>2</sub> + H<sub>2</sub>O."),
    m("Tooth decay starts when the pH of the mouth falls below", ["5.5", "7.0", "8.5", "6.5"], "Tooth enamel (calcium hydroxyapatite) starts corroding below pH 5.5."),
    m("A person suffering from acidity is advised to take", ["Milk of magnesia", "Vinegar", "Lemon juice", "Dilute HCl"], "Milk of magnesia, Mg(OH)<sub>2</sub>, is a mild base that neutralises excess stomach acid."),
    m("A bee sting injects an acid that causes pain. The acid and a home remedy for it are", ["Methanoic acid; rubbing baking soda", "Citric acid; rubbing lemon", "Acetic acid; rubbing vinegar", "Tartaric acid; rubbing salt"], "Bee and ant stings contain methanoic (formic) acid; a mild base like baking soda neutralises it."),
    m("The number of molecules of water of crystallisation in washing soda is", ["10", "5", "2", "7"], "Washing soda is Na<sub>2</sub>CO<sub>3</sub>·10H<sub>2</sub>O."),
    m("Blue copper sulphate crystals turn white on heating because they", ["Lose their water of crystallisation", "Get oxidised", "Decompose into copper and sulphur", "Absorb moisture from the air"], "CuSO<sub>4</sub>·5H<sub>2</sub>O loses water on heating and forms white anhydrous CuSO<sub>4</sub>. Adding water brings back the blue colour."),
    m("Dilute HCl is added to marble chips. The gas evolved", ["Turns lime water milky", "Burns with a pop sound", "Has the smell of rotten eggs", "Bleaches moist litmus"], "CaCO<sub>3</sub> + 2HCl → CaCl<sub>2</sub> + H<sub>2</sub>O + CO<sub>2</sub>. CO<sub>2</sub> turns lime water milky."),
    m("While diluting a concentrated acid, one should", ["Add the acid to water slowly with constant stirring", "Add water to the acid quickly", "Add water to the acid slowly", "Heat the acid before adding water"], "Mixing is highly exothermic. Adding water to acid can make the mixture splash and break the glass."),
    m("Dry HCl gas does not change the colour of dry blue litmus paper because", ["H<sup>+</sup> ions are not formed without water", "HCl is a weak acid", "HCl is a base when dry", "Litmus does not react with any gas"], "Acids show acidic behaviour only when they give H<sup>+</sup> ions, which needs water."),
    m("Which of these is an olfactory indicator?", ["Clove oil", "Litmus", "Phenolphthalein", "Methyl orange"], "Olfactory indicators change smell in acids or bases: onion, vanilla essence and clove oil."),
    m("Which salt solution will have a pH less than 7?", ["NH<sub>4</sub>Cl", "NaCl", "Na<sub>2</sub>CO<sub>3</sub>", "CH<sub>3</sub>COONa"], "NH<sub>4</sub>Cl comes from a strong acid (HCl) and a weak base (NH<sub>4</sub>OH), so its solution is acidic."),
    m("The products of the chlor-alkali process are", ["NaOH, Cl<sub>2</sub> and H<sub>2</sub>", "NaCl, Cl<sub>2</sub> and O<sub>2</sub>", "NaOH, HCl and O<sub>2</sub>", "Na<sub>2</sub>CO<sub>3</sub>, Cl<sub>2</sub> and H<sub>2</sub>"], "Electrolysis of brine: 2NaCl + 2H<sub>2</sub>O → 2NaOH + Cl<sub>2</sub> + H<sub>2</sub>."),
    m("Solutions P, Q, R and S have pH 2, 6, 9 and 13. The correct increasing order of H<sup>+</sup> ion concentration is", ["S < R < Q < P", "P < Q < R < S", "Q < P < S < R", "R < S < P < Q"], "Lower pH means more H<sup>+</sup> ions. So pH 13 has the least and pH 2 the most."),
    m("Zinc reacts with sodium hydroxide solution on heating to give", ["Sodium zincate and hydrogen", "Zinc hydroxide and sodium", "Zinc oxide and water", "No reaction takes place"], "Zn + 2NaOH → Na<sub>2</sub>ZnO<sub>2</sub> + H<sub>2</sub>."),
    m("Rain water is called acid rain when its pH falls below", ["5.6", "7.0", "6.5", "8.0"], "Normal rain is slightly acidic (pH about 5.6) because of dissolved CO<sub>2</sub>. Lower pH means acid rain."),
    ar("Acetic acid is a weak acid.", "Acetic acid ionises only partially in water.", 0, "A weak acid gives fewer H<sup>+</sup> ions because it ionises only partly, so R explains A."),
    ar("A solution of HCl in water conducts electricity, but a glucose solution does not.", "Glucose contains hydrogen atoms.", 1, "Both are true, but conduction depends on ions. HCl gives H<sup>+</sup> ions in water; glucose does not, even though it has hydrogen. So R does not explain A.")
  ]},

  { id: "c10s-ch3", ch: 3, title: "Metals and Non-metals", questions: [
    m("Which non-metal is a liquid at room temperature?", ["Bromine", "Mercury", "Iodine", "Sulphur"], "Bromine is the liquid non-metal. Mercury is a liquid but it is a metal."),
    m("Which non-metal is a good conductor of electricity?", ["Graphite", "Sulphur", "Phosphorus", "Diamond"], "Graphite has free electrons between its layers, so it conducts electricity."),
    m("The most ductile metal is", ["Gold", "Iron", "Lead", "Sodium"], "1 g of gold can be drawn into a wire about 2 km long."),
    m("Sodium is stored in kerosene oil because it", ["Reacts vigorously with air and water", "Is very heavy", "Dissolves in water", "Is a liquid metal"], "Sodium catches fire when kept in the open, so it is kept under kerosene."),
    m("Which of these is an amphoteric oxide?", ["Al<sub>2</sub>O<sub>3</sub>", "Na<sub>2</sub>O", "CO<sub>2</sub>", "MgO"], "Aluminium oxide reacts with both acids and bases. ZnO is also amphoteric."),
    m("Which metal does NOT give hydrogen with dilute hydrochloric acid?", ["Copper", "Zinc", "Iron", "Magnesium"], "Copper is below hydrogen in the reactivity series, so it cannot displace hydrogen from acids."),
    m("The thermite reaction, Fe<sub>2</sub>O<sub>3</sub> + 2Al → 2Fe + Al<sub>2</sub>O<sub>3</sub>, is used for", ["Joining railway tracks", "Making steel utensils", "Electroplating", "Refining copper"], "The reaction is so exothermic that iron is produced in molten form, which welds cracked tracks."),
    m("Which property is generally shown by ionic compounds?", ["High melting point and conduction in molten state", "Low melting point", "Conduction in solid state", "Solubility in kerosene"], "Strong attraction between ions gives high melting points. Ions move freely only when molten or dissolved."),
    m("In the formation of MgCl<sub>2</sub>, a magnesium atom", ["Loses two electrons", "Gains two electrons", "Shares two electrons", "Loses one electron"], "Mg (2,8,2) gives one electron to each of two Cl atoms to form Mg<sup>2+</sup>."),
    m("Heating a sulphide ore strongly in excess of air is called", ["Roasting", "Calcination", "Smelting", "Refining"], "Roasting is for sulphide ores (excess air); calcination is for carbonate ores (limited air)."),
    m("Aqua regia is a freshly prepared mixture of concentrated HCl and concentrated HNO<sub>3</sub> in the ratio", ["3 : 1", "1 : 3", "1 : 1", "2 : 1"], "Aqua regia (3 HCl : 1 HNO<sub>3</sub>) can dissolve gold and platinum."),
    m("In electrolytic refining of copper, pure copper is deposited on the", ["Cathode", "Anode", "Bottom as anode mud", "Electrolyte surface"], "The impure metal is the anode; pure metal from the solution deposits on the thin pure strip, the cathode."),
    m("Galvanisation is the process of coating iron with", ["Zinc", "Tin", "Chromium", "Copper"], "A thin zinc layer protects iron from rusting even if the coating is scratched."),
    m("Solder, used for welding electrical wires, is an alloy of", ["Lead and tin", "Copper and zinc", "Copper and tin", "Iron and carbon"], "Solder has a low melting point. Brass is Cu + Zn and bronze is Cu + Sn."),
    m("Calcium starts floating when it reacts with water because", ["Bubbles of hydrogen stick to its surface", "It is lighter than water", "It melts in water", "Bubbles of oxygen stick to its surface"], "Ca + 2H<sub>2</sub>O → Ca(OH)<sub>2</sub> + H<sub>2</sub>. The hydrogen bubbles make the metal float."),
    m("Hydrogen gas is NOT given when most metals react with nitric acid because nitric acid", ["Is a strong oxidising agent", "Is a weak acid", "Is a base", "Does not contain hydrogen"], "HNO<sub>3</sub> oxidises the H<sub>2</sub> formed to water. Only Mg and Mn give H<sub>2</sub> with very dilute HNO<sub>3</sub>."),
    m("Metal X displaces copper from copper sulphate solution but cannot displace iron from iron sulphate solution. X could be", ["Lead", "Zinc", "Silver", "Magnesium"], "X lies between iron and copper in the reactivity series. Lead fits; zinc and magnesium would also displace iron, and silver would displace neither."),
    m("The oxide of a non-metal dissolves in water and turns blue litmus red. The oxide is", ["Acidic, like SO<sub>2</sub>", "Basic, like MgO", "Neutral, like CO", "Amphoteric, like ZnO"], "Non-metal oxides such as SO<sub>2</sub> and CO<sub>2</sub> form acids in water."),
    ar("Ionic compounds conduct electricity in the solid state.", "In the solid state, ions are held in fixed positions and cannot move.", 3, "Solid ionic compounds do NOT conduct, so A is false. R is true and is why they don't conduct."),
    ar("Copper vessels get a green coating when left in moist air.", "Copper reacts with moist carbon dioxide in air to form basic copper carbonate.", 0, "The green layer is basic copper carbonate, so R explains A.")
  ]},

  { id: "c10s-ch4", ch: 4, title: "Carbon and its Compounds", questions: [
    m("The type of bond between the two atoms in a nitrogen molecule is", ["Triple bond", "Single bond", "Double bond", "Ionic bond"], "Each N atom shares three electrons, so N≡N has a triple bond."),
    m("The number of covalent bonds in a molecule of propane (C<sub>3</sub>H<sub>8</sub>) is", ["10", "8", "11", "3"], "2 C–C bonds + 8 C–H bonds = 10."),
    m("Two successive members of a homologous series differ by", ["A CH<sub>2</sub> unit (14 u)", "A CH<sub>3</sub> unit (15 u)", "One carbon atom only (12 u)", "Two hydrogen atoms (2 u)"], "Each next member has one more –CH<sub>2</sub>– unit, so molecular mass rises by 14 u."),
    m("The functional group present in CH<sub>3</sub>COCH<sub>3</sub> is", ["Ketone", "Aldehyde", "Alcohol", "Carboxylic acid"], "The C=O group is between two carbon atoms, so it is a ketone (propanone)."),
    m("The number of structural isomers possible for butane (C<sub>4</sub>H<sub>10</sub>) is", ["2", "3", "1", "4"], "n-butane (straight chain) and iso-butane (branched)."),
    m("Ethanoic acid reacts with sodium hydrogencarbonate to give a gas that", ["Turns lime water milky", "Burns with a pop sound", "Supports burning", "Smells of rotten eggs"], "CH<sub>3</sub>COOH + NaHCO<sub>3</sub> → CH<sub>3</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub>."),
    m("Ethanol and ethanoic acid are warmed with a few drops of concentrated sulphuric acid. The product has", ["A sweet fruity smell", "A smell of vinegar", "A smell of rotten eggs", "No smell"], "Esterification forms ethyl ethanoate, an ester with a sweet smell."),
    m("An ester reacts with sodium hydroxide to give an alcohol and the sodium salt of an acid. This reaction is called", ["Saponification", "Esterification", "Hydrogenation", "Substitution"], "Saponification is used to make soap."),
    m("Vegetable oils are converted into vegetable ghee by adding hydrogen in the presence of", ["Nickel catalyst", "Concentrated H<sub>2</sub>SO<sub>4</sub>", "Alkaline KMnO<sub>4</sub>", "Sunlight"], "This is an addition (hydrogenation) reaction that uses a nickel or palladium catalyst."),
    m("A hydrocarbon burns with a yellow sooty flame. It is most likely", ["Unsaturated", "Saturated", "An alcohol", "Methane"], "Unsaturated hydrocarbons burn with a sooty flame; saturated ones give a clean blue flame."),
    m("In a soap micelle, the ionic ends of the soap molecules", ["Face the water outside", "Face the oil drop inside", "Are in the middle of the micelle", "Dissolve in the oil"], "The hydrophobic tails go into the oil and the ionic (hydrophilic) heads face the water."),
    m("When soap is used with hard water, it forms", ["Scum (insoluble precipitate)", "Lots of lather", "A clear solution", "An ester"], "Soap reacts with Ca<sup>2+</sup> and Mg<sup>2+</sup> salts in hard water to form scum. Detergents work in hard water."),
    m("When ethanol is heated with alkaline potassium permanganate, it changes to ethanoic acid. Here KMnO<sub>4</sub> acts as", ["An oxidising agent", "A reducing agent", "A catalyst", "A dehydrating agent"], "KMnO<sub>4</sub> adds oxygen to ethanol, so it is an oxidising agent."),
    m("The property of carbon to form long chains by bonding with other carbon atoms is called", ["Catenation", "Tetravalency", "Isomerism", "Allotropy"], "Catenation gives carbon its very large number of compounds."),
    m("The number of shared pairs of electrons in a molecule of carbon dioxide is", ["4", "2", "3", "6"], "O=C=O has two double bonds, each with 2 shared pairs."),
    m("The IUPAC name of CH<sub>3</sub>CH<sub>2</sub>CHO is", ["Propanal", "Propanone", "Propanol", "Propanoic acid"], "Three carbon atoms with a –CHO group at the end gives propanal."),
    m("Which of the following is an alkyne?", ["C<sub>3</sub>H<sub>4</sub>", "C<sub>3</sub>H<sub>6</sub>", "C<sub>3</sub>H<sub>8</sub>", "C<sub>4</sub>H<sub>10</sub>"], "Alkynes follow C<sub>n</sub>H<sub>2n−2</sub>. For n = 3, that is C<sub>3</sub>H<sub>4</sub>."),
    m("Sodium metal is dropped into ethanol. The products are", ["Sodium ethoxide and hydrogen", "Sodium ethanoate and water", "Ethene and water", "Sodium hydroxide and ethane"], "2Na + 2CH<sub>3</sub>CH<sub>2</sub>OH → 2CH<sub>3</sub>CH<sub>2</sub>ONa + H<sub>2</sub>."),
    ar("Carbon forms covalent compounds.", "Carbon cannot easily lose or gain four electrons to form ions.", 0, "Losing or gaining 4 electrons needs too much energy, so carbon shares electrons. R explains A."),
    ar("Detergents are better than soaps for washing clothes in hard water.", "Detergents are sodium salts of long-chain fatty acids made from oils.", 2, "A is true: detergents don't form scum. R is false: that describes soaps. Detergents are sulphonate or ammonium salts.")
  ]}
  ];

  // Seeded shuffle so the right answer is not always in the same place, and is the same on every device.
  function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296); }
  const tests = series.map((t) => ({
    id: t.id, cls: 10, subject: "Science", series: "c10sci", ch: t.ch, minutes: 25,
    title: `Ch ${t.ch} · ${t.title}`, note: "CBSE board pattern (Section A): Q1–18 MCQs and Q19–20 Assertion–Reason, 1 mark each. Total 20 marks.",
    questions: t.questions.map((q, i) => {
      if (q.ar) return q;
      const r = rng(t.id + ":" + i), idx = q.o.map((_, k) => k);
      for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      return { q: q.q, o: idx.map((k) => q.o[k]), a: idx.indexOf(q.a), e: q.e };
    })
  }));
  window.MT_TESTS = (window.MT_TESTS || []).concat(tests);
})();
