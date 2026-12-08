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
  ]},

  { id: "c10s-ch5", ch: 5, title: "Life Processes", questions: [
    m("The raw materials and conditions needed for photosynthesis are", ["Carbon dioxide, water, chlorophyll and sunlight", "Oxygen, water and sunlight only", "Glucose, oxygen and chlorophyll", "Carbon dioxide and oxygen only"], "6CO<sub>2</sub> + 12H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> + 6H<sub>2</sub>O, in the presence of chlorophyll and sunlight."),
    m("Stomata open and close because of changes in", ["The amount of water in the guard cells", "The amount of chlorophyll in the leaf", "The temperature of the leaf", "The amount of starch in the leaf"], "Guard cells swell when they take in water (stoma opens) and shrink when they lose water (stoma closes)."),
    m("Complete digestion of carbohydrates, proteins and fats takes place in the", ["Small intestine", "Stomach", "Mouth", "Large intestine"], "Pancreatic juice and intestinal juice finish digestion in the small intestine."),
    m("Bile juice helps in digestion by", ["Breaking large fat globules into small droplets", "Digesting proteins into amino acids", "Digesting starch into sugar", "Killing bacteria in food"], "Bile salts emulsify fats so that lipase can act on them. Bile is made in the liver."),
    m("Muscle cramps after heavy exercise are caused by the build-up of", ["Lactic acid", "Ethanol", "Carbon dioxide", "Pyruvic acid"], "When oxygen runs short, muscles break pyruvate into lactic acid (anaerobic respiration)."),
    m("Pyruvate is broken down into carbon dioxide, water and energy in the", ["Mitochondria", "Cytoplasm", "Nucleus", "Chloroplast"], "Glucose → pyruvate happens in the cytoplasm; aerobic breakdown of pyruvate happens in mitochondria."),
    m("Blood vessels that carry blood away from the heart to the organs are called", ["Arteries", "Veins", "Capillaries", "Lymph vessels"], "Arteries carry blood away from the heart; veins bring it back."),
    m("Mammals and birds need a four-chambered heart because", ["It keeps oxygenated and deoxygenated blood separate for high energy needs", "They live on land", "They have a large body size", "It pumps blood more slowly"], "Separation gives a very efficient supply of oxygen, needed to keep body temperature constant."),
    m("In plants, food made in the leaves is transported to other parts by", ["Phloem", "Xylem", "Stomata", "Root hairs"], "Translocation of food happens through phloem. Xylem carries water and minerals."),
    m("The structural and functional unit of the human kidney is the", ["Nephron", "Neuron", "Ureter", "Alveolus"], "Each kidney has many nephrons that filter blood and form urine."),
    m("Valves are present in the heart to", ["Prevent blood from flowing backwards", "Make blood flow faster", "Mix oxygenated and deoxygenated blood", "Store blood"], "Valves allow blood to flow in only one direction when the chambers contract."),
    m("The blood cells that help in clotting of blood at a cut are", ["Platelets", "Red blood cells", "White blood cells", "Plasma proteins only"], "Platelets plug leaks in blood vessels by forming clots."),
    m("Haemoglobin in red blood cells has a high affinity for", ["Oxygen", "Nitrogen", "Glucose", "Urea"], "Haemoglobin is the respiratory pigment that carries oxygen from lungs to tissues."),
    m("The trachea has rings of cartilage so that", ["The air passage does not collapse", "Food does not enter it", "Air is warmed", "Dust is trapped"], "The rings keep the windpipe open even when there is little air in it."),
    m("Trypsin, which digests proteins, is secreted by the", ["Pancreas", "Stomach", "Liver", "Salivary glands"], "Pancreatic juice contains trypsin for proteins and lipase for fats."),
    m("A destarched leaf, partly covered with black paper, is kept in sunlight and then tested with iodine. The covered part", ["Does not turn blue-black, showing light is needed for photosynthesis", "Turns blue-black, showing light is not needed", "Turns green", "Turns red"], "No light reached the covered part, so no starch was made there."),
    m("The heart of a fish has", ["Two chambers", "Three chambers", "Four chambers", "One chamber"], "Fish have a two-chambered heart; blood passes through the heart only once in each cycle."),
    m("Transpiration in plants helps in", ["Upward movement of water and cooling of the plant", "Making food", "Breaking down glucose", "Storing water in roots"], "Loss of water from leaves creates a suction pull for water and also cools the plant."),
    ar("Aquatic animals breathe much faster than terrestrial animals.", "The amount of oxygen dissolved in water is much lower than the amount of oxygen in air.", 0, "Since water has little dissolved oxygen, aquatic animals must breathe faster. R explains A."),
    ar("Arteries have thick, elastic walls.", "Arteries collect blood from different organs and bring it back to the heart.", 2, "A is true because arteries carry blood at high pressure. R is false: veins bring blood back to the heart.")
  ]},

  { id: "c10s-ch6", ch: 6, title: "Control and Coordination", questions: [
    m("The gap between two neurons is called", ["Synapse", "Dendrite", "Axon", "Impulse"], "At the synapse, chemicals carry the signal from one neuron to the next."),
    m("The part of the brain that maintains posture and balance of the body is the", ["Cerebellum", "Cerebrum", "Medulla", "Hypothalamus"], "The cerebellum, in the hind-brain, controls posture, balance and precise voluntary movements."),
    m("Involuntary actions such as blood pressure, salivation and vomiting are controlled by the", ["Medulla", "Cerebrum", "Cerebellum", "Pons"], "The medulla in the hind-brain controls these involuntary actions."),
    m("The correct path of a reflex arc is", ["Receptor → sensory neuron → spinal cord → motor neuron → effector", "Receptor → motor neuron → spinal cord → sensory neuron → effector", "Effector → sensory neuron → brain → motor neuron → receptor", "Receptor → spinal cord → sensory neuron → effector"], "The signal goes in through the sensory neuron, is relayed in the spinal cord, and comes out through the motor neuron to the muscle."),
    m("The plant hormone that promotes cell division is", ["Cytokinin", "Abscisic acid", "Auxin", "Ethylene"], "Cytokinins are found in large amounts where cells divide quickly, such as fruits and seeds."),
    m("The plant hormone that inhibits growth and causes wilting of leaves is", ["Abscisic acid", "Gibberellin", "Auxin", "Cytokinin"], "Abscisic acid is a growth inhibitor."),
    m("A shoot bends towards light because auxin", ["Collects on the shaded side and makes those cells grow longer", "Collects on the lit side and makes those cells grow longer", "Is destroyed by light on both sides", "Moves into the roots"], "Auxin diffuses to the shady side; faster growth there bends the shoot towards light (phototropism)."),
    m("The leaves of the touch-me-not plant fold up when touched. This movement is due to", ["Change in the amount of water in its cells", "Growth of new cells", "The action of auxin", "Gravity"], "It is not a growth movement. Cells quickly change shape by losing water."),
    m("Iodised salt is advised because iodine is needed to make", ["Thyroxin", "Insulin", "Adrenaline", "Growth hormone"], "Thyroid gland needs iodine to make thyroxin. Iodine deficiency can cause goitre."),
    m("Diabetes is caused by the low secretion of", ["Insulin from the pancreas", "Thyroxin from the thyroid", "Adrenaline from the adrenal gland", "Growth hormone from the pituitary"], "Insulin controls blood sugar. Too little insulin raises blood sugar."),
    m("The hormone that prepares the body for an emergency (fight or flight) is", ["Adrenaline", "Insulin", "Thyroxin", "Oestrogen"], "Adrenaline from the adrenal glands raises heart rate and sends more blood to muscles."),
    m("Dwarfism results from the deficiency of", ["Growth hormone", "Thyroxin", "Insulin", "Testosterone"], "Growth hormone from the pituitary controls growth; too little in childhood causes dwarfism."),
    m("The growth of a pollen tube towards the ovule is an example of", ["Chemotropism", "Phototropism", "Geotropism", "Hydrotropism"], "The pollen tube grows in response to chemicals released from the ovule."),
    m("Roots grow downwards into the soil. This is", ["Positive geotropism", "Negative geotropism", "Positive phototropism", "Chemotropism"], "Roots grow towards the pull of gravity, so they show positive geotropism."),
    m("Within a neuron, information travels as an electrical impulse in the order", ["Dendrite → cell body → axon → nerve ending", "Axon → cell body → dendrite → nerve ending", "Cell body → dendrite → axon → nerve ending", "Nerve ending → axon → cell body → dendrite"], "Dendrites pick up the signal, it passes through the cell body and along the axon to its end."),
    m("The brain is protected by", ["A bony box (cranium) and fluid-filled membranes", "The vertebral column only", "Muscles of the head only", "A layer of fat only"], "The skull and the cerebrospinal fluid in its membranes absorb shocks."),
    m("Which gland is called the master gland because it controls many other glands?", ["Pituitary", "Thyroid", "Pancreas", "Adrenal"], "The pituitary releases hormones that regulate several other endocrine glands."),
    m("Changes at puberty in boys, such as a deeper voice, are caused by", ["Testosterone", "Oestrogen", "Insulin", "Thyroxin"], "Testosterone is made by the testes."),
    ar("The timing and amount of hormone release are controlled by feedback mechanisms.", "When blood sugar rises, cells of the pancreas detect it and secrete more insulin.", 0, "The insulin example is a feedback mechanism, so R correctly explains A."),
    ar("The tendrils of a pea plant coil around a support.", "The part of the tendril in contact with the support grows faster than the part away from it.", 2, "A is true. But the part in contact grows SLOWER than the part away from it, which makes the tendril curl. So R is false.")
  ]},

  { id: "c10s-ch7", ch: 7, title: "How do Organisms Reproduce?", questions: [
    m("Amoeba reproduces by", ["Binary fission", "Budding", "Spore formation", "Fragmentation"], "The single cell splits into two equal halves."),
    m("The malaria parasite Plasmodium reproduces by", ["Multiple fission", "Binary fission", "Budding", "Regeneration"], "Plasmodium divides into many daughter cells at the same time."),
    m("Hydra reproduces asexually by", ["Budding", "Spore formation", "Multiple fission", "Fragmentation"], "A bud grows from repeated cell division at one site, then detaches as a new Hydra."),
    m("An organism that can grow a whole body from a small cut piece is", ["Planaria", "Amoeba", "Yeast", "Rhizopus"], "Planaria shows regeneration using specialised cells."),
    m("Rhizopus (bread mould) reproduces by", ["Spore formation", "Budding", "Binary fission", "Fragmentation"], "Sporangia produce spores that grow into new mould when they land on moist food."),
    m("New plants grow from buds on the leaf margins of", ["Bryophyllum", "Rose", "Mango", "Wheat"], "Bryophyllum shows vegetative propagation through leaves."),
    m("Spirogyra reproduces by", ["Fragmentation", "Budding", "Multiple fission", "Spore formation"], "The filament breaks into pieces and each piece grows into a new filament."),
    m("In human females, fertilisation takes place in the", ["Fallopian tube (oviduct)", "Uterus", "Ovary", "Vagina"], "The sperm meets the egg in the oviduct."),
    m("The fertilised egg (embryo) gets implanted in the", ["Wall of the uterus", "Ovary", "Fallopian tube", "Cervix"], "The embryo attaches to the thick, blood-rich lining of the uterus."),
    m("The placenta is a special tissue that", ["Provides nutrition and oxygen to the embryo from the mother's blood", "Produces eggs", "Produces sperms", "Stores urine"], "It also removes wastes from the embryo into the mother's blood."),
    m("The testes are located outside the abdominal cavity because", ["Sperm formation needs a lower temperature than body temperature", "There is no space inside the abdomen", "They make testosterone", "They need more blood supply"], "The scrotum keeps the testes about 2–3 °C cooler, which sperm production needs."),
    m("After fertilisation in a flower, the ovary develops into", ["Fruit", "Seed", "Embryo", "Petal"], "The ovule becomes the seed and the ovary becomes the fruit."),
    m("Pollen grains are produced in the", ["Anther", "Stigma", "Ovary", "Style"], "The anther is part of the stamen, the male reproductive part."),
    m("Which method of contraception also protects against sexually transmitted diseases?", ["Condom", "Oral pills", "Copper-T", "Surgical method"], "A mechanical barrier stops the exchange of body fluids, so it also prevents STDs."),
    m("Which of the following is a sexually transmitted disease caused by a virus?", ["HIV-AIDS", "Gonorrhoea", "Syphilis", "Malaria"], "Gonorrhoea and syphilis are bacterial; HIV-AIDS and warts are viral."),
    m("Vasectomy blocks the", ["Vas deferens", "Fallopian tube", "Ureter", "Urethra"], "Blocking the vas deferens stops sperm transfer."),
    m("Small changes in DNA copying during reproduction are important because they", ["Create variations that help species survive changing environments", "Always produce identical copies", "Make the organism die", "Stop reproduction"], "Variation helps some individuals survive when the environment changes."),
    m("Which of the following plants has unisexual flowers?", ["Papaya", "Hibiscus", "Mustard", "Pea"], "Papaya and watermelon flowers have either stamens or a pistil. Hibiscus and mustard flowers have both."),
    ar("Variation is useful for the survival of a species.", "Variations help some individuals survive when the environment changes.", 0, "Without variation, a change such as heat or disease could wipe out the whole species. R explains A."),
    ar("Planaria reproduces by multiple fission.", "Planaria can grow into a complete organism from a small cut piece of its body.", 3, "Planaria reproduces by regeneration, not multiple fission, so A is false. R is true.")
  ]},

  { id: "c10s-ch8", ch: 8, title: "Heredity", questions: [
    m("Mendel crossed pure tall pea plants (TT) with pure dwarf pea plants (tt). The F<sub>1</sub> plants were", ["All tall", "All dwarf", "Half tall and half dwarf", "Of medium height"], "All F<sub>1</sub> plants are Tt, and tall is dominant."),
    m("In a monohybrid cross, the phenotypic ratio in the F<sub>2</sub> generation is", ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], "Tt × Tt gives 3 tall : 1 dwarf."),
    m("In a monohybrid cross, the genotypic ratio in the F<sub>2</sub> generation is", ["1 : 2 : 1", "3 : 1", "1 : 1", "2 : 1 : 1"], "Tt × Tt gives TT : Tt : tt = 1 : 2 : 1."),
    m("In Mendel's dihybrid cross, the F<sub>2</sub> phenotypic ratio is", ["9 : 3 : 3 : 1", "3 : 1", "1 : 2 : 1", "1 : 1 : 1 : 1"], "Round yellow : round green : wrinkled yellow : wrinkled green = 9 : 3 : 3 : 1."),
    m("The sex of a child in humans is decided by", ["Whether the sperm carries an X or a Y chromosome", "The mother's chromosomes", "The temperature at which the baby grows", "The food the mother eats"], "All eggs carry X. A sperm with Y gives a boy; a sperm with X gives a girl."),
    m("Human body cells have", ["23 pairs of chromosomes, one pair being sex chromosomes", "46 pairs of chromosomes", "22 pairs of chromosomes", "23 chromosomes only"], "There are 22 pairs of autosomes and 1 pair of sex chromosomes."),
    m("A gene is a", ["Section of DNA that provides information for one protein", "Type of cell", "Whole chromosome", "Kind of hormone"], "Genes are segments of DNA that control characteristics through proteins."),
    m("The trait that is expressed in the F<sub>1</sub> generation is called", ["Dominant", "Recessive", "Acquired", "Variation"], "The dominant trait shows even when only one copy of its gene is present."),
    m("A plant with the genotype Tt is", ["Heterozygous tall", "Homozygous tall", "Homozygous dwarf", "Heterozygous dwarf"], "Two different alleles (T and t) make it heterozygous; T is dominant, so it is tall."),
    m("The number of chromosomes stays the same from parents to offspring because", ["Gametes carry only half the number of chromosomes", "Only one parent gives chromosomes", "Chromosomes are lost after birth", "The zygote divides into two"], "Each gamete has one set; when they fuse, the full number is restored."),
    m("The probability that a newborn baby is a boy is", ["50%", "25%", "75%", "100%"], "Half of the sperms carry X and half carry Y."),
    m("A cross between Tt and tt pea plants gives tall and dwarf plants in the ratio", ["1 : 1", "3 : 1", "1 : 2 : 1", "All tall"], "Tt × tt → Tt and tt in equal numbers."),
    m("The sex chromosomes of a human male are", ["XY", "XX", "YY", "XO"], "Women have XX; men have one X and one Y."),
    m("In some reptiles, the sex of the young one is decided by", ["The temperature at which the eggs are kept", "X and Y chromosomes", "The food the young one eats", "The size of the egg"], "In turtles and some lizards, incubation temperature decides sex."),
    m("Which of the following is a pair of contrasting traits studied by Mendel in pea?", ["Round and wrinkled seeds", "Tall and green plants", "Yellow seeds and white flowers", "Round seeds and violet flowers"], "Contrasting traits are two forms of the same character, like round vs wrinkled seed shape."),
    m("A pea plant with genotype TtRr is self-pollinated. The fraction of offspring that are dwarf with wrinkled seeds is", ["1/16", "3/16", "9/16", "1/4"], "Dwarf and wrinkled is ttrr: 1/4 × 1/4 = 1/16."),
    m("In the F<sub>2</sub> generation of a monohybrid cross, 400 plants were obtained. The expected number of dwarf plants is", ["100", "300", "200", "400"], "Dwarf plants are 1/4 of the F<sub>2</sub>: 1/4 × 400 = 100."),
    m("Genes control characteristics such as plant height by", ["Making proteins such as enzymes that control hormone production", "Changing the soil", "Directly making the stem longer", "Absorbing sunlight"], "A gene for an efficient enzyme makes more growth hormone, so the plant grows taller."),
    ar("The height of a pea plant depends on the amount of a plant hormone.", "The amount of the hormone depends on how efficiently an enzyme, coded by a gene, makes it.", 0, "An efficient enzyme makes more hormone, giving a tall plant. R explains A."),
    ar("In humans, the sex of the baby is determined by the mother.", "Women have a perfect pair of sex chromosomes (XX).", 3, "The mother always gives an X, so it is the father's sperm (X or Y) that decides the sex. A is false; R is true.")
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
