import type { MCQ, Paper } from "../../types";

export const chemicalReactionsExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "chemical-reactions-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "chemical-reactions-mcq-p5-q1",
        question:
          "Priya stirs two spoonfuls of table salt into warm water until the grains disappear, then gently evaporates all the water in a dish to recover dry white crystals. Why does recovering the salt prove that dissolving was a physical change?",
        options: [
          "Boiling water always reverses chemical reactions back into their original reactants",
          "The salt split into two simpler elements before recombining as the dish cooled",
          "No new substance was produced — the original salt was simply separated back out unchanged",
          "Warming the water stopped any colour change or gas bubbles from forming",
        ],
        answerIndex: 2,
        hint: "Focus on whether any brand-new substance formed when the crystals vanished into the water.",
        explanation:
          "Dissolving is a physical change because the salt and water stay the same substances, just mixed together, so evaporating the water returns the unchanged salt. A common student trap is thinking that a solid 'disappearing' in liquid means a chemical reaction has destroyed it.",
        guideRef: "physical-vs-chemical",
      },
      {
        id: "chemical-reactions-mcq-p5-q2",
        question:
          "During a science demo, Omar adds three drops of blue food colouring to a beaker of cold tap water and watches the entire liquid turn dark blue. Why is this colour change NOT evidence of a chemical reaction?",
        options: [
          "No new substance has been made; the coloured dye particles simply spread through the water",
          "Colour changes only count as signs of a reaction when the mixture is heated first",
          "Cold tap water is too unreactive to take part in any chemical change with liquids",
          "A genuine chemical reaction must always produce gas bubbles alongside a colour change",
        ],
        answerIndex: 0,
        hint: "Ask yourself the golden test for every reaction sign: was a new substance produced?",
        explanation:
          "Adding food dye spreads existing coloured particles through the water without making any new substance, so it is a physical change. A classic exam trap is treating every colour change as automatic proof of a chemical reaction without checking whether a new substance formed.",
        guideRef: "signs-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p5-q3",
        question:
          "A student records magnesium burning in air as the word equation: 'magnesium + oxygen = magnesium oxide'. What mistake needs to be corrected?",
        options: [
          "Oxygen should always be written before the metal on the left-hand side",
          "Word equations must include big balancing coefficients in front of every name",
          "Magnesium oxide is a starting substance, so it belongs on the left-hand side",
          "An arrow (→) must replace the equals sign (=), because reactants turn into new products",
        ],
        answerIndex: 3,
        hint: "Check the symbol joining the starting materials to the finished substance.",
        explanation:
          "Chemical equations always use an arrow (→) meaning 'turns into', never an equals sign (=), because reactants transform into different substances. Students often carry the equals sign over from maths lessons, losing marks on otherwise accurate word equations.",
        guideRef: "reactants-products-equations",
      },
      {
        id: "chemical-reactions-mcq-p5-q4",
        question:
          "Nadia heats 25.0 g of green copper carbonate powder in an open evaporating basin until it completely breaks down into black copper oxide. After cooling, the black solid remaining in the basin weighs 16.1 g. According to the law of conservation of mass, what mass of carbon dioxide gas escaped?",
        options: [
          "41.1 g, found by adding the starting solid mass and the leftover solid mass",
          "8.9 g, because the copper oxide and escaped carbon dioxide must total 25.0 g",
          "0.0 g, because gases do not have mass once they float away into the air",
          "16.1 g, because the gas always matches the mass of the solid left behind",
        ],
        answerIndex: 1,
        hint: "Total mass of products must equal the 25.0 g of reactant you started with.",
        explanation:
          "By the law of conservation of mass, mass of copper oxide + mass of carbon dioxide = 25.0 g, so the escaped carbon dioxide weighs 25.0 g − 16.1 g = 8.9 g. Common student traps are adding the two readings to get 41.1 g, or wrongly claiming gases are weightless and mass was destroyed.",
        guideRef: "conservation-of-mass",
      },
      {
        id: "chemical-reactions-mcq-p5-q5",
        question:
          "In a balanced symbol equation, a chemist writes '4H₂O'. What does this combination of big number and small subscript tell you?",
        options: [
          "There are 4 water molecules containing 8 hydrogen atoms and 4 oxygen atoms altogether",
          "There are 4 water molecules containing 6 hydrogen atoms and 4 oxygen atoms altogether",
          "There are 4 water molecules containing 8 hydrogen atoms and 1 oxygen atom altogether",
          "There is 1 giant molecule containing 4 hydrogen atoms joined to 2 oxygen atoms",
        ],
        answerIndex: 0,
        hint: "Remember that a big coefficient multiplies every atom in the formula it sits in front of.",
        explanation:
          "Each H₂O molecule has 2 hydrogen atoms and 1 oxygen atom, and the coefficient 4 multiplies the whole formula: 4 × 2 = 8 hydrogen atoms and 4 × 1 = 4 oxygen atoms. Students often fall into the trap of adding 4 + 2 to get 6 hydrogen atoms, or forgetting to multiply the oxygen atom by 4.",
        guideRef: "balancing-equations",
      },
      {
        id: "chemical-reactions-mcq-p5-q6",
        question:
          "To extract iron metal from its ore, iron oxide is heated with carbon: 'iron oxide + carbon → iron + carbon dioxide'. Which statement correctly identifies the oxidation and reduction happening here?",
        options: [
          "Iron oxide is oxidised by gaining carbon, while carbon breaks down by decomposition",
          "Both iron oxide and carbon are reduced because oxygen disappears during heating",
          "Iron oxide is reduced because it loses oxygen, while carbon is oxidised because it gains oxygen",
          "Carbon is reduced to carbon dioxide, while iron oxide undergoes neutralisation",
        ],
        answerIndex: 2,
        hint: "Track which substance loses oxygen and which substance gains oxygen during the reaction.",
        explanation:
          "Oxidation is the gain of oxygen and reduction is the loss of oxygen — they occur as a matched pair. Here iron oxide loses oxygen (reduced to iron) while carbon gains oxygen (oxidised to carbon dioxide). A frequent trap is swapping the definitions or thinking only one of the two processes occurs.",
        guideRef: "types-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p5-q7",
        question:
          "When a footballer squeezes an instant sports cold pack, a salt dissolves in water inside the pouch and its temperature drops from 21 °C to 6 °C. Which statement accurately describes the energy transfer?",
        options: [
          "Heat energy flows out of the chemicals into the skin, making the pack feel cooler",
          "Heat energy is taken in from the surroundings into the mixture, making the surroundings colder",
          "Heat energy is destroyed inside the pouch until all of the salt has dissolved",
          "Coldness is created as a new chemical product that spreads outward through the plastic",
        ],
        answerIndex: 1,
        hint: "Think about which way heat moves during an endothermic change — into the reaction or out of it?",
        explanation:
          "Sports cold packs use an endothermic change that takes in heat energy from the surroundings (such as the pouch and skin), causing the surroundings to cool down. A common misconception is believing cold packs 'destroy heat' or 'give out cold' rather than absorbing thermal energy.",
        guideRef: "exothermic-endothermic",
      },
      {
        id: "chemical-reactions-mcq-p5-q8",
        question:
          "While using a Bunsen burner, Tariq turns the collar to close the air hole completely. Straight away, the roaring blue flame turns into a flickering, smoky yellow flame. What caused this change?",
        options: [
          "Closing the air hole pulled extra oxygen into the burner, driving complete combustion",
          "Closing the air hole cut off the methane gas supply entering the burner chimney",
          "Closing the air hole switched combustion into an endothermic reaction producing yellow light",
          "Closing the air hole limited the oxygen supply, causing incomplete combustion with soot particles",
        ],
        answerIndex: 3,
        hint: "Compare how much oxygen can mix with the fuel when the air hole is closed versus open.",
        explanation:
          "Closing the air hole restricts the oxygen mixing with the fuel gas, causing incomplete combustion, which releases less energy and forms carbon monoxide plus glowing carbon soot particles that make a smoky yellow flame. Students often mix up which flame has plenty of oxygen or wrongly think a bright yellow flame is hotter than a blue one.",
        guideRef: "combustion-of-fuels",
      },
      {
        id: "chemical-reactions-mcq-p5-q9",
        question:
          "A student adds 5 g of crushed marble powder to dilute acid in Flask X, and adds a single 5 g lump of marble to an identical volume and concentration of acid in Flask Y at the same temperature. How do the two reactions compare?",
        options: [
          "Flask X fizzes faster and produces twice the total volume of gas by the end",
          "Flask Y fizzes faster because a single heavy lump sinks deeper into the acid",
          "Flask X fizzes faster due to its larger surface area, but both make the same total gas",
          "Both flasks fizz at the exact same speed because both start with 5 g of marble",
        ],
        answerIndex: 2,
        hint: "Compare how many marble particles are exposed to acid at once, and compare the starting masses.",
        explanation:
          "Crushing the 5 g marble lump into powder greatly increases its surface area, so acid particles collide with marble more frequently and Flask X reacts faster; however, because both flasks contain the same 5 g mass of marble, the final amount of gas produced is identical. A very common trap is assuming a faster reaction also makes more total product.",
        guideRef: "rate-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p5-q10",
        question:
          "When you chew a plain piece of bread for a minute, it starts tasting slightly sweet because amylase in your saliva speeds up the breakdown of starch. How is amylase classified in chemistry?",
        options: [
          "An enzyme — a biological catalyst protein that speeds up body reactions without being used up",
          "A starting reactant that is permanently consumed each time a starch molecule breaks down",
          "A metal catalyst similar to the platinum coated inside a car's exhaust converter",
          "An acid that raises the temperature in your mouth so particles collide much harder",
        ],
        answerIndex: 0,
        hint: "Recall the special name for proteins that act as catalysts inside living organisms.",
        explanation:
          "Amylase is an enzyme — a biological catalyst protein that speeds up reactions inside living things (such as breaking down starch in saliva) without being consumed. Students often mistakenly think enzymes are reactants that get used up during digestion, or assume they work by heating food up.",
        guideRef: "catalysts-examples",
      },
      {
        id: "chemical-reactions-mcq-p5-q11",
        question:
          "A classmate claims: 'If a change is hard to undo, it must be a chemical reaction.' Which example best shows why using reversibility alone can mislead you?",
        options: [
          "Freezing liquid water into solid ice cubes, which creates a brand-new compound",
          "Burning a wooden matchstick, which easily turns back into wood once it cools",
          "Dissolving sugar crystals in warm tea, which permanently destroys the sugar",
          "Shattering a glass bottle into tiny splinters, which is hard to reverse yet makes no new substance",
        ],
        answerIndex: 3,
        hint: "Look for a change that is difficult to put back together even though the material itself is unchanged.",
        explanation:
          "Shattering glass is very hard to undo, yet the splinters are still glass — no new substance with new properties has formed, so it is a physical change. A common student trap is relying solely on 'can I reverse it?' instead of testing whether a new substance was produced.",
        guideRef: "physical-vs-chemical",
      },
      {
        id: "chemical-reactions-mcq-p5-q12",
        question:
          "Zara pours two clear, colourless liquids together in a boiling tube at room temperature. No bubbles appear and the liquid stays completely clear, yet a thermometer inside rises from 20 °C to 34 °C. Her partner insists nothing happened because it looks identical. What is the best reply?",
        options: [
          "Her partner is right, because every chemical reaction must form a visible gas or solid",
          "A spontaneous temperature rise is a valid sign that an exothermic chemical reaction took place",
          "The thermometer must be broken, because two colourless solutions cannot react with each other",
          "Warming up without bubbles proves the liquids only underwent a physical change",
        ],
        answerIndex: 1,
        hint: "Review all five signs of a chemical reaction — do all of them have to be seen with your eyes?",
        explanation:
          "A temperature change happening on its own (here a 14 °C rise) is one of the five classic signs of a chemical reaction, such as a colourless acid neutralising a colourless alkali. Many students fall into the trap of assuming a reaction did not happen whenever there is no dramatic colour change, fizzing, or cloudiness.",
        guideRef: "signs-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p5-q13",
        question:
          "Word equations are quick to read, yet chemists routinely write symbol equations like '2Mg + O₂ → 2MgO' instead. What crucial advantage does a symbol equation provide that a word equation hides?",
        options: [
          "It gives exact chemical formulae and lets chemists count atoms to check conservation of mass",
          "It records the colour of the flame and how hot the reaction mixture becomes",
          "It replaces the need for an arrow by showing that reactants and products are identical",
          "It shows whether the reaction needs a catalyst or a high concentration to start",
        ],
        answerIndex: 0,
        hint: "Think about what chemical formulae and big coefficients allow you to tally on each side.",
        explanation:
          "Symbol equations show the exact chemical formulae and atom ratios, allowing chemists to count atoms on both sides and verify conservation of mass — information completely hidden by names alone. A common misconception is thinking symbol equations tell you experimental details like flame colour, temperature, or catalyst use.",
        guideRef: "reactants-products-equations",
      },
      {
        id: "chemical-reactions-mcq-p5-q14",
        question:
          "Sam places a strip of magnesium ribbon inside a tightly sealed glass flask containing air and sets it on a balance reading 142.6 g. After igniting the ribbon with focused sunlight so it burns to white magnesium oxide ash, what will the balance read once the sealed flask cools?",
        options: [
          "More than 142.6 g, because oxygen bonds onto the magnesium to make heavier ash",
          "Less than 142.6 g, because bright light and heat leave the flask and destroy atoms",
          "More than 142.6 g, because the white powder takes up more space than shiny ribbon",
          "Exactly 142.6 g, because the oxygen that joined the magnesium was already inside the sealed flask",
        ],
        answerIndex: 3,
        hint: "Check whether the container is open to the room or sealed before deciding if the reading shifts.",
        explanation:
          "In a closed (sealed) system, nothing can enter or leave; the oxygen that combines with magnesium was already inside the flask on the scales, so the total mass stays exactly 142.6 g. A classic exam trap is seeing 'magnesium burns' and automatically choosing 'mass increases', which only appears to happen in an open container.",
        guideRef: "conservation-of-mass",
      },
      {
        id: "chemical-reactions-mcq-p5-q15",
        question:
          "Asked to balance 'H₂ + O₂ → H₂O', a student writes 'H₂ + O₂ → H₂O₂' and points out that both sides now contain 2 hydrogen atoms and 2 oxygen atoms. Why is this attempt still completely incorrect?",
        options: [
          "Because the numbers of hydrogen and oxygen atoms on the two sides still fail to match",
          "Because changing a small subscript alters the chemical formula into a different substance",
          "Because oxygen gas must always have a big coefficient of 2 placed in front of it",
          "Because hydrogen and oxygen can never join together to form a compound with oxygen",
        ],
        answerIndex: 1,
        hint: "Ask whether H₂O and H₂O₂ represent the same chemical substance.",
        explanation:
          "Chemical formulae are fixed by the substances involved: H₂O is water, whereas changing the subscript to H₂O₂ turns it into a completely different substance. You must balance only with big coefficients in front (2H₂ + O₂ → 2H₂O). The trap here is focusing purely on matching atom counts while breaking the subscript rule.",
        guideRef: "balancing-equations",
      },
      {
        id: "chemical-reactions-mcq-p5-q16",
        question:
          "Four clean iron nails are left for two weeks in separate tubes: Tube 1 holds completely dry air, Tube 2 holds boiled air-free water sealed under oil, Tube 3 holds ordinary tap water open to air, and Tube 4 holds dry sand with no water. Which tube will produce rust?",
        options: [
          "Tube 1 and Tube 3, because oxygen gas alone makes iron rust",
          "Tube 2 and Tube 3, because liquid water alone causes rusting",
          "Tube 3 only, because rusting requires both oxygen and water together",
          "All four tubes, because exposed iron slowly turns to rust in any environment",
        ],
        answerIndex: 2,
        hint: "Check which single tube supplies both essential ingredients for iron to rust.",
        explanation:
          "Rusting is the slow oxidation of iron and needs both oxygen and water together (iron + oxygen + water → hydrated iron oxide). Only Tube 3 has both; Tube 1 lacks water and Tube 2 lacks dissolved oxygen. A classic misconception is thinking iron rusts in dry air alone or in oxygen-free water alone.",
        guideRef: "types-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p5-q17",
        question:
          "An exothermic reaction normally finishes in 4 minutes and raises the solution's temperature by 15 °C. A chemist repeats the exact same mixture with a suitable catalyst added. What happens?",
        options: [
          "The catalyst switches the reaction from exothermic to endothermic so the solution cools",
          "The reaction finishes faster and releases twice as much total heat energy overall",
          "The catalyst burns up as extra fuel, pushing the final temperature far higher",
          "The reaction finishes in under 4 minutes, stays exothermic, and leaves the catalyst unchanged",
        ],
        answerIndex: 3,
        hint: "Remember what a catalyst changes (speed) and what it leaves untouched (energy type and its own mass).",
        explanation:
          "A catalyst lowers the energy barrier so the reaction finishes faster without being used up, and it does not change whether the reaction is exothermic or endothermic or alter the amount of product. A common student trap is thinking a catalyst makes a reaction release more total heat or flips it to endothermic.",
        guideRef: "exothermic-endothermic",
      },
      {
        id: "chemical-reactions-mcq-p5-q18",
        question:
          "A family fits a carbon monoxide alarm near an older gas boiler in case incomplete combustion occurs. Which pair of properties explains why carbon monoxide is uniquely hazardous in a home?",
        options: [
          "It is colourless and odourless, and it stops blood from carrying oxygen around the body",
          "It smells sharply of black smoke and dissolves metal pipes inside the heating system",
          "It forms a thick yellow cloud that cools the room by absorbing heat from the air",
          "It is visible as tiny black carbon dust that turns blue flames into harmless vapour",
        ],
        answerIndex: 0,
        hint: "Think about why humans cannot detect this toxic gas with their own senses, and how it harms the body.",
        explanation:
          "Carbon monoxide (CO) from incomplete combustion is deadly because it stops blood carrying oxygen, and because it is colourless and odourless people cannot see or smell it without an alarm. Students often confuse invisible CO gas with visible black soot particles, or assume toxic gases always have a warning smell.",
        guideRef: "combustion-of-fuels",
      },
      {
        id: "chemical-reactions-mcq-p5-q19",
        question:
          "Using the collision idea, why does heating a reaction mixture from 20 °C to 50 °C increase the rate of reaction?",
        options: [
          "Heating makes each reactant particle heavier so collisions create brand-new elements",
          "Heating produces extra reactant particles in the beaker so more product forms overall",
          "Heating gives particles more energy, so they move faster and collide more often and harder",
          "Heating works like a catalyst by lowering the energy needed without changing particle speed",
        ],
        answerIndex: 2,
        hint: "Link higher temperature directly to particle energy, speed, and how collisions happen.",
        explanation:
          "Raising the temperature gives reactant particles more energy so they move faster, causing collisions to happen both more frequently and more energetically (harder), which speeds up the reaction. Students often mistakenly think heating creates extra particles or confuse temperature's effect with how a catalyst lowers the energy barrier.",
        guideRef: "rate-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p5-q20",
        question:
          "Ben weighs 1.50 g of a dry black powder and adds it to a reacting liquid, which then fizzes rapidly until the reaction stops. He filters, rinses, dries, and reweighs all the black powder left behind. What final mass confirms the powder acted as a catalyst?",
        options: [
          "0.00 g, because a working catalyst is completely used up while speeding up a reaction",
          "1.50 g, because a catalyst speeds up a reaction without being used up",
          "3.00 g, because a catalyst doubles in mass as it builds extra product",
          "0.75 g, because half of a catalyst reacts while the remaining half stays unchanged",
        ],
        answerIndex: 1,
        hint: "Apply the defining laboratory test for whether a substance acted as a catalyst.",
        explanation:
          "Because a catalyst is not consumed in a reaction, you recover the exact same mass (1.50 g) at the end as at the start. That, together with the faster fizzing, shows the powder was a catalyst. One of the most frequent exam mistakes is assuming the catalyst's mass drops to 0.00 g or decreases because it helped speed up the reaction.",
        guideRef: "catalysts-examples",
      },
    ],
  },
  {
    id: "chemical-reactions-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "chemical-reactions-mcq-p6-q1",
        question:
          "A student drops identical strips of magnesium into dilute acid in Beaker 1 and into a more concentrated solution of the same acid in Beaker 2 at the same temperature. Using the collision idea, why does Beaker 2 react faster?",
        options: [
          "Particles in a concentrated solution move much faster and hit the metal harder",
          "A more concentrated solution packs more acid particles into the same space, so they collide more often",
          "Higher concentration lowers the energy barrier needed for each collision to succeed",
          "Concentrated acid breaks the metal strip into powder to create a bigger surface area",
        ],
        answerIndex: 1,
        hint: "Picture how tightly packed the acid particles are inside the same volume of liquid.",
        explanation:
          "A more concentrated solution contains more reactant particles packed into the same space, so collisions with the magnesium happen more frequently and the rate rises. A common trap is mixing up the four rate factors — saying higher concentration makes particles move faster (temperature) or lowers the energy barrier (catalyst).",
        guideRef: "rate-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p6-q2",
        question:
          "A car's catalytic converter uses a thin layer of platinum metal to speed up reactions turning toxic carbon monoxide into less harmful carbon dioxide. Why does that small amount of platinum last for years without running out?",
        options: [
          "The engine makes fresh platinum atoms every time petrol undergoes complete combustion",
          "Platinum is continuously formed as a product alongside carbon dioxide in the exhaust",
          "Toxic carbon monoxide turns directly into solid platinum when heated inside the pipe",
          "Platinum acts as a catalyst, so it speeds up exhaust reactions without being used up",
        ],
        answerIndex: 3,
        hint: "Think about what happens to a catalyst after it helps reactants turn into products.",
        explanation:
          "Platinum in a catalytic converter is a metal catalyst: it speeds up the conversion of harmful gases like carbon monoxide into less harmful gases like carbon dioxide without being consumed, so a tiny amount works over and over again. Students often wrongly assume every substance inside a chemical device gets used up like a fuel.",
        guideRef: "catalysts-examples",
      },
      {
        id: "chemical-reactions-mcq-p6-q3",
        question:
          "Consider four everyday events: (1) frost melts on a sunny windscreen, (2) an iron bicycle chain rusts in the rain, (3) puddle water evaporates on a breezy afternoon, and (4) campfire logs burn into ash and smoke. Which pair are BOTH chemical changes?",
        options: [
          "The iron bicycle chain rusting and the campfire logs burning into ash and smoke",
          "Frost melting on the windscreen and the campfire logs burning into ash and smoke",
          "Puddle water evaporating and the iron bicycle chain rusting in the rain",
          "Frost melting on the windscreen and puddle water evaporating on a breezy afternoon",
        ],
        answerIndex: 0,
        hint: "Separate state changes of water from processes that create brand-new substances.",
        explanation:
          "Rusting iron (forming hydrated iron oxide) and burning logs (forming ash, smoke, and gases) both create new substances with new properties, so both are chemical changes. Melting frost and evaporating water only change water's physical state. A common trap is calling evaporation a chemical change because liquid water seems to vanish.",
        guideRef: "physical-vs-chemical",
      },
      {
        id: "chemical-reactions-mcq-p6-q4",
        question:
          "Bubbles rise briskly in two beakers: Beaker P holds water boiling at 100 °C on a hotplate, while Beaker Q holds cold vinegar after a spoonful of chalk powder is dropped in. Which comparison is scientifically accurate?",
        options: [
          "Both beakers show chemical reactions because bubbles always prove a new gas formed",
          "Only Beaker P shows a chemical reaction because strong heating is driving the bubbles",
          "Only Beaker Q shows a sign of a chemical reaction; Beaker P's bubbles are just water vapour",
          "Neither beaker shows a sign of a chemical reaction unless a bright flame also appears",
        ],
        answerIndex: 2,
        hint: "Ask which beaker is producing a brand-new gas rather than changing liquid water into steam.",
        explanation:
          "Fizzing in cold vinegar (Beaker Q) indicates a new gas is being produced by a chemical reaction, whereas boiling water (Beaker P) only forms bubbles of water vapour — a physical change of state. Directly avoiding the misconception 'bubbles always mean a chemical reaction' is essential here.",
        guideRef: "signs-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p6-q5",
        question:
          "Look closely at the chemical formula for calcium carbonate: CaCO₃. How many atoms of each element are in one unit of CaCO₃?",
        options: [
          "3 calcium atoms, 3 carbon atoms, and 3 oxygen atoms",
          "1 calcium atom, 3 carbon atoms, and 3 oxygen atoms",
          "1 calcium atom, 1 carbon atom, and 1 oxygen atom",
          "1 calcium atom, 1 carbon atom, and 3 oxygen atoms",
        ],
        answerIndex: 3,
        hint: "Check which single atom the small subscript 3 sits directly after.",
        explanation:
          "With no brackets in the formula, a small subscript multiplies only the single atom just before it, so CaCO₃ contains 1 calcium atom, 1 carbon atom, and 3 oxygen atoms. A very common trap is treating the small subscript 3 like a big coefficient and multiplying every element in the formula by 3.",
        guideRef: "reactants-products-equations",
      },
      {
        id: "chemical-reactions-mcq-p6-q6",
        question:
          "A teacher runs two open-air reactions on digital balances: a burning wax candle loses mass on its balance, while burning steel wool gains mass on its balance. How do both results obey the exact same law of conservation of mass?",
        options: [
          "Wax atoms are destroyed by the flame, whereas fresh iron atoms are created in glowing wool",
          "The candle loses gas products to the air, whereas steel wool takes in oxygen from the air",
          "Burning wax is a physical change that loses mass, while burning wool is a chemical change",
          "The law of conservation of mass applies only to metals and never to carbon-based fuels",
        ],
        answerIndex: 1,
        hint: "In open air, ask whether unweighed gases are escaping from the balance or joining onto it.",
        explanation:
          "Both reactions conserve mass: the burning candle turns into carbon dioxide and water vapour that escape off the balance (making the reading drop), whereas steel wool combines with oxygen from the air (making the solid product heavier). Students often mistakenly think opposite scale readings prove conservation of mass is broken.",
        guideRef: "conservation-of-mass",
      },
      {
        id: "chemical-reactions-mcq-p6-q7",
        question:
          "Sodium (Na) reacts with chlorine gas (Cl₂) to make sodium chloride (NaCl). Which symbol equation is correctly balanced using valid rules?",
        options: [
          "2Na + Cl₂ → 2NaCl",
          "Na + Cl₂ → NaCl₂",
          "Na + Cl₂ → 2NaCl",
          "2Na + 2Cl₂ → 2NaCl",
        ],
        answerIndex: 0,
        hint: "Count Na and Cl atoms on both sides, and make sure the formula NaCl itself is never altered.",
        explanation:
          "2Na + Cl₂ → 2NaCl has 2 sodium atoms and 2 chlorine atoms on both sides without changing any formula. A very tempting trap is Na + Cl₂ → NaCl₂, which makes the counts look equal by illegally changing the subscript of NaCl, or forgetting to put 2 in front of Na in Na + Cl₂ → 2NaCl.",
        guideRef: "balancing-equations",
      },
      {
        id: "chemical-reactions-mcq-p6-q8",
        question:
          "A pupil examines two word equations from class notes: Equation 1 is 'copper carbonate → copper oxide + carbon dioxide', and Equation 2 is 'hydrochloric acid + sodium hydroxide → sodium chloride + water'. Which pair correctly names the two reaction families?",
        options: [
          "Equation 1 is combustion; Equation 2 is displacement",
          "Equation 1 is oxidation; Equation 2 is thermal decomposition",
          "Equation 1 is thermal decomposition; Equation 2 is neutralisation",
          "Equation 1 is reduction; Equation 2 is oxidation",
        ],
        answerIndex: 2,
        hint: "Match 'one compound breaking down on heating' and 'acid + alkali → salt + water' to their families.",
        explanation:
          "Equation 1 shows a single metal carbonate breaking down with heat into a metal oxide and carbon dioxide (thermal decomposition), while Equation 2 shows an acid and an alkali forming a salt and water (neutralisation). Students often confuse thermal decomposition with combustion because both involve a hot burner flame.",
        guideRef: "types-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p6-q9",
        question:
          "A student mixes two chemicals in an insulated cup and records the temperature every 30 seconds: 22 °C at 0 s, 20 °C at 30 s, 18 °C at 60 s, and 17 °C at 90 s. What do these readings show?",
        options: [
          "An exothermic reaction occurred because heat exited the mixture and cooled the cup",
          "An endothermic reaction occurred because the reaction took in heat energy, cooling the surroundings by 5 °C",
          "No chemical reaction occurred because the mixture failed to warm up above room temperature",
          "A combustion reaction occurred because every temperature drop signals limited oxygen",
        ],
        answerIndex: 1,
        hint: "Compare the starting temperature (22 °C) with the final temperature (17 °C) and recall what a drop signals.",
        explanation:
          "The thermometer fell by 5 °C (from 22 °C to 17 °C), showing an endothermic reaction that absorbed heat energy from the liquid and cup. A classic trap is confusing 'heat left the thermometer' with 'exothermic' — remember 'exo = exit' refers to energy exiting the reacting chemicals into the surroundings, which makes the thermometer rise.",
        guideRef: "exothermic-endothermic",
      },
      {
        id: "chemical-reactions-mcq-p6-q10",
        question:
          "Two identical kettles filled with equal volumes of cold water sit over two gas burners fed with the same flow of methane: Burner A burns with a clean blue flame, while Burner B burns with a smoky yellow flame. Which kettle boils first, and why?",
        options: [
          "Burner B boils first because a bright yellow flame always gives out more heat than a blue one",
          "Both kettles boil at the exact same moment because both burners receive the same amount of fuel",
          "Burner B boils first because making soot and carbon monoxide releases extra heat energy",
          "Burner A boils first because complete combustion with plenty of oxygen releases the most energy",
        ],
        answerIndex: 3,
        hint: "Link flame colour to complete vs incomplete combustion, and compare how much energy each releases.",
        explanation:
          "Burner A's clean blue flame shows complete combustion in plenty of oxygen, which releases the most energy from the methane, whereas Burner B's smoky yellow flame shows incomplete combustion, which releases less energy. Many students wrongly believe a bright yellow flame is hotter, or assume identical fuel flow always gives equal heat.",
        guideRef: "combustion-of-fuels",
      },
      {
        id: "chemical-reactions-mcq-p6-q11",
        question:
          "Temperature, concentration, surface area, and catalysts all speed up chemical reactions. How does a catalyst work differently from the other three factors?",
        options: [
          "A catalyst lowers the energy particles need to react so more collisions succeed, rather than increasing collision frequency or speed",
          "A catalyst warms the reactants up so particles travel faster and smash together harder",
          "A catalyst crushes solid reactants into powder so extra surface is exposed to the solution",
          "A catalyst packs more reactant molecules into the same volume to raise the concentration",
        ],
        answerIndex: 0,
        hint: "Recall why the guide separates catalysts from temperature, concentration, and surface area.",
        explanation:
          "Temperature, concentration, and surface area speed reactions by making collisions more frequent or more energetic, whereas a catalyst offers an easier route with a lower energy barrier so more collisions succeed. A common misconception is lumping catalysts together with the other three and saying catalysts make particles collide faster or more often.",
        guideRef: "rate-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p6-q12",
        question:
          "Your body relies on thousands of enzymes (and bakers rely on enzymes in yeast for fermentation) to keep biological reactions running rapidly at gentle temperatures like 37 °C. Why do living things rely on catalysts instead of simply running far hotter?",
        options: [
          "Raising temperature has no effect on the rate of chemical reactions inside cells",
          "Enzymes are consumed like fuel to create extra product mass inside living tissues",
          "Enzymes let vital reactions happen fast enough at mild temperatures without harming living cells",
          "Enzymes turn every biological process into an exothermic combustion reaction",
        ],
        answerIndex: 2,
        hint: "Think about what would happen to a living organism if it had to heat itself up like a laboratory flask.",
        explanation:
          "Without enzymes, the chemical reactions that keep living things alive would be far too slow at 37 °C, yet extreme heat would damage living cells; biological catalysts solve this by speeding up reactions rapidly at gentle temperatures without being used up. Students sometimes forget that catalysts allow high rates without needing extreme heat.",
        guideRef: "catalysts-examples",
      },
      {
        id: "chemical-reactions-mcq-p6-q13",
        question:
          "An ice cube melts into liquid water on a saucer, the water boils away into invisible water vapour, and the vapour then condenses back into clear droplets on a cold metal lid. What does this three-step cycle demonstrate?",
        options: [
          "Three chemical reactions occurred because the appearance and state changed three times",
          "Boiling was a chemical change because the liquid turned into an invisible gas",
          "Condensation was a chemical change because liquid drops formed where none were visible",
          "All three steps were physical changes because the substance stayed water throughout and reversed easily",
        ],
        answerIndex: 3,
        hint: "Ask whether the substance itself ever stopped being H₂O during melting, boiling, or condensing.",
        explanation:
          "Melting, boiling, and condensing are all reversible physical changes of state — no new substance is made, and the water remains water throughout. A common student trap is thinking that turning into an invisible gas during boiling or evaporation means a chemical reaction has taken place.",
        guideRef: "physical-vs-chemical",
      },
      {
        id: "chemical-reactions-mcq-p6-q14",
        question:
          "Maya mixes two completely clear, colourless solutions in a cold beaker. Instantly the mixture turns bright yellow and goes cloudy as tiny insoluble grains settle to the bottom. Which two signs of a chemical reaction did Maya observe?",
        options: [
          "A colour change and a precipitate forming",
          "Gas bubbles given off and sound being produced",
          "Physical boiling and evaporation of the liquid",
          "Dissolving of a solid and a physical change of state",
        ],
        answerIndex: 0,
        hint: "Name the sign for turning bright yellow and the scientific term for an insoluble solid appearing from two solutions.",
        explanation:
          "Turning from colourless to bright yellow is a colour change, and an insoluble solid forming when two clear solutions react is a precipitate — observing multiple signs together makes a chemical reaction almost certain. Students frequently confuse a cloudy precipitate with gas bubbles or simple food-dye mixing.",
        guideRef: "signs-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p6-q15",
        question:
          "Look at the word equation for rusting: 'iron + oxygen + water → hydrated iron oxide'. How many reactants and how many products are represented in this equation?",
        options: [
          "2 reactants and 2 products, because oxygen and water form two separate oxides",
          "1 reactant (iron) and 3 products formed on the right-hand side of the arrow",
          "3 reactants (iron, oxygen, and water) turning into 1 product (hydrated iron oxide)",
          "2 reactants (iron and oxygen) with water acting only as an unconsumed catalyst",
        ],
        answerIndex: 2,
        hint: "Count the separate substances joined by '+' signs on the left of the arrow and on the right of the arrow.",
        explanation:
          "Reactants sit to the left of the arrow (iron, oxygen, and water = 3 reactants) and products sit to the right (hydrated iron oxide = 1 compound product). Students often miscount a multi-word chemical name like 'hydrated iron oxide' as three products, or forget that water is a reactant needed for rusting.",
        guideRef: "reactants-products-equations",
      },
      {
        id: "chemical-reactions-mcq-p6-q16",
        question:
          "In a sealed tube, 14.0 g of iron reacts completely with 8.0 g of sulfur to make 22.0 g of iron sulfide. Suppose a student instead seals 14.0 g of iron with 12.0 g of sulfur in a tube and heats it, leaving 4.0 g of sulfur unreacted. What is the total mass inside the sealed tube afterward?",
        options: [
          "22.0 g, because leftover unreacted sulfur no longer counts toward the tube's mass",
          "26.0 g, made of 22.0 g of iron sulfide plus the 4.0 g of leftover sulfur",
          "30.0 g, because excess sulfur creates extra iron atoms when heated strongly",
          "18.0 g, because the 4.0 g of unused sulfur escapes through the glass walls",
        ],
        answerIndex: 1,
        hint: "Add all starting masses sealed inside the tube — can any atoms enter or escape?",
        explanation:
          "The sealed tube starts with 14.0 g + 12.0 g = 26.0 g of substances, and because nothing can enter or leave a closed system, the total mass afterward is still 26.0 g (22.0 g of iron sulfide + 4.0 g of unreacted sulfur). A classic trap is ignoring leftover reactants and answering 22.0 g.",
        guideRef: "conservation-of-mass",
      },
      {
        id: "chemical-reactions-mcq-p6-q17",
        question:
          "Consider the unbalanced symbol equation 'Zn + HCl → ZnCl₂ + H₂'. Which single step correctly balances this equation?",
        options: [
          "Put a big 2 in front of HCl to write Zn + 2HCl → ZnCl₂ + H₂",
          "Change HCl into H₂Cl₂ so the left side also has two hydrogen and two chlorine atoms",
          "Put a big 2 in front of Zn to write 2Zn + HCl → ZnCl₂ + H₂",
          "Remove the small subscript 2 from both ZnCl₂ and H₂ so every atom count is 1",
        ],
        answerIndex: 0,
        hint: "Compare H and Cl counts on both sides, then adjust using a big coefficient only.",
        explanation:
          "Placing a coefficient 2 in front of HCl gives 1 Zn, 2 H, and 2 Cl on both sides (Zn + 2HCl → ZnCl₂ + H₂) without changing any formula. The classic exam trap is changing HCl to H₂Cl₂ or deleting subscripts from ZnCl₂ and H₂, which illegally changes the substances themselves.",
        guideRef: "balancing-equations",
      },
      {
        id: "chemical-reactions-mcq-p6-q18",
        question:
          "We know that iron displaces copper in 'iron + copper sulfate → iron sulfate + copper'. A student tries the reverse by placing a shiny copper strip into iron sulfate solution and sees nothing happen at all. Why?",
        options: [
          "Copper can never take part in chemical reactions unless a catalyst is added first",
          "Iron sulfate is an insoluble precipitate that cannot mix with solid copper metal",
          "Displacement reactions only happen when strong heat decomposes a metal carbonate",
          "Copper is less reactive than iron, so copper cannot push iron out of its compound",
        ],
        answerIndex: 3,
        hint: "Recall which metal must be more reactive for a displacement reaction to take place.",
        explanation:
          "In a displacement reaction, only a more reactive element can push a less reactive one out of its compound. Because iron displaces copper, iron is more reactive than copper, so copper cannot displace iron from iron sulfate. Students often assume metal pairs react equally well in both directions.",
        guideRef: "types-of-reaction",
      },
      {
        id: "chemical-reactions-mcq-p6-q19",
        question:
          "A pupil heats green copper carbonate strongly with a Bunsen burner so it undergoes thermal decomposition, and notices the breakdown stops the instant the flame is removed. Why is thermal decomposition classified as endothermic?",
        options: [
          "Because the Bunsen burner flame feels intensely hot to anyone standing near it",
          "Because the reaction must continually take in heat energy to break the compound apart",
          "Because releasing carbon dioxide gas always makes a reaction container hotter",
          "Because any reaction started by a flame automatically stays exothermic afterward",
        ],
        answerIndex: 1,
        hint: "Distinguish between heat supplied by the burner and whether the reaction itself absorbs or releases energy.",
        explanation:
          "Thermal decomposition is endothermic because the compound takes in heat energy to break down into simpler products (which is why it stops without constant heating). A classic misconception is thinking endothermic reactions feel hot or calling thermal decomposition exothermic simply because a hot burner is used to heat it.",
        guideRef: "exothermic-endothermic",
      },
      {
        id: "chemical-reactions-mcq-p6-q20",
        question:
          "A methane gas heater runs in a poorly ventilated room with a blocked air vent. Before long, its flame turns yellow and black dust builds up on the metal grill above it. What is happening to the fuel?",
        options: [
          "Complete combustion in plenty of oxygen, producing carbon dioxide, water, and maximum energy",
          "Thermal decomposition of the metal grill, giving off harmless oxygen and carbon dioxide",
          "Incomplete combustion in limited oxygen, releasing less energy alongside carbon soot and toxic carbon monoxide",
          "Neutralisation of the methane gas, producing a clean blue flame, salt, and water",
        ],
        answerIndex: 2,
        hint: "Use the three clues — blocked air vent, yellow flame, and black dust — to identify the combustion type.",
        explanation:
          "A blocked air vent limits oxygen, causing incomplete combustion of methane: it releases less energy and produces a smoky yellow flame, black carbon soot, and deadly carbon monoxide (CO). A common exam mistake is writing carbon dioxide as the sole product of burning whenever a flame is present, overlooking incomplete combustion.",
        guideRef: "combustion-of-fuels",
      },
    ],
  },
];
