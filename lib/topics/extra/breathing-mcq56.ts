import type { MCQ, Paper } from "../../types";

export const breathingExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "breathing-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "breathing-mcq-p5-q1",
        question:
          "A student writes in their notebook: 'When I take a deep breath, my lungs respire to release energy directly from the air.' What is the main scientific mistake in this sentence?",
        options: [
          "Lungs release energy only during exhalation rather than during inhalation.",
          "Deep breaths move carbon dioxide into the lungs instead of oxygen.",
          "Breathing moves air in and out of the lungs, whereas respiration is a chemical reaction inside every cell.",
          "Respiration happens only inside red blood cells as they travel through the trachea.",
        ],
        answerIndex: 2,
        hint: "Separate the muscular movement of air in the chest from the chemical reaction that releases energy from glucose.",
        explanation:
          "Breathing (ventilation) is purely the physical movement of air into and out of the lungs using muscles, whereas respiration is the chemical reaction inside every cell that releases energy from glucose using oxygen. A very common student trap is treating 'breathing' and 'respiration' as synonyms or imagining that energy is released inside the lungs themselves.",
        guideRef: "three-words",
      },
      {
        id: "breathing-mcq-p5-q2",
        question:
          "Two specialised cell types line the trachea and bronchi to form the 'mucus escalator'. How do these two cell types work together to keep the lungs clean?",
        options: [
          "Goblet cells produce sticky mucus to trap dust and germs, while ciliated cells sweep it up to the throat to be swallowed.",
          "Ciliated cells produce sticky mucus to trap dust and germs, while goblet cells sweep the mucus down into the alveoli.",
          "Goblet cells absorb oxygen from incoming air, while ciliated cells push carbon dioxide out through the nose.",
          "Ciliated cells stiffen the windpipe with cartilage, while goblet cells dissolve dust particles using stomach acid.",
        ],
        answerIndex: 0,
        hint: "Match each cell name to its job: one secretes the sticky trap, and the other has tiny moving hairs.",
        explanation:
          "Goblet cells secrete sticky mucus that traps inhaled dust and germs, and ciliated cells use tiny beating hairs (cilia) to sweep that dirt-laden mucus upward to the throat where it is safely swallowed. Students often fall into the trap of swapping the two roles or thinking mucus is swept downward toward the alveoli.",
        guideRef: "respiratory-system",
      },
      {
        id: "breathing-mcq-p5-q3",
        question:
          "In a classroom bell-jar lung model, pulling the rubber sheet at the bottom downward makes the balloons inside inflate. Which real breathing change and pressure effect does this downward pull represent?",
        options: [
          "The diaphragm relaxes downward, shrinking chest volume and raising air pressure to push air in.",
          "The lung muscles contract downward, increasing internal pressure above outside air so air rushes in.",
          "The ribcage collapses inward, decreasing chest volume so air is forced down the trachea.",
          "The diaphragm contracts and flattens downward, increasing chest volume and lowering internal pressure so outside air rushes in.",
        ],
        answerIndex: 3,
        hint: "Follow the pressure–volume chain for inhalation: what happens to space first, then air pressure?",
        explanation:
          "Pulling the rubber sheet down represents the diaphragm contracting and flattening, which increases the volume of the chest (thorax). Spreading the air over a larger space lowers the pressure inside below outside air pressure, so air rushes in from high to low pressure. A classic trap is claiming the diaphragm relaxes when breathing in or thinking higher internal pressure pulls air in.",
        guideRef: "mechanism-breathing",
      },
      {
        id: "breathing-mcq-p5-q4",
        question:
          "Suppose a breath-hold diver stays underwater until the oxygen concentration inside their alveoli falls to equal the oxygen concentration in the surrounding capillary blood. What happens to the net movement of oxygen across the alveolar wall at that moment?",
        options: [
          "The alveolar wall begins actively pumping oxygen into the blood using muscle contractions.",
          "Net diffusion of oxygen stops because there is no longer a concentration gradient between air and blood.",
          "Oxygen immediately speeds up into red blood cells because equal concentrations create maximum pressure.",
          "Nitrogen starts diffusing into haemoglobin instead of oxygen to maintain aerobic respiration.",
        ],
        answerIndex: 1,
        hint: "Remember what drives passive diffusion and what happens once concentrations become even.",
        explanation:
          "Gas exchange happens entirely by passive diffusion from a higher concentration to a lower concentration until levels become even. Once alveolar air and capillary blood reach the same oxygen concentration, the concentration gradient disappears and net diffusion stops. Students often mistakenly think the lungs can actively pump oxygen into the blood when diffusion slows down.",
        guideRef: "gas-exchange-alveoli",
      },
      {
        id: "breathing-mcq-p5-q5",
        question:
          "An oxygen molecule travels from the air inside an alveolus into the blood flowing through a neighbouring capillary. How thick is the cellular barrier it crosses, and why is this an adaptation?",
        options: [
          "Two one-cell-thick walls (alveolus wall plus capillary wall), creating a tiny diffusion distance so gases cross almost instantly.",
          "Several layers of smooth muscle, providing enough strength to pump oxygen directly into red blood cells.",
          "A thick layer of C-shaped cartilage rings, stopping oxygen from escaping back into the bronchioles.",
          "A single dry layer of dead cells, preventing water vapour from mixing with blood plasma.",
        ],
        answerIndex: 0,
        hint: "Think about the thickness of both the alveolus wall and the capillary wall beside it, and which diffusion factor that improves.",
        explanation:
          "Both the alveolus wall and the adjacent capillary wall are just one cell thick, giving an extraordinarily short diffusion distance so oxygen and carbon dioxide cross in a fraction of a second. A common trap is assuming blood vessels or air sacs have thick muscular walls to pump gases, when thick walls would actually slow diffusion dramatically.",
        guideRef: "alveoli-adaptations",
      },
      {
        id: "breathing-mcq-p5-q6",
        question:
          "In a typical exam table, carbon dioxide makes up roughly 0.04% of inhaled air and roughly 4% of exhaled air. Approximately how many times greater is the percentage of carbon dioxide in exhaled air than in inhaled air?",
        options: [
          "About 4 times greater",
          "About 10 times greater",
          "About 100 times greater",
          "About 1,000 times greater",
        ],
        answerIndex: 2,
        hint: "Divide the exhaled percentage (4%) by the inhaled percentage (0.04%) rather than subtracting them.",
        explanation:
          "Dividing 4% by 0.04% gives 100, showing that exhaled air contains roughly 100 times more carbon dioxide than inhaled air due to cellular respiration. A frequent student mistake is subtracting the numbers to get 'about 4 times' or slipping a decimal place to estimate only 10 times.",
        guideRef: "inhaled-vs-exhaled",
      },
      {
        id: "breathing-mcq-p5-q7",
        question:
          "Halfway through an 800-metre race, Maya's breathing automatically becomes much faster and deeper. What change in her blood does her brain actually monitor to trigger this faster breathing?",
        options: [
          "A direct drop in the percentage of nitrogen dissolved in her blood plasma.",
          "A rise in the level of carbon dioxide in her blood produced by rapidly respiring muscles.",
          "A sudden rise in the temperature of air passing through her nasal passages.",
          "A fall in the amount of water vapour carried back from her leg muscles.",
        ],
        answerIndex: 1,
        hint: "Check the guide carefully: the brain does not measure oxygen directly — which waste gas does it track?",
        explanation:
          "During exercise, fast respiration in working muscles releases extra carbon dioxide into the blood, and the brain monitors this rising carbon dioxide level to signal faster, deeper breathing. A classic misconception is assuming the brain directly detects falling oxygen or simply reacts to 'wanting more air', when rising CO₂ is the true trigger.",
        guideRef: "exercise-effect",
      },
      {
        id: "breathing-mcq-p5-q8",
        question:
          "A heavy smoker has an elevated resting heart rate and higher blood pressure, and experiences intense cravings whenever they try to stop smoking. Which component of tobacco smoke causes both of these effects?",
        options: [
          "Sticky brown tar coating the alveoli",
          "Carbon monoxide bound to haemoglobin",
          "Excess water vapour inhaled from burning tobacco",
          "Nicotine absorbed from the cigarette smoke",
        ],
        answerIndex: 3,
        hint: "Separate the addictive drug from the cancer-causing sticky substance and the oxygen-blocking gas.",
        explanation:
          "Nicotine is the addictive drug in tobacco smoke that makes quitting difficult, and it also raises heart rate and blood pressure. Students frequently confuse the three smoke chemicals — blaming tar for addiction (when tar is the carcinogen that destroys cilia) or blaming carbon monoxide (which reduces oxygen carriage on haemoglobin).",
        guideRef: "smoking-harm",
      },
      {
        id: "breathing-mcq-p5-q9",
        question:
          "A resting human takes roughly 22,000 breaths every day. Which statement accurately compares oxygen use during ventilation and during cellular respiration?",
        options: [
          "Ventilation uses up oxygen inside the trachea, while respiration only moves air into the ribcage.",
          "Both ventilation and respiration are chemical reactions that break down glucose inside the alveoli.",
          "Ventilation moves air mechanically without using up oxygen itself, whereas respiration chemically uses oxygen inside cells.",
          "Neither ventilation nor respiration uses oxygen, because oxygen is used only during passive diffusion.",
        ],
        answerIndex: 2,
        hint: "Ask yourself whether simply moving air along tubes chemically consumes oxygen, or whether that happens inside cells.",
        explanation:
          "Breathing (ventilation) simply moves air in and out of the lungs with muscles and does not consume oxygen by itself; oxygen is chemically used up during respiration inside every body cell to release energy from glucose. A common trap is thinking oxygen is 'burned' in the airways or used up by diffusion itself.",
        guideRef: "three-words",
      },
      {
        id: "breathing-mcq-p5-q10",
        question:
          "During a cold winter run, Sam breathes only through his mouth instead of his nose, leaving his airways cold and irritated by dust. Which three benefits of nose-breathing did Sam miss out on?",
        options: [
          "Warming, moistening, and filtering incoming air with sticky mucus and tiny hairs.",
          "Swapping oxygen into blood, removing carbon dioxide, and adding nitrogen to the air.",
          "Contracting the diaphragm, raising the ribs, and increasing pressure inside the windpipe.",
          "Dissolving glucose in mucus, producing haemoglobin, and breaking down lactic acid.",
        ],
        answerIndex: 0,
        hint: "Think about how the nose prepares outside air before it travels down into the delicate lungs.",
        explanation:
          "Breathing through the nose is better than through the mouth because the nasal passage warms, moistens, and filters incoming air, trapping dust and germs in sticky mucus and tiny hairs. Students sometimes wrongly think the nose performs gas exchange or boosts air pressure into the lungs.",
        guideRef: "respiratory-system",
      },
      {
        id: "breathing-mcq-p5-q11",
        question:
          "While sitting quietly reading a book, you breathe out smoothly with almost no noticeable effort compared with taking a breath in. Why is quiet exhalation mostly passive?",
        options: [
          "The lungs actively pump carbon dioxide outward while the ribcage stays locked upward.",
          "The diaphragm contracts upward into a dome, forcing air down the bronchioles.",
          "Chest volume increases when muscles relax, pulling air outward by low pressure.",
          "The diaphragm and intercostal muscles relax and the stretched lungs simply recoil, shrinking chest volume and raising pressure.",
        ],
        answerIndex: 3,
        hint: "Compare muscle contraction during inhalation with what happens when stretched elastic lungs are released.",
        explanation:
          "During quiet breathing out, the diaphragm and intercostal muscles simply relax and the stretched lungs recoil passively; chest volume decreases, pressure rises above outside air, and air is pushed out. A common mistake is thinking muscles must contract harder to squeeze air out or that the lungs possess muscles of their own.",
        guideRef: "mechanism-breathing",
      },
      {
        id: "breathing-mcq-p5-q12",
        question:
          "Scientists measure gas levels in two tiny capillary blood samples around an alveolus: Sample P has just arrived from body tissues, and Sample Q is leaving the alveolus back toward the heart. How do their gas concentrations compare?",
        options: [
          "Sample P is high in oxygen and low in carbon dioxide; Sample Q is low in oxygen and high in carbon dioxide.",
          "Sample P is low in oxygen and high in carbon dioxide; Sample Q is higher in oxygen and lower in carbon dioxide.",
          "Both Sample P and Sample Q contain 21% oxygen and 0.04% carbon dioxide.",
          "Sample P contains only carbon dioxide, while Sample Q contains only pure oxygen and no nitrogen.",
        ],
        answerIndex: 1,
        hint: "Think about what body cells took from Sample P before it reached the lungs, and what diffusion changes at the alveolus.",
        explanation:
          "Blood arriving at the alveoli (Sample P) has returned from respiring body cells, so it is low in oxygen and high in carbon dioxide; after passive diffusion across the alveolus, leaving blood (Sample Q) is enriched in oxygen and lower in carbon dioxide. Students often reverse arriving and leaving blood or imagine blood loses 100% of its oxygen.",
        guideRef: "gas-exchange-alveoli",
      },
      {
        id: "breathing-mcq-p5-q13",
        question:
          "Human lungs contain 300 to 500 million alveoli, giving roughly 70 square metres of gas-exchange surface — about the size of a badminton court. If the lungs were instead two simple hollow balloons of the same outer size, how would gas exchange be affected?",
        options: [
          "Gas exchange would speed up because two large balloons could hold more oxygen at higher pressure.",
          "Gas exchange would become far too slow because the surface area available for diffusion would drop dramatically.",
          "Gas exchange would stay the same because only wall thickness affects the rate of diffusion.",
          "Gas exchange would stop completely because hollow balloons could not change volume when the ribs move.",
        ],
        answerIndex: 1,
        hint: "Compare the total wall area of hundreds of millions of tiny sacs with just two smooth hollow sacs.",
        explanation:
          "Subdividing the lungs into hundreds of millions of microscopic alveoli creates a massive 70 m² surface area so huge amounts of oxygen and carbon dioxide can diffuse across simultaneously. Replacing them with two smooth hollow balloons would slash surface area and make diffusion far too slow; students often confuse total lung volume with gas-exchange surface area.",
        guideRef: "alveoli-adaptations",
      },
      {
        id: "breathing-mcq-p5-q14",
        question:
          "On a frosty morning, Liam breathes gently onto a cold glass window and immediately sees a patch of cloudy mist appear. What does this mist demonstrate about exhaled air?",
        options: [
          "Exhaled air contains high levels of carbon dioxide that freeze instantly into white dust on glass.",
          "Exhaled air is colder than outside air, turning room oxygen into liquid droplets.",
          "Exhaled air has lost all its nitrogen, leaving sticky mucus behind on the glass.",
          "Exhaled air is warmer and saturated with water vapour, which condenses into tiny liquid droplets on the cold glass.",
        ],
        answerIndex: 3,
        hint: "Which component of exhaled air turns from an invisible gas into visible liquid droplets when cooled?",
        explanation:
          "Exhaled air is warmed by the body and becomes high (saturated) in water vapour from the moist linings of the airways and alveoli; hitting a cold window cools that vapour so it condenses into misty droplets. A common trap is blaming the cloudiness on carbon dioxide (which is detected by limewater, not by fogging a mirror).",
        guideRef: "inhaled-vs-exhaled",
      },
      {
        id: "breathing-mcq-p5-q15",
        question:
          "Aria and Ben both complete one minute of star jumps at the same pace. Aria's breathing returns to her resting rate in 2 minutes, whereas Ben takes 5 minutes to recover. What is the best scientific conclusion?",
        options: [
          "Aria is likely fitter because a faster recovery rate shows her body clears extra CO₂ and oxygen debt more quickly.",
          "Ben is likely fitter because breathing fast for longer shows his lungs can hold twice as much nitrogen.",
          "Aria's muscles did not respire during the star jumps, so she built up no carbon dioxide at all.",
          "No comparison of fitness is possible unless Aria and Ben have identical resting breathing rates.",
        ],
        answerIndex: 0,
        hint: "Recall what recovery rate measures after identical exercise and how it relates to fitness.",
        explanation:
          "Recovery rate is how quickly breathing returns to its normal resting rate after exercise; a fitter person recovers faster because their heart and lungs deliver oxygen and clear lactic acid and carbon dioxide more efficiently. Students often make the mistake of thinking longer heavy breathing means stronger lungs, or assuming resting rate alone is a fairer fitness measure than recovery rate.",
        guideRef: "exercise-effect",
      },
      {
        id: "breathing-mcq-p5-q16",
        question:
          "A demolition worker who has never smoked develops permanent lung scarring after inhaling fine mineral fibres, while a city cyclist experiences worsened asthma on heavy-smog days. Which pair of non-smoking lung hazards explains these two cases?",
        options: [
          "Nicotine causing lung scarring, and carbon monoxide worsening asthma.",
          "Limewater mist causing lung scarring, and excess nitrogen worsening asthma.",
          "Asbestos or fine dust causing lung scarring, and air pollution such as smog inflaming airways and worsening asthma.",
          "Tar causing lung scarring, and excess oxygen in city air inflaming the alveoli.",
        ],
        answerIndex: 2,
        hint: "Look beyond tobacco smoke to the other environmental harms to the lungs named in the guide.",
        explanation:
          "Besides smoking, inhaling asbestos or fine dust causes permanent scarring of the lungs, and air pollution such as smog inflames the airways and worsens asthma. A frequent exam trap is linking every lung condition to cigarette chemicals like tar or nicotine even when the scenario describes non-smoking environmental hazards.",
        guideRef: "smoking-harm",
      },
      {
        id: "breathing-mcq-p5-q17",
        question:
          "Inside a cyclist's thigh muscle cells, oxygen delivered by red blood cells reacts with glucose to release energy for pedalling. Which two chemical substances are formed as products of this reaction?",
        options: [
          "Glucose and oxygen",
          "Nitrogen and water vapour",
          "Oxygen and carbon dioxide",
          "Carbon dioxide and water",
        ],
        answerIndex: 3,
        hint: "Recall the right-hand side of the aerobic respiration word equation.",
        explanation:
          "The word equation for aerobic respiration is glucose + oxygen → carbon dioxide + water (+ energy), so the chemical products formed are carbon dioxide and water. A very common student trap is reversing the equation (confusing it with photosynthesis) and listing oxygen or glucose as products.",
        guideRef: "three-words",
      },
      {
        id: "breathing-mcq-p5-q18",
        question:
          "The trachea in the neck is reinforced with stiff C-shaped rings of cartilage, whereas the tiny bronchioles deep inside the lungs have no cartilage rings. What is the best reason for this structural difference?",
        options: [
          "Cartilage rings in the trachea absorb oxygen directly, while bronchioles do not need to absorb any gas.",
          "The large trachea needs firm support so it cannot collapse when pressure drops on inhaling, while tiny bronchioles remain flexible inside the spongy lungs.",
          "Bronchioles are already encased inside solid rib bones, so cartilage would be unnecessary.",
          "Cartilage rings contract like muscles to push air down the trachea, whereas bronchioles move air by diffusion.",
        ],
        answerIndex: 1,
        hint: "Think about what could happen to a wide, soft windpipe during low-pressure inhalation compared with tiny tubes embedded in elastic lung tissue.",
        explanation:
          "C-shaped rings of cartilage hold the main trachea open so it cannot collapse when air pressure drops during breathing in, whereas the microscopic bronchioles stay flexible so the spongy lungs can expand and recoil smoothly. Students often mistakenly think cartilage rings contract to pump air or help absorb oxygen.",
        guideRef: "respiratory-system",
      },
      {
        id: "breathing-mcq-p5-q19",
        question:
          "After a deep chest injury punctures the wall of the thorax on one side, outside air leaks into the sealed space surrounding that lung, causing the lung to collapse. Using the pressure–volume idea, why is a sealed chest space essential for breathing in?",
        options: [
          "Without a sealed space, red blood cells leak out of the capillaries and block the alveoli.",
          "Outside air entering the chest stops the diaphragm from making glucose for lung muscles.",
          "If the space is unsealed, expanding the chest can no longer lower pressure around the lung below outside pressure to draw air into it.",
          "A puncture destroys the C-shaped cartilage rings, causing the trachea to seal completely shut.",
        ],
        answerIndex: 2,
        hint: "Think about how enlarging the chest normally lowers pressure around the lungs — what happens if outside air rushes into the gap instead?",
        explanation:
          "Because lungs have no muscles, they inflate only when the sealed chest cavity expands, lowering pressure so outside air rushes down the airway into the lungs. Piercing the chest wall lets outside air enter the space around the lung instead, equalising pressure and causing the lung to collapse. Students often forget the pressure–volume mechanism and wrongly blame damaged lung muscles.",
        guideRef: "mechanism-breathing",
      },
      {
        id: "breathing-mcq-p5-q20",
        question:
          "At rest, a person breathes roughly 12 to 15 times each minute. Why is this continual refreshing of air inside the alveoli essential for oxygen to keep entering the blood?",
        options: [
          "Bringing in fresh oxygen-rich air keeps the concentration gradient steep so oxygen never drops to match the blood level.",
          "Each breath increases air pressure inside the alveoli enough to actively pump oxygen through red blood cell membranes.",
          "Breathing 12 to 15 times a minute keeps the alveoli completely dry so oxygen can cross faster.",
          "Fresh air adds extra haemoglobin molecules directly into the alveoli during every inhalation.",
        ],
        answerIndex: 0,
        hint: "Diffusion slows down and stops if concentrations become equal — how does regular ventilation prevent that?",
        explanation:
          "Regular breathing continually replaces stale alveolar air with fresh, oxygen-rich, low-CO₂ air, keeping the concentration gradient steep so passive diffusion never stalls. A common trap is thinking each breath mechanically forces oxygen into the blood by high pressure rather than maintaining a diffusion gradient.",
        guideRef: "gas-exchange-alveoli",
      },
    ],
  },
  {
    id: "breathing-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "breathing-mcq-p6-q1",
        question:
          "A revision card links each structural adaptation of the alveoli to the diffusion factor it improves. Which pairing is scientifically accurate?",
        options: [
          "Walls one cell thick — increases total surface area inside the chest to about 70 square metres.",
          "Dense capillary network — maintains a steep concentration gradient by constantly carrying oxygen away and bringing carbon dioxide.",
          "Hundreds of millions of tiny sacs — shortens the diffusion distance across the capillary wall.",
          "Thin moist lining — actively pumps oxygen molecules against their concentration gradient into plasma.",
        ],
        answerIndex: 1,
        hint: "Match the three diffusion factors (surface area, distance, concentration gradient) carefully to each specific feature.",
        explanation:
          "A rich capillary blood supply continually removes oxygen that has diffused in and brings fresh CO₂-rich blood, keeping both concentration gradients steep. A frequent student trap is mixing up which adaptation links to which factor — for example, crediting thin walls for surface area (thin walls shorten distance, while millions of sacs provide surface area).",
        guideRef: "alveoli-adaptations",
      },
      {
        id: "breathing-mcq-p6-q2",
        question:
          "A laboratory sensor analyses a normal exhaled breath and reads 78% nitrogen, 16% oxygen, and 4% carbon dioxide, plus high water vapour. Which statement correctly interprets the 16% oxygen reading?",
        options: [
          "The lungs converted 5% of the inhaled oxygen into nitrogen gas during ventilation.",
          "The body absorbed nearly all the inhaled oxygen, leaving far too little to help someone during rescue breaths.",
          "The sensor must be faulty, because healthy exhaled air contains 0% oxygen and pure carbon dioxide.",
          "The body absorbed only about a quarter of the 21% inhaled oxygen, leaving enough oxygen for mouth-to-mouth rescue breaths to save a life.",
        ],
        answerIndex: 3,
        hint: "Compare 21% inhaled oxygen with 16% exhaled oxygen — what fraction was absorbed, and how much remains?",
        explanation:
          "Inhaled air contains about 21% oxygen and exhaled air still holds about 16%, meaning only roughly a quarter of the inhaled oxygen is absorbed; that leftover 16% oxygen is precisely why mouth-to-mouth rescue breaths work. A widespread misconception is thinking we breathe in pure oxygen and breathe out only carbon dioxide with zero oxygen left.",
        guideRef: "inhaled-vs-exhaled",
      },
      {
        id: "breathing-mcq-p6-q3",
        question:
          "During an all-out 400-metre sprint, a runner's leg muscles cannot receive oxygen fast enough, so lactic acid builds up. Why does the runner keep breathing rapidly and deeply for several minutes after stopping?",
        options: [
          "To repay the oxygen debt by supplying extra oxygen needed to clear the accumulated lactic acid.",
          "To cool down the trachea before the cartilage rings soften from exercise heat.",
          "To replace the nitrogen that was used up during anaerobic respiration in the leg muscles.",
          "Because the lungs continue inflating on their own until the diaphragm runs out of glucose.",
        ],
        answerIndex: 0,
        hint: "Recall the scientific term for the extra oxygen required after anaerobic respiration has produced lactic acid.",
        explanation:
          "When muscles respire anaerobically because oxygen cannot arrive fast enough, lactic acid builds up and creates an oxygen debt; breathing stays fast and deep after stopping so extra oxygen can clear that lactic acid. Students often fall into the trap of thinking heavy breathing stops the instant movement ends or happens just to cool the airways.",
        guideRef: "exercise-effect",
      },
      {
        id: "breathing-mcq-p6-q4",
        question:
          "Under a microscope, healthy lung tissue shows clusters of tiny intact air sacs, whereas a long-term smoker's lung shows broken walls where many sacs have merged into a few large cavities. Which disease is shown, and why does it cause breathlessness even at rest?",
        options: [
          "Bronchitis, because merged air sacs produce too much sticky mucus that freezes the diaphragm.",
          "Asthma, because merging alveoli increases the total surface area until too much nitrogen enters the blood.",
          "Emphysema, because breaking down alveolar walls merges sacs into fewer larger ones, sharply reducing the surface area for gas exchange.",
          "Lung cancer, because fewer larger air sacs increase the thickness of the pleural fluid around the ribs.",
        ],
        answerIndex: 2,
        hint: "Think about what happens to total surface area when many small bubbles merge into one big bubble.",
        explanation:
          "Emphysema destroys the thin walls between alveoli so they merge into fewer, larger sacs, dramatically reducing the surface area for oxygen diffusion and leaving the person breathless even at rest. A classic misconception is thinking bigger merged sacs hold more air and therefore improve surface area, when fewer large cavities actually have far less total wall area.",
        guideRef: "smoking-harm",
      },
      {
        id: "breathing-mcq-p6-q5",
        question:
          "A teacher describes three processes without naming them: Process X uses muscles to move air into and out of the lungs; Process Y swaps oxygen and carbon dioxide between alveolar air and blood by diffusion; Process Z breaks down glucose with oxygen in cells to release energy. Which option names X, Y and Z correctly?",
        options: [
          "X = aerobic respiration, Y = ventilation, Z = gas exchange",
          "X = gas exchange, Y = aerobic respiration, Z = ventilation",
          "X = ventilation, Y = aerobic respiration, Z = gas exchange",
          "X = ventilation, Y = gas exchange, Z = aerobic respiration",
        ],
        answerIndex: 3,
        hint: "Match 'moving air', 'swapping gases across alveoli', and 'chemical energy release in cells' to the three key terms.",
        explanation:
          "Ventilation (breathing) is the muscular movement of air, gas exchange is the diffusive swapping of O₂ and CO₂ between alveoli and blood, and aerobic respiration is the energy-releasing chemical reaction inside cells. Mixing up these three terms is one of the easiest ways to lose exam marks.",
        guideRef: "three-words",
      },
      {
        id: "breathing-mcq-p6-q6",
        question:
          "Your ribcage rises and falls roughly 22,000 times a day, yet your delicate spongy lungs expand and shrink smoothly alongside it without rubbing raw against the bones. Which structure prevents this friction and helps each lung move with the chest wall?",
        options: [
          "C-shaped rings of cartilage wrapping around the outer surface of each lung.",
          "The pleural membranes, two thin slippery layers around each lung with fluid between them.",
          "Goblet cells coating the inside of the ribs with sticky dirt-trapping mucus.",
          "Ciliated cells beating between the intercostal muscles and the diaphragm.",
        ],
        answerIndex: 1,
        hint: "Recall the slippery double layer surrounding each lung that contains lubricating fluid.",
        explanation:
          "Each lung is surrounded by pleural membranes — two thin slippery layers with fluid between them — which reduce friction so the lungs slide smoothly and stick to the moving chest wall. Students often confuse pleural membranes with airway defences like mucus and cilia, or with tracheal cartilage rings.",
        guideRef: "respiratory-system",
      },
      {
        id: "breathing-mcq-p6-q7",
        question:
          "After taking a deep breath during a PE warm-up, Tara's partner says: 'Air went into your chest because your lung muscles stretched outward and sucked the air in.' Which scientific correction best fixes this mistake?",
        options: [
          "Lungs have no muscles; relaxing the diaphragm and intercostals shrinks chest volume, raising pressure so air enters.",
          "Lung muscles contract only in the bronchioles to pump oxygen inward while leaving nitrogen outside.",
          "Lungs have no muscles; contracting the diaphragm and intercostals increases chest volume, lowering internal pressure below outside air so air rushes in.",
          "The ribcage drops down and in during inhalation, creating high chest pressure that pulls outside air in.",
        ],
        answerIndex: 2,
        hint: "Check both misconceptions in the partner's sentence: do lungs have muscles, and does high or low pressure bring air in?",
        explanation:
          "The lungs contain no muscles and cannot inflate or suck air in themselves; instead, the diaphragm and intercostal muscles contract to increase chest volume, dropping internal air pressure below atmospheric pressure so air moves from high pressure outside to low pressure inside. Claiming 'the lungs pull air in' is a classic exam error.",
        guideRef: "mechanism-breathing",
      },
      {
        id: "breathing-mcq-p6-q8",
        question:
          "A student argues that the alveoli must spend energy to actively pump oxygen into red blood cells because blood flows past each alveolus in a fraction of a second. Why is this argument incorrect?",
        options: [
          "Oxygen crosses the alveolar and capillary walls purely by passive diffusion down a steep concentration gradient, needing no active pumping.",
          "Oxygen is pulled into blood by osmosis from low concentration in the alveoli to high concentration in red blood cells.",
          "Red blood cells squeeze out of the capillaries into the alveolar air to collect oxygen directly.",
          "The diaphragm mechanically squeezes oxygen molecules across the alveolus wall during every exhalation.",
        ],
        answerIndex: 0,
        hint: "Think about how thin walls, huge surface area, and steep gradients allow fast gas transfer without active pumping.",
        explanation:
          "Gas exchange across the alveolar barrier is 100% passive diffusion driven by the steep concentration difference between oxygen-rich alveolar air and oxygen-poor blood, sped up by thin walls and vast surface area. A very common misconception is thinking oxygen must be actively pumped across the lung wall into the blood.",
        guideRef: "gas-exchange-alveoli",
      },
      {
        id: "breathing-mcq-p6-q9",
        question:
          "Imagine a condition in which the thin watery film coating the inside of a person's alveoli dries out. Why would a dry alveolar surface severely reduce gas exchange?",
        options: [
          "Moisture acts like cartilage rings, so drying out makes every bronchiole snap closed.",
          "Oxygen and carbon dioxide must dissolve in the thin film of moisture before they can diffuse across the alveolus wall.",
          "Without alveolar moisture, red blood cells cannot carry haemoglobin past the capillaries.",
          "A dry lining stops the diaphragm from contracting downward during inhalation.",
        ],
        answerIndex: 1,
        hint: "What physical step must gases undergo at the alveolar surface before diffusing through the wall?",
        explanation:
          "Gases cannot diffuse efficiently across a dry membrane — they must first dissolve in the thin moist lining inside each alveolus before diffusing into or out of the blood. Students sometimes wrongly think the moist lining exists merely to warm the air or to lubricate the ribcage.",
        guideRef: "alveoli-adaptations",
      },
      {
        id: "breathing-mcq-p6-q10",
        question:
          "During a lab test on exhaled breath, Leo bubbles his breath through limewater and writes: 'My breath contained carbon dioxide because the cloudy limewater turned completely clear.' What mistake has Leo made?",
        options: [
          "Limewater detects oxygen rather than carbon dioxide, so a cold mirror should be used instead.",
          "Exhaled breath contains only 0.04% carbon dioxide, which is never enough to change limewater.",
          "Limewater is bright blue at the start and turns pale green when carbon dioxide bubbles through it.",
          "He reversed the colour change: limewater starts clear and turns cloudy or milky when carbon dioxide is present.",
        ],
        answerIndex: 3,
        hint: "Recall what unused limewater looks like in the bottle and what happens when CO₂ bubbles through it.",
        explanation:
          "Fresh limewater is a clear, colourless liquid that turns cloudy or milky when carbon dioxide bubbles through it — proving exhaled air has far more CO₂ than room air. Writing that carbon dioxide turns limewater 'clear' is one of the most frequent exam mistakes in this topic.",
        guideRef: "inhaled-vs-exhaled",
      },
      {
        id: "breathing-mcq-p6-q11",
        question:
          "At rest, Priya takes 14 breaths per minute and moves 0.5 litres of air per breath. Jogging uphill, she takes 28 breaths per minute and moves 1.5 litres per breath. How does the total air moved per minute change, and what caused this increase?",
        options: [
          "It rises from 7 litres/min to 42 litres/min because both her breathing rate and her breathing depth increased.",
          "It rises from 7 litres/min to 21 litres/min because only her breathing rate doubled while depth stayed unchanged.",
          "It rises from 14 litres/min to 28 litres/min because faster breathing always makes each breath shallower.",
          "It rises from 7 litres/min to 42 litres/min solely because her heart began pumping extra air into the bronchi.",
        ],
        answerIndex: 0,
        hint: "Multiply breaths per minute by litres per breath for both rest and jogging, then notice which two breathing measures rose.",
        explanation:
          "At rest Priya moves 14 × 0.5 = 7 L/min, whereas jogging uphill she moves 28 × 1.5 = 42 L/min — six times as much air — because BOTH breathing rate (more breaths per minute) and breathing depth (bigger volume per breath) increased. Students often focus only on breathing rate and forget that deeper breaths multiply total airflow dramatically.",
        guideRef: "exercise-effect",
      },
      {
        id: "breathing-mcq-p6-q12",
        question:
          "Even when a smoker is inhaling plenty of air, carbon monoxide from tobacco smoke reduces oxygen delivery to their heart and, in pregnancy, to a developing baby. How does carbon monoxide cause this oxygen shortage?",
        options: [
          "It coats the alveoli in sticky brown resin so oxygen can no longer dissolve in the moist lining.",
          "It paralyses the intercostal muscles so the ribcage cannot move upward and outward.",
          "It binds to haemoglobin in red blood cells more strongly than oxygen does, leaving less room for oxygen transport.",
          "It reacts directly with glucose in the trachea before air can reach the bronchioles.",
        ],
        answerIndex: 2,
        hint: "Think about which molecule inside red blood cells normally carries oxygen, and what carbon monoxide does to it.",
        explanation:
          "Carbon monoxide is a poisonous gas that binds to haemoglobin in red blood cells more strongly than oxygen does, reducing how much oxygen the blood can carry and straining the heart or starving a developing baby. A common student trap is mixing up carbon monoxide with carbon dioxide (the normal waste gas of respiration) or with tar (which coats airways).",
        guideRef: "smoking-harm",
      },
      {
        id: "breathing-mcq-p6-q13",
        question:
          "A student draws a chain explaining why a sprinter needs air: 'air enters lungs → oxygen diffuses into blood → blood reaches leg muscle cells → [ ? ]'. Which event belongs in the final box?",
        options: [
          "Aerobic respiration reacts glucose with oxygen inside the muscle cells to release energy, producing carbon dioxide and water.",
          "Ventilation inside the leg muscle cells converts carbon dioxide directly back into glucose.",
          "Gas exchange inside the leg bones breaks nitrogen apart to produce muscle energy.",
          "Passive diffusion inside the leg skin releases energy without needing any glucose.",
        ],
        answerIndex: 0,
        hint: "Recall the final destination of oxygen in the three-step sequence: breathing → gas exchange → ...?",
        explanation:
          "Breathing brings fresh air to the lungs, gas exchange loads oxygen into the blood, and the blood delivers oxygen to cells where aerobic respiration (glucose + oxygen → carbon dioxide + water + energy) releases energy for movement. Students sometimes stop their chain at the lungs, forgetting that cells — not lungs — are where respiration uses oxygen.",
        guideRef: "three-words",
      },
      {
        id: "breathing-mcq-p6-q14",
        question:
          "An inhaled speck of pollen passes through the trachea and enters the left lung before stopping at a microscopic air sac wrapped in capillaries. Which two branching tubes did it pass through in order between the trachea and that air sac?",
        options: [
          "First the left alveolus, and then the wider bronchus leading into the lung.",
          "First the left bronchus, and then increasingly smaller bronchioles.",
          "First the tiny bronchioles, and then the two wider bronchi before reaching the air sac.",
          "First the diaphragm, and then the pleural membranes lining the air sac.",
        ],
        answerIndex: 1,
        hint: "Picture an upside-down tree: from the trunk (trachea), do wider branches come before or after tiny twigs?",
        explanation:
          "The trachea divides into two main bronchi (singular: bronchus), one to each lung, and each bronchus branches repeatedly into ever smaller bronchioles ending in clusters of alveoli. Swapping 'bronchi' and 'bronchioles' is a very common student mistake because the two names look almost identical.",
        guideRef: "respiratory-system",
      },
      {
        id: "breathing-mcq-p6-q15",
        question:
          "Sensors record a volunteer's chest at the exact moment they finish breathing in and begin breathing out. Which combination of changes occurs during exhalation?",
        options: [
          "Diaphragm contracts and domes up; ribs move up and out; chest volume decreases; pressure falls.",
          "Diaphragm relaxes and flattens; ribs drop down and in; chest volume increases; pressure rises.",
          "Diaphragm contracts and flattens; ribs drop down and in; chest volume decreases; pressure falls.",
          "Diaphragm relaxes and domes up; ribs drop down and in; chest volume decreases; pressure rises.",
        ],
        answerIndex: 3,
        hint: "Check all four steps of breathing out together: muscles relax, space shrinks, so what must happen to air pressure?",
        explanation:
          "During exhalation, the diaphragm relaxes and curves back up into a dome while the intercostal muscles relax so the ribs drop down and in; this decreases chest volume and raises internal pressure above outside air, pushing air out. A very common exam trap is pairing 'volume decreases' with 'pressure decreases' instead of remembering volume and pressure change in opposite directions.",
        guideRef: "mechanism-breathing",
      },
      {
        id: "breathing-mcq-p6-q16",
        question:
          "At an alveolus, oxygen and carbon dioxide move across the exact same thin walls at the same time, yet in opposite directions. Why does carbon dioxide leave the blood while oxygen enters it?",
        options: [
          "Carbon dioxide is heavier than oxygen, so gravity pushes it out into the air while oxygen floats into red blood cells.",
          "Capillaries actively pump carbon dioxide into the alveoli while alveolar mucus pulls oxygen into the blood.",
          "Each gas diffuses independently down its own concentration gradient: arriving blood is high in CO₂ and low in O₂, opposite to alveolar air.",
          "Oxygen diffuses from high to low concentration, whereas carbon dioxide diffuses from low to high concentration.",
        ],
        answerIndex: 2,
        hint: "Compare the concentrations of BOTH gases in blood arriving from body cells versus fresh air in the alveolus.",
        explanation:
          "Blood arriving from respiring tissues is high in carbon dioxide and low in oxygen, whereas fresh alveolar air is low in carbon dioxide and high in oxygen; therefore each gas diffuses passively from its own high concentration to its own low concentration. A classic student trap is assuming one gas must move from low to high concentration or be pumped for opposite flows to happen.",
        guideRef: "gas-exchange-alveoli",
      },
      {
        id: "breathing-mcq-p6-q17",
        question:
          "Blood normally flows continuously through the dense capillary network surrounding every alveolus. If blood flow through the capillaries around a group of alveoli suddenly stopped, how would gas exchange across those alveoli be affected?",
        options: [
          "Gas concentrations in the stationary blood and alveolar air would quickly become equal, collapsing the gradient so net diffusion would stop.",
          "Oxygen diffusion would speed up because red blood cells would have extra time to actively pump oxygen through the wall.",
          "The alveolar walls would immediately thicken into multiple cell layers, blocking air from entering the bronchioles.",
          "Carbon dioxide would start diffusing from the alveolar air into the stationary blood to restore balance.",
        ],
        answerIndex: 0,
        hint: "Remember why a rich, moving blood supply is listed as a key adaptation for maintaining a steep concentration gradient.",
        explanation:
          "Constant blood flow removes oxygen as soon as it diffuses in and brings more CO₂-rich blood, keeping concentration gradients steep. If blood stopped flowing, gas concentrations on both sides would soon equalise and net diffusion would stop; students often mistakenly think slower or stopped blood gives haemoglobin 'more time' to absorb unlimited oxygen.",
        guideRef: "alveoli-adaptations",
      },
      {
        id: "breathing-mcq-p6-q18",
        question:
          "A pie chart showing the three main gases in dry exhaled air displays slices of approximately 78%, 16%, and 4%. Which gases do these three slices represent in order from largest to smallest?",
        options: [
          "Carbon dioxide (78%), oxygen (16%), and nitrogen (4%)",
          "Oxygen (78%), carbon dioxide (16%), and nitrogen (4%)",
          "Nitrogen (78%), carbon dioxide (16%), and oxygen (4%)",
          "Nitrogen (78%), oxygen (16%), and carbon dioxide (4%)",
        ],
        answerIndex: 3,
        hint: "Remember which gas passes straight through the lungs unchanged at nearly four-fifths of air, and which is still higher than CO₂ on breathing out.",
        explanation:
          "Exhaled air is still mostly nitrogen (~78%, unused by the body), followed by leftover oxygen (~16%) and carbon dioxide (~4%). Two classic exam traps are forgetting nitrogen altogether and assuming exhaled air is mostly carbon dioxide (78%), or swapping the 16% oxygen and 4% carbon dioxide figures.",
        guideRef: "inhaled-vs-exhaled",
      },
      {
        id: "breathing-mcq-p6-q19",
        question:
          "Two Year 8 students design experiments on how exercise affects breathing. Student A measures resting breaths per minute, does exactly 1 minute of star jumps, then counts breaths each minute until back at rest. Student B runs for a random time and counts breaths only once afterwards. Why is Student A's method scientifically better?",
        options: [
          "Student A avoids measuring recovery rate, since resting breathing rate alone is the fairest test of fitness.",
          "Student A measures a resting baseline, keeps the exercise controlled, and tracks recovery rate back to normal.",
          "Student A proves that breathing speeds up only because the brain detects low nitrogen in the blood.",
          "Student A guarantees that no lactic acid or carbon dioxide is produced during the star jumps.",
        ],
        answerIndex: 1,
        hint: "Think about what makes an exercise investigation a fair test and what lets you measure recovery rate.",
        explanation:
          "Recording a resting rate first, performing a controlled duration of exercise, and counting breaths each minute afterwards allows you to calculate the increase and measure recovery rate fairly. A common experimental mistake — like Student B's — is omitting the resting baseline and varying the exercise, making fair comparisons impossible.",
        guideRef: "exercise-effect",
      },
      {
        id: "breathing-mcq-p6-q20",
        question:
          "A long-term smoker develops a persistent 'smoker's cough' and suffers frequent bacterial chest infections. Which chain of events starting from a cigarette-smoke chemical accurately explains these symptoms?",
        options: [
          "Nicotine dissolves the C-shaped cartilage rings in the trachea, letting germs leak straight through the neck.",
          "Carbon monoxide destroys goblet cells so no mucus can form, drying out the bronchioles completely.",
          "Tar paralyses or destroys the cilia so mucus and trapped germs build up instead of being swept up, triggering coughing and chest infections.",
          "Carbon monoxide binds to cilia in the alveoli, stopping red blood cells from sweeping dust up to the throat.",
        ],
        answerIndex: 2,
        hint: "Trace what happens to the 'mucus escalator' when sticky brown smoke chemicals damage the tiny sweeping hairs.",
        explanation:
          "Sticky brown tar coats the airways and paralyses or destroys the cilia; without beating cilia to sweep dirt-trapping mucus up to the throat, mucus and germs accumulate in the airways, causing smoker's cough and frequent chest infections. Students often misattribute cilia damage to carbon monoxide or nicotine instead of tar.",
        guideRef: "smoking-harm",
      },
    ],
  },
];
