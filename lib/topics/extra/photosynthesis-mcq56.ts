import type { MCQ, Paper } from "../../types";

export const photosynthesisExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "photosynthesis-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "photosynthesis-mcq-p5-q1",
        question:
          "A student waters a potted tomato plant daily and adds rich garden compost, then claims the plant is eating food from the soil through its roots. Why is this claim scientifically wrong?",
        options: [
          "Roots absorb carbon dioxide from soil air pockets and turn it into glucose underground.",
          "Tomato plants absorb ready-made glucose from rainwater rather than from soil compost.",
          "Plants make glucose in their leaves from light, CO2 and water, taking only water and minerals from soil.",
          "Compost supplies ready-made starch that travels upward through the xylem vessels to feed the leaves.",
        ],
        answerIndex: 2,
        hint: "Think about what it means for a plant to be a producer and what roots actually absorb.",
        explanation:
          "Plants are producers that build their own food (glucose) in their leaves using light energy, carbon dioxide from the air and water from the soil. A very common misconception is thinking plants eat food from the soil through their roots; in reality, roots only take in water and small amounts of mineral ions, never ready-made glucose or starch.",
        guideRef: "big-idea",
      },
      {
        id: "photosynthesis-mcq-p5-q2",
        question:
          "Two identical basil seedlings are placed in growth chambers of equal brightness: Chamber X uses pure red light and Chamber Y uses pure green light. After two weeks, which seedling has grown more and why?",
        options: [
          "The Chamber X seedling, because chlorophyll absorbs red light strongly while green light is mostly reflected.",
          "The Chamber Y seedling, because green chlorophyll specifically attracts and absorbs green light best.",
          "Both seedlings grow equally well, because chlorophyll absorbs every colour of visible light at the same rate.",
          "Neither seedling grows at all, because photosynthesis can only happen under unfiltered outdoor sunlight.",
        ],
        answerIndex: 0,
        hint: "Remember why leaves look green to your eyes — is that colour absorbed or bounced back?",
        explanation:
          "Chlorophyll strongly absorbs red and blue light to power photosynthesis, whereas it reflects green light, so the basil in Chamber X receives far more usable light energy. A classic student trap is assuming leaves look green because chlorophyll absorbs green light, when green is actually the colour the leaf rejects.",
        guideRef: "chloroplasts",
      },
      {
        id: "photosynthesis-mcq-p5-q3",
        question:
          "During a starch test, a student skips boiling a freshly picked, sunlit geranium leaf in water and ethanol and drops iodine straight onto the living leaf. It stays orange-brown. What is the best explanation?",
        options: [
          "Cold iodine reacts with living chlorophyll to break down all the starch inside the leaf.",
          "Boiling water is required to turn soluble glucose into insoluble starch before testing.",
          "Sunlit leaves only convert glucose into starch overnight after darkness falls.",
          "Intact cell membranes prevent iodine entering the cells, and green chlorophyll hides any colour change.",
        ],
        answerIndex: 3,
        hint: "Recall the specific job of both the boiling-water step and the hot-ethanol step.",
        explanation:
          "Boiling the leaf in water kills the cells and breaks down their membranes so iodine can get in, and heating in ethanol removes the green chlorophyll so a blue-black colour can be seen. Students often wrongly think boiling creates starch or that iodine destroys chlorophyll, forgetting that living membranes and green pigment cause a false negative.",
        guideRef: "starch-test",
      },
      {
        id: "photosynthesis-mcq-p5-q4",
        question:
          "A rose bush in sunny, well-watered soil develops yellow leaves and slows its growth. Soil testing reveals a severe shortage of magnesium ions. Why has this shortage turned the leaves yellow?",
        options: [
          "Magnesium ions combine with glucose to build tough cellulose fibres for strong leaf cell walls.",
          "Magnesium ions are needed to make chlorophyll, so a shortage causes yellow leaves (chlorosis) and less light absorption.",
          "Magnesium ions are required to open guard cells so carbon dioxide can diffuse through the stomata.",
          "Magnesium ions break down stored starch into glucose so leaf cells can respire at night.",
        ],
        answerIndex: 1,
        hint: "Which green light-absorbing pigment cannot be built without magnesium?",
        explanation:
          "Plants need magnesium ions from the soil to make chlorophyll. Without enough magnesium, leaves turn yellow — a condition called chlorosis — so they absorb less light and photosynthesise more slowly. A common trap is confusing magnesium's role with cellulose production (which uses glucose alone) or nitrate ions (which build proteins).",
        guideRef: "products",
      },
      {
        id: "photosynthesis-mcq-p5-q5",
        question:
          "On a bright morning, a leaf cell builds 3 molecules of glucose (C6H12O6) by photosynthesis. Using the balanced symbol equation, how many molecules of carbon dioxide were used and how many oxygen molecules (O2) were released?",
        options: [
          "3 molecules of carbon dioxide used and 3 molecules of oxygen released.",
          "6 molecules of carbon dioxide used and 18 molecules of oxygen released.",
          "18 molecules of carbon dioxide used and 18 molecules of oxygen released.",
          "18 molecules of carbon dioxide used and 6 molecules of oxygen released.",
        ],
        answerIndex: 2,
        hint: "Start from the balanced equation for 1 glucose molecule, then multiply every coefficient by 3.",
        explanation:
          "The balanced equation 6CO2 + 6H2O → C6H12O6 + 6O2 shows that 6 carbon dioxide molecules make 1 glucose molecule and release 6 oxygen molecules. Scaling up by 3 gives 3 × 6 = 18 molecules of CO2 used and 3 × 6 = 18 molecules of O2 released. A frequent mistake is remembering the unbalanced equation and picking 3 and 3, or scaling only one side.",
        guideRef: "equations",
      },
      {
        id: "photosynthesis-mcq-p5-q6",
        question:
          "Under a microscope, a pupil inspects a spinach leaf cross-section and notes that the waxy cuticle and upper epidermis have no chloroplasts and look completely transparent. How does this design aid photosynthesis?",
        options: [
          "It allows water to evaporate rapidly from the upper surface to cool the leaf cells down.",
          "It reduces water loss from the top surface while letting light pass straight through to the palisade layer.",
          "It reflects green light inward so the spongy mesophyll cells can use green light for photosynthesis.",
          "It lets carbon dioxide diffuse rapidly through the waterproof waxy top instead of using stomata.",
        ],
        answerIndex: 1,
        hint: "Think about two needs at the top of a leaf: keeping water inside while still letting energy reach the cells below.",
        explanation:
          "The waxy cuticle is a clear, waterproof layer that stops excess water loss while transparency in the cuticle and upper epidermis allows sunlight to pass straight through to the chloroplast-packed palisade mesophyll underneath. Students sometimes wrongly think the waxy layer lets CO2 through or blocks light.",
        guideRef: "leaf-structure",
      },
      {
        id: "photosynthesis-mcq-p5-q7",
        question:
          "An investigation measures pondweed photosynthesis at 20 °C in normal water. Raising lamp brightness from 200 to 600 units doubles the bubble rate, but raising brightness from 800 to 1200 units leaves the rate steady at 40 bubbles per minute. What does the steady rate between 800 and 1200 units show?",
        options: [
          "Light is no longer the limiting factor; carbon dioxide concentration or temperature is now holding the rate back.",
          "The pondweed has filled up with glucose and completely stopped carrying out photosynthesis.",
          "The bright lamp has bleached all the chlorophyll out of the chloroplasts so no light can be absorbed.",
          "The water has warmed above 45 °C and permanently denatured every enzyme inside the pondweed.",
        ],
        answerIndex: 0,
        hint: "A steady rate of 40 bubbles per minute means the reaction is still going fast — just not any faster.",
        explanation:
          "Between 800 and 1200 units the rate has reached a plateau: photosynthesis is still running steadily at 40 bubbles per minute, so light is no longer limiting and another factor (CO2 or temperature) has taken over. A classic exam mistake is saying a plateau means the plant is 'full' or has stopped photosynthesising altogether.",
        guideRef: "limiting-factors",
      },
      {
        id: "photosynthesis-mcq-p5-q8",
        question:
          "Two identical potted plants are sealed in separate airtight glass chambers at 22 °C for 6 hours. Chamber 1 stands on a sunny windowsill while Chamber 2 sits inside a pitch-black cupboard. How does the carbon dioxide level change in each chamber?",
        options: [
          "Carbon dioxide drops in Chamber 1 and stays unchanged in Chamber 2 because all gas exchange stops in darkness.",
          "Carbon dioxide rises in both chambers because sealed plants can only respire inside glass containers.",
          "Carbon dioxide drops in both chambers because green leaves continuously absorb CO2 day and night.",
          "Carbon dioxide drops in Chamber 1 because photosynthesis outpaces respiration, and rises in Chamber 2 because only respiration occurs.",
        ],
        answerIndex: 3,
        hint: "Check which processes run in bright light versus total darkness.",
        explanation:
          "In Chamber 1 (bright light), the plant does both processes, but photosynthesis runs faster than respiration, causing a net drop in carbon dioxide. In Chamber 2 (darkness), photosynthesis stops while respiration continues, releasing carbon dioxide so its level rises. A common trap is thinking plants stop all gas exchange in the dark.",
        guideRef: "importance-respiration",
      },
      {
        id: "photosynthesis-mcq-p5-q9",
        question:
          "A Year 8 student drafts four steps for testing a leaf for starch. Which step in the student's plan contains a serious laboratory safety hazard?",
        options: [
          "Heat the boiling tube of ethanol directly over a lit Bunsen burner flame until the green colour dissolves.",
          "Boil the leaf in a beaker of water for two minutes to kill the cells and break down membranes.",
          "Dip the brittle, decolorised leaf into warm water to soften it before spreading it on a white tile.",
          "Add several drops of orange-brown iodine solution across the softened leaf to check for blue-black areas.",
        ],
        answerIndex: 0,
        hint: "One of the liquids used to remove chlorophyll catches fire very easily.",
        explanation:
          "Ethanol is highly flammable, so it must NEVER be heated over a lit Bunsen burner; instead, turn the Bunsen off and place the ethanol tube into a beaker of hot water (a water bath). Forgetting this fire safety rule is a major exam mistake, whereas boiling in water, rinsing in warm water and adding iodine are all standard safe steps.",
        guideRef: "starch-test",
      },
      {
        id: "photosynthesis-mcq-p5-q10",
        question:
          "In van Helmont's famous willow-tree experiment, a young tree was grown in a pot of weighed soil and given only water for years. The tree gained a large mass while the soil barely lost any. Where did most of the willow tree's extra dry mass actually come from?",
        options: [
          "Tiny mineral grains absorbed from the soil that expanded inside the stem over time.",
          "Oxygen gas absorbed through the tree's bark and converted directly into wooden cellulose fibres.",
          "Carbon dioxide taken from the air and built into glucose, cellulose and other plant molecules.",
          "Liquid water trapped unchanged inside the xylem vessels without any chemical reaction.",
        ],
        answerIndex: 2,
        hint: "Which raw material supplies the carbon atoms that build glucose and cellulose?",
        explanation:
          "Most of a growing plant's extra dry mass comes from carbon dioxide taken from the air, whose carbon is built into glucose by photosynthesis and then into cellulose and other molecules. The classic misconception van Helmont challenged is believing plants gain most of their solid mass by eating the soil.",
        guideRef: "products",
      },
      {
        id: "photosynthesis-mcq-p5-q11",
        question:
          "A student draws a photosynthesis flowchart placing carbon dioxide, water and oxygen in the 'Inputs' box and glucose in the 'Outputs' box. Which correction makes the flowchart accurate?",
        options: [
          "Move carbon dioxide to the Outputs box because leaves release carbon dioxide during sunlight.",
          "Move water to the Outputs box because chloroplasts manufacture water from dry soil.",
          "Move glucose to the Inputs box because roots absorb sugar before photosynthesis starts.",
          "Move oxygen to the Outputs box because it is released as a by-product rather than used as a raw material.",
        ],
        answerIndex: 3,
        hint: "Check the two raw materials going in and the two products coming out.",
        explanation:
          "In photosynthesis, carbon dioxide and water are the raw materials going in, while glucose and oxygen are the products coming out. Placing oxygen as an input is a very common exam mistake caused by mixing up photosynthesis with respiration, which takes in oxygen and releases carbon dioxide.",
        guideRef: "big-idea",
      },
      {
        id: "photosynthesis-mcq-p5-q12",
        question:
          "In a revision test, Maya writes: 'Chloroplasts are the green pigment that absorbs light inside a structure called chlorophyll.' What mistake has Maya made?",
        options: [
          "Both chlorophyll and chloroplasts are gases that enter the leaf by diffusion through stomata.",
          "She swapped the two terms: a chloroplast is the cell structure where photosynthesis happens, and chlorophyll is the green pigment inside it.",
          "Chloroplasts are found exclusively in root hair cells, whereas chlorophyll coats the waxy cuticle.",
          "Chlorophyll is the fibrous material in cell walls, whereas chloroplasts are the pores on the leaf underside.",
        ],
        answerIndex: 1,
        hint: "Compare which word names the tiny organelle and which word names the chemical pigment inside it.",
        explanation:
          "A chloroplast is the microscopic structure (organelle) inside leaf cells where photosynthesis takes place, and chlorophyll is the green pigment packed inside it that absorbs light energy. Swapping the definitions of chloroplast and chlorophyll is one of the most frequent Year 8 exam errors.",
        guideRef: "chloroplasts",
      },
      {
        id: "photosynthesis-mcq-p5-q13",
        question:
          "During a hot, dry spell, the guard cells around the stomata on an oak tree's leaves change shape to close the pores. What is the direct trade-off for the tree?",
        options: [
          "The tree reduces water loss by slowing transpiration, but less carbon dioxide can diffuse in so photosynthesis slows.",
          "The tree traps extra water vapour inside the spongy mesophyll, causing photosynthesis to double immediately.",
          "Carbon dioxide switches to diffusing straight through the waxy cuticle while xylem stops carrying water.",
          "Oxygen is pumped backward into the roots so the oak tree stops respiring until rain returns.",
        ],
        answerIndex: 0,
        hint: "Remember that both water vapour leaving and carbon dioxide entering share the same leaf pores.",
        explanation:
          "Guard cells close the stomata to conserve water during dry conditions, but because carbon dioxide also enters through those pores by diffusion, closing them restricts CO2 supply and slows photosynthesis. Students often forget this two-way trade-off and assume stomata control only water loss or only gas entry.",
        guideRef: "leaf-structure",
      },
      {
        id: "photosynthesis-mcq-p5-q14",
        question:
          "Two young maize plants are grown under identical bright lamps in water containing mineral ions. Plant A receives all essential minerals, while Plant B receives every mineral except nitrate ions. After three weeks, how is Plant B most likely to look compared with Plant A?",
        options: [
          "Taller with darker green leaves because spare glucose turns directly into extra chlorophyll.",
          "Identical in height and colour because glucose from photosynthesis already supplies all the nitrogen needed.",
          "Shorter with stunted growth and yellowing older leaves because it cannot build enough proteins.",
          "Drooping with a missing waxy cuticle because nitrate ions form the waterproof outer layer.",
        ],
        answerIndex: 2,
        hint: "Which element do nitrate ions supply, and what growth molecules require it?",
        explanation:
          "Nitrate ions supply nitrogen, which plants combine with glucose to make proteins for growth; a nitrate shortage therefore leads to stunted growth and yellowing older leaves. A common misconception is thinking glucose alone is enough for full growth, forgetting that glucose (C6H12O6) contains no nitrogen.",
        guideRef: "products",
      },
      {
        id: "photosynthesis-mcq-p5-q15",
        question:
          "A variegated geranium leaf with a green centre and creamy-white edges is left in a dark cupboard for 48 hours, placed in bright sunlight for 6 hours, and then tested for starch with iodine. Which colour pattern will appear?",
        options: [
          "The entire leaf turns blue-black because bright sunlight strikes both the green and white areas equally.",
          "Only the originally green centre turns blue-black, while the white edges stay orange-brown.",
          "Only the white edges turn blue-black, because the green centre reflects all incoming light.",
          "The entire leaf stays orange-brown, because 48 hours in the dark permanently destroys every chloroplast.",
        ],
        answerIndex: 1,
        hint: "Which region actually contains chlorophyll to absorb light energy during the 6 hours in sunlight?",
        explanation:
          "After destarching, only the green centre contains chlorophyll to absorb light and make glucose (stored as starch), so it turns blue-black with iodine; the white edges lack chlorophyll, cannot photosynthesise, and stay orange-brown. Students often fall into the trap of thinking sunlight alone makes starch everywhere on the leaf.",
        guideRef: "starch-test",
      },
      {
        id: "photosynthesis-mcq-p5-q16",
        question:
          "A student plots photosynthesis rate against light intensity at 25 °C for two setups: Curve X in normal air and Curve Y in air enriched with extra carbon dioxide. Both curves climb together at low light, but Curve Y levels off at a much higher plateau. What does this prove?",
        options: [
          "Carbon dioxide was the limiting factor even when the light was very dim.",
          "Extra carbon dioxide lowers the temperature needed to denature the plant's enzymes.",
          "Light intensity stops having any effect on photosynthesis once extra CO2 is added.",
          "At the plateau of Curve X, carbon dioxide concentration was limiting the rate of photosynthesis.",
        ],
        answerIndex: 3,
        hint: "Look at what changed between Curve X's flat top and Curve Y's much higher flat top.",
        explanation:
          "At low light both curves overlap because light is limiting for both. Once Curve X flattens, adding extra CO2 (Curve Y) raises the rate much higher, proving CO2 was the limiting factor at Curve X's plateau. A common error is claiming CO2 limited the rate even along the dim, overlapping section where light was actually in shortest supply.",
        guideRef: "limiting-factors",
      },
      {
        id: "photosynthesis-mcq-p5-q17",
        question:
          "In a test, Sam writes the photosynthesis equation as 'CO2 + H2O → C6H12O6 + O2' and argues it is right because every chemical formula is spelled accurately. Why does the teacher mark it incomplete?",
        options: [
          "Oxygen must be placed on the left side of the arrow as a reactant alongside water.",
          "It is unbalanced: there are far fewer carbon, hydrogen and oxygen atoms on the left than on the right.",
          "Glucose should be written as C12H6O6 because water doubles the carbon atoms.",
          "The word 'sunlight' must be added with a plus sign on the left as a third chemical reactant.",
        ],
        answerIndex: 1,
        hint: "Count the carbon, hydrogen and oxygen atoms on each side of Sam's arrow.",
        explanation:
          "Sam's equation has only 1 carbon, 2 hydrogen and 3 oxygen atoms on the left versus 6 carbon, 12 hydrogen and 8 oxygen atoms on the right; it must be balanced as 6CO2 + 6H2O → C6H12O6 + 6O2 so atoms match on both sides. Beware the extra exam trap of adding 'sunlight' with a plus sign as a reactant — light is an energy source written over the arrow.",
        guideRef: "equations",
      },
      {
        id: "photosynthesis-mcq-p5-q18",
        question:
          "Two healthy spider plants both have damp soil and fresh air. Plant 1 sits on a sunny shelf while Plant 2 is kept in a dark wooden locker for three weeks until it turns pale and dies. Using energy ideas, why could water and air alone not keep Plant 2 alive?",
        options: [
          "Without light, water freezes inside the xylem tubes and can no longer reach the leaves.",
          "Without light, carbon dioxide turns toxic inside the spongy mesophyll and dissolves the cell walls.",
          "Without light, the plant stops respiring immediately and cannot release any energy on the first night.",
          "Without light energy to drive photosynthesis, it cannot build new glucose and eventually exhausts its stored food for respiration.",
        ],
        answerIndex: 3,
        hint: "Raw materials are still present — what is missing to turn them into chemical energy stored in glucose?",
        explanation:
          "Photosynthesis traps light energy as chemical energy in glucose by joining carbon dioxide and water. Without light, no new glucose is made even when air and water are plentiful, so the plant slowly uses up its stored starch in respiration and dies. Students often wrongly think respiration stops immediately in darkness or that water and air are food by themselves.",
        guideRef: "big-idea",
      },
      {
        id: "photosynthesis-mcq-p5-q19",
        question:
          "A biologist compares both faces of a holly leaf in bright daylight and observes that the top face is a noticeably deeper, richer green than the underside. What structural difference inside the leaf explains this?",
        options: [
          "Column-shaped palisade cells near the top are tightly packed with many more chloroplasts than the spongy layer below.",
          "The waxy cuticle on top is dyed dark green so excess sunlight cannot reach the palisade layer.",
          "Upper stomata release green chlorophyll droplets across the top surface whenever the sun shines.",
          "Xylem vessels near the top carry green pigment directly up from the soil into the upper epidermis.",
        ],
        answerIndex: 0,
        hint: "Think about which leaf layer sits near the top and contains the greatest concentration of chlorophyll.",
        explanation:
          "Just beneath the clear upper epidermis lies the palisade mesophyll — long, tightly packed cells crammed with chloroplasts to catch first access to sunlight — giving the upper surface a richer green colour than the looser spongy layer below. A common trap is assuming the waxy cuticle is green, when the cuticle is actually clear and transparent.",
        guideRef: "chloroplasts",
      },
      {
        id: "photosynthesis-mcq-p5-q20",
        question:
          "Scientists attach gas sensors to a beech tree leaf from midnight until noon on a clear summer morning. At 05:30, the sensors measure zero net carbon dioxide uptake and zero net oxygen release. What is happening inside the leaf at 05:30?",
        options: [
          "Both photosynthesis and respiration have paused completely until the air warms to 20 °C.",
          "Respiration has shut off for daytime while photosynthesis has not yet begun.",
          "Photosynthesis and respiration are running at the exact same rate, so the leaf is at its compensation point.",
          "All stomata have sealed shut at sunrise so no carbon dioxide or oxygen can cross the leaf.",
        ],
        answerIndex: 2,
        hint: "Zero 'net' change does not mean zero activity — think about two opposite processes balancing out.",
        explanation:
          "At 05:30 the leaf has reached its compensation point, where photosynthesis and respiration happen at equal rates: all oxygen made by photosynthesis is used in respiration and all CO2 released by respiration is used in photosynthesis. A frequent misconception is interpreting zero net gas exchange as meaning both processes have stopped.",
        guideRef: "importance-respiration",
      },
    ],
  },
  {
    id: "photosynthesis-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "photosynthesis-mcq-p6-q1",
        question:
          "When a sunlit sunflower leaf consumes carbon dioxide rapidly inside its palisade cells, how does this fast usage affect further carbon dioxide entering through the stomata?",
        options: [
          "Guard cells begin spending energy from respiration to actively pump carbon dioxide in from the air.",
          "It keeps the internal CO2 concentration low, maintaining a steep gradient so more CO2 diffuses in passively.",
          "It raises the internal CO2 concentration so excess carbon dioxide pushes outward through the waxy cuticle.",
          "It halts transpiration in the xylem so water vapour can carry dissolved carbon dioxide up from the roots.",
        ],
        answerIndex: 1,
        hint: "Think about how diffusion works between a higher concentration outside and a lower concentration inside.",
        explanation:
          "Rapid photosynthesis uses up CO2 inside the leaf, keeping its internal concentration lower than in the outside air; this steep concentration gradient drives more CO2 to diffuse in passively through the stomata with no energy needed. A common trap is thinking the leaf must expend energy to pump CO2 inward.",
        guideRef: "leaf-structure",
      },
      {
        id: "photosynthesis-mcq-p6-q2",
        question:
          "A pupil checks the balanced photosynthesis equation 6CO2 + 6H2O → C6H12O6 + 6O2 by totalling the atoms of each element on the reactants side. Which count is accurate?",
        options: [
          "6 carbon atoms, 6 hydrogen atoms and 12 oxygen atoms.",
          "6 carbon atoms, 12 hydrogen atoms and 12 oxygen atoms.",
          "12 carbon atoms, 12 hydrogen atoms and 18 oxygen atoms.",
          "6 carbon atoms, 12 hydrogen atoms and 18 oxygen atoms.",
        ],
        answerIndex: 3,
        hint: "Multiply each molecule's coefficient (6) by the small subscript numbers, and remember oxygen appears in BOTH reactants.",
        explanation:
          "In 6CO2 there are 6 C atoms and 6 × 2 = 12 O atoms; in 6H2O there are 6 × 2 = 12 H atoms and 6 × 1 = 6 O atoms, giving 6 C, 12 H and 12 + 6 = 18 O atoms in total (matching C6H12O6 + 6O2). Students commonly make the slip of forgetting the 6 O atoms in 6H2O or not doubling the H in H2O.",
        guideRef: "equations",
      },
      {
        id: "photosynthesis-mcq-p6-q3",
        question:
          "A tomato grower installs brighter lamps in a greenhouse, yet measurements show the photosynthesis rate does not increase at all. Which test best identifies whether carbon dioxide or temperature is now the limiting factor?",
        options: [
          "Keep temperature constant while raising CO2; if the rate climbs, CO2 was limiting, otherwise test warming the air slightly.",
          "Switch off all the lamps for a full day to test whether the tomato leaves produce starch in total darkness.",
          "Increase both carbon dioxide and temperature at the same time so any rise proves both were limiting equally.",
          "Double the soil fertiliser immediately because nitrate ions are always the main limiting factor under bright lamps.",
        ],
        answerIndex: 0,
        hint: "To identify one cause in a fair scientific test, how many variables should you change at a time?",
        explanation:
          "Since extra light had no effect, either CO2 or temperature must be limiting. Changing one factor at a time — adding CO2 while holding temperature steady, then testing temperature separately — isolates which factor lifts the plateau. Raising both together is a classic experimental-control trap because you cannot tell which one caused the increase.",
        guideRef: "limiting-factors",
      },
      {
        id: "photosynthesis-mcq-p6-q4",
        question:
          "During a class discussion, Liam claims: 'Green plants photosynthesise during daylight and only switch on respiration at night after the sun sets.' Why is Liam's claim mistaken?",
        options: [
          "Green plants never respire at any time because chlorophyll supplies energy directly to all their cells.",
          "Green plants only respire in bright daylight because respiration needs sunlight to break down glucose.",
          "Green plants respire continuously day and night to release energy; in bright light photosynthesis simply runs faster.",
          "Green plants photosynthesise continuously day and night, whereas respiration happens only inside animal cells.",
        ],
        answerIndex: 2,
        hint: "Ask yourself when a plant's living cells need energy to stay alive.",
        explanation:
          "Plants respire all the time — day and night — to release energy from glucose for living processes; on a bright day photosynthesis simply outpaces respiration so overall the plant takes in CO2 and releases O2. Claiming that plants only respire at night (or photosynthesise instead of respiring) is one of the top Year 8 biology traps.",
        guideRef: "importance-respiration",
      },
      {
        id: "photosynthesis-mcq-p6-q5",
        question:
          "Two destarched potted plants are sealed inside identical clear glass bell jars in bright sunlight for 8 hours. Jar P contains a dish of soda lime, whereas Jar Q contains an empty dish. When a leaf from each jar is tested with iodine, what results should be expected?",
        options: [
          "The leaf from Jar P stays orange-brown because soda lime removed CO2, while the leaf from Jar Q turns blue-black.",
          "Both leaves turn blue-black because bright sunlight alone produces starch even without carbon dioxide.",
          "The leaf from Jar P turns blue-black because soda lime supplies extra CO2, while the leaf from Jar Q stays orange-brown.",
          "Both leaves stay orange-brown because sealing a plant inside clear glass blocks red and blue light.",
        ],
        answerIndex: 0,
        hint: "Recall what soda lime does to air in a sealed flask and why a second jar with an empty dish is included.",
        explanation:
          "Soda lime absorbs carbon dioxide, so the plant in Jar P lacks CO2, cannot photosynthesise, and its leaf stays orange-brown with iodine. Jar Q acts as the control with CO2 still present, so its leaf makes starch and turns blue-black. A common trap is confusing soda lime with a CO2 source rather than a CO2 absorber.",
        guideRef: "starch-test",
      },
      {
        id: "photosynthesis-mcq-p6-q6",
        question:
          "A bean seed buried beneath dark soil sprouts a root and a pale shoot before pushing out into sunlight. How does the buried seedling get the energy and building material for this early growth?",
        options: [
          "Its emerging roots absorb ready-made glucose straight from the surrounding damp soil.",
          "Its pale shoot carries out photosynthesis underground using soil warmth instead of light energy.",
          "It turns dissolved nitrate ions from the soil directly into light energy inside its cell walls.",
          "It breaks down starch stored in the seed into glucose for respiration and cellulose cell walls until leaves reach light.",
        ],
        answerIndex: 3,
        hint: "Why do parent plants pack insoluble starch reserves inside their seeds?",
        explanation:
          "Plants store spare glucose as insoluble starch in leaves, stems and seeds; a buried seed breaks down that stored starch into glucose to power respiration and build cellulose cell walls until green leaves emerge into sunlight. Thinking seedlings eat soil food or photosynthesise using heat in the dark are two major misconceptions.",
        guideRef: "products",
      },
      {
        id: "photosynthesis-mcq-p6-q7",
        question:
          "Which sequence accurately traces the energy transfer when a green plant makes food and later uses it to power its living processes?",
        options: [
          "Chemical energy from soil → light energy in chlorophyll → thermal energy stored inside carbon dioxide.",
          "Thermal energy from water → chemical energy stored in oxygen → light energy released during growth.",
          "Light energy absorbed by chlorophyll → chemical energy stored in glucose → energy released by respiration.",
          "Electrical energy from roots → light energy stored in starch → chemical energy lost during transpiration.",
        ],
        answerIndex: 2,
        hint: "Start with sunlight hitting the leaf, name where energy is stored, and name the process that later unlocks it.",
        explanation:
          "Photosynthesis traps light energy absorbed by chlorophyll and stores it as chemical energy inside glucose molecules; respiration then breaks down glucose to release that energy for life processes. A common trap is thinking the energy is stored in oxygen or enters the plant as food from the soil.",
        guideRef: "big-idea",
      },
      {
        id: "photosynthesis-mcq-p6-q8",
        question:
          "A student shines white light onto a healthy green leaf and measures which colours are absorbed by chlorophyll versus which colours bounce back. Which finding matches how chlorophyll behaves?",
        options: [
          "Green light is absorbed most strongly to drive photosynthesis, while red and blue light bounce back to our eyes.",
          "Red and blue light are absorbed strongly by chlorophyll, while green light is mainly reflected to our eyes.",
          "Only green and yellow light are absorbed inside chloroplasts, while red and blue light pass through unused.",
          "All colours of white light are reflected equally from chlorophyll, making leaves appear bright green.",
        ],
        answerIndex: 1,
        hint: "You see the colour of light that reaches your eyes after bouncing off the leaf.",
        explanation:
          "Chlorophyll absorbs red and blue light strongly to drive photosynthesis and reflects green light, which bounces into our eyes and makes healthy leaves look green. Students very frequently fall into the trap of saying chlorophyll absorbs green light because leaves are green.",
        guideRef: "chloroplasts",
      },
      {
        id: "photosynthesis-mcq-p6-q9",
        question:
          "On a bright, warm 26 °C summer afternoon outdoors, a wheat crop gets strong sunlight and comfortable warmth, yet its photosynthesis rate jumps when scientists pipe extra carbon dioxide across a test strip. Why did extra carbon dioxide boost the rate?",
        options: [
          "Carbon dioxide warms the leaves above 45 °C so enzymes work at maximum speed.",
          "Carbon dioxide is a green pigment that increases the chlorophyll inside each palisade cell.",
          "Carbon dioxide replaces soil water as the substance transported upward inside the xylem.",
          "In normal air on a bright, warm day, carbon dioxide concentration is in shortest supply and acts as the limiting factor.",
        ],
        answerIndex: 3,
        hint: "Light and warmth are already plentiful — which of the three limiting factors is left holding back the rate?",
        explanation:
          "When light intensity and temperature are already generous, carbon dioxide in normal air is often in shortest supply and acts as the main limiting factor; adding extra CO2 removes that bottleneck and raises the rate. Students sometimes forget that CO2 concentration in normal air frequently limits outdoor crops on sunny days.",
        guideRef: "limiting-factors",
      },
      {
        id: "photosynthesis-mcq-p6-q10",
        question:
          "A potted plant is watered with a harmless blue tracer dye that moves up into its leaf veins, while newly made sugars travel downward from the leaves to the roots. Which pair of vascular tissues carried the dye and the sugars?",
        options: [
          "The blue dye moved upward in the xylem, and the sugars moved away from the leaf in the phloem.",
          "The blue dye moved upward in the phloem, and the sugars moved away from the leaf in the xylem.",
          "Both the blue dye and the newly made sugars travelled together inside the waxy cuticle.",
          "Both the blue dye and the newly made sugars diffused solely through the spongy mesophyll air spaces.",
        ],
        answerIndex: 0,
        hint: "Separate the hollow tubes bringing water up from the roots from the vessels carrying sugars away from leaves.",
        explanation:
          "Inside leaf veins, hollow xylem vessels carry water (and dissolved substances from the roots) upward into the leaf, while phloem carries sugars made in photosynthesis away from the leaf to the rest of the plant. Swapping xylem and phloem is one of the easiest traps to fall into on a leaf-structure test.",
        guideRef: "leaf-structure",
      },
      {
        id: "photosynthesis-mcq-p6-q11",
        question:
          "In the word and symbol equations for photosynthesis, why is chlorophyll written beside the arrow instead of being added with a plus sign alongside carbon dioxide and water on the left?",
        options: [
          "Chlorophyll is a soil mineral that only enters the leaf after glucose has already formed.",
          "Chlorophyll is needed as a catalyst-like helper to capture light, but it is not used up like a raw material.",
          "Chlorophyll is a waste product of photosynthesis that diffuses out through the stomata alongside oxygen.",
          "Chlorophyll only functions during night-time respiration and plays no part during daytime reactions.",
        ],
        answerIndex: 1,
        hint: "Compare what happens to raw materials during the reaction with what happens to chlorophyll.",
        explanation:
          "Only raw materials that are chemically converted and used up (carbon dioxide and water) go on the left of the arrow; chlorophyll is a catalyst-like helper (and light is the energy source) that is needed without being consumed, so both go beside or over the arrow. Putting light or chlorophyll as reactants with a '+' sign is a common exam mistake.",
        guideRef: "equations",
      },
      {
        id: "photosynthesis-mcq-p6-q12",
        question:
          "A pupil prepares to test a destarched, sunlit leaf for starch so any colour change is clear and reliable. Which option places all four practical steps in the correct order?",
        options: [
          "Heat in ethanol (water bath, flame off) → boil in water → add iodine solution → dip in warm water.",
          "Add iodine solution → boil in water → heat in ethanol (water bath, flame off) → dip in warm water.",
          "Boil in water → heat in ethanol (water bath, flame off) → dip in warm water → add iodine solution.",
          "Dip in warm water → add iodine solution → heat in ethanol (water bath, flame off) → boil in water.",
        ],
        answerIndex: 2,
        hint: "First kill the cells and break membranes, next dissolve the green pigment safely, then soften the brittle leaf, and test last.",
        explanation:
          "The correct order is: (1) boil in water to kill the leaf and break cell membranes, (2) heat in ethanol in a hot water bath with the flame off to remove chlorophyll, (3) dip in warm water to soften the brittle leaf, and (4) add iodine solution. Students often misorder the test by putting ethanol first or adding iodine before removing green chlorophyll.",
        guideRef: "starch-test",
      },
      {
        id: "photosynthesis-mcq-p6-q13",
        question:
          "Which statement accurately compares how a plant uses glucose from photosynthesis to build starch, cellulose and proteins?",
        options: [
          "Building starch and cellulose requires soil nitrate ions, whereas proteins are built from glucose alone.",
          "All three substances are built solely from glucose without needing any mineral ions from soil.",
          "Cellulose and proteins are stored in seeds as insoluble starch, whereas starch strengthens cell walls.",
          "Starch and cellulose are built from glucose alone, whereas building proteins also requires nitrogen from soil nitrate ions.",
        ],
        answerIndex: 3,
        hint: "Look at the formula of glucose (C6H12O6) — which one of those three products needs an extra element from the soil?",
        explanation:
          "Spare glucose alone is joined into insoluble starch for storage or tough cellulose for strong cell walls, whereas building proteins requires combining glucose with nitrogen supplied by nitrate ions from the soil. A common student trap is either forgetting that proteins need nitrates or mixing up starch (storage) and cellulose (cell walls).",
        guideRef: "products",
      },
      {
        id: "photosynthesis-mcq-p6-q14",
        question:
          "In bright light with plenty of CO2, pondweed produces 12 bubbles/min at 15 °C, 26 bubbles/min at 25 °C, 38 bubbles/min at 35 °C, and only 2 bubbles/min at 50 °C. What best explains both the rise up to 35 °C and the crash at 50 °C?",
        options: [
          "Brighter light penetrates warm water up to 35 °C, then carbon dioxide runs out completely at 50 °C.",
          "Warmer temperatures speed up the enzymes controlling photosynthesis up to around 35 °C, but above 40–45 °C the enzymes denature.",
          "Chloroplasts multiply rapidly between 15 °C and 35 °C, then evaporate out through the stomata at 50 °C.",
          "Warm water holds extra dissolved oxygen up to 35 °C, then seals the guard cells shut at 50 °C.",
        ],
        answerIndex: 1,
        hint: "Photosynthesis relies on biological catalysts that work faster when gently warmed but lose their shape when overheated.",
        explanation:
          "Because photosynthesis relies on enzymes, raising temperature from 15 °C to 35 °C speeds the reaction up, but above roughly 40–45 °C heat destroys the shape of the enzymes (denaturation) so the rate crashes to almost zero at 50 °C. Students often wrongly assume warmer always means faster or blame a sudden CO2 shortage at 50 °C.",
        guideRef: "limiting-factors",
      },
      {
        id: "photosynthesis-mcq-p6-q15",
        question:
          "Consider a woodland food chain: Oak tree → Caterpillar → Blue tit → Sparrowhawk. If a disease suddenly destroyed every chloroplast in the oak trees, what would happen to the rest of the food chain and why?",
        options: [
          "The entire food chain would eventually collapse because producers could no longer trap light energy as food for consumers.",
          "Only the caterpillars would starve because blue tits and sparrowhawks obtain their energy directly from sunlight.",
          "The food chain would stay stable because oak trees could absorb replacement glucose from rich woodland soil.",
          "Only the oak trees would die while caterpillars switched to turning carbon dioxide and water into glucose themselves.",
        ],
        answerIndex: 0,
        hint: "Trace where every animal in the food chain ultimately gets its chemical energy.",
        explanation:
          "Photosynthesis by producers (plants) is the gateway that brings light energy into almost every food chain, passing chemical energy to herbivores (caterpillars) and then carnivores (blue tits and sparrowhawks). Without chloroplasts, the producers make no food and the whole chain collapses; thinking carnivores do not depend on photosynthesis is a common trap.",
        guideRef: "importance-respiration",
      },
      {
        id: "photosynthesis-mcq-p6-q16",
        question:
          "Scientists attach a harmless tracking marker to the oxygen atoms inside water molecules (H2O) and give that water to a sunlit leaf alongside unlabelled carbon dioxide (CO2). Where does most of the tracked oxygen end up?",
        options: [
          "Locked permanently inside the waterproof waxy cuticle on the top of the leaf.",
          "Combined with soil nitrate ions in the roots to construct protein molecules.",
          "Released into the air as oxygen gas (O2), because most of the oxygen released comes from water rather than CO2.",
          "Stored entirely inside the glucose molecule (C6H12O6), with none released into the air as oxygen gas.",
        ],
        answerIndex: 2,
        hint: "Recall which of the two raw materials supplies most of the oxygen gas released by photosynthesis.",
        explanation:
          "Most of the 6 oxygen molecules (O2) released in photosynthesis come from splitting water molecules, not from the carbon dioxide. A very widespread misconception is assuming the released O2 comes directly from CO2 simply because both formulas contain O2.",
        guideRef: "equations",
      },
      {
        id: "photosynthesis-mcq-p6-q17",
        question:
          "A student compares two cells from the same buttercup plant under a microscope: a root hair cell from underground and a palisade mesophyll cell from near the top of a leaf. Which difference should the student observe and why?",
        options: [
          "The palisade cell is packed with chloroplasts to capture light, whereas the underground root hair cell lacks chloroplasts because no light reaches it.",
          "The root hair cell is packed with chloroplasts to photosynthesise in soil, whereas the palisade cell has no chloroplasts.",
          "Both cells hold identical numbers of chloroplasts so the buttercup can photosynthesise equally in roots and leaves.",
          "Neither cell contains chloroplasts because chlorophyll floats freely only inside hollow xylem vessels.",
        ],
        answerIndex: 0,
        hint: "Think about which part of the plant receives sunlight and which part lives in darkness underground.",
        explanation:
          "Chloroplasts are found mainly in leaf cells — especially tightly packed palisade cells near the top surface — to absorb sunlight, whereas underground root hair cells are adapted for absorbing water and receive no light so have no chloroplasts. A common misconception is assuming every single cell in a plant contains chloroplasts.",
        guideRef: "chloroplasts",
      },
      {
        id: "photosynthesis-mcq-p6-q18",
        question:
          "A ray of sunlight strikes the upper side of a broad green leaf and travels straight downward until it is absorbed by a chloroplast in the main photosynthesising layer. Which layers does the light pass through in order?",
        options: [
          "Stomata → lower epidermis → spongy mesophyll → palisade mesophyll.",
          "Spongy mesophyll → waxy cuticle → upper epidermis → palisade mesophyll.",
          "Waxy cuticle → upper epidermis → palisade mesophyll.",
          "Upper epidermis → phloem vein → waxy cuticle → palisade mesophyll.",
        ],
        answerIndex: 2,
        hint: "Picture a leaf cross-section from the very top outer coating down into the tall column-shaped cells.",
        explanation:
          "Light striking the top of a leaf passes first through the clear waxy cuticle, then through the transparent upper epidermis, and directly into the chloroplast-rich palisade mesophyll just beneath. A common error is reversing the leaf cross-section by starting at the underside stomata or placing the spongy layer above the palisade layer.",
        guideRef: "leaf-structure",
      },
      {
        id: "photosynthesis-mcq-p6-q19",
        question:
          "During a pond-and-meadow field trip, a class lists four organisms: clover, dandelion, green pond algae, and a field mouse. Which organisms act as producers that make their own food by photosynthesis?",
        options: [
          "Only the field mouse, because animals actively move around to collect food energy.",
          "Only the clover and dandelion, because algae living underwater cannot carry out photosynthesis.",
          "All four organisms, because every living organism exposed to daytime sunlight carries out photosynthesis.",
          "The clover, dandelion and green pond algae, because they use light to build glucose while the mouse is a consumer.",
        ],
        answerIndex: 3,
        hint: "Remember that photosynthesis is carried out not only by land plants, but also by green water organisms.",
        explanation:
          "Clover, dandelions and green algae are all photosynthetic producers that use light energy to build glucose and release atmospheric oxygen, whereas the field mouse is a consumer that must eat food. Students often wrongly exclude green algae because they live in water rather than having roots in soil.",
        guideRef: "big-idea",
      },
      {
        id: "photosynthesis-mcq-p6-q20",
        question:
          "Large stretches of forest are cleared and burned over several decades. How does losing millions of photosynthesising trees affect the balance of gases in Earth's atmosphere?",
        options: [
          "Atmospheric carbon dioxide falls and oxygen rises because fewer trees are respiring during the night.",
          "Less carbon dioxide is removed from the air and less oxygen is released, strengthening the greenhouse effect.",
          "Atmospheric gas levels stay completely unchanged because soil minerals replace all oxygen made by trees.",
          "Atmospheric oxygen rises sharply because bare soil reflects green light back into the sky.",
        ],
        answerIndex: 1,
        hint: "Think about which gas photosynthesis removes from the atmosphere and which gas it adds.",
        explanation:
          "Photosynthesis removes carbon dioxide (a greenhouse gas) from the atmosphere and supplies oxygen; clearing huge forests means less CO2 is taken out and less O2 is released, worsening the greenhouse effect. A sneaky distractor trap is thinking fewer trees reduces atmospheric CO2 because they stop respiring at night — in reality healthy trees absorb more CO2 by day than they release by night.",
        guideRef: "importance-respiration",
      },
    ],
  },
];
