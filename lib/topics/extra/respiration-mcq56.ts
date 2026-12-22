import type { MCQ, Paper } from "../../types";

export const respirationExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "respiration-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "respiration-mcq-p5-q1",
        question:
          "An earthworm lives underground with no lungs, and an oak tree has neither lungs nor muscles. A student claims that neither organism can carry out respiration. Why is this claim wrong?",
        options: [
          "Both organisms secretly develop tiny internal lungs whenever they run short of energy.",
          "Earthworms and oak trees absorb ready-made energy directly from damp soil without needing glucose.",
          "Respiration is a chemical reaction inside every living cell and does not require lungs, whereas breathing moves air in lungs.",
          "Oak trees use sunlight to breathe through their bark, while earthworms respire only when they crawl above ground.",
        ],
        answerIndex: 2,
        hint: "Separate the physical movement of air in lungs from the chemical reaction that happens inside cells.",
        explanation:
          "Respiration is the chemical reaction that releases energy from glucose inside every living cell — including animal cells, plant cells and bacteria — so no lungs are needed. A very common misconception is treating respiration as another word for breathing (ventilation), which makes students wrongly assume organisms without lungs cannot respire.",
        guideRef: "what-is-respiration",
      },
      {
        id: "respiration-mcq-p5-q2",
        question:
          "During a quiet minute at rest, a muscle cell breaks down 4 molecules of glucose (C₆H₁₂O₆) by aerobic respiration. Using the balanced symbol equation, how many molecules of oxygen (O₂) are used and how many molecules of water (H₂O) are produced?",
        options: [
          "24 molecules of oxygen used and 24 molecules of water produced.",
          "4 molecules of oxygen used and 4 molecules of water produced.",
          "24 molecules of oxygen used and 48 molecules of water produced.",
          "6 molecules of oxygen used and 24 molecules of water produced.",
        ],
        answerIndex: 0,
        hint: "Start with the balanced equation for 1 glucose molecule (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O) and multiply each number by 4.",
        explanation:
          "In balanced aerobic respiration, 1 glucose molecule reacts with 6 oxygen molecules to form 6 carbon dioxide and 6 water molecules, so 4 glucose molecules require 4 × 6 = 24 O₂ molecules and form 4 × 6 = 24 H₂O molecules. Students often fall into the trap of forgetting the balancing 6s (answering 4 and 4) or confusing the 48 hydrogen atoms with 48 water molecules.",
        guideRef: "aerobic-respiration",
      },
      {
        id: "respiration-mcq-p5-q3",
        question:
          "Under an electron microscope, a biologist compares a liver cell and a relaxed fat-storage cell taken from the same mammal. What difference in mitochondria should the biologist expect, and why?",
        options: [
          "The fat-storage cell has far more mitochondria because stored fat requires constant energy just to remain in place.",
          "Both cells have the exact same number of mitochondria because every cell in one mammal is built identically.",
          "The liver cell has fewer mitochondria because the liver receives energy straight from digested food instead of respiring.",
          "The liver cell has far more mitochondria because the liver carries out many energy-hungry chemical reactions, whereas fat-storage cells need little energy.",
        ],
        answerIndex: 3,
        hint: "Link the number of mitochondria in a cell directly to how active that cell is and how high its energy demand is.",
        explanation:
          "Liver cells carry out many energy-hungry reactions so they are packed with mitochondria for aerobic respiration, whereas a relaxed fat-storage cell needs very little energy and therefore contains few mitochondria. A common trap is assuming fat-storage cells must hold lots of mitochondria simply because fat stores chemical energy, or assuming all body cells have identical counts.",
        guideRef: "mitochondria",
      },
      {
        id: "respiration-mcq-p5-q4",
        question:
          "A gardener notices that the roots of a bean plant absorb mineral ions from damp soil even though the concentration of minerals is already higher inside the root cells than in the soil water. Which energy-requiring process makes this possible?",
        options: [
          "Photosynthesis inside the roots using energy trapped by underground chlorophyll.",
          "Active transport using energy from respiration to move minerals across cell membranes against a concentration gradient.",
          "Ventilation drawing mineral-rich soil water upward by muscle contraction.",
          "Anaerobic fermentation turning soil minerals into glucose inside the root hairs.",
        ],
        answerIndex: 1,
        hint: "Think about which life process uses energy from respiration to push substances from lower to higher concentration.",
        explanation:
          "Active transport uses energy released by respiration to move substances, such as soil minerals entering plant roots, across cell membranes against a concentration gradient. A common misconception is thinking plants rely on photosynthesis rather than respiration to power root uptake, forgetting that roots are underground without light or chlorophyll.",
        guideRef: "uses-of-energy",
      },
      {
        id: "respiration-mcq-p5-q5",
        question:
          "Right after crossing the finish line of a flat-out 200 m sprint, a runner stops running, yet continues breathing heavily with a pounding heart for several minutes. Which statement best explains both responses?",
        options: [
          "The muscles are switching from aerobic respiration to fermentation to clear leftover glucose.",
          "The lungs are expelling water vapour formed during human anaerobic respiration.",
          "Extra oxygen is being taken in and pumped rapidly to muscles to repay the oxygen debt and break down built-up lactic acid.",
          "The heart keeps racing only to cool overheated muscles while lactic acid evaporates through the skin.",
        ],
        answerIndex: 2,
        hint: "Recall what waste product built up during the hard sprint and what the body needs in order to remove it.",
        explanation:
          "During a hard sprint, muscles respire anaerobically and accumulate lactic acid, creating an oxygen debt. Breathing hard and keeping the heart pounding afterwards delivers the extra oxygen needed to break down that lactic acid. A classic student trap is thinking heavy post-race breathing is just for cooling down or for removing carbon dioxide made by human anaerobic respiration (which produces no CO₂).",
        guideRef: "anaerobic-humans",
      },
      {
        id: "respiration-mcq-p5-q6",
        question:
          "A baker mixes flour, warm water, sugar and yeast to make bread dough, leaves it to rise, and bakes it in a hot oven. Why does the finished loaf NOT taste alcoholic even though the yeast carried out fermentation?",
        options: [
          "The ethanol produced during yeast fermentation evaporates in the heat of the oven, while carbon dioxide bubbles leave the bread light.",
          "Baking yeast carries out human-style anaerobic respiration and produces lactic acid instead of ethanol.",
          "Inside the hot oven, ethanol reacts with carbon dioxide to reform solid glucose inside the crust.",
          "Yeast in bread dough respires strictly aerobically and therefore never produces ethanol at any stage.",
        ],
        answerIndex: 0,
        hint: "Check both products of yeast fermentation and think about what oven heat does to the liquid alcohol.",
        explanation:
          "Yeast fermentation converts glucose into ethanol and carbon dioxide; the carbon dioxide bubbles make the dough rise, and the ethanol evaporates during baking so the finished bread is not alcoholic. Students often mistakenly think yeast in bread makes only carbon dioxide (forgetting ethanol is made too) or confuse ethanol with carbon dioxide as the rising gas.",
        guideRef: "anaerobic-yeast",
      },
      {
        id: "respiration-mcq-p5-q7",
        question:
          "A student argues that anaerobic respiration must be better for animals than aerobic respiration because it does not depend on oxygen. Which scientific fact best disproves this idea?",
        options: [
          "Anaerobic respiration cannot use glucose as a fuel and must break down proteins instead.",
          "Anaerobic respiration only partly breaks down glucose, releasing far less energy per molecule and leaving most energy locked in lactic acid.",
          "Anaerobic respiration requires chloroplasts, so animal muscles can only use it in bright sunlight.",
          "Anaerobic respiration produces twice as much carbon dioxide as aerobic respiration, rapidly suffocating cells.",
        ],
        answerIndex: 1,
        hint: "Compare how completely glucose is broken down and how much usable energy is released by each pathway.",
        explanation:
          "Anaerobic respiration is only a short-term backup when oxygen runs short because glucose is only partly broken down, releasing much less energy per glucose molecule than aerobic respiration while leaving most energy locked in lactic acid. A frequent misconception is believing anaerobic respiration is superior or releases more energy simply because it works without oxygen.",
        guideRef: "aerobic-vs-anaerobic",
      },
      {
        id: "respiration-mcq-p5-q8",
        question:
          "Two identical potted geranium plants are placed in different conditions: Plant X sits in bright midday sunshine, while Plant Y sits inside a completely dark cupboard. In which plant(s) is respiration happening in the roots and leaves?",
        options: [
          "In Plant Y only, because green plants only switch on respiration in the dark when photosynthesis stops.",
          "In Plant X's roots and Plant Y's leaves only, because sunlit leaves photosynthesise instead of respiring.",
          "In neither plant, because plants obtain all the energy they need directly from photosynthesis.",
          "In both Plant X and Plant Y, because every living plant cell in roots and leaves respires continuously day and night.",
        ],
        answerIndex: 3,
        hint: "Ask yourself when living plant cells need energy to stay alive — only at night, or all the time?",
        explanation:
          "Every living cell in a plant — roots, stems, flowers and leaves alike — respires continuously day and night to release energy from glucose. One of the biggest exam traps is claiming plants only respire at night (or do not respire at all); during bright daylight photosynthesis simply happens alongside respiration and usually runs faster.",
        guideRef: "respiration-vs-photosynthesis-breathing",
      },
      {
        id: "respiration-mcq-p5-q9",
        question:
          "A class uses two flasks of clear limewater linked by glass tubes so that inhaled air bubbles through one flask and exhaled air bubbles through the other. After a pupil breathes gently through the mouthpiece for one minute, what is the expected result?",
        options: [
          "The exhaled-air flask turns milky much faster than the inhaled-air flask because body respiration has added carbon dioxide.",
          "The inhaled-air flask turns milky much faster because fresh room air contains extra oxygen that clouds limewater.",
          "Exhaled air turns the limewater bright blue-black, while inhaled air turns it cloudy white.",
          "Neither flask changes appearance because carbon dioxide is only released during anaerobic sprinting.",
        ],
        answerIndex: 0,
        hint: "Remember which gas turns limewater milky and how aerobic respiration changes the air you breathe out.",
        explanation:
          "Aerobic respiration in body cells produces carbon dioxide, which is carried to the lungs and breathed out, so exhaled air contains much more CO₂ and turns clear limewater milky/cloudy faster than inhaled air. A common mistake is thinking oxygen clouds limewater or confusing the limewater test with the iodine test for starch.",
        guideRef: "investigating-respiration",
      },
      {
        id: "respiration-mcq-p5-q10",
        question:
          "In the balanced symbol equation for aerobic respiration, C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O, how many oxygen atoms are present on the left side and how are they split between the products on the right side?",
        options: [
          "8 oxygen atoms on the left (6 in glucose and 2 in O₂), split into 6 in CO₂ and 2 in H₂O.",
          "12 oxygen atoms on the left, all ending up inside the 6 carbon dioxide molecules on the right.",
          "18 oxygen atoms on the left (6 in glucose and 12 in 6O₂), split into 12 in 6CO₂ and 6 in 6H₂O.",
          "18 oxygen atoms on the left (6 in glucose and 12 in 6O₂), split into 6 in 6CO₂ and 12 in 6H₂O.",
        ],
        answerIndex: 2,
        hint: "Multiply each coefficient in front of a formula by the subscript next to O, and remember to count oxygen inside glucose too.",
        explanation:
          "On the left there are 6 oxygen atoms in C₆H₁₂O₆ plus 6 × 2 = 12 oxygen atoms in 6O₂, giving 18 in total. On the right there are 6 × 2 = 12 oxygen atoms in 6CO₂ plus 6 × 1 = 6 oxygen atoms in 6H₂O, also totalling 18 in accordance with conservation of mass. Students frequently forget the 6 oxygen atoms inside glucose or misread 6CO₂ as having only 6 oxygen atoms.",
        guideRef: "aerobic-respiration",
      },
      {
        id: "respiration-mcq-p5-q11",
        question:
          "On a biology worksheet, a pupil writes: 'Cells carry out respiration so they can create new energy from glucose whenever the body needs it.' What correction makes this sentence scientifically accurate?",
        options: [
          "Change 'glucose' to 'carbon dioxide', because cells create new energy out of carbon dioxide.",
          "Change 'Cells' to 'Lungs', because respiration takes place only inside the lungs.",
          "Change 'create new energy' to 'destroy glucose atoms', because destroying atoms produces energy.",
          "Change 'create new energy' to 'release (transfer) stored chemical energy', because energy cannot be created.",
        ],
        answerIndex: 3,
        hint: "Check the phrasing against the rule that energy can be transferred between stores, never made from scratch.",
        explanation:
          "Energy cannot be created or destroyed; respiration transfers (releases) chemical energy already stored in glucose into forms the cell can use for life processes. Writing that respiration 'makes' or 'creates' energy is one of the most frequent mark-losing exam errors in this topic.",
        guideRef: "what-is-respiration",
      },
      {
        id: "respiration-mcq-p5-q12",
        question:
          "Imagine a cell whose mitochondria have completely smooth, unfolded inner membranes instead of deeply folded ones. What would be the most direct consequence for aerobic respiration in that cell?",
        options: [
          "The smooth inner membrane would trap extra sunlight, turning the mitochondrion into a chloroplast.",
          "The inner membrane would have a much smaller surface area for respiration reactions, reducing how rapidly the cell releases energy.",
          "The cell would release more energy per glucose because oxygen could slide past a smooth wall faster.",
          "The mitochondrion would start producing ethanol and carbon dioxide instead of water.",
        ],
        answerIndex: 1,
        hint: "Recall why the inner membrane of a healthy mitochondrion is heavily folded in the first place.",
        explanation:
          "A mitochondrion's folded inner membrane provides a large surface area for the chemical reactions of aerobic respiration. Losing those folds sharply reduces that surface area and slows energy release. A common misconception is assuming folded membranes simply act as storage pockets or slow oxygen down rather than boosting reaction surface area.",
        guideRef: "mitochondria",
      },
      {
        id: "respiration-mcq-p5-q13",
        question:
          "Inside a growing teenager, skin cells join small amino acids into large proteins to repair a grazed knee, while nerve cells simultaneously transmit electrical impulses from the eye to the brain. What do these two activities share?",
        options: [
          "Both depend on energy released from glucose by respiration to power essential life processes.",
          "Both occur only during anaerobic respiration when oxygen runs low in the blood.",
          "Both are examples of photosynthesis storing light energy inside animal tissues.",
          "Both release chemical energy back into glucose so the body does not need to eat.",
        ],
        answerIndex: 0,
        hint: "Review the full list of cell activities powered by respiration beyond just muscle movement.",
        explanation:
          "Energy released by respiration powers a wide range of life processes, including making big molecules (such as building proteins from amino acids), growth and tissue repair, and transmitting nerve impulses. Students often mistakenly think respiratory energy is used only for muscle movement, forgetting vital behind-the-scenes cell work.",
        guideRef: "uses-of-energy",
      },
      {
        id: "respiration-mcq-p5-q14",
        question:
          "Near the end of an exhausting 400 m race, a runner's thigh muscle cells switch partway to anaerobic respiration. Which combination of chemical substances is produced by that anaerobic reaction in human muscle?",
        options: [
          "Lactic acid and carbon dioxide.",
          "Ethanol and carbon dioxide.",
          "Lactic acid and water.",
          "Lactic acid only (with neither carbon dioxide nor water).",
        ],
        answerIndex: 3,
        hint: "Write out the human anaerobic word equation carefully and check whether any gas or water appears on the right.",
        explanation:
          "Human anaerobic respiration follows the equation glucose → lactic acid (+ a little energy). Lactic acid is the only substance made, so no carbon dioxide or water is produced. A classic exam trap is adding carbon dioxide to human anaerobic respiration by confusing it with aerobic respiration or with yeast fermentation (which produces ethanol and CO₂).",
        guideRef: "anaerobic-humans",
      },
      {
        id: "respiration-mcq-p5-q15",
        question:
          "In winemaking, sugary grape juice and yeast are sealed in a vat fitted with a one-way airlock that lets gas bubble out while stopping air from entering. Why is blocking oxygen from the vat essential?",
        options: [
          "Oxygen immediately destroys glucose molecules before yeast cells can absorb them.",
          "Without oxygen, yeast produces lactic acid, which gives grape juice its alcoholic taste.",
          "Keeping oxygen out makes the yeast respire anaerobically (ferment) to produce ethanol, instead of respiring aerobically into CO₂ and water.",
          "Blocking air stops carbon dioxide from forming so the fermentation vat cannot build up pressure.",
        ],
        answerIndex: 2,
        hint: "Compare what yeast produces when oxygen is absent versus when oxygen is available.",
        explanation:
          "Yeast is a single-celled fungus that ferments glucose into ethanol and carbon dioxide when oxygen is absent. If oxygen enters the vat, yeast respires aerobically into carbon dioxide and water instead of making ethanol. Students often fall into the trap of assuming oxygen is required to make alcohol or confusing yeast's ethanol with human lactic acid.",
        guideRef: "anaerobic-yeast",
      },
      {
        id: "respiration-mcq-p5-q16",
        question:
          "A scientist sets up three cell samples: Sample 1 has active muscle cells with plenty of oxygen; Sample 2 has muscle cells without oxygen; Sample 3 has yeast cells without oxygen. What is true of ALL THREE samples?",
        options: [
          "All three produce carbon dioxide gas that turns clear limewater milky.",
          "All three use glucose as the starting fuel to release energy, although only Sample 1 breaks glucose down completely.",
          "All three release the exact same large amount of energy from each glucose molecule.",
          "All three produce ethanol as an unavoidable waste product of breaking down sugar.",
        ],
        answerIndex: 1,
        hint: "Look for what aerobic respiration, human anaerobic respiration and yeast fermentation all start with and achieve.",
        explanation:
          "All three forms of respiration start with glucose and release energy, though only aerobic respiration (Sample 1) uses oxygen to break glucose down completely for a large energy yield. A common mistake is thinking all three produce carbon dioxide — Sample 2 (human anaerobic) produces only lactic acid and no CO₂.",
        guideRef: "aerobic-vs-anaerobic",
      },
      {
        id: "respiration-mcq-p5-q17",
        question:
          "A healthy green fern is sealed inside a glass dome with an oxygen sensor. At 3:00 a.m. in darkness the oxygen level falls, while at 1:00 p.m. in bright sun it rises. At early dawn, there is a moment when the oxygen reading stays completely flat. What is happening at that exact moment?",
        options: [
          "Both respiration and photosynthesis have paused completely until the temperature rises.",
          "Respiration has turned off for the day, and photosynthesis has not yet begun.",
          "The fern is switching to anaerobic fermentation so no oxygen is exchanged with the air.",
          "Respiration and photosynthesis are both running at the exact same rate, so oxygen used equals oxygen produced.",
        ],
        answerIndex: 3,
        hint: "Think about what happens to net oxygen levels when an oxygen-using process and an oxygen-making process run at equal speeds.",
        explanation:
          "Because the fern respires continuously (using oxygen) and photosynthesises in the light (producing oxygen), a flat oxygen reading at dim dawn light means both processes are happening at equal rates and exactly balance each other. A common trap is interpreting zero net gas change as proof that respiration or both processes have stopped.",
        guideRef: "respiration-vs-photosynthesis-breathing",
      },
      {
        id: "respiration-mcq-p5-q18",
        question:
          "A pupil investigates whether germinating peas release heat by placing living peas in Vacuum Flask A and leaving Vacuum Flask B completely empty with just a thermometer. Why is Flask B a weaker control than a flask of boiled, disinfected peas?",
        options: [
          "An empty flask lacks the same mass of pea material and insulation, whereas boiled, disinfected peas keep everything identical except living respiration.",
          "An empty flask fills with carbon dioxide from the room, which heats up the thermometer faster than seeds do.",
          "Boiled peas release cold oxygen gas that balances out the warmth of the classroom.",
          "An empty flask allows photosynthesis to happen on the thermometer bulb, invalidating the reading.",
        ],
        answerIndex: 0,
        hint: "Recall what makes a fair-test control truly isolate the single variable being tested (living vs dead seeds).",
        explanation:
          "A strong fair-test control keeps every factor the same except the one tested variable. Boiled, disinfected peas match the living peas in mass, moisture and physical packing while preventing respiration by both the seeds and surface microbes — whereas an empty flask changes multiple variables at once. Students often overlook why dead seeds beat an empty container as a fair control.",
        guideRef: "investigating-respiration",
      },
      {
        id: "respiration-mcq-p5-q19",
        question:
          "In the human body, how does oxygen reach a leg muscle cell for aerobic respiration, and how is the resulting carbon dioxide waste removed?",
        options: [
          "Oxygen travels through hollow air pipes straight from the windpipe to muscles, and carbon dioxide leaves through sweat pores.",
          "Oxygen is carried to the muscle cell by the blood, and carbon dioxide is carried back in the blood to the lungs to be breathed out.",
          "Oxygen is generated inside mitochondria from water, and carbon dioxide is stored permanently inside fat cells.",
          "Oxygen enters the muscle cell directly through the skin, and carbon dioxide is converted back into glucose in the leg.",
        ],
        answerIndex: 1,
        hint: "Think about which transport fluid connects the lungs with active cells all over the body.",
        explanation:
          "In humans, blood carries oxygen from the lungs to respiring cells across the body, and carries the waste carbon dioxide produced by aerobic respiration back to the lungs so it can be breathed out. A common misconception is imagining air itself travels directly from the lungs into muscles or forgetting how breathing and blood transport link to cellular respiration.",
        guideRef: "aerobic-respiration",
      },
      {
        id: "respiration-mcq-p5-q20",
        question:
          "A student writes in their revision notes: 'Because breathing is not the same as respiration, the two processes have nothing to do with each other.' Why is this conclusion misleading?",
        options: [
          "Breathing and respiration are actually identical names for the same chemical reaction inside the lungs.",
          "Breathing chemically breaks down glucose in the windpipe before oxygen reaches the blood.",
          "Although they are distinct processes, they are closely linked because breathing supplies oxygen for aerobic respiration and removes the carbon dioxide it produces.",
          "Respiration only happens during the exact seconds when the ribs are lifting upward to pull air in.",
        ],
        answerIndex: 2,
        hint: "Think about which reactant of aerobic respiration enters via breathing and which waste product leaves via breathing.",
        explanation:
          "Breathing (ventilation) is the physical movement of air in and out of the lungs, while respiration is the chemical reaction in cells — so they are not the same thing, yet they are tightly linked because breathing supplies oxygen for aerobic respiration and removes its waste carbon dioxide. Students sometimes over-correct after learning the two differ and wrongly conclude they are unrelated.",
        guideRef: "respiration-vs-photosynthesis-breathing",
      },
    ],
  },
  {
    id: "respiration-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "respiration-mcq-p6-q1",
        question:
          "Both a rabbit and a dandelion plant use glucose as the main fuel for respiration. Where does each organism obtain that glucose?",
        options: [
          "Both the rabbit and the dandelion absorb ready-made glucose straight from the air when gas enters their bodies.",
          "The rabbit obtains glucose by digesting food it eats, whereas the dandelion makes its own glucose by photosynthesis.",
          "The rabbit makes glucose inside its mitochondria from water, whereas the dandelion absorbs glucose from soil minerals.",
          "The rabbit obtains glucose from lactic acid in its muscles, whereas the dandelion gets glucose from oxygen gas.",
        ],
        answerIndex: 1,
        hint: "Contrast how animals get sugar from meals with how green plants build sugar in light.",
        explanation:
          "Glucose is the main fuel for respiration in all living things: animals obtain glucose by digesting food, while green plants make their own glucose by photosynthesis. A common misconception is thinking plants absorb food/glucose through their roots from soil, or thinking animals make glucose during respiration instead of breaking it down.",
        guideRef: "what-is-respiration",
      },
      {
        id: "respiration-mcq-p6-q2",
        question:
          "In a class test, a student writes the balanced symbol equation for aerobic respiration as: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 6 energy. What feedback should the teacher give?",
        options: [
          "The arrow points the wrong way because aerobic respiration converts carbon dioxide and water into glucose.",
          "Remove the 6 in front of O₂ so only one oxygen molecule reacts with each glucose molecule.",
          "Delete 6H₂O because aerobic respiration produces only carbon dioxide gas and never water.",
          "The chemical formulae and balancing 6s are correct, but energy should be written in brackets as (+ energy) because it is not a chemical substance.",
        ],
        answerIndex: 3,
        hint: "Check both the atom balancing of the chemicals and how energy is properly shown in a chemical equation.",
        explanation:
          "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O is correctly balanced with 6 C, 12 H and 18 O on each side, but energy is written as (+ energy) in brackets without a molecule count because energy is released rather than being a chemical substance. A common exam mistake is either omitting energy altogether or treating energy like a chemical reactant or product with a balancing number.",
        guideRef: "aerobic-respiration",
      },
      {
        id: "respiration-mcq-p6-q3",
        question:
          "A scientist examines two unidentified animal cells under a microscope: Cell P contains around 2,000 mitochondria, whereas Cell Q contains only about 40. What is the most reasonable prediction?",
        options: [
          "Cell P has a much higher energy demand than Cell Q, such as contracting repeatedly or running many active chemical reactions.",
          "Cell P must be carrying out rapid photosynthesis while Cell Q carries out respiration.",
          "Cell Q is completely dead because 40 mitochondria cannot release any energy at all.",
          "Cell P relies mainly on anaerobic respiration because mitochondria function without oxygen.",
        ],
        answerIndex: 0,
        hint: "Remember what a very large count of mitochondria tells you about a cell's typical activity level.",
        explanation:
          "Because aerobic respiration happens in mitochondria, a cell packed with thousands of mitochondria — like a muscle, sperm or liver cell — can be predicted to have a very high energy demand compared with a low-activity cell like a fat-storage cell. Students sometimes fall into the trap of linking mitochondria to photosynthesis (which happens in chloroplasts) or to anaerobic respiration.",
        guideRef: "mitochondria",
      },
      {
        id: "respiration-mcq-p6-q4",
        question:
          "During a cold winter week, a robin (a small bird) must eat almost constantly, whereas a lizard of similar mass can stay quiet for days without food. Why does the robin need so much more food?",
        options: [
          "Lizards get all their energy from photosynthesis through their scaly skin rather than from respiration.",
          "Birds switch permanently to anaerobic respiration in winter, wasting most of their glucose as lactic acid.",
          "As a warm-blooded bird, the robin respires faster so that heat energy released from glucose keeps its body temperature steady.",
          "Robins store energy only as carbon dioxide, whereas lizards store extra oxygen in their lungs.",
        ],
        answerIndex: 2,
        hint: "Think about the difference between warm-blooded birds/mammals and cold-blooded reptiles in freezing weather.",
        explanation:
          "Birds and mammals are warm-blooded and use part of the energy released by respiration as heat to keep a steady body temperature, so in cold weather a small bird must respire faster and eat much more food than a similar-sized cold-blooded lizard. A common misconception is assuming reptiles do not respire at all, when they simply respire at a lower rate because they do not heat themselves internally.",
        guideRef: "uses-of-energy",
      },
      {
        id: "respiration-mcq-p6-q5",
        question:
          "Why is it impossible for even a world-class athlete to sprint at absolute maximum speed for an entire 10 km race?",
        options: [
          "The lungs shut down completely after 30 seconds of sprinting so zero oxygen can enter the body.",
          "At full speed, muscles rely heavily on anaerobic respiration, which yields little energy per glucose and builds up lactic acid that causes muscle fatigue.",
          "After two minutes of maximal running, human muscle cells switch to making ethanol, which stops contraction.",
          "Anaerobic respiration uses up water as a reactant, causing the leg muscles to dry out within minutes.",
        ],
        answerIndex: 1,
        hint: "Consider both the low energy yield and the chemical waste product of human anaerobic respiration.",
        explanation:
          "At maximum sprint speed, muscles demand energy faster than the blood can supply oxygen, so they respire anaerobically. Because anaerobic respiration releases much less energy per glucose and builds up lactic acid — causing burning and muscle fatigue — full-speed sprinting can only last briefly. Students often mistakenly think anaerobic respiration gives endless fast energy without realising lactic acid fatigue limits it.",
        guideRef: "anaerobic-humans",
      },
      {
        id: "respiration-mcq-p6-q6",
        question:
          "Yeast fermentation releases only a small amount of energy from each glucose molecule. Why, then, have baking and brewing industries relied on fermentation for thousands of years?",
        options: [
          "Fermentation actually releases more energy than aerobic respiration, providing free heat for bakery ovens.",
          "Industry collects the lactic acid made by yeast to thicken bread dough and flavour wine.",
          "Fermentation turns carbon dioxide from the air into fresh sugar inside bread and beer.",
          "Industry values the chemical products — carbon dioxide to make dough rise or drinks fizzy, and ethanol for alcoholic drinks — rather than the energy released.",
        ],
        answerIndex: 3,
        hint: "Ask yourself what bakers and brewers actually want from the right-hand side of yeast's fermentation equation.",
        explanation:
          "Even though yeast fermentation releases only a small amount of energy for the yeast cell itself, industries value its products: carbon dioxide gas makes bread dough rise and drinks fizzy, while ethanol produces alcoholic drinks such as beer and wine. A common trap is confusing yeast's products with human lactic acid or assuming industry wants the tiny amount of respiratory energy.",
        guideRef: "anaerobic-yeast",
      },
      {
        id: "respiration-mcq-p6-q7",
        question:
          "Since anaerobic respiration releases far less energy per glucose molecule than aerobic respiration, what survival advantage explains why animals still have this pathway?",
        options: [
          "It replaces aerobic respiration every night during sleep so animals do not need to breathe in the dark.",
          "It prevents muscles from ever tiring by turning oxygen directly into glucose.",
          "It gives a crucial short-term backup burst of energy when oxygen supply cannot keep up, such as sprinting to escape danger.",
          "It converts waste carbon dioxide from aerobic respiration back into usable fuel inside mitochondria.",
        ],
        answerIndex: 2,
        hint: "Think about sudden life-or-death moments where muscles need energy faster than the blood can bring oxygen.",
        explanation:
          "Although anaerobic respiration is inefficient and causes lactic acid build-up, it gives organisms a valuable short-term survival backup whenever energy is needed faster than oxygen can arrive — for instance, sprinting away from a predator. A frequent misconception is believing anaerobic respiration either has no purpose at all or is better than aerobic respiration for everyday activity.",
        guideRef: "aerobic-vs-anaerobic",
      },
      {
        id: "respiration-mcq-p6-q8",
        question:
          "A student places a freshly cut green stem in Tube 1 and pale underground carrot root pieces in Tube 2, then seals both tubes in total darkness with a carbon dioxide indicator. After two hours, BOTH tubes show a rise in carbon dioxide. What does this demonstrate?",
        options: [
          "Both green stem cells and non-green root cells respire continuously, releasing carbon dioxide even without light or chlorophyll.",
          "Underground carrot roots contain hidden green chlorophyll that carries out photosynthesis in darkness.",
          "Plant tissues only start respiring after they have been cut off from the rest of the plant.",
          "Carbon dioxide is released in darkness because chlorophyll breaks down into gas without sunlight.",
        ],
        answerIndex: 0,
        hint: "Think about which cells in a plant carry out respiration and whether light or chlorophyll is required.",
        explanation:
          "Respiration happens in every living plant cell — roots, stems, flowers and leaves alike — all the time, day and night, and does not need chlorophyll or light. A very common student misconception is assuming only animals respire, or that non-green plant parts like roots cannot respire.",
        guideRef: "respiration-vs-photosynthesis-breathing",
      },
      {
        id: "respiration-mcq-p6-q9",
        question:
          "In the germinating-peas heat investigation, a lab group boils their control peas to kill them, but skips washing them in disinfectant. After three days, the thermometer in the dead-peas flask unexpectedly rises by 4 °C. What is the most likely cause?",
        options: [
          "Boiling only paused the peas' enzymes temporarily, so the dead peas came back to life and germinated.",
          "The vacuum flask trapped light energy and caused the boiled peas to photosynthesise.",
          "Dead glucose molecules inside boiled peas spontaneously release heat even with no living cells present.",
          "Living microbes growing on the damp boiled peas were respiring and releasing heat energy.",
        ],
        answerIndex: 3,
        hint: "Remember why the practical method explicitly instructs soaking seeds in disinfectant before sealing the flasks.",
        explanation:
          "Seeds are soaked in disinfectant before the heat experiment specifically to kill surface microbes; if that step is skipped, bacteria and fungi growing on the damp boiled peas carry out respiration and release heat, warming the control flask. Students often forget the role of microbes and mistakenly assume boiled seeds recovered or that non-living seeds still respire.",
        guideRef: "investigating-respiration",
      },
      {
        id: "respiration-mcq-p6-q10",
        question:
          "Athlete A finishes an all-out 100 m sprint in 11 seconds, while Athlete B finishes a relaxed, steady 5 km jog at a pace where breathing stays comfortable. Which athlete finishes with a much bigger oxygen debt, and why?",
        options: [
          "Athlete B, because running a longer total distance always forces leg muscles to respire strictly without oxygen.",
          "Athlete A, because maximal sprinting demands energy faster than blood delivers oxygen, causing heavy anaerobic respiration and lactic acid build-up.",
          "Both finish with identical oxygen debts because any running exercise uses oxygen faster than lungs can supply it.",
          "Athlete B, because aerobic respiration creates a larger oxygen debt than anaerobic respiration.",
        ],
        answerIndex: 1,
        hint: "Oxygen debt comes from lactic acid built up during anaerobic respiration — which event outpaced oxygen delivery?",
        explanation:
          "An all-out 100 m sprint requires energy far faster than blood can supply oxygen, so Athlete A relies heavily on anaerobic respiration, accumulating lactic acid and creating a large oxygen debt to repay afterwards. A steady jog stays mostly aerobic, avoiding major lactic acid build-up. A common trap is assuming longer distance automatically means a bigger oxygen debt.",
        guideRef: "anaerobic-humans",
      },
      {
        id: "respiration-mcq-p6-q11",
        question:
          "A student lists four processes happening in a person's body: (1) ribs lifting upward and outward, (2) diaphragm flattening downward, (3) air rushing down the windpipe into the lungs, and (4) glucose reacting with oxygen inside brain cells to release energy. Which represents respiration?",
        options: [
          "Only (4), because moving the ribs, diaphragm and air is breathing (ventilation), whereas respiration is the chemical reaction in cells.",
          "Processes (1), (2) and (3) only, because respiration is the physical process of ventilating the lungs.",
          "All four processes, because breathing and cellular respiration are simply two words for the same physical action.",
          "Processes (3) and (4) only, because glucose is first broken down as soon as air enters the windpipe.",
        ],
        answerIndex: 0,
        hint: "Identify which items involve muscles, ribs and diaphragm moving air versus a chemical reaction releasing energy inside cells.",
        explanation:
          "Moving the ribs, diaphragm and air in and out of the lungs is breathing (ventilation) — a physical process — whereas respiration is the chemical reaction inside living cells (like brain cells) that releases energy from glucose. Confusing lung ventilation with cellular respiration is one of the most heavily tested exam traps in Year 8 Biology.",
        guideRef: "what-is-respiration",
      },
      {
        id: "respiration-mcq-p6-q12",
        question:
          "A teacher seals living woodlice inside a respirometer tube containing a chemical that absorbs carbon dioxide, linked to a narrow glass capillary holding a drop of coloured liquid. Over 20 minutes, the liquid drop moves steadily towards the woodlice. What causes this?",
        options: [
          "The woodlice produce extra oxygen gas during respiration, pushing the liquid drop inward.",
          "The woodlice absorb heat energy during respiration, chilling and shrinking the air in the tube.",
          "The respiring woodlice use up oxygen in the sealed tube, reducing the gas volume so the liquid drop is pulled towards them.",
          "The woodlice carry out anaerobic fermentation, converting nitrogen gas from the air into solid lactic acid.",
        ],
        answerIndex: 2,
        hint: "With carbon dioxide absorbed, which gas is being removed from the sealed air as the woodlice respire aerobically?",
        explanation:
          "Living woodlice carry out aerobic respiration, using up oxygen from the sealed air. Because the carbon dioxide they release is absorbed, the total amount of gas inside the tube drops and the coloured liquid moves towards the woodlice, demonstrating oxygen uptake. A common trap is thinking respiring animals produce oxygen or cool the tube down.",
        guideRef: "investigating-respiration",
      },
      {
        id: "respiration-mcq-p6-q13",
        question:
          "An active human liver cell carries out aerobic respiration and produces 30 molecules of carbon dioxide (CO₂). Using the balanced symbol equation, how many glucose molecules (C₆H₁₂O₆) were broken down and how many oxygen molecules (O₂) were consumed?",
        options: [
          "30 glucose molecules broken down and 30 oxygen molecules consumed.",
          "5 glucose molecules broken down and 5 oxygen molecules consumed.",
          "6 glucose molecules broken down and 18 oxygen molecules consumed.",
          "5 glucose molecules broken down and 30 oxygen molecules consumed.",
        ],
        answerIndex: 3,
        hint: "Each 1 glucose molecule reacts with 6 O₂ molecules to produce 6 CO₂ molecules; divide 30 by 6 first.",
        explanation:
          "From C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O, every 6 CO₂ molecules come from 1 glucose molecule reacting with 6 O₂ molecules. Producing 30 CO₂ molecules therefore means 30 ÷ 6 = 5 glucose molecules were broken down using 5 × 6 = 30 O₂ molecules. Students frequently make the error of assuming a 1:1 ratio between glucose and CO₂ (picking 30 glucose) or forgetting to multiply O₂ by 6 (picking 5 O₂).",
        guideRef: "aerobic-respiration",
      },
      {
        id: "respiration-mcq-p6-q14",
        question:
          "A student draws a green leaf cell and labels the mitochondria as 'where sunlight is captured to make glucose' and the chloroplasts as 'where glucose is broken down to release energy'. How should these labels be corrected?",
        options: [
          "Swap the two labels: chloroplasts carry out photosynthesis using light, while mitochondria carry out aerobic respiration to release energy from glucose.",
          "Delete the mitochondria completely because green leaf cells only contain chloroplasts and never respire.",
          "Label both structures as sites of photosynthesis because leaf cells only build glucose.",
          "Keep chloroplasts labelled for releasing energy and relabel mitochondria as water storage vacuoles.",
        ],
        answerIndex: 0,
        hint: "Match each organelle — chloroplast vs mitochondrion — to the exact chemical process it carries out.",
        explanation:
          "Chloroplasts contain chlorophyll and carry out photosynthesis (storing light energy as glucose), while mitochondria are the site of aerobic respiration (releasing energy from glucose). Swapping the roles of chloroplasts and mitochondria — or thinking green plant cells lack mitochondria — is a classic biology misconception.",
        guideRef: "mitochondria",
      },
      {
        id: "respiration-mcq-p6-q15",
        question:
          "When living cells release energy from glucose during respiration, not all of it powers movement, growth or active transport. What happens to the remainder, and in which organisms is it actually useful?",
        options: [
          "The extra energy is destroyed inside mitochondria so that cells never overheat.",
          "Some energy is always transferred to the surroundings as heat, which is useful in warm-blooded mammals and birds for keeping a steady body temperature.",
          "The extra energy is given out as visible light through the skin of active animals.",
          "The remaining energy is trapped inside exhaled carbon dioxide so plants can breathe it in.",
        ],
        answerIndex: 1,
        hint: "Think about what happens to 'waste' energy in living cells and which two animal groups rely on it to stay warm.",
        explanation:
          "During respiration, some released energy is always transferred to the surroundings as heat. While this heat is 'lost' in cold-blooded animals and plants, warm-blooded mammals and birds make good use of it to maintain a steady body temperature. A common misconception is believing 100% of respiratory energy goes into movement or that unused energy is destroyed.",
        guideRef: "uses-of-energy",
      },
      {
        id: "respiration-mcq-p6-q16",
        question:
          "Before baking, risen bread dough is filled with tiny bubbles of gas. After baking, the gas escapes as the loaf cools, yet the cooked bread stays light and airy with tiny holes throughout. What created those bubbles and why do the holes remain?",
        options: [
          "Ethanol from yeast boiled into a hard crust that coated every pocket inside the dough.",
          "Oxygen from yeast photosynthesis inflated the dough before the heat sealed the crust.",
          "Carbon dioxide from yeast fermentation formed gas bubbles that stretched the dough, and oven heat baked the dough solid around those spaces.",
          "Lactic acid reacted with water in the oven to carve holes through the dough as it cooled.",
        ],
        answerIndex: 2,
        hint: "Remember which fermentation gas expands raw dough and what baking heat does to the flour-and-water dough around the bubbles.",
        explanation:
          "Yeast ferments sugar in dough to produce carbon dioxide gas, whose bubbles expand and make the dough rise; baking then sets the dough structure solid around those spaces while ethanol evaporates, leaving a light, airy texture even after the gas escapes. A frequent trap is crediting ethanol or oxygen with making bread dough rise.",
        guideRef: "anaerobic-yeast",
      },
      {
        id: "respiration-mcq-p6-q17",
        question:
          "Immediately after human muscle cells finish breaking down a glucose molecule by anaerobic respiration, where is most of the original chemical energy from that glucose still located?",
        options: [
          "Still locked inside the lactic acid product, because the glucose was only partly broken down.",
          "Completely released as useful movement energy, matching the yield of aerobic respiration.",
          "Carried away inside carbon dioxide bubbles dissolved in the bloodstream.",
          "Permanently destroyed because anaerobic reactions do not conserve energy.",
        ],
        answerIndex: 0,
        hint: "Recall why anaerobic respiration releases only a small amount of energy compared with complete aerobic breakdown.",
        explanation:
          "In anaerobic respiration, glucose is only partly broken down, so only a small amount of energy is released and most of the original chemical energy remains locked inside the lactic acid (or ethanol, in yeast). A common trap is thinking the missing energy was destroyed or escaped in carbon dioxide (human anaerobic respiration produces no CO₂).",
        guideRef: "aerobic-vs-anaerobic",
      },
      {
        id: "respiration-mcq-p6-q18",
        question:
          "On a bright afternoon, sensors around a leafy oak tree measure a net uptake of carbon dioxide and a net release of oxygen. A student concludes: 'The tree has switched off respiration while the sun is out.' Why is this wrong?",
        options: [
          "Only the tree's underground roots keep respiring in daylight while leaf cells stop respiring until sunset.",
          "In bright sunlight, trees switch from respiration to breathing through their leaves.",
          "Aerobic respiration runs in reverse during warm afternoons and produces oxygen instead of carbon dioxide.",
          "Every living cell in the oak tree is still respiring and making carbon dioxide, but photosynthesis in the sunlit leaves is running faster and masks it.",
        ],
        answerIndex: 3,
        hint: "Consider how two opposite gas-exchanging processes happening at different speeds produce a single overall ('net') measurement.",
        explanation:
          "A green plant respires continuously in every living cell day and night; in bright daylight, photosynthesis simply occurs at the same time and faster than respiration, creating a net intake of CO₂ and net release of O₂ that hides the ongoing respiration underneath. Mistaking net daytime photosynthesis for 'zero respiration' is one of the most common plant biology misconceptions.",
        guideRef: "respiration-vs-photosynthesis-breathing",
      },
      {
        id: "respiration-mcq-p6-q19",
        question:
          "Two students test whether germinating peas release heat. They put 80 g of damp living peas in a metal tin on a sunny windowsill, and 40 g of dry boiled peas in a vacuum flask inside a shaded cupboard. Why is their test invalid?",
        options: [
          "Boiled peas are never a valid control because scientists must always compare living seeds against an empty flask.",
          "Living peas cannot release any heat unless they are first soaked in ethanol.",
          "Multiple variables (mass, moisture, container insulation and light/location) were changed at once instead of keeping everything the same except living versus dead peas.",
          "80 g of peas is far too small a sample for living plant cells to carry out aerobic respiration.",
        ],
        answerIndex: 2,
        hint: "Apply the rule of a fair test: how many variables should differ between the experimental setup and the control?",
        explanation:
          "A fair test changes only one variable (living vs dead seeds) and keeps all other variables — mass, moisture, vacuum-flask insulation and surrounding temperature/sunlight — identical so that any temperature rise can be confidently linked to respiration. Students often spot one flaw while overlooking that changing several factors at once destroys the fair comparison.",
        guideRef: "investigating-respiration",
      },
      {
        id: "respiration-mcq-p6-q20",
        question:
          "A runner powers up a steep hill at full effort and feels a burning, aching fatigue in their leg muscles. Which statement accurately describes the chemical reaction responsible inside those muscle cells?",
        options: [
          "Without enough oxygen, glucose turned into ethanol and carbon dioxide, creating painful gas pockets in the leg.",
          "Without enough oxygen, glucose was partly broken down into lactic acid, releasing a small amount of energy; the lactic acid causes fatigue until extra oxygen later breaks it down.",
          "Too much oxygen flooded the mitochondria, releasing carbon dioxide and water so rapidly that it burned the muscle fibres.",
          "The leg muscles stopped breaking down glucose completely and tried to contract using energy directly from inhaled air.",
        ],
        answerIndex: 1,
        hint: "Connect the intense effort with the exact human anaerobic equation, its waste product and how the body recovers.",
        explanation:
          "When hard exercise outpaces oxygen delivery, human muscle cells switch to anaerobic respiration (glucose → lactic acid + a little energy). The build-up of lactic acid causes the burning feeling and muscle fatigue until extra oxygen taken in afterwards (repaying the oxygen debt) breaks it down. A classic student trap is confusing human lactic acid with yeast's ethanol and carbon dioxide.",
        guideRef: "anaerobic-humans",
      },
    ],
  },
];
