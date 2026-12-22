import type { MCQ, Paper } from "../../types";

export const periodicTableExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "periodic-table-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "periodic-table-mcq-p5-q1",
        question:
          "A periodic table box for aluminium shows the chemical symbol Al together with the numbers 13 and 27. What do these two numbers tell you about an aluminium atom?",
        options: [
          "13 is the number of neutrons and 27 is the number of protons inside the nucleus",
          "13 is the mass number and 27 is the atomic number of the element",
          "13 is the atomic number (protons) and 27 is the mass number (protons plus neutrons)",
          "13 is the number of electron shells and 27 is the total number of electrons",
        ],
        answerIndex: 2,
        hint: "Compare the two numbers on a periodic table box: the smaller one counts protons alone.",
        explanation:
          "In every periodic table box, the smaller number is the atomic number (13 protons) and the larger number is the mass number (27 protons plus neutrons). A common exam mistake is swapping atomic number and mass number or assuming the smaller number counts neutrons.",
        guideRef: "what-is-pt",
      },
      {
        id: "periodic-table-mcq-p5-q2",
        question:
          "An unknown element sits immediately to the right of oxygen (atomic number 8) in the same horizontal row of the periodic table. What must be true about an atom of this element?",
        options: [
          "It has 9 protons, because atomic number increases by one at every step from left to right",
          "It has 8 protons, because neighbouring elements in the same row share the same proton number",
          "It has 16 protons, because moving one box right across the table doubles the atomic number",
          "It has 7 protons, because atomic number decreases towards the non-metals on the right",
        ],
        answerIndex: 0,
        hint: "Recall how atomic number changes as you read across each row from left to right.",
        explanation:
          "Reading left-to-right across the periodic table, the atomic (proton) number goes up by one at every single step, so the element right after oxygen (8) has 9 protons. A frequent trap is thinking elements in the same row share the same proton number or confusing atomic number with oxygen's mass number of 16.",
        guideRef: "what-is-pt",
      },
      {
        id: "periodic-table-mcq-p5-q3",
        question:
          "A student tries ordering elements strictly by increasing atomic mass and notices that iodine lands in the column before tellurium, separating iodine from the other halogens. Why does the modern periodic table place tellurium before iodine instead?",
        options: [
          "Tellurium is a lighter gas at room temperature, so it must sit earlier in the row",
          "Elements in the modern table are arranged alphabetically by their chemical symbols",
          "Tellurium is an alkali metal while iodine is a noble gas, so they are swapped manually",
          "Tellurium has a smaller proton number than iodine, and ordering by proton number puts iodine in Group 7",
        ],
        answerIndex: 3,
        hint: "Think about which number actually sets the order of elements in the modern periodic table.",
        explanation:
          "Although tellurium has a larger atomic mass than iodine, tellurium has a smaller atomic (proton) number, so ordering by proton number places tellurium first and keeps iodine in Group 7 with the other halogens. A classic misconception is thinking the periodic table is ordered by atomic mass, which misplaces a few elements into the wrong chemical family.",
        guideRef: "what-is-pt",
      },
      {
        id: "periodic-table-mcq-p5-q4",
        question:
          "Carbon-12 and carbon-14 are both isotopes of carbon. Which statement accurately compares an atom of carbon-12 with an atom of carbon-14?",
        options: [
          "Carbon-14 has 2 more protons than carbon-12, placing it two boxes further right on the table",
          "Both atoms have 6 protons, but carbon-14 has 8 neutrons whereas carbon-12 has 6 neutrons",
          "Both atoms have 6 neutrons, but carbon-14 has 8 protons and 8 orbiting electrons",
          "Carbon-12 has 12 neutrons while carbon-14 has 14 neutrons, making them two different elements",
        ],
        answerIndex: 1,
        hint: "Remember what stays identical and what changes between isotopes of the same element.",
        explanation:
          "Isotopes are atoms of the same element with the same number of protons (6 for carbon) but different numbers of neutrons: carbon-12 has 12 − 6 = 6 neutrons while carbon-14 has 14 − 6 = 8 neutrons. A common student trap is thinking a higher mass number means extra protons or reading the mass number directly as the neutron count without subtracting.",
        guideRef: "atomic-structure",
      },
      {
        id: "periodic-table-mcq-p5-q5",
        question:
          "Chemists analyse two neutral atoms from a chlorine sample: Atom P has 17 protons and 18 neutrons, while Atom Q has 17 protons and 20 neutrons. How do Atom P and Atom Q compare chemically?",
        options: [
          "They react in the same way and occupy the same box, because both have 17 protons and 17 electrons",
          "Atom Q reacts much more violently than Atom P, because extra neutrons drive chemical reactions",
          "They belong in different groups of the periodic table, because their mass numbers are 35 and 37",
          "Atom P behaves as a metal while Atom Q behaves as a non-metal because Atom Q is heavier",
        ],
        answerIndex: 0,
        hint: "Ask which sub-atomic particle controls chemical reactions and which particle defines the element.",
        explanation:
          "Because both neutral atoms have 17 protons, they are isotopes of the same element in the same box and both have 17 electrons, so they behave identically in chemical reactions (chemistry depends on electrons, not neutrons). A common misconception is assuming extra neutrons change how an atom reacts or move it to a different place on the table.",
        guideRef: "atomic-structure",
      },
      {
        id: "periodic-table-mcq-p5-q6",
        question:
          "A neutral atom of phosphorus contains 15 protons, 16 neutrons and 15 electrons. Why is its mass number recorded as 31 rather than 46?",
        options: [
          "Only neutrons carry mass inside an atom, while protons and electrons have zero mass",
          "Electrons sit outside the nucleus so they are only weighed when a compound forms",
          "Mass number equals protons plus neutrons because electrons are too light to count",
          "The 15 negative electrons cancel the mass of the 15 positive protons inside the atom",
        ],
        answerIndex: 2,
        hint: "Think about how heavy an electron is compared with a proton or neutron in the nucleus.",
        explanation:
          "Mass number is the number of protons plus neutrons (15 + 16 = 31) because orbiting electrons are far too light to contribute to the mass number. A common error is adding protons, neutrons and electrons together (15 + 16 + 15 = 46), or confusing how opposite charges cancel with how mass is counted.",
        guideRef: "atomic-structure",
      },
      {
        id: "periodic-table-mcq-p5-q7",
        question:
          "A neutral atom of calcium has the electron arrangement 2, 8, 8, 2. Which group and period of the periodic table does calcium sit in?",
        options: [
          "Group 4 and Period 2, because it has 4 occupied shells and 2 outer electrons",
          "Group 8 and Period 4, because 8 is the largest number in its electron shells",
          "Group 2 and Period 8, because the filled middle shells each hold 8 electrons",
          "Group 2 and Period 4, because it has 2 outer electrons and 4 occupied shells",
        ],
        answerIndex: 3,
        hint: "Match outer-shell electrons to the column and total occupied shells to the row.",
        explanation:
          "The main group number equals the number of outer electrons (2 -> Group 2), while the period number equals the number of occupied electron shells (4 shells -> Period 4). A frequent mistake is swapping the two rules and reading the shell count as the group or the outer-electron count as the period.",
        guideRef: "groups-and-periods",
      },
      {
        id: "periodic-table-mcq-p5-q8",
        question:
          "Element X has the electron arrangement 2, 8, 1 and Element Y has the electron arrangement 2, 8, 7. What does this reveal about their positions on the periodic table?",
        options: [
          "They sit in the same vertical group and share very similar chemical properties",
          "They sit in the same horizontal period because both atoms use 3 occupied electron shells",
          "Element Y sits in a lower period than Element X because it contains more electrons overall",
          "They must sit in different periods because one is a reactive metal and the other is a non-metal",
        ],
        answerIndex: 1,
        hint: "Count how many electron shells each atom uses and compare their outer electrons.",
        explanation:
          "Both 2, 8, 1 and 2, 8, 7 use 3 electron shells, placing them in the same horizontal row (Period 3), even though their outer electrons differ (1 versus 7). A common trap is confusing periods (horizontal rows with the same shell count) with groups (vertical columns with the same outer electrons), or assuming metals and non-metals cannot share a period.",
        guideRef: "groups-and-periods",
      },
      {
        id: "periodic-table-mcq-p5-q9",
        question:
          "Four unknown neutral atoms have these electron arrangements: W (2, 7), X (2, 8, 1), Y (2, 8, 7) and Z (2, 8, 8). Which pair of atoms will display the most similar chemical behaviour?",
        options: [
          "X and Y, because both atoms contain exactly three occupied electron shells",
          "Y and Z, because their total numbers of electrons differ by only one",
          "W and Y, because both atoms have 7 electrons in their outer shell",
          "W and Z, because both elements sit on the right-hand side of the table",
        ],
        answerIndex: 2,
        hint: "Similar chemical reactions depend on matching the electrons in the outermost shell.",
        explanation:
          "W (2, 7) and Y (2, 8, 7) both have 7 outer electrons, placing them in the same vertical column (Group 7) where elements share similar chemical properties. Students often fall into the trap of pairing atoms that share the same period (X and Y) or neighbouring atomic numbers (Y and Z), even though those belong to different groups.",
        guideRef: "groups-and-periods",
      },
      {
        id: "periodic-table-mcq-p5-q10",
        question:
          "An engineer chooses a metal element that can be pulled into long, thin electrical wires without snapping and hammered into curved sheets for panels. Which pair of typical metal properties makes this possible?",
        options: [
          "Ductility (drawn into wires) and malleability (hammered into shape)",
          "Brittleness (shattering when struck) and low density",
          "Sonority (ringing when hit) and low melting point",
          "Electrical insulation and a dull outer surface",
        ],
        answerIndex: 0,
        hint: "Recall the specific scientific words for drawing a metal into wires and hammering it into shapes.",
        explanation:
          "Metals are typically ductile (able to be drawn into wires) and malleable (able to be hammered or bent into shape). A common mistake is confusing these shaping properties with sonority (making a ringing sound when struck) or with brittleness (shattering when hit, which is typical of solid non-metals).",
        guideRef: "metals-nonmetals",
      },
      {
        id: "periodic-table-mcq-p5-q11",
        question:
          "In a lab test, a dark grey solid element conducts electricity well in a circuit, yet when struck sharply with a hammer it shatters into fragments instead of bending. Which substance best fits these observations?",
        options: [
          "Copper, because metals are brittle solids that shatter easily when hammered",
          "Graphite (a form of carbon), a non-metal that is brittle yet unusually conducts electricity",
          "Sodium, because Group 1 metals crumble into powder whenever they are struck",
          "Chlorine, because Group 7 halogens are dark grey solids that conduct electricity",
        ],
        answerIndex: 1,
        hint: "Think of the famous non-metal exception used in pencil leads and electrical electrodes.",
        explanation:
          "Graphite is a form of carbon — a brittle non-metal — that is the classic exception to the rule that non-metals are poor electrical conductors. A common exam mistake is assuming every solid electrical conductor must be a metal, overlooking graphite.",
        guideRef: "metals-nonmetals",
      },
      {
        id: "periodic-table-mcq-p5-q12",
        question:
          "Element M sits to the left of the zig-zag staircase line in the centre of the periodic table, while Element N sits to the right of the staircase line. Which prediction of their typical properties is most accurate?",
        options: [
          "Element M is a dull, brittle gas, whereas Element N is a dense, shiny solid",
          "Both elements are guaranteed to be low-melting-point gases with very low density",
          "Element M is an electrical insulator, whereas Element N conducts heat and rings when struck",
          "Element M is likely shiny, malleable and conductive, whereas Element N is likely dull, brittle if solid, and a poor conductor",
        ],
        answerIndex: 3,
        hint: "Recall which great family of elements occupies the left and centre versus the right of the staircase.",
        explanation:
          "Metals sit to the left of the staircase, on the left and in the centre of the table (typically shiny, malleable and good conductors), while non-metals sit to its right (often dull, brittle when solid, and poor conductors). A common trap is reversing which side of the staircase holds metals and non-metals.",
        guideRef: "metals-nonmetals",
      },
      {
        id: "periodic-table-mcq-p5-q13",
        question:
          "Both lithium and potassium react with water by losing their single outer electron. Why does potassium lose its outer electron more easily than lithium?",
        options: [
          "Potassium has more electrons in its outer shell than lithium, creating stronger outward push",
          "Potassium has fewer inner electron shells than lithium, so its nucleus pulls more weakly",
          "Potassium is a bigger atom with more inner shells, so greater distance and extra shielding weaken the nucleus's pull",
          "Potassium has a smaller proton number than lithium, so its nucleus holds electrons loosely",
        ],
        answerIndex: 2,
        hint: "Think about both the distance to the outer shell and what the extra inner shells do to the nucleus's pull.",
        explanation:
          "Going down Group 1, potassium's atom is larger (outer electron further from the nucleus) and has more inner shells creating extra shielding that partly blocks the nucleus's pull, so its outer electron is lost more easily. A frequent misconception is claiming potassium is more reactive because it has more outer electrons, when all Group 1 atoms have just 1 outer electron.",
        guideRef: "group-1",
      },
      {
        id: "periodic-table-mcq-p5-q14",
        question:
          "Calcium belongs to Group 2 (the alkaline earth metals), sitting right beside the Group 1 alkali metals. How does calcium's reaction with cold water compare with sodium's?",
        options: [
          "Calcium reacts steadily with cold water, but much less violently than sodium because Group 2 metals are less reactive than Group 1",
          "Calcium shows no reaction with water at all, because only Group 1 metals can react with water",
          "Calcium reacts twice as violently as sodium, because having 2 outer electrons doubles a metal's reactivity",
          "Calcium floats on water and bursts into a lilac flame, because it sits in the same group as potassium",
        ],
        answerIndex: 0,
        hint: "Compare the reactivity of Group 2 alkaline earth metals with the Group 1 metals directly beside them.",
        explanation:
          "Group 2 alkaline earth metals such as calcium and magnesium have 2 outer electrons and are reactive metals, but less reactive than the Group 1 alkali metals beside them — so calcium reacts steadily with cold water rather than violently like sodium. A common trap is thinking 2 outer electrons makes Group 2 more reactive than Group 1, or assuming Group 2 metals are completely unreactive.",
        guideRef: "group-1",
      },
      {
        id: "periodic-table-mcq-p5-q15",
        question:
          "When reacting with metals such as sodium, iodine reacts far less vigorously than chlorine. Which atomic-level explanation accounts for this drop in reactivity down Group 7?",
        options: [
          "Iodine has fewer electrons in its outer shell than chlorine, so it must capture extra electrons",
          "Iodine reacts by losing its outer electron, and larger atoms struggle to lose electrons",
          "Iodine is a metallic solid at the bottom of Group 7, whereas chlorine is a non-metal gas",
          "Iodine's larger atom puts its outer shell further from the nucleus with more inner-shell shielding, weakening its pull on an incoming electron",
        ],
        answerIndex: 3,
        hint: "Remember that halogens react by gaining an electron, and consider how atom size and inner shells affect that pull.",
        explanation:
          "Halogens react by gaining an electron into their outer shell; down Group 7, iodine's atom is larger with more inner shells providing extra shielding, so the positive nucleus grips an incoming electron less strongly than chlorine does. A classic misconception is thinking halogens lose electrons like Group 1 metals or that lower halogens have fewer than 7 outer electrons.",
        guideRef: "group-7",
      },
      {
        id: "periodic-table-mcq-p5-q16",
        question:
          "A student adds bromine water to two separate test tubes: Tube 1 holds sodium chloride solution and Tube 2 holds sodium iodide solution. What should happen in the two tubes?",
        options: [
          "Bromine displaces chlorine in Tube 1, while no reaction takes place in Tube 2",
          "No reaction takes place in Tube 1, while bromine displaces iodine in Tube 2",
          "Bromine displaces the halogen in both tubes because all halogens displace one another",
          "No reaction takes place in either tube because bromine is a liquid rather than a gas",
        ],
        answerIndex: 1,
        hint: "Check the top-to-bottom order of chlorine, bromine and iodine in Group 7, and remember reactivity decreases downwards.",
        explanation:
          "In Group 7, reactivity decreases going down (chlorine > bromine > iodine), so bromine cannot displace the more reactive chlorine in Tube 1, but it does displace the less reactive iodine from sodium iodide in Tube 2. A common mistake is reversing Group 7's trend (confusing it with Group 1) or thinking displacement works in either direction.",
        guideRef: "group-7",
      },
      {
        id: "periodic-table-mcq-p5-q17",
        question:
          "A student argues that argon (electron arrangement 2, 8, 8) is unreactive because it sits in Group 0 and therefore has zero electrons in its outer shell. What is wrong with this reasoning?",
        options: [
          "Argon actually has a full outer shell of 8 electrons, which is so stable that it has no tendency to gain, lose or share electrons",
          "Argon actually has 1 outer electron that is locked inside the nucleus where it cannot react",
          "Argon actually has 7 outer electrons and only fails to react because it is a colourless gas",
          "Argon is actually very reactive with hot metals, which is why it must be kept under oil",
        ],
        answerIndex: 0,
        hint: "Look closely at the last digit in argon's electron arrangement (2, 8, 8) and what makes an atom stable.",
        explanation:
          "Argon's electron arrangement of 2, 8, 8 shows a full outer shell of 8 electrons — not an empty shell — and that full outer shell is what makes noble gases stable and unreactive. One of the most common exam mistakes is reading 'Group 0' as meaning zero outer electrons rather than a full outer shell.",
        guideRef: "group-0",
      },
      {
        id: "periodic-table-mcq-p5-q18",
        question:
          "Engineers need a safe gas to fill a large airship so that it lifts off the ground without any risk of catching fire. Why is helium chosen ahead of neon or argon?",
        options: [
          "Helium is the only Group 0 gas with a full outer shell, whereas neon and argon can catch fire",
          "Helium glows bright orange-red in the sky so pilots can spot the airship from afar",
          "Helium reacts slowly with air to release hydrogen gas that pushes the airship upwards",
          "Helium is unreactive (inert) and much less dense than neon or argon, so it gives the most lift without any risk of burning",
        ],
        answerIndex: 3,
        hint: "Match the lifting job of an airship to the specific physical and chemical properties of helium.",
        explanation:
          "Helium is unreactive (full first shell of 2 electrons), so it cannot burn, and it is far lighter than air, so it gives plenty of lift. Neon and argon cannot burn either, but argon is denser than air, so it would not lift anything, and neon has about two-thirds of air's density, so it lifts much less than helium. A frequent trap is thinking neon or argon are flammable, or mixing up helium's properties with neon's orange-red glow in lighting signs.",
        guideRef: "group-0",
      },
      {
        id: "periodic-table-mcq-p5-q19",
        question:
          "In 1869, Dmitri Mendeleev left empty gaps in his periodic table and published predictions for the missing elements. Why did the later discovery of germanium turn those gaps into strong scientific evidence?",
        options: [
          "Germanium proved that every element in the universe had finally been discovered",
          "Germanium's measured properties closely matched Mendeleev's earlier predictions for that gap",
          "Germanium proved that ordering elements by atomic mass never causes any anomalies",
          "Germanium was the first noble gas ever isolated, completing Group 0 on the right",
        ],
        answerIndex: 1,
        hint: "Think about what happened when scientists compared real germanium with what Mendeleev had forecast.",
        explanation:
          "When germanium was discovered later, its real properties matched Mendeleev's predictions almost exactly, proving his table captured a true pattern in nature rather than guesswork. A common misconception is thinking Mendeleev left blanks by accident or that germanium removed all mass-ordering anomalies (proton-number ordering did that later).",
        guideRef: "trends-and-prediction",
      },
      {
        id: "periodic-table-mcq-p5-q20",
        question:
          "Rubidium sits directly below potassium in Group 1 of the periodic table. Using periodic trends, what should you predict when a small piece of rubidium is dropped into cold water?",
        options: [
          "It will sink to the bottom and remain completely unreactive like a noble gas",
          "It will fizz more gently than lithium because reactivity drops down every group",
          "It will react even more violently than potassium, releasing hydrogen gas and leaving an alkaline solution",
          "It will absorb hydrogen from the water and turn into a red-brown liquid",
        ],
        answerIndex: 2,
        hint: "Continue the reactivity trend down Group 1 from lithium to sodium to potassium.",
        explanation:
          "Because Group 1 reactivity increases down the group (larger atoms and more shielding make the single outer electron easier to lose), rubidium below potassium reacts even more violently with water, giving off hydrogen gas and forming an alkaline solution. A common trap is mistakenly applying Group 7's decreasing reactivity trend to Group 1.",
        guideRef: "trends-and-prediction",
      },
    ],
  },
  {
    id: "periodic-table-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "periodic-table-mcq-p6-q1",
        question:
          "A chemist passes an electric current through a clear, pure liquid and breaks it down chemically into two different gases, hydrogen and oxygen. What does this result prove about the starting liquid?",
        options: [
          "It must be an element because it started out as a single pure substance",
          "It cannot be an element, because an element cannot be broken down chemically into simpler substances",
          "It must be a noble gas because two invisible gases appeared at the end",
          "It must be a liquid metal element because electricity passed through it",
        ],
        answerIndex: 1,
        hint: "Check the exact scientific definition of an element in terms of chemical breakdown.",
        explanation:
          "An element is made of only one kind of atom and cannot be broken down into anything simpler by chemical means, so a liquid that splits chemically into hydrogen and oxygen cannot be an element (it is a compound, water). A common student trap is thinking every pure substance must be an element.",
        guideRef: "what-is-pt",
      },
      {
        id: "periodic-table-mcq-p6-q2",
        question:
          "A student wonders why chemists do not list the 118 known elements in alphabetical order from Actinium to Zirconium so names are easier to find. What crucial power would an alphabetical table lose?",
        options: [
          "An alphabetical table could not print an element's chemical symbol or atomic number",
          "An alphabetical table would force all 118 elements into a single vertical column",
          "An alphabetical table would stop alkali metals and halogens from reacting chemically",
          "Elements with similar properties would no longer line up in columns, so position could not predict behaviour",
        ],
        answerIndex: 3,
        hint: "Think about what makes the periodic table far more useful than a simple list of names.",
        explanation:
          "The periodic table is arranged so that elements with similar behaviour fall into the same vertical column, allowing chemists to predict an element's properties directly from its position — a pattern an alphabetical list would completely scramble. A common misconception is treating the periodic table as just an index for looking up element names.",
        guideRef: "what-is-pt",
      },
      {
        id: "periodic-table-mcq-p6-q3",
        question:
          "A neutral atom of argon has an atomic number of 18 and a mass number of 40. Which combination of protons, neutrons and electrons does this atom contain?",
        options: [
          "18 protons, 22 neutrons and 18 electrons",
          "18 protons, 40 neutrons and 18 electrons",
          "22 protons, 18 neutrons and 22 electrons",
          "18 protons, 18 neutrons and 40 electrons",
        ],
        answerIndex: 0,
        hint: "Use atomic number for protons (and electrons in a neutral atom), then subtract to find neutrons.",
        explanation:
          "Atomic number 18 gives 18 protons and (in a neutral atom) 18 electrons, while neutrons = mass number − atomic number = 40 − 18 = 22. A very frequent exam mistake is taking the mass number (40) directly as the number of neutrons without subtracting the atomic number.",
        guideRef: "atomic-structure",
      },
      {
        id: "periodic-table-mcq-p6-q4",
        question:
          "A student suggests four possible electron arrangements for a neutral potassium atom (19 electrons). Which arrangement correctly follows the shell-filling pattern?",
        options: [
          "2, 8, 9 — keeping all remaining electrons packed into the third shell",
          "8, 8, 2, 1 — filling the biggest shells closest to the central nucleus first",
          "2, 8, 8, 1 — filling from the inside out up to 2, then 8, then 8 before starting a fourth shell",
          "2, 9, 8 — expanding the second shell so it holds one extra electron",
        ],
        answerIndex: 2,
        hint: "Apply the 2, 8, 8 capacity rule starting from the innermost shell closest to the nucleus.",
        explanation:
          "Electrons fill shells from the inside out using the 2, 8, 8 pattern (for the first 20 elements), so 19 electrons fill 2 in the first shell, 8 in the second, 8 in the third, and the remaining 1 in the fourth shell (2, 8, 8, 1). A classic error is stuffing 9 electrons into the third shell (2, 8, 9) instead of starting a new shell.",
        guideRef: "atomic-structure",
      },
      {
        id: "periodic-table-mcq-p6-q5",
        question:
          "An element sits in Group 7 and Period 2 of the periodic table. What is the electron arrangement of one of its neutral atoms?",
        options: [
          "7, 2",
          "2, 8, 7",
          "2, 5",
          "2, 7",
        ],
        answerIndex: 3,
        hint: "Period 2 tells you how many shells are occupied, and Group 7 tells you how many electrons sit in the outer shell.",
        explanation:
          "Being in Period 2 means the atom uses 2 occupied shells (first shell full with 2), and being in Group 7 means it has 7 electrons in its outer shell, giving 2, 7 (fluorine). Common traps include reversing the numbers to write 7, 2 (ignoring the 2-electron limit of the first shell) or writing 2, 8, 7 (which has 3 shells, putting it in Period 3).",
        guideRef: "groups-and-periods",
      },
      {
        id: "periodic-table-mcq-p6-q6",
        question:
          "Lithium (2, 1) and sodium (2, 8, 1) are both highly reactive metals, yet sodium sits directly beneath lithium in a column rather than beside it in a row. Why are they stacked vertically instead of side by side?",
        options: [
          "Horizontal rows group reactive metals together, whereas vertical columns separate metals from non-metals",
          "Both have 1 outer electron (putting them in Group 1), while sodium uses an extra shell (putting it one period lower)",
          "Sodium has 2 more outer electrons than lithium, so it must step down into the next row",
          "Vertical columns order elements purely by mass number without taking electron shells into account",
        ],
        answerIndex: 1,
        hint: "Compare both their outer-shell electrons and their total number of occupied shells.",
        explanation:
          "Elements with the same number of outer electrons (1 each) line up vertically in the same group (Group 1) because they react similarly, while sodium's extra shell (3 shells versus lithium's 2) places it one period lower. A frequent misconception is mixing up what groups (columns) and periods (rows) represent.",
        guideRef: "groups-and-periods",
      },
      {
        id: "periodic-table-mcq-p6-q7",
        question:
          "Graphite (the 'lead' in pencils) is a non-metal form of carbon, yet it conducts electricity well enough to be used in electrodes. How should a scientist treat the general rule that 'non-metals are electrical insulators'?",
        options: [
          "Keep it as a reliable general pattern for predicting non-metal behaviour, while explicitly noting graphite as a known exception",
          "Abandon the distinction between metals and non-metals because a single exception makes a scientific rule useless",
          "Move carbon to the left of the staircase line and reclassify all forms of carbon as typical metals",
          "Ignore graphite's electrical conductivity so that the rule appears to have no exceptions at all",
        ],
        answerIndex: 0,
        hint: "Consider how scientists use patterns that hold true almost always even when a famous exception exists.",
        explanation:
          "A rule that holds for almost all non-metals remains highly useful for predicting behaviour, as long as scientists explicitly recognise known exceptions like graphite. A common exam mistake is either stating that all non-metals are insulators without noting graphite, or thinking one exception invalidates the whole classification.",
        guideRef: "metals-nonmetals",
      },
      {
        id: "periodic-table-mcq-p6-q8",
        question:
          "Silicon sits right along the zig-zag staircase line of the periodic table and shows a mix of metallic and non-metallic properties. Which statement correctly describes silicon and the overall split of the periodic table?",
        options: [
          "Silicon is a noble gas, and roughly half of all known elements are non-metals",
          "Silicon is an alkali metal, and every element near the staircase is a soft liquid",
          "Silicon is a metalloid with in-between properties, while most elements on the table are metals",
          "Silicon is a halogen, and most elements in the periodic table are brittle non-metals",
        ],
        answerIndex: 2,
        hint: "Recall the name for elements with mixed properties near the staircase and which family makes up most of the table.",
        explanation:
          "Elements near the staircase such as silicon have a mix of properties and are called metalloids, while the majority of elements on the periodic table are metals (on the left and centre). A common misconception is assuming every element is a metal or that metals and non-metals split the table equally.",
        guideRef: "metals-nonmetals",
      },
      {
        id: "periodic-table-mcq-p6-q9",
        question:
          "A teacher drops a small piece of an unlabelled Group 1 metal into cold water. It floats, melts into a silvery ball, and zips rapidly across the surface fizzing strongly without bursting into a lilac flame. Which metal is it most likely to be?",
        options: [
          "Lithium, because lithium melts into a silvery ball and ignites immediately",
          "Sodium, because sodium melts into a ball and zips across the water, reacting faster than lithium but less violently than potassium",
          "Potassium, because potassium only fizzes gently without catching fire",
          "Calcium, because Group 2 alkaline earth metals float and melt into balls on cold water",
        ],
        answerIndex: 1,
        hint: "Compare the three Group 1 water reactions: gentle fizzing, melting into a zipping ball, and igniting with a lilac flame.",
        explanation:
          "In cold water, lithium fizzes gently, sodium melts into a ball and zips about, and potassium reacts so violently it ignites with a lilac flame — so the observation identifies sodium. A common mistake is mixing up the violence of lithium, sodium and potassium or assuming potassium is the calmest.",
        guideRef: "group-1",
      },
      {
        id: "periodic-table-mcq-p6-q10",
        question:
          "A teacher cuts a lump of sodium with a knife: the freshly cut face looks shiny for a moment before dulling quickly in air, and when dropped into water it fizzes vigorously and leaves an alkaline solution. Why do both changes occur?",
        options: [
          "Sodium is a brittle non-metal that dissolves in air and forms an acidic solution in water",
          "Sodium is completely unreactive in air and only turns dull because of the oil coating it",
          "Sodium is an inert metal that melts on contact with air and releases oxygen gas in water",
          "Sodium is an extremely reactive alkali metal that reacts with oxygen and moisture in air and forms an alkaline solution with water",
        ],
        answerIndex: 3,
        hint: "Link why alkali metals are kept under oil to what happens when they touch air or water.",
        explanation:
          "Alkali metals are extremely reactive — that is why freshly cut sodium tarnishes rapidly with oxygen and water in air (requiring storage under oil) and why reacting with water releases hydrogen and leaves an alkaline solution. A classic misconception is calling Group 1 metals unreactive or confusing them with Group 0 noble gases.",
        guideRef: "group-1",
      },
      {
        id: "periodic-table-mcq-p6-q11",
        question:
          "Unlike iron or copper, lithium, sodium and potassium are soft enough to slice with a knife and float on water. How do chemists classify these three elements?",
        options: [
          "As unusual metals (Group 1 alkali metals) that have low density and softness while still belonging to the metal family",
          "As non-metals placed on the far left of the table by mistake because they float on water",
          "As metalloids because only elements on the staircase line can be soft solids",
          "As typical metals, because nearly all metals in the periodic table float on water",
        ],
        answerIndex: 0,
        hint: "Recall what makes Group 1 elements stand out compared with everyday metals like iron.",
        explanation:
          "Lithium, sodium and potassium are genuine metals on the far left of the periodic table, but Group 1 alkali metals are unusual metals because they are soft and have low density (floating on water). A common trap is thinking an element cannot be a metal unless it is hard and dense, or assuming most metals float.",
        guideRef: "group-1",
      },
      {
        id: "periodic-table-mcq-p6-q12",
        question:
          "When gently warmed, a dark grey solid halogen forms a striking purple vapour, while the halogen sitting directly above it in Group 7 is a red-brown liquid giving off a choking vapour. Which pair of halogens is being described?",
        options: [
          "Chlorine (dark grey solid) and fluorine (red-brown liquid)",
          "Astatine (dark grey solid) and chlorine (red-brown liquid)",
          "Iodine (dark grey solid) and bromine (red-brown liquid)",
          "Bromine (dark grey solid) and iodine (red-brown liquid)",
        ],
        answerIndex: 2,
        hint: "Trace the Group 7 halogens from top to bottom: pale yellow gas, green-yellow gas, red-brown liquid, dark grey solid.",
        explanation:
          "Iodine is a dark grey solid that produces a purple vapour when warmed, and directly above it sits bromine, a red-brown liquid that gives off a choking vapour. Students often lose marks by swapping bromine and iodine or forgetting that fluorine and chlorine are both gases at room temperature.",
        guideRef: "group-7",
      },
      {
        id: "periodic-table-mcq-p6-q13",
        question:
          "At room temperature, fluorine and chlorine are gases, bromine is a liquid, and iodine is a solid. What trend in melting and boiling points down Group 7 does this evidence show?",
        options: [
          "Melting and boiling points rise as you move down Group 7 from fluorine to iodine",
          "Melting and boiling points fall as you move down Group 7 alongside reactivity",
          "All halogens share the same boiling point, and only their colours change down the group",
          "Melting points peak at bromine in the middle of the group and drop again at iodine",
        ],
        answerIndex: 0,
        hint: "A substance that is still solid at room temperature has a much higher melting point than a gas.",
        explanation:
          "Shifting from gas (fluorine, chlorine) to liquid (bromine) to solid (iodine) at room temperature shows that melting and boiling points increase going down Group 7. A common student mistake is assuming melting and boiling points decrease down Group 7 just because chemical reactivity decreases down the group.",
        guideRef: "group-7",
      },
      {
        id: "periodic-table-mcq-p6-q14",
        question:
          "Without memorising a specific test result, a student reads the periodic table and sees that Halogen P sits higher up in Group 7 than Halogen Q. Which displacement outcome can the student safely predict?",
        options: [
          "Halogen Q will displace Halogen P from P's compound, because lower halogens are more reactive",
          "Both halogens will displace each other equally, because both have 7 outer electrons",
          "Neither halogen will react with the other's compound, because halogens are inert pairs of atoms",
          "Halogen P will displace Halogen Q from Q's compound, because reactivity decreases down Group 7",
        ],
        answerIndex: 3,
        hint: "Use Group 7's reactivity trend to decide whether the upper or lower halogen is more reactive.",
        explanation:
          "Because halogen reactivity decreases down Group 7, Halogen P (higher up) is more reactive than Halogen Q (lower down) and will displace Q from its compound. A common trap is applying Group 1's increasing-reactivity trend to Group 7 and predicting that the lower halogen wins.",
        guideRef: "group-7",
      },
      {
        id: "periodic-table-mcq-p6-q15",
        question:
          "Sodium (2, 8, 1) and chlorine (2, 8, 7) are both very reactive, whereas neon (2, 8) and argon (2, 8, 8) are unreactive. How does the noble-gas 'full outer shell' idea explain why both sodium and chlorine react so readily?",
        options: [
          "Both sodium and chlorine must gain 8 new electrons before they can reach a stable shell",
          "Sodium easily loses its 1 outer electron and chlorine easily gains 1 electron, each achieving a stable full outer shell like a noble gas",
          "Sodium gains 7 electrons while chlorine loses 7 electrons so neither ends up with a noble-gas shell",
          "Both atoms react in order to empty every electron shell completely, just like Group 0 gases",
        ],
        answerIndex: 1,
        hint: "Count how many electrons sodium is above a full shell and how many chlorine is short of a full shell.",
        explanation:
          "Noble gases have a stable full outer shell; sodium (1 outer electron) can reach that full-shell stability by losing just 1 electron, while chlorine (7 outer electrons) reaches it by gaining just 1 electron — making both very reactive for opposite reasons. A common misconception is thinking atoms aim for an empty outer shell like Group 0.",
        guideRef: "group-0",
      },
      {
        id: "periodic-table-mcq-p6-q16",
        question:
          "If an ordinary filament light bulb were filled with normal air instead of argon, the white-hot metal filament would quickly react and burn out. Why does filling the bulb with argon solve this problem?",
        options: [
          "Argon cools the filament to freezing point so it never gets hot while glowing",
          "Argon reacts steadily with the hot filament to build a protective oxide coating",
          "Argon has a full outer shell (2, 8, 8) and is unreactive, so it will not react with the hot metal",
          "Argon is lighter than air and rises away from the hot filament into the neck of the bulb",
        ],
        answerIndex: 2,
        hint: "Link argon's electron arrangement (2, 8, 8) to what happens when it touches a hot metal.",
        explanation:
          "Argon's full outer shell (2, 8, 8) makes it chemically unreactive (inert), so it surrounds the hot metal filament without reacting with it. A frequent trap is thinking argon protects metal by reacting to coat it, or confusing argon's inertness with helium's low density or MRI-cooling role.",
        guideRef: "group-0",
      },
      {
        id: "periodic-table-mcq-p6-q17",
        question:
          "Krypton sits directly below argon in Group 0 of the periodic table. Even without memorising krypton's electron count, what can you accurately predict about it?",
        options: [
          "It has 1 outer electron and reacts explosively when placed in cold water",
          "It is a dark grey solid halogen that displaces iodine from sodium iodide",
          "It has only 2 electrons in total, making it just as light as helium",
          "It has a full outer shell of electrons, making it an extremely unreactive gas",
        ],
        answerIndex: 3,
        hint: "Remember what every element in Group 0 shares because of its outer electron shell.",
        explanation:
          "Every Group 0 noble gas — including helium, neon, argon, krypton, xenon and radon — has a full, stable outer shell and is therefore extremely unreactive (inert). A common trap is assuming reactivity rises down Group 0 like Group 1, or assuming every noble gas has only 2 electrons like helium.",
        guideRef: "group-0",
      },
      {
        id: "periodic-table-mcq-p6-q18",
        question:
          "Going down any group, atoms get bigger with more inner electron shells creating stronger shielding. How can this exact same cause make Group 1 MORE reactive going down yet Group 7 LESS reactive going down?",
        options: [
          "Weaker nuclear pull makes it easier for Group 1 metals to lose their outer electron, but harder for Group 7 halogens to capture an incoming electron",
          "Inner-shell shielding only occurs in metals on the left of the table and disappears in non-metals",
          "Group 1 atoms shrink going down the column while Group 7 atoms grow larger going down",
          "Group 1 metals react by gaining electrons whereas Group 7 halogens react by losing electrons",
        ],
        answerIndex: 0,
        hint: "Compare what Group 1 atoms try to do with an electron versus what Group 7 atoms try to do.",
        explanation:
          "Greater distance and more inner-shell shielding weaken the nucleus's pull on outer electrons down every group: that helps Group 1 metals lose their single outer electron more easily (more reactive), but hinders Group 7 halogens from attracting and gaining an incoming electron (less reactive). A major misconception is claiming reactivity increases down both groups or reversing which group gains and which loses electrons.",
        guideRef: "trends-and-prediction",
      },
      {
        id: "periodic-table-mcq-p6-q19",
        question:
          "Moving step by step across Period 3 from sodium on the left to argon on the right, which two gradual changes happen together?",
        options: [
          "The number of occupied electron shells rises by one each step, and elements shift from non-metals to metals",
          "The number of outer electrons stays fixed at 3, and every element reacts vigorously with water",
          "The number of outer electrons increases by one each step, and elements change gradually from metals to non-metals",
          "The atomic number decreases by one each step, and the elements become softer and shinier",
        ],
        answerIndex: 2,
        hint: "Recall what stays constant across a period (shell count) and what steps up by one at every box.",
        explanation:
          "Across a period from left to right, the number of occupied shells stays constant while atomic number and outer-shell electrons increase by one each step, and elements shift gradually from metals on the left to non-metals on the right. A frequent error is confusing across-period changes with down-group trends (where the number of shells increases).",
        guideRef: "trends-and-prediction",
      },
      {
        id: "periodic-table-mcq-p6-q20",
        question:
          "In a section of Group 7, Element E sits directly below fluorine (a pale yellow, extremely reactive gas) and directly above bromine (a red-brown, moderately reactive liquid). Which prediction best matches Element E?",
        options: [
          "A soft, low-density metal that floats on water and burns with a lilac flame",
          "A reactive non-metal gas that is less reactive than fluorine yet more reactive than bromine",
          "A dark grey solid that is less reactive than bromine and cannot displace iodine",
          "An unreactive gas with a full outer shell used to shield hot metal during welding",
        ],
        answerIndex: 1,
        hint: "Place Element E smoothly between fluorine above it and bromine below it in Group 7.",
        explanation:
          "Sitting between fluorine and bromine in Group 7, Element E (chlorine) follows the smooth group trends: it is a reactive non-metal gas whose reactivity lies below fluorine's and above bromine's. A common mistake is reversing the Group 7 reactivity trend to make Element E less reactive than bromine, or picking properties from Group 1 or Group 0.",
        guideRef: "trends-and-prediction",
      },
    ],
  },
];
