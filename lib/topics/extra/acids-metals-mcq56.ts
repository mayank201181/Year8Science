import type { MCQ, Paper } from "../../types";

export const acidsMetalsExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "acids-metals-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "acids-metals-mcq-p5-q1",
        question:
          "A student stirs black copper oxide powder into pure water and sees it sink without dissolving, whereas sodium hydroxide dissolves completely to form a clear, colourless solution. Why does copper oxide still count as a base even though it is not an alkali?",
        options: [
          "Because it releases hydrogen ions when stirred into pure water",
          "Because every dark metal compound is automatically classified as a base",
          "Because it can neutralise an acid, while only bases that dissolve in water are alkalis",
          "Because any solid that sinks in pure water must be alkaline",
        ],
        answerIndex: 2,
        hint: "Compare the definition of a base with the extra property a base needs to be called an alkali.",
        explanation:
          "A base is any substance that can neutralise an acid, so insoluble copper oxide is still a base. An alkali is specifically a soluble base, which is why sodium hydroxide is both a base and an alkali while copper oxide is not. A common misconception is assuming that all bases are alkalis or that a substance must dissolve in water to neutralise an acid.",
        guideRef: "acids-bases-alkalis",
      },
      {
        id: "acids-metals-mcq-p5-q2",
        question:
          "In a chemistry test, Solution X has a pH of 3 and Solution Y has a pH of 5. How does the concentration of hydrogen ions (H⁺) in Solution X compare with that in Solution Y?",
        options: [
          "Solution X has 100 times the hydrogen-ion concentration of Solution Y",
          "Solution X has 2 times the hydrogen-ion concentration of Solution Y",
          "Solution Y has 100 times the hydrogen-ion concentration of Solution X",
          "Solution Y has 2 times the hydrogen-ion concentration of Solution X",
        ],
        answerIndex: 0,
        hint: "Each step of 1 down the pH scale multiplies the hydrogen-ion concentration by 10.",
        explanation:
          "Each drop of 1 pH unit increases the hydrogen-ion concentration tenfold: pH 3 has 10 times the H⁺ concentration of pH 4 and 100 times that of pH 5. Two classic traps are subtracting 5 − 3 to claim '2 times' instead of multiplying by 10 twice, or thinking a higher pH means more hydrogen ions.",
        guideRef: "ph-scale",
      },
      {
        id: "acids-metals-mcq-p5-q3",
        question:
          "A pupil adds three drops of universal indicator to an unlabelled colourless cleaning spray and sees the liquid turn blue. Using the standard colour chart, what can the pupil conclude?",
        options: [
          "The spray is completely neutral with an exact pH of 7",
          "The spray is mildly acidic with a pH of about 5 to 6",
          "The spray is a strong acid with a very high H⁺ concentration",
          "The spray is alkaline with an approximate pH between 8 and 11",
        ],
        answerIndex: 3,
        hint: "Recall the universal indicator sequence from red at pH 0–2 through green at pH 7 to purple at pH 12–14.",
        explanation:
          "On the standard universal indicator chart, blue corresponds to an alkaline solution of roughly pH 8–11 (while purple indicates roughly pH 12–14 and green indicates neutral pH 7). Students sometimes confuse universal indicator's colours or forget that blue lies on the alkaline side above pH 7.",
        guideRef: "indicators",
      },
      {
        id: "acids-metals-mcq-p5-q4",
        question:
          "Two reagent bottles both hold hydrochloric acid: Bottle P is dilute and Bottle Q is concentrated. In terms of particles, why is a spill from Bottle Q far more dangerous?",
        options: [
          "Bottle Q contains larger water particles that attack skin faster",
          "Bottle Q has many more acid particles packed into each unit volume",
          "Bottle Q contains a strong acid whereas Bottle P has changed into a weak acid",
          "Bottle Q contains hydroxide ions as well as hydrogen ions",
        ],
        answerIndex: 1,
        hint: "Think about how crowded the dissolved acid particles are in a concentrated versus a dilute solution.",
        explanation:
          "A concentrated acid has a large amount of acid dissolved in little water, meaning far more acid particles per unit volume can attack living tissue on contact. A frequent trap is confusing concentration with strength by claiming that diluting hydrochloric acid turns it into a chemically weak acid.",
        guideRef: "properties-safety",
      },
      {
        id: "acids-metals-mcq-p5-q5",
        question:
          "Priya pours 25 cm³ of dilute hydrochloric acid into a beaker and stirs in only 5 cm³ of dilute sodium hydroxide — not enough to react with all the acid. What will a pH meter read afterwards?",
        options: [
          "Exactly pH 7, because mixing an acid and an alkali always produces a neutral mixture",
          "Above pH 7, because sodium hydroxide instantly makes the whole beaker alkaline",
          "Still below pH 7, because some unreacted hydrochloric acid remains in the beaker",
          "Exactly pH 14, because neutralisation raises the alkali's pH",
        ],
        answerIndex: 2,
        hint: "Check whether all of the acid has been used up, and think about what leftover chemical controls the final pH.",
        explanation:
          "The amounts of acid and alkali matter: adding too little sodium hydroxide neutralises only part of the hydrochloric acid, leaving unreacted acid behind so the solution stays acidic (below pH 7). A classic student misconception is thinking that mixing any amounts of acid and alkali automatically gives pH 7.",
        guideRef: "neutralisation",
      },
      {
        id: "acids-metals-mcq-p5-q6",
        question:
          "Four identical test tubes hold equal volumes of the same dilute hydrochloric acid. Equal strips of magnesium, zinc, iron and copper are dropped in at the same time. Which set of observations matches the reactivity series?",
        options: [
          "Magnesium: vigorous fizz; zinc: steady moderate fizz; iron: slow gentle fizz; copper: no bubbles",
          "Copper: vigorous fizz; iron: steady moderate fizz; zinc: slow gentle fizz; magnesium: no bubbles",
          "Magnesium: vigorous fizz; zinc: vigorous fizz; iron: no bubbles; copper: slow gentle fizz",
          "All four metals bubble at the exact same rate because they are in the same acid",
        ],
        answerIndex: 0,
        hint: "Place magnesium, zinc, iron, hydrogen and copper in order from most to least reactive.",
        explanation:
          "Speed of fizzing follows the reactivity series: magnesium is highest and fizzes vigorously, zinc gives a steady moderate fizz, iron fizzes slowly, and copper sits below hydrogen so it does not react with dilute acid at all. A common mistake is claiming every metal fizzes in acid or reversing the reactivity order.",
        guideRef: "acid-metal",
      },
      {
        id: "acids-metals-mcq-p5-q7",
        question:
          "Carbon dioxide from reacting chalk (calcium carbonate) with dilute acid is bubbled through clear limewater, turning it milky. What chemical change causes this cloudiness?",
        options: [
          "Hydrogen gas burns inside the tube and creates white foam",
          "The acid boils the limewater until white salt crystals settle out",
          "Acid vapour travels down the tube and bleaches the clear liquid white",
          "Carbon dioxide reacts with calcium hydroxide to form a fine white precipitate of calcium carbonate",
        ],
        answerIndex: 3,
        hint: "Remember what chemical limewater is made of and what insoluble white solid forms when carbon dioxide bubbles into it.",
        explanation:
          "Limewater is a solution of calcium hydroxide; when carbon dioxide is bubbled through it, a fine white precipitate of insoluble calcium carbonate forms, making the liquid look milky or cloudy. Students often mistakenly attribute the cloudiness to acid splashes or confuse the carbon dioxide test with hydrogen.",
        guideRef: "acid-carbonate",
      },
      {
        id: "acids-metals-mcq-p5-q8",
        question:
          "After a small piece of sodium finishes fizzing on cold water, a teacher adds universal indicator to the leftover liquid and it turns purple. Which product turned the water alkaline?",
        options: [
          "Dissolved hydrogen gas left behind in the trough",
          "Sodium hydroxide dissolved in the water",
          "Sodium chloride produced directly from pure water",
          "Solid sodium oxide sinking unchanged to the bottom",
        ],
        answerIndex: 1,
        hint: "Recall the word equation for a very reactive metal reacting with cold water.",
        explanation:
          "Reactive metals follow the pattern metal + water → metal hydroxide + hydrogen, so sodium + water → sodium hydroxide + hydrogen. Sodium hydroxide is a soluble base (an alkali), which turns universal indicator purple. A common trap is thinking hydrogen gas makes the water alkaline or writing sodium chloride when no hydrochloric acid is present.",
        guideRef: "reactivity-series",
      },
      {
        id: "acids-metals-mcq-p5-q9",
        question:
          "In industry, heating iron oxide with carbon produces iron metal, yet heating aluminium oxide with carbon yields no aluminium metal. Where must carbon sit in the reactivity series?",
        options: [
          "Below aluminium but above iron",
          "Above both aluminium and iron",
          "Below both iron and copper",
          "At the very top above potassium",
        ],
        answerIndex: 0,
        hint: "A substance can only displace another element from its oxide if it is more reactive than that element.",
        explanation:
          "Because carbon displaces iron from iron oxide, carbon must be more reactive than iron; because carbon cannot displace aluminium from aluminium oxide, carbon must be less reactive than aluminium. Putting carbon above aluminium or below iron reverses how displacement predicts extraction.",
        guideRef: "displacement",
      },
      {
        id: "acids-metals-mcq-p5-q10",
        question:
          "During a supervised demonstration, a teacher heats a strip of magnesium ribbon in air with tongs and warns the class not to stare directly at it. What is observed and what new solid forms?",
        options: [
          "Gentle orange sparks and a black powder of magnesium carbonate",
          "A pale blue flame and a green liquid of magnesium hydroxide",
          "A dazzling bright white flame and a white powder of magnesium oxide",
          "No reaction at all because magnesium reacts only with acids and not oxygen",
        ],
        answerIndex: 2,
        hint: "Use the pattern metal + oxygen → metal oxide and recall how reactive magnesium burns in air.",
        explanation:
          "Magnesium is high in the reactivity series and burns vigorously in oxygen with a dazzling bright white flame to form a white powder of magnesium oxide (2Mg + O₂ → 2MgO). A typical trap is confusing magnesium's blinding white flame with iron's orange sparks or naming a carbonate when no carbon is reacting.",
        guideRef: "metal-oxygen",
      },
      {
        id: "acids-metals-mcq-p5-q11",
        question:
          "A student lights a wooden splint, blows out the flame so only a glowing ember remains, and pushes it into a test tube of unknown gas. The splint bursts back into flame. Which gas is present and why?",
        options: [
          "Hydrogen, because hydrogen quietly relights smouldering embers",
          "Carbon dioxide, because carbon dioxide supplies fuel to glowing wood",
          "Nitrogen, because extra nitrogen makes embers glow hotter",
          "Oxygen, because oxygen supports burning and causes the glowing splint to relight",
        ],
        answerIndex: 3,
        hint: "Match the glowing splint test — not the lit splint test — to the gas that supports combustion.",
        explanation:
          "Oxygen supports burning, so plunging a glowing splint into oxygen makes it relight and burst back into flame. A very common exam mix-up is confusing the glowing splint test for oxygen with the lit splint squeaky-pop test for hydrogen.",
        guideRef: "oxygen-gas-test",
      },
      {
        id: "acids-metals-mcq-p5-q12",
        question:
          "When making pure, dry copper sulfate crystals from dilute sulfuric acid and insoluble copper oxide, a student keeps adding copper oxide until unreacted black powder stays at the bottom. Why is excess solid added?",
        options: [
          "To make the solution strongly alkaline so larger crystals grow",
          "To make sure all the sulfuric acid reacts so no leftover acid contaminates the salt",
          "To stop water from evaporating during gentle heating",
          "To avoid needing to filter the mixture before crystallisation",
        ],
        answerIndex: 1,
        hint: "Consider what would be left dissolved alongside the copper sulfate if you stopped adding copper oxide too early.",
        explanation:
          "Adding insoluble copper oxide in excess guarantees every bit of sulfuric acid is used up; the leftover solid can easily be filtered off, leaving pure copper sulfate solution with no acid contamination. Students often mistakenly think excess solid eliminates filtration, when in fact filtration is needed next to remove that excess.",
        guideRef: "making-a-salt",
      },
      {
        id: "acids-metals-mcq-p5-q13",
        question:
          "A student compares vinegar from a kitchen, ammonia cleaning spray, and magnesium hydroxide paste. Which classification matches all three substances accurately?",
        options: [
          "Vinegar contains an acid (ethanoic acid); ammonia spray is an alkali; magnesium hydroxide is a base",
          "Vinegar is an alkali; ammonia spray is neutral; magnesium hydroxide is an acid",
          "Vinegar contains hydrochloric acid; ammonia spray is an acid; magnesium hydroxide is neutral",
          "All three are alkalis because they are used for everyday household or lab tasks",
        ],
        answerIndex: 0,
        hint: "Link vinegar to its everyday acid name, ammonia spray to soluble bases, and metal hydroxides to bases.",
        explanation:
          "Vinegar contains ethanoic (acetic) acid, ammonia in cleaning sprays is a common alkali (soluble base), and magnesium hydroxide is a metal hydroxide base. A common mistake is mixing up vinegar's ethanoic acid with stomach hydrochloric acid or calling every cleaning product an acid.",
        guideRef: "acids-bases-alkalis",
      },
      {
        id: "acids-metals-mcq-p5-q14",
        question:
          "Why might a laboratory technician deliberately pick plain litmus paper rather than universal indicator for a rapid quality check?",
        options: [
          "Litmus paper gives an exact numerical pH without needing a colour chart",
          "Litmus paper reveals whether an acid is chemically strong or weak",
          "Litmus gives a fast yes/no check for acid or alkali when an approximate pH number is not needed",
          "Universal indicator cannot detect alkaline solutions above pH 7",
        ],
        answerIndex: 2,
        hint: "Think about the practical advantage of having just two clear colours (red or blue) during a quick check.",
        explanation:
          "Plain litmus only changes between red (acid) and blue (alkali), making it fast and clear when you only need a simple acid-or-alkali check rather than matching shades on a universal indicator chart. A frequent misconception is claiming litmus gives an exact pH or measures acid strength.",
        guideRef: "indicators",
      },
      {
        id: "acids-metals-mcq-p5-q15",
        question:
          "During the neutralisation of dilute hydrochloric acid with sodium hydroxide solution, which pair of ions combines directly to make water?",
        options: [
          "Sodium ions (Na⁺) and chloride ions (Cl⁻)",
          "Hydrogen ions (H⁺) and chloride ions (Cl⁻)",
          "Sodium ions (Na⁺) and hydroxide ions (OH⁻)",
          "Hydrogen ions (H⁺) and hydroxide ions (OH⁻)",
        ],
        answerIndex: 3,
        hint: "Think about which ion comes from the acid and which ion comes from the alkali to form H₂O.",
        explanation:
          "In acid–alkali neutralisation, hydrogen ions (H⁺) from the acid join with hydroxide ions (OH⁻) from the alkali to form water (H₂O), while sodium and chloride ions make the salt sodium chloride. Students often mix up the salt-forming ions (Na⁺ and Cl⁻) with the water-forming ions.",
        guideRef: "neutralisation",
      },
      {
        id: "acids-metals-mcq-p5-q16",
        question:
          "A strip of zinc is placed in dilute sulfuric acid and gives off a steady stream of gas bubbles. Which word equation correctly shows this reaction?",
        options: [
          "zinc + sulfuric acid → zinc sulfate + water",
          "zinc + sulfuric acid → zinc sulfate + hydrogen",
          "zinc + sulfuric acid → zinc chloride + hydrogen",
          "zinc + sulfuric acid → zinc sulfate + carbon dioxide",
        ],
        answerIndex: 1,
        hint: "Apply the general pattern acid + metal → salt + hydrogen, and match sulfuric acid to its salt ending.",
        explanation:
          "A reactive metal plus an acid produces a salt and hydrogen gas, and sulfuric acid always forms sulfate salts, giving zinc + sulfuric acid → zinc sulfate + hydrogen. Classic exam traps are writing water (which forms with bases/oxides) or carbon dioxide (which forms with carbonates) instead of hydrogen.",
        guideRef: "acid-metal",
      },
      {
        id: "acids-metals-mcq-p5-q17",
        question:
          "A student compares four metals: calcium, aluminium, iron and silver. Using the reactivity series, which prediction is correct?",
        options: [
          "Calcium is more reactive than aluminium, and iron reacts with dilute acid while silver does not",
          "Aluminium is more reactive than calcium, and silver reacts faster with acid than iron",
          "Iron sits above aluminium, and all four metals fizz violently in cold water",
          "Silver sits just above hydrogen, so it produces a slow stream of bubbles in dilute acid",
        ],
        answerIndex: 0,
        hint: "Check the reactivity ladder: K > Na > Ca > Mg > Al > Zn > Fe > (H) > Cu > Ag > Au.",
        explanation:
          "In the series K > Na > Ca > Mg > Al > Zn > Fe > (H) > Cu > Ag > Au, calcium sits above aluminium, iron sits above hydrogen (so it reacts with dilute acid), and silver sits below hydrogen (so it does not react with dilute acid). A common error is assuming shiny metals like silver react slowly with acids rather than not at all.",
        guideRef: "reactivity-series",
      },
      {
        id: "acids-metals-mcq-p5-q18",
        question:
          "When a teacher cuts a soft lump of sodium with a knife, the newly exposed shiny silver surface turns dull in just a few seconds. What causes this rapid tarnishing?",
        options: [
          "The sodium immediately melts from the warmth of the classroom air",
          "Air pressure crushes the shiny surface into grey sodium chloride",
          "Carbon dioxide coats the metal in a green carbonate layer",
          "Sodium reacts rapidly with oxygen in the air to form a dull layer of sodium oxide",
        ],
        answerIndex: 3,
        hint: "Remember how metals near the top of the reactivity series react with oxygen in air.",
        explanation:
          "Sodium sits near the very top of the reactivity series, so a freshly cut surface reacts instantly with oxygen in air to form a dull coating of sodium oxide. Students sometimes wrongly assume metals only react with oxygen when heated in a flame.",
        guideRef: "metal-oxygen",
      },
      {
        id: "acids-metals-mcq-p5-q19",
        question:
          "Why does the standard test for oxygen require blowing out a wooden splint so it is only glowing, rather than pushing a fully flaming splint into the gas?",
        options: [
          "A flaming splint turns limewater cloudy and spoils the observation",
          "A flaming splint is already burning, so you cannot clearly see it relight to confirm oxygen",
          "Oxygen puts out open flames and can only react with unlit wood",
          "A glowing splint is needed to make oxygen give a squeaky pop",
        ],
        answerIndex: 1,
        hint: "Think about what visible change proves that extra oxygen is inside the test tube.",
        explanation:
          "The positive result for oxygen is seeing a smouldering splint burst back into flame (relight). If the splint is already flaming, you cannot observe relighting clearly — and a flaming (lit) splint is used for the hydrogen squeaky-pop test instead. Confusing lit versus glowing splints is a frequent exam slip.",
        guideRef: "oxygen-gas-test",
      },
      {
        id: "acids-metals-mcq-p5-q20",
        question:
          "After reacting excess insoluble copper oxide with warm sulfuric acid, a student pours the mixture through filter paper in a funnel. Which statement correctly names what is separated?",
        options: [
          "The blue copper sulfate solution is the residue, and the unreacted copper oxide is the filtrate",
          "Both the unreacted copper oxide and the dissolved copper sulfate stay on the filter paper as residue",
          "The unreacted copper oxide stays on the paper as the residue, and the blue copper sulfate solution passes through as the filtrate",
          "Dry copper sulfate crystals remain on the filter paper while pure sulfuric acid passes through",
        ],
        answerIndex: 2,
        hint: "Remember that dissolved particles pass through tiny pores in filter paper, whereas insoluble solid particles are trapped.",
        explanation:
          "In filtration, the insoluble unreacted copper oxide is trapped on the filter paper as the residue, while the soluble copper sulfate solution passes through into the flask as the filtrate. A classic trap is swapping the words 'residue' and 'filtrate' or thinking filtration can separate a dissolved salt from water.",
        guideRef: "making-a-salt",
      },
    ],
  },
  {
    id: "acids-metals-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "acids-metals-mcq-p6-q1",
        question:
          "A pupil tests an unlabelled solution with a digital pH meter and gets a reading of pH 2. They write: 'Because the pH is 2, this must be a strong acid.' Why is this reasoning incorrect?",
        options: [
          "Because a reading of pH 2 shows an alkaline solution rather than an acid",
          "Because pH depends on concentration as well as acid strength, so pH alone cannot prove whether an acid is strong or weak",
          "Because digital pH meters can only read neutral and alkaline solutions accurately",
          "Because every chemically strong acid always has a pH of exactly 0 no matter how dilute it is",
        ],
        answerIndex: 1,
        hint: "Distinguish between how fully an acid ionises (strength) and how much acid is dissolved in water (concentration).",
        explanation:
          "A strong acid ionises fully in water whereas a weak acid ionises only partly, yet pH also depends on concentration — so a concentrated weak acid and a dilute strong acid can share the same pH. Treating a low pH number as automatic proof of a chemically strong acid is one of the most common Year 8 misconceptions.",
        guideRef: "ph-scale",
      },
      {
        id: "acids-metals-mcq-p6-q2",
        question:
          "On a lab bench, Bottle 1 holds dilute hydrochloric acid (a strong acid, labelled irritant) and Bottle 2 holds concentrated ethanoic acid (a weak acid, labelled corrosive). Which safety statement is correct?",
        options: [
          "Bottle 2 needs no goggles because weak acids cannot damage skin or eyes",
          "Bottle 1 must be more corrosive than Bottle 2 solely because hydrochloric acid is a strong acid",
          "Neither bottle poses any risk because both are colourless liquids",
          "Bottle 2 presents the greater corrosive hazard because it contains far more acid particles per unit volume",
        ],
        answerIndex: 3,
        hint: "Check the hazard labels and remember how concentration affects how dangerous an acid is.",
        explanation:
          "Concentration strongly affects hazard: a concentrated weak acid packs many acid particles into a small volume and can be corrosive (destroying living tissue), whereas a dilute strong acid may only be an irritant. Assuming 'weak acid' always means 'safe' is a dangerous exam and laboratory trap.",
        guideRef: "properties-safety",
      },
      {
        id: "acids-metals-mcq-p6-q3",
        question:
          "Two unlabelled jars hold powders: Jar A is powdered magnesium metal and Jar B is powdered calcium carbonate. Both fizz when added to dilute hydrochloric acid. Which pair of gas tests reliably tells them apart?",
        options: [
          "Bubble each gas through limewater (turns milky only for Jar B) and hold a lit splint at the mouth (squeaky pop only for Jar A)",
          "Watch which jar produces bubbles, because only metal carbonates fizz when added to acid",
          "Hold dry litmus paper over each tube, because carbon dioxide turns litmus purple",
          "Insert a glowing splint into each tube, because hydrogen relights it while carbon dioxide pops",
        ],
        answerIndex: 0,
        hint: "Match metal + acid to hydrogen and carbonate + acid to carbon dioxide, then recall each gas's specific test.",
        explanation:
          "Magnesium + acid produces hydrogen gas (confirmed by a squeaky pop with a lit splint), whereas calcium carbonate + acid produces carbon dioxide (confirmed by turning limewater milky). Mixing up the two gases — or assuming fizzing alone identifies a carbonate — is a top exam error.",
        guideRef: "acid-carbonate",
      },
      {
        id: "acids-metals-mcq-p6-q4",
        question:
          "A student prepares four beakers: (1) magnesium in zinc sulfate; (2) copper in magnesium sulfate; (3) iron in silver nitrate; (4) silver in iron sulfate. In which beakers will displacement occur?",
        options: [
          "Beakers 2 and 4 only",
          "Beakers 1 and 2 only",
          "Beakers 1 and 3 only",
          "All four beakers because every metal displaces another metal",
        ],
        answerIndex: 2,
        hint: "Check whether the added solid metal sits higher in the reactivity series than the metal already in the salt solution.",
        explanation:
          "A displacement reaction happens only when the free metal is more reactive than the metal in the solution: magnesium is above zinc (Beaker 1 reacts) and iron is above silver (Beaker 3 reacts). Copper is below magnesium and silver is below iron, so Beakers 2 and 4 do nothing — forgetting that less reactive metals never displace more reactive ones is a common trap.",
        guideRef: "displacement",
      },
      {
        id: "acids-metals-mcq-p6-q5",
        question:
          "After filtering off excess copper oxide, a pupil has a clear blue filtrate of copper sulfate solution. What is the best next step to obtain neat, pure, dry crystals of copper sulfate?",
        options: [
          "Gently heat to evaporate some water until saturated, leave to cool slowly so crystals form, then filter and dry them",
          "Boil the liquid violently until completely dry and scrape the scorched powder from the hot basin",
          "Add extra sulfuric acid to the blue filtrate to force solid crystals to sink immediately",
          "Pour the clear blue filtrate through filter paper again to trap the dissolved copper sulfate",
        ],
        answerIndex: 0,
        hint: "Think about how gently saturating a solution and cooling it slowly produces well-formed crystals.",
        explanation:
          "To make neat pure crystals from a filtrate, gently evaporate some water to form a saturated solution, leave it to cool slowly so crystals grow, then filter off and dry the crystals. Students often mistakenly think filtering a clear solution traps dissolved salt or that boiling completely dry makes the best crystals.",
        guideRef: "making-a-salt",
      },
      {
        id: "acids-metals-mcq-p6-q6",
        question:
          "A class sprinkles fine iron filings into a flame and compares that with a gold ring kept in open air for decades. Which comparison matches the reactivity series?",
        options: [
          "Iron does not react with oxygen at all, while gold burns with a bright white flame",
          "Both iron and gold tarnish within seconds because every metal forms an oxide in air",
          "Gold slowly combines with oxygen and water to rust, while iron stays completely shiny",
          "Iron gives orange sparks in a flame and slowly rusts over time, whereas gold does not react with oxygen at all",
        ],
        answerIndex: 3,
        hint: "Compare moderately reactive iron with gold at the very bottom of the reactivity series.",
        explanation:
          "Moderately reactive iron gives orange sparks when filings are sprinkled into a flame and slowly combines with oxygen (and water) to form rust, whereas gold sits at the very bottom and does not react with oxygen at all — keeping gold rings shiny for a lifetime. Assuming every metal eventually rusts or tarnishes is a classic misconception.",
        guideRef: "metal-oxygen",
      },
      {
        id: "acids-metals-mcq-p6-q7",
        question:
          "In a supervised experiment, dilute sulfuric acid is neutralised using magnesium hydroxide, a base. Which word equation correctly represents this reaction?",
        options: [
          "sulfuric acid + magnesium hydroxide → magnesium sulfide + water",
          "sulfuric acid + magnesium hydroxide → magnesium sulfate + water",
          "sulfuric acid + magnesium hydroxide → magnesium sulfate + hydrogen",
          "sulfuric acid + magnesium hydroxide → magnesium sulfate + water + carbon dioxide",
        ],
        answerIndex: 1,
        hint: "Use acid + metal hydroxide → salt + water, and check the exact spelling of salts made from sulfuric acid.",
        explanation:
          "Neutralising sulfuric acid with magnesium hydroxide gives a sulfate salt and water: sulfuric acid + magnesium hydroxide → magnesium sulfate + water. Three classic exam errors are writing 'sulfide' instead of 'sulfate', writing hydrogen (which forms with a pure metal), or adding carbon dioxide (which needs a carbonate).",
        guideRef: "neutralisation",
      },
      {
        id: "acids-metals-mcq-p6-q8",
        question:
          "Archaeologists unearth a shiny, uncorroded gold coin buried next to lumps of iron ore. How does the reactivity series explain why gold occurs naturally as pure metal whereas iron is combined in ores?",
        options: [
          "Gold sits at the top of the reactivity series and repels oxygen atoms",
          "Iron sits below hydrogen, which makes it dissolve into rocks over time",
          "Gold is so unreactive that it does not combine with oxygen, whereas more reactive iron combines with oxygen in ores",
          "Gold forms naturally by underground electrolysis, whereas iron never reacts with air",
        ],
        answerIndex: 2,
        hint: "Link a metal's position in the reactivity series to how readily it combines with oxygen in nature.",
        explanation:
          "Gold sits at the bottom of the reactivity series and is too unreactive to combine with oxygen, so it is found naturally as the pure metal. Iron is much more reactive, so it reacts with oxygen and is found combined in ores. Reversing the series to claim gold is 'more reactive' is a frequent trap.",
        guideRef: "reactivity-series",
      },
      {
        id: "acids-metals-mcq-p6-q9",
        question:
          "A student adds homemade red cabbage indicator to two clear liquids: Liquid 1 turns pink-red and Liquid 2 turns green-yellow. What does this indicate about the two liquids?",
        options: [
          "Liquid 1 is acidic and Liquid 2 is a high-pH alkaline solution",
          "Liquid 1 is strongly alkaline and Liquid 2 is strongly acidic",
          "Liquid 1 is neutral pure water and Liquid 2 is weakly acidic",
          "Both liquids are neutral because natural plant indicators cannot show alkalis",
        ],
        answerIndex: 0,
        hint: "Recall the colour shift of red cabbage indicator from acidic solutions to high-pH alkaline solutions.",
        explanation:
          "Red cabbage contains a natural indicator that turns red/pink in acidic solutions and shifts towards green/yellow in high-pH alkaline solutions. A common trap is mixing up red cabbage's green/yellow alkaline colour with universal indicator's green neutral colour.",
        guideRef: "indicators",
      },
      {
        id: "acids-metals-mcq-p6-q10",
        question:
          "An iron nail placed in dilute sulfuric acid forms gentle bubbles slowly along its surface. Which salt forms in the solution, and which test confirms the escaping gas?",
        options: [
          "Iron sulfide forms, and the gas turns limewater milky",
          "Iron chloride forms, and the gas relights a glowing splint",
          "Iron sulfate forms, and the gas turns limewater milky",
          "Iron sulfate forms, and a lit splint produces a squeaky pop",
        ],
        answerIndex: 3,
        hint: "Match sulfuric acid to its salt family and metal + acid to the gas that pops with a lit splint.",
        explanation:
          "Iron reacting with sulfuric acid produces iron sulfate and hydrogen gas (confirmed by a squeaky pop with a lit splint). Naming 'iron sulfide' instead of 'iron sulfate' or picking limewater (the carbon dioxide test) instead of a lit splint are classic exam traps.",
        guideRef: "acid-metal",
      },
      {
        id: "acids-metals-mcq-p6-q11",
        question:
          "A student draws a Venn diagram to show how acids, bases and alkalis relate to one another. Which layout is scientifically accurate?",
        options: [
          "A circle for bases drawn completely inside a larger circle for alkalis",
          "A circle for alkalis drawn completely inside a larger circle for bases, separate from the acids circle",
          "Three completely separate circles because alkalis are neither acids nor bases",
          "An alkalis circle overlapping equally with both the acids circle and the bases circle",
        ],
        answerIndex: 1,
        hint: "Ask yourself: are all alkalis bases, or are all bases alkalis?",
        explanation:
          "All alkalis are bases (specifically the soluble ones), so the alkalis circle sits completely inside the bases circle, separate from acids. Drawing bases inside alkalis reverses the rule and reflects the common misconception that every base is an alkali.",
        guideRef: "acids-bases-alkalis",
      },
      {
        id: "acids-metals-mcq-p6-q12",
        question:
          "Three sealed tubes hold pure samples of different gases: Tube X pops with a lit splint, Tube Y turns limewater milky, and Tube Z relights a glowing splint. Which row identifies X, Y and Z in order?",
        options: [
          "X = oxygen, Y = carbon dioxide, Z = hydrogen",
          "X = carbon dioxide, Y = hydrogen, Z = oxygen",
          "X = hydrogen, Y = carbon dioxide, Z = oxygen",
          "X = hydrogen, Y = oxygen, Z = carbon dioxide",
        ],
        answerIndex: 2,
        hint: "Keep the two splint tests apart: lit splint pops for one gas, while glowing splint relights for another.",
        explanation:
          "Hydrogen gives a squeaky pop with a lit splint (X), carbon dioxide turns limewater milky (Y), and oxygen relights a glowing splint (Z). Swapping the lit splint test for hydrogen with the glowing splint test for oxygen is one of the most common mistakes in chemistry exams.",
        guideRef: "oxygen-gas-test",
      },
      {
        id: "acids-metals-mcq-p6-q13",
        question:
          "Adding extra acid causes a solution's pH to fall from pH 6 to pH 3. How many times greater is the hydrogen-ion (H⁺) concentration at pH 3 compared with pH 6?",
        options: [
          "1,000 times greater",
          "3 times greater",
          "30 times greater",
          "100 times greater",
        ],
        answerIndex: 0,
        hint: "Count how many whole pH steps lie between 6 and 3, and multiply by 10 for each single step.",
        explanation:
          "Every drop of 1 pH unit multiplies the H⁺ concentration by 10, so dropping 3 units (6 → 5 → 4 → 3) multiplies it by 10 × 10 × 10 = 1,000 times. Students frequently fall into the linear trap of saying '3 times' or '30 times' instead of using powers of 10.",
        guideRef: "ph-scale",
      },
      {
        id: "acids-metals-mcq-p6-q14",
        question:
          "A beaker of clear, unlabelled liquid is found on a school laboratory bench. What is the only safe and valid way to find out whether it is acidic or alkaline?",
        options: [
          "Rub a drop between two fingers to check whether it feels soapy",
          "Taste a tiny drop carefully to check whether it tastes sour",
          "Lean over the beaker and sniff deeply to check for a vinegar smell",
          "Wear safety goggles and test a small sample using an indicator or a pH meter",
        ],
        answerIndex: 3,
        hint: "Remember the golden laboratory rule about tasting or touching unknown chemicals.",
        explanation:
          "Never taste, touch or directly inhale laboratory chemicals because even colourless liquids may be corrosive or irritant; always wear safety goggles and test pH with an indicator or pH meter. Using textbook properties like 'acids taste sour' or 'alkalis feel soapy' as lab tests is a dangerous trap.",
        guideRef: "properties-safety",
      },
      {
        id: "acids-metals-mcq-p6-q15",
        question:
          "Sam starts with 20 cm³ of dilute hydrochloric acid and pours in 40 cm³ of sodium hydroxide of the same concentration — far more alkali than needed. If Sam adds universal indicator afterwards, what colour is expected and why?",
        options: [
          "Green, because the reaction automatically locks the mixture at pH 7",
          "Blue or purple, because excess unreacted alkali remains once all the acid has reacted",
          "Bright red, because adding extra sodium hydroxide makes the acid stronger",
          "Colourless, because forming salt and water destroys the indicator dye",
        ],
        answerIndex: 1,
        hint: "After every acid particle has been neutralised, what chemical is left over in the beaker?",
        explanation:
          "Adding more alkali than needed uses up all the hydrochloric acid and leaves excess sodium hydroxide behind, making the final solution alkaline (pH above 7, so blue or purple in universal indicator). Believing neutralisation always finishes at green (pH 7) regardless of amounts is a very common misconception.",
        guideRef: "neutralisation",
      },
      {
        id: "acids-metals-mcq-p6-q16",
        question:
          "Limestone chips (calcium carbonate) are added to dilute nitric acid in a conical flask. Which complete set of products is formed?",
        options: [
          "Calcium chloride, water and carbon dioxide",
          "Calcium nitrate and hydrogen gas only",
          "Calcium nitrate, water and carbon dioxide",
          "Calcium sulfate, water and oxygen gas",
        ],
        answerIndex: 2,
        hint: "Remember that acid + metal carbonate always gives three products, and match nitric acid to its salt ending.",
        explanation:
          "Acid + metal carbonate → salt + water + carbon dioxide, and nitric acid produces nitrate salts, giving calcium nitrate, water and carbon dioxide. Common mistakes include forgetting water, choosing hydrogen instead of carbon dioxide, or writing a chloride when nitric acid was used.",
        guideRef: "acid-carbonate",
      },
      {
        id: "acids-metals-mcq-p6-q17",
        question:
          "Magnesium ribbon reacts slowly with cold water yet reacts rapidly with steam. Based on the reactivity series, how will a strip of copper behave in cold water?",
        options: [
          "Copper will not react with water at all because it sits near the bottom of the reactivity series",
          "Copper will fizz rapidly on cold water and release bubbles of hydrogen gas",
          "Copper will melt into a ball and turn the water strongly alkaline",
          "Copper will react slowly with cold water at the exact same speed as magnesium",
        ],
        answerIndex: 0,
        hint: "Recall which group of unreactive metals below hydrogen shows zero reaction with water.",
        explanation:
          "Copper sits below hydrogen alongside silver and gold, and none of these unreactive metals react with water at all. Confusing copper's behaviour with reactive top-of-series metals like sodium or magnesium is a common reactivity-series mistake.",
        guideRef: "reactivity-series",
      },
      {
        id: "acids-metals-mcq-p6-q18",
        question:
          "Why does extracting aluminium from its ore cost far more than extracting iron from iron oxide?",
        options: [
          "Aluminium is found as rare pure nuggets that take years to mine",
          "Aluminium holds onto oxygen so tightly that expensive electrolysis is needed, whereas iron can be displaced by heating with carbon",
          "Iron is more reactive than aluminium, so it breaks free from oxygen without heating",
          "Carbon reacts with aluminium to turn it into unreactive gold during heating",
        ],
        answerIndex: 1,
        hint: "Compare how tightly aluminium and iron hold onto oxygen and which extraction method each requires.",
        explanation:
          "Aluminium is very reactive and holds onto oxygen tightly (sitting above carbon), so it requires expensive electrolysis using electricity. Iron is less reactive than carbon, so it can be extracted more cheaply by heating iron ore with carbon to displace it. Claiming iron is more reactive than aluminium reverses the reactivity series.",
        guideRef: "displacement",
      },
      {
        id: "acids-metals-mcq-p6-q19",
        question:
          "School technicians store sodium submerged under oil in a sealed jar, whereas iron nails are kept in an ordinary dry tray. Why does sodium need oil while iron does not?",
        options: [
          "Sodium evaporates into a gas at room temperature unless covered by oil",
          "Oil coats sodium and lowers its position in the reactivity series below copper",
          "Iron never reacts with oxygen under any conditions, while sodium reacts only with light",
          "Sodium is so reactive that it tarnishes with oxygen in air within seconds, so oil acts as a barrier against air",
        ],
        answerIndex: 3,
        hint: "Compare how fast sodium and iron react with oxygen in ordinary air.",
        explanation:
          "Sodium sits near the top of the reactivity series and reacts instantly with oxygen in air to form sodium oxide, so storing it under oil prevents air from contacting the metal. Iron reacts much more slowly with oxygen (and water), so dry iron nails do not need oil. Thinking iron never reacts with oxygen at all is a misconception.",
        guideRef: "metal-oxygen",
      },
      {
        id: "acids-metals-mcq-p6-q20",
        question:
          "A student follows the standard method to make pure, dry zinc sulfate crystals by adding solid zinc to warm dilute sulfuric acid, filtering, and then crystallising. How does the student know enough zinc has been added in step 1?",
        options: [
          "When universal indicator dipped into the mixture turns bright red",
          "When the liquid boils away completely leaving white dust in the beaker",
          "When fizzing stops and leftover unreacted zinc remains at the bottom of the beaker",
          "The moment the very first tiny piece of zinc starts producing bubbles",
        ],
        answerIndex: 2,
        hint: "Think about the visible signs that all of the acid has been used up and the solid is now in excess.",
        explanation:
          "In step 1 of making a soluble salt, you add the metal a little at a time until no more reacts — shown when fizzing stops and unreacted solid sits at the bottom — proving all the acid has reacted. Stopping while bubbles still form or while indicator stays red means unreacted acid is still left to contaminate the salt.",
        guideRef: "making-a-salt",
      },
    ],
  },
];
