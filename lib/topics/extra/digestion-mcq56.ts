import type { MCQ, Paper } from "../../types";

export const digestionExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "digestion-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "digestion-mcq-p5-q1",
        question:
          "A student decides to remove every trace of fat from their meals, claiming all fat is unhealthy and only causes weight gain. Why would cutting out fat completely harm the body?",
        options: [
          "Fat is the only nutrient that builds and repairs damaged muscle tissue after exercise.",
          "Fat is needed in the gut to add indigestible bulk so peristalsis can push waste along.",
          "Fat provides a vital energy store, insulation to keep the body warm, and protection for organs.",
          "Fat dissolves all other nutrients in the blood so chemical reactions can take place inside cells.",
        ],
        answerIndex: 2,
        hint: "Recall the three protective and energy-related jobs of lipids in a balanced diet.",
        explanation:
          "Fat (lipids) is an essential nutrient group needed as a concentrated energy store, for insulation to keep warm, and to cushion and protect internal organs. A common misconception is thinking eating any fat automatically makes you unhealthy; weight gain comes from taking in far more total energy than you use, whereas protein handles growth and repair, fibre adds bulk, and water acts as the body's solvent.",
        guideRef: "balanced-diet",
      },
      {
        id: "digestion-mcq-p5-q2",
        question:
          "During a dark winter with very little sunlight reaching the skin, a teenager eats plenty of oily fish and eggs. Which nutrient do these foods supply that sunlight on the skin also helps provide?",
        options: [
          "Vitamin D, which is needed in tiny amounts to help the body absorb calcium.",
          "Vitamin C, which is needed in tiny amounts to make healthy connective tissue.",
          "Dietary fibre, which adds bulk to food so the gut muscles can push it along.",
          "Iron, which is a mineral required to build oxygen-carrying red blood cells.",
        ],
        answerIndex: 0,
        hint: "Think about which specific vitamin comes from both certain animal foods and sunshine on skin.",
        explanation:
          "Vitamin D comes from sunlight on the skin as well as dietary sources such as oily fish and eggs, and it helps the gut absorb calcium for hard bones. Students often confuse vitamin D with vitamin C (found in fruit and vegetables) or assume vitamins only ever come from fruit and veg.",
        guideRef: "balanced-diet",
      },
      {
        id: "digestion-mcq-p5-q3",
        question:
          "A young child drinks milk every day for calcium but spends almost no time outdoors and eats no foods containing vitamin D. Why can the child still develop soft, bent bones?",
        options: [
          "Milk calcium can only harden teeth, while bones depend completely on dietary iron.",
          "Without sunlight, calcium turns into fat droplets before reaching the small intestine.",
          "Vitamin D is an enzyme in saliva that chemically breaks milk calcium into glucose.",
          "Vitamin D is required to help the gut absorb calcium so it can reach and harden the bones.",
        ],
        answerIndex: 3,
        hint: "Consider how vitamin D and calcium cooperate in preventing rickets.",
        explanation:
          "Calcium hardens bones, but vitamin D is needed to help the gut absorb calcium from food; lacking vitamin D prevents proper absorption and can lead to rickets. A common trap is thinking drinking milk guarantees strong bones on its own, or mistaking vitamin D for a digestive enzyme.",
        guideRef: "deficiency-energy",
      },
      {
        id: "digestion-mcq-p5-q4",
        question:
          "Two siblings of the same age and body size eat identical meals every day for several months. Sibling X stays the same weight while Sibling Y steadily gains weight. Which explanation best fits the idea of energy balance?",
        options: [
          "Sibling X's digestive system refuses to absorb any carbohydrate or fat from the identical meals.",
          "Sibling Y is less physically active, so takes in more energy than their body uses each day.",
          "Sibling Y must have caught a deficiency disease from germs in the shared meals.",
          "Sibling X eats more vitamins than Sibling Y, and vitamins burn away stored body fat.",
        ],
        answerIndex: 1,
        hint: "Compare how much energy enters each body against how much energy each person uses.",
        explanation:
          "Weight change depends on energy balance: taking in more energy than the body uses leads to weight gain, so a less active sibling will store unused energy even on identical meals. Students often mistakenly blame weight gain on food alone without considering differences in activity level and energy use.",
        guideRef: "deficiency-energy",
      },
      {
        id: "digestion-mcq-p5-q5",
        question:
          "A student tests cooked rice in the lab: iodine turns blue-black, while heated Benedict's solution remains bright blue. The student writes that rice contains no carbohydrate. Why is this conclusion wrong?",
        options: [
          "Starch is a carbohydrate, so the rice contains starch but no reducing sugars such as glucose.",
          "Benedict's solution turns blue to confirm glucose, so both carbohydrate tests were positive.",
          "Iodine turning blue-black proves the rice contains protein rather than any carbohydrate.",
          "Rice only forms carbohydrates after it has been mixed with ethanol and poured into water.",
        ],
        answerIndex: 0,
        hint: "Remember that both starch and glucose belong to the same nutrient group, yet each has its own test.",
        explanation:
          "Both starch and sugars like glucose are carbohydrates, so blue-black iodine proves carbohydrate (starch) is present even though Benedict's staying blue shows no reducing sugar is present. A frequent student trap is equating the word 'carbohydrate' only with reducing sugar, or misreading blue Benedict's as a positive test.",
        guideRef: "food-tests",
      },
      {
        id: "digestion-mcq-p5-q6",
        question:
          "A science class runs out of ready-made biuret solution while testing bean soup for protein. Which pair of chemicals can be used instead, and what colour change confirms protein is present?",
        options: [
          "Iodine and ethanol, changing from orange-brown to a cloudy white emulsion.",
          "Ethanol and distilled water, changing from clear liquid to deep blue-black.",
          "Copper sulfate and sodium hydroxide, changing from blue to purple or lilac.",
          "Hydrochloric acid and Benedict's solution, changing from blue to brick-red when cold.",
        ],
        answerIndex: 2,
        hint: "Think about the two laboratory chemicals that make up the biuret test and its signature colour.",
        explanation:
          "The biuret test for protein can be carried out using copper sulfate and sodium hydroxide, turning from blue to purple or lilac when protein is present. Students often mix up the reagents and colours across tests, such as pairing blue-black (starch) or brick-red (heated reducing sugar) with protein.",
        guideRef: "food-tests",
      },
      {
        id: "digestion-mcq-p5-q7",
        question:
          "In a classroom model of the gut wall, a mixture of starch and glucose is placed inside a thin tube with microscopic pores submerged in clean water. Only glucose passes through into the water. What does this demonstrate?",
        options: [
          "Starch cannot cross the gut wall because it is a protein rather than a carbohydrate.",
          "Small, soluble glucose crosses the wall, while large, insoluble starch cannot.",
          "Water pulls starch inward because starch has a stronger electrical charge than glucose.",
          "Glucose crosses the wall only because glucose is an enzyme that digests microscopic pores.",
        ],
        answerIndex: 1,
        hint: "Compare the molecular size and solubility of starch against glucose.",
        explanation:
          "Even though starch and glucose are both carbohydrates, starch consists of large, insoluble chains far too big to cross the gut wall, whereas glucose is small and soluble so it passes straight through into the blood. A common misconception is assuming all carbohydrates can be absorbed without digestion.",
        guideRef: "why-digest",
      },
      {
        id: "digestion-mcq-p5-q8",
        question:
          "Inside the stomach, muscular contractions vigorously churn pieces of grilled fish while protease breaks long protein chains into amino acids. How are these two actions classified?",
        options: [
          "Both churning and protease action are examples of mechanical digestion.",
          "Both churning and protease action are examples of chemical digestion.",
          "Churning is chemical digestion, while protease breaking protein bonds is mechanical digestion.",
          "Churning is mechanical digestion, while protease breaking protein bonds is chemical digestion.",
        ],
        answerIndex: 3,
        hint: "Distinguish physically breaking food into smaller pieces from using enzymes to break chemical bonds.",
        explanation:
          "Stomach churning physically breaks food into smaller pieces (mechanical digestion), giving a larger surface area, while protease is an enzyme that breaks chemical bonds in molecules (chemical digestion). Students frequently think mechanical digestion only happens with the teeth and forget that stomach churning is mechanical too.",
        guideRef: "why-digest",
      },
      {
        id: "digestion-mcq-p5-q9",
        question:
          "Food never enters the liver, gall bladder or pancreas, so they are not part of the alimentary canal. How do these three organs still play a major role in digesting a meal?",
        options: [
          "They absorb glucose, amino acids and water directly through their outer walls.",
          "They produce or store bile and digestive enzymes and release them into the small intestine.",
          "They contract in waves of peristalsis to push chewed food down the oesophagus.",
          "They grind large pieces of food mechanically before returning them to the stomach.",
        ],
        answerIndex: 1,
        hint: "Think about the fluids these accessory organs send into the small intestine.",
        explanation:
          "The liver makes bile, the gall bladder stores bile, and the pancreas makes amylase, protease and lipase; these secretions are released into the small intestine to help digest food without food ever entering those organs. A common exam mistake is listing the liver, gall bladder or pancreas as part of the alimentary canal itself.",
        guideRef: "alimentary-canal",
      },
      {
        id: "digestion-mcq-p5-q10",
        question:
          "A classmate says that all chemical digestion happens inside the stomach and that the small intestine only absorbs nutrients. Why is this statement scientifically inaccurate?",
        options: [
          "Chemical digestion starts in the mouth with amylase and most digestion is finished in the small intestine.",
          "Chemical digestion starts in the oesophagus and finishes inside the large intestine and rectum.",
          "The stomach performs only absorption, while chemical digestion takes place solely inside the liver.",
          "Chemical digestion happens only in the mouth, because stomach acid stops every enzyme from working.",
        ],
        answerIndex: 0,
        hint: "Trace where enzymes first act on food and where most digestion is actually completed.",
        explanation:
          "Digestion is not limited to the stomach: salivary amylase begins starch digestion in the mouth, stomach protease works in the stomach, and most digestion is completed in the small intestine before absorption. Thinking 'digestion only happens in the stomach' is one of the most widespread misconceptions in this topic.",
        guideRef: "alimentary-canal",
      },
      {
        id: "digestion-mcq-p5-q11",
        question:
          "When food mixed with hydrochloric acid leaves the stomach and enters the small intestine, bile is released onto it. Besides emulsifying fat, what vital second job does bile perform here?",
        options: [
          "Bile releases extra hydrochloric acid to keep small-intestine enzymes working rapidly.",
          "Bile acts as a strong protease enzyme that splits remaining proteins into amino acids.",
          "Bile absorbs all remaining water from the mixture before it reaches the villi.",
          "Bile neutralises stomach acid, giving small-intestine enzymes alkaline conditions.",
        ],
        answerIndex: 3,
        hint: "Recall what pH conditions small-intestine enzymes prefer compared with stomach protease.",
        explanation:
          "Bile is alkaline, so it neutralises the acid arriving from the stomach to provide the slightly alkaline conditions that small-intestine enzymes need—otherwise the acid would slow or denature them. Students often remember only fat emulsification and overlook bile's neutralising role, or wrongly assume all gut enzymes like acid.",
        guideRef: "enzymes",
      },
      {
        id: "digestion-mcq-p5-q12",
        question:
          "In a warm test tube, amylase completely converts a sample of starch into sugar in ten minutes. If fresh starch is then added to the same tube, what happens and why?",
        options: [
          "Nothing happens, because the living amylase organisms die as soon as the first starch runs out.",
          "Nothing happens, because each amylase molecule is used up and destroyed after breaking one starch chain.",
          "The fresh starch is also broken down, because enzymes are biological catalysts that are not used up.",
          "The fresh starch turns into amino acids, because the reused amylase changes into protease.",
        ],
        answerIndex: 2,
        hint: "Think about what it means for an enzyme to act as a catalyst rather than a reactant.",
        explanation:
          "Enzymes are non-living protein molecules acting as biological catalysts: they speed up reactions without being used up, so the same amylase molecules can keep breaking down new starch chains. A classic misconception is imagining enzymes are living things or get consumed during the reaction.",
        guideRef: "enzymes",
      },
      {
        id: "digestion-mcq-p5-q13",
        question:
          "Different digestive enzymes are produced in different organs. Which pair of organs both produce the enzyme protease?",
        options: [
          "The stomach and the pancreas.",
          "The salivary glands and the stomach.",
          "The liver and the gall bladder.",
          "The salivary glands and the large intestine.",
        ],
        answerIndex: 0,
        hint: "Check where protein digestion starts and which accessory organ makes all three main enzymes.",
        explanation:
          "Protease is made in the stomach (where it works in acidic conditions) and in the pancreas (which releases protease, amylase and lipase into the small intestine). A common trap is confusing protease with amylase, which is made in the salivary glands and the pancreas, or thinking the liver makes digestive enzymes.",
        guideRef: "enzymes",
      },
      {
        id: "digestion-mcq-p5-q14",
        question:
          "A student claims that hydrochloric acid in the stomach is the chemical that breaks protein molecules directly into amino acids. What are the two actual jobs of stomach acid?",
        options: [
          "It emulsifies fat droplets and absorbs glucose straight through the stomach lining.",
          "It neutralises alkaline saliva and digests insoluble dietary fibre into sugars.",
          "It kills many microbes and creates acidic conditions so protease can work.",
          "It lubricates chewed food into a bolus and triggers waves of peristalsis in the rectum.",
        ],
        answerIndex: 2,
        hint: "Separate what the acid does to germs and enzyme conditions from what the enzyme itself does.",
        explanation:
          "Stomach hydrochloric acid kills many harmful microbes swallowed with food and creates the acidic conditions required by stomach protease, while protease itself chemically breaks down protein. Thinking stomach acid digests food directly is a very common student misconception.",
        guideRef: "absorption-villi",
      },
      {
        id: "digestion-mcq-p5-q15",
        question:
          "After a meal of chicken, pasta and olive oil has been digested in the small intestine, how are the different soluble products carried away from a villus?",
        options: [
          "Glucose enters the lacteal, while fatty acids, glycerol and amino acids enter the capillaries.",
          "All three groups of digested products enter only the central lacteal to avoid the blood.",
          "Fatty acids and glucose enter the capillaries, while amino acids enter the central lacteal.",
          "Glucose and amino acids enter the capillaries, while fat products enter the lacteal.",
        ],
        answerIndex: 3,
        hint: "Match each vessel inside a villus to the specific digested molecules it transports.",
        explanation:
          "Inside each villus, the network of blood capillaries absorbs and carries away glucose and amino acids (keeping the concentration gradient steep), whereas the central lacteal absorbs the products of fat digestion (fatty acids and glycerol). Students often mistakenly assume all digested nutrients enter the capillaries directly.",
        guideRef: "absorption-villi",
      },
      {
        id: "digestion-mcq-p5-q16",
        question:
          "When you take a crisp first bite out of a whole apple, which teeth perform the job and what shape makes them effective?",
        options: [
          "Molars at the back, whose broad, flat surfaces slice through the apple skin.",
          "Incisors at the front, whose flat, chisel-like shape cuts and bites off pieces of food.",
          "Canines behind the front teeth, whose bumpy tops crush the apple into a soft pulp.",
          "Premolars at the sides, whose razor-thin edges dissolve starch in the apple.",
        ],
        answerIndex: 1,
        hint: "Look at the position and chisel-like shape of the frontmost teeth.",
        explanation:
          "Incisors are the flat, chisel-shaped teeth at the front of the mouth adapted for cutting and biting off pieces of food. Students sometimes confuse incisors with canines (which are pointed for gripping and tearing) or molars (which are large and flat at the back for grinding).",
        guideRef: "teeth",
      },
      {
        id: "digestion-mcq-p5-q17",
        question:
          "Before food leaves the mouth, it is chewed and formed into a soft, moist ball called a bolus. Which parts of the mouth cooperate to move food over the teeth and shape this bolus?",
        options: [
          "The oesophagus and villi, which absorb water and squeeze the food into dry pellets.",
          "The pancreas and gall bladder, which coat the chewed pieces in alkaline bile.",
          "The tongue, jaw muscles and saliva, which move and moisten food.",
          "The canines and stomach acid, which melt the chewed food into an insoluble paste.",
        ],
        answerIndex: 2,
        hint: "Think about what repositions food inside your mouth and what makes it slippery enough to swallow.",
        explanation:
          "The tongue and jaw muscles move food around so the teeth can chew it effectively, while saliva moistens the pieces into a smooth bolus that is easy to swallow. A common error is thinking the teeth act completely on their own or confusing saliva's lubricating job with secretions made lower down the gut.",
        guideRef: "teeth",
      },
      {
        id: "digestion-mcq-p5-q18",
        question:
          "Which type of human tooth is located just behind the incisors and has a pointed shape well suited for gripping and tearing tougher foods such as meat?",
        options: [
          "Incisors.",
          "Molars.",
          "Premolars.",
          "Canines.",
        ],
        answerIndex: 3,
        hint: "Think of the pointed teeth next to the front cutting teeth.",
        explanation:
          "Canines sit directly behind the incisors and are pointed specifically to grip and tear food, which is especially helpful for meat. Students often mix up canines with premolars (which are broad and bumpy behind the canines for crushing and grinding) or incisors (flat and chisel-shaped for cutting).",
        guideRef: "teeth",
      },
      {
        id: "digestion-mcq-p5-q19",
        question:
          "A student labels faeces leaving the body through the anus as 'excretion'. Why do biologists classify this process as egestion instead?",
        options: [
          "Faeces are undigested waste like fibre that was never absorbed into cells.",
          "Faeces are made inside the kidneys by chemical reactions using excess amino acids.",
          "Excretion only applies to gases leaving the lungs and never includes liquids or salts.",
          "Egestion means removing carbon dioxide produced during respiration inside muscle cells.",
        ],
        answerIndex: 0,
        hint: "Apply the key test: was the waste made by cell reactions, or was it unused food that was never absorbed?",
        explanation:
          "Egestion is the removal of undigested food (such as fibre, dead gut cells and leftovers) as faeces through the anus; because this material was never absorbed into the cells or blood, it is not metabolic waste and therefore not excretion. Confusing egestion with excretion is one of the most frequent biology vocabulary traps.",
        guideRef: "egestion-excretion",
      },
      {
        id: "digestion-mcq-p5-q20",
        question:
          "When a person eats more protein than their body needs, excess amino acids are converted into a metabolic waste called urea. Which organ makes urea, and which organ removes it in urine?",
        options: [
          "Made by the stomach and removed by the large intestine.",
          "Made by the liver and removed by the kidneys.",
          "Made by the pancreas and removed by the lungs.",
          "Made by the kidneys and removed by the rectum.",
        ],
        answerIndex: 1,
        hint: "Link the organ that processes excess amino acids with the organs that produce urine.",
        explanation:
          "Urea is an excretory waste made by the liver from excess protein (amino acids) and then removed from the blood by the kidneys in urine. A common misconception is thinking the kidneys manufacture urea themselves, or confusing urinary excretion with solid waste stored in the rectum.",
        guideRef: "egestion-excretion",
      },
    ],
  },
  {
    id: "digestion-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "digestion-mcq-p6-q1",
        question:
          "A classmate insists that water is only obtained from drinking plain glasses of water and that its main role is to give cells energy. Why are both parts of this claim mistaken?",
        options: [
          "Water comes only from salty foods and is used mainly to insulate organs against cold.",
          "Water comes from drinks and most foods, gives no energy, and acts as a solvent.",
          "Water is produced solely by digestion of starch and acts as a catalyst to split protein chains.",
          "Water comes only from fruit juice and provides twice as much energy per gram as carbohydrate.",
        ],
        answerIndex: 1,
        hint: "Recall where dietary water comes from and why it is vital even though it supplies zero energy.",
        explanation:
          "Water makes up about two-thirds of the body, comes from drinks and most foods, provides no energy, and is essential as the solvent in which chemical reactions occur and substances are transported. Students often fall into the trap of assuming every nutrient in the seven groups must supply energy.",
        guideRef: "balanced-diet",
      },
      {
        id: "digestion-mcq-p6-q2",
        question:
          "A breakfast bowl of wholegrain cereal and fruit is high in dietary fibre. A student claims the gut digests this fibre into glucose to power peristalsis. What really happens to dietary fibre?",
        options: [
          "Amylase in saliva breaks dietary fibre into amino acids before it reaches the stomach.",
          "Lipase in the small intestine turns dietary fibre into tiny fat droplets for the lacteals.",
          "Stomach acid dissolves dietary fibre completely so it enters the blood capillaries as iron.",
          "Dietary fibre is not digested at all; it adds bulk so the gut muscles can push food along.",
        ],
        answerIndex: 3,
        hint: "Think about whether human digestive enzymes can break fibre down, and why it is still helpful.",
        explanation:
          "Dietary fibre cannot be digested by the human gut, yet it is essential because it adds bulk so the gut muscles can squeeze and push waste along, helping prevent constipation. A very common misconception is either believing fibre is digested for energy or concluding it is useless because it is not absorbed.",
        guideRef: "balanced-diet",
      },
      {
        id: "digestion-mcq-p6-q3",
        question:
          "A teenager who feels constantly exhausted and looks pale has a blood test showing far too few red blood cells. Which sequence best explains why this deficiency causes tiredness?",
        options: [
          "Too little iron means too few red blood cells are made, so less oxygen is carried around the body.",
          "Too little calcium means the stomach cannot churn food, so glucose stays locked in the mouth.",
          "Too little vitamin C means the large intestine stops absorbing water from undigested waste.",
          "Too little fibre means the pancreas stops releasing lipase, leaving the blood short of fat.",
        ],
        answerIndex: 0,
        hint: "Connect the missing mineral for anaemia to what red blood cells transport.",
        explanation:
          "Iron is needed to make red blood cells; iron deficiency causes anaemia, where too few red blood cells carry less oxygen around the body, leaving the person tired and pale. Students frequently mix up the mineral causes of deficiency diseases—for instance confusing iron (anaemia) with calcium (rickets).",
        guideRef: "deficiency-energy",
      },
      {
        id: "digestion-mcq-p6-q4",
        question:
          "When a sailor develops bleeding gums and slow-healing wounds from scurvy, a crewmate moves to another cabin to avoid catching it. Why is moving cabins unnecessary?",
        options: [
          "Scurvy germs can only spread through dirty drinking water and never through the air.",
          "Scurvy is caused by eating too much protein, so it only affects athletes and growing children.",
          "Scurvy is a deficiency disease caused by lacking vitamin C for connective tissue, not by a germ.",
          "Scurvy is spread solely by eating unchewed meat and cannot pass between two people at sea.",
        ],
        answerIndex: 2,
        hint: "Recall what causes every deficiency disease compared with an infectious illness.",
        explanation:
          "Scurvy results from a long-term lack of vitamin C—which is needed to make healthy connective tissue—not from a germ, so it cannot be caught from another person. Describing a deficiency disease as infectious or 'caught' is a classic exam mistake.",
        guideRef: "deficiency-energy",
      },
      {
        id: "digestion-mcq-p6-q5",
        question:
          "A mystery food sample gives these four lab results: iodine stays orange-brown; heated Benedict's turns green; biuret turns lilac; ethanol poured into water stays clear. Which nutrients are present?",
        options: [
          "Starch and fat only, with no protein or reducing sugar.",
          "Protein and fat only, because green Benedict's means no sugar is present.",
          "Starch, protein and a large amount of reducing sugar.",
          "Protein and a small amount of reducing sugar, with neither starch nor fat.",
        ],
        answerIndex: 3,
        hint: "Check each test carefully: remember Benedict's changes from blue through green, yellow and orange to brick-red.",
        explanation:
          "Lilac biuret confirms protein, and green heated Benedict's indicates a small amount of reducing sugar (any shift from blue toward green, yellow, orange or brick-red is positive), while orange-brown iodine means no starch and clear ethanol-water means no fat. Students often mistakenly think only brick-red counts as a positive Benedict's test.",
        guideRef: "food-tests",
      },
      {
        id: "digestion-mcq-p6-q6",
        question:
          "A pupil adds blue Benedict's solution to a glucose drink, leaves the test tube on the bench at room temperature for ten minutes, sees it stay blue, and concludes no sugar is present. What mistake did the pupil make?",
        options: [
          "The pupil should have poured the mixture into ethanol instead of leaving it on the bench.",
          "The pupil forgot to heat the tube in a water bath, which Benedict's requires.",
          "The pupil used Benedict's solution instead of iodine, which is the reagent that detects glucose.",
          "The pupil waited too long, causing the brick-red colour to fade back to blue.",
        ],
        answerIndex: 1,
        hint: "Remember the one practical step that is strictly required for the reducing sugars test.",
        explanation:
          "Benedict's solution must be heated in a water bath to react with reducing sugars like glucose; nothing happens when it is left cold, producing a false negative. Forgetting to state or perform heating in the Benedict's test is one of the most common lab and exam mistakes.",
        guideRef: "food-tests",
      },
      {
        id: "digestion-mcq-p6-q7",
        question:
          "A student wants to test crushed biscuits for fat using the ethanol emulsion test. Which procedure and positive observation are correct?",
        options: [
          "Shake the food with ethanol first, then pour the mixture into water to see a cloudy white emulsion.",
          "Boil the food in water first, then add ethanol and look for a deep purple ring.",
          "Drop iodine onto the dry biscuits, then shake with ethanol to see a brick-red colour.",
          "Shake the food with distilled water only, then heat in a water bath to see a blue-black cloud.",
        ],
        answerIndex: 0,
        hint: "Pay close attention to the order of the two liquids and the exact appearance of a positive fat test.",
        explanation:
          "In the ethanol emulsion test, you shake the food sample with ethanol first and then pour the mixture into water; if fat is present, a cloudy white emulsion forms. A common student mistake is adding water before ethanol or expecting a coloured reagent shift like purple or brick-red.",
        guideRef: "food-tests",
      },
      {
        id: "digestion-mcq-p6-q8",
        question:
          "A lunch containing bread (starch), cheese (protein and fat) and butter (fat) is completely chemically digested. Which complete set of small, soluble molecules has been formed ready for absorption?",
        options: [
          "Starch, proteins and fatty acids only.",
          "Glucose, amino acids and glycerol only.",
          "Glucose, amino acids, fatty acids and glycerol.",
          "Amino acids, iodine, fatty acids and glycerol.",
        ],
        answerIndex: 2,
        hint: "Check the exact small soluble products of all three major food groups—do not drop half of fat's products!",
        explanation:
          "Complete digestion breaks starch into glucose, protein into amino acids, and fat into both fatty acids and glycerol. A frequent exam mistake is naming only one of the two products of fat digestion (forgetting either fatty acids or glycerol) or writing that protein turns into 'proteins'.",
        guideRef: "why-digest",
      },
      {
        id: "digestion-mcq-p6-q9",
        question:
          "Suppose a kitchen blender liquidises a pasta-and-chicken meal into a smooth soup before it is eaten. Why must chemical digestion still take place inside the gut?",
        options: [
          "Blending only breaks food physically; enzymes must still split large insoluble molecules.",
          "Blending destroys all glucose and amino acids, so enzymes must rebuild them into starch and protein.",
          "Liquidised food moves straight from the mouth to the large intestine unless enzymes thicken it again.",
          "Blending turns soluble molecules into insoluble chains that can only be softened by hydrochloric acid.",
        ],
        answerIndex: 0,
        hint: "Compare what physical chopping changes versus what happens to individual long-chain molecules.",
        explanation:
          "Blending is purely physical (like mechanical digestion): it makes smaller pieces with a bigger surface area, but individual starch and protein molecules are still large and insoluble, so enzymes are required to break their chemical bonds into small soluble molecules. Students often confuse liquidising food visually with dissolving molecules at the chemical level.",
        guideRef: "why-digest",
      },
      {
        id: "digestion-mcq-p6-q10",
        question:
          "A patient has their gall bladder removed in an operation, while their liver stays healthy. How does this affect bile in the digestive system?",
        options: [
          "The body can no longer produce any bile, because the gall bladder makes all of it.",
          "The stomach stops producing hydrochloric acid, because the gall bladder controls acid.",
          "The pancreas stops releasing amylase and protease into the small intestine after meals.",
          "The liver still makes bile, but the body can no longer store it until needed.",
        ],
        answerIndex: 3,
        hint: "Separate which accessory organ manufactures bile from which one simply holds it.",
        explanation:
          "Bile is made by the liver and stored in the gall bladder until needed, so removing the gall bladder eliminates storage while the liver continues making bile. A frequent mistake is thinking the gall bladder produces bile itself instead of merely storing it.",
        guideRef: "alimentary-canal",
      },
      {
        id: "digestion-mcq-p6-q11",
        question:
          "A student draws a flowchart showing food travelling in this order: mouth → oesophagus → stomach → liver → small intestine → large intestine → rectum → anus. What error is in the flowchart?",
        options: [
          "The large intestine should come directly before the small intestine so water is removed first.",
          "Food never enters the liver; it is an accessory organ outside the canal.",
          "The oesophagus belongs between the stomach and the small intestine rather than after the mouth.",
          "The rectum should come immediately after the anus to store waste once it leaves the body.",
        ],
        answerIndex: 1,
        hint: "Check whether every organ in the student's list is actually part of the tube food travels through.",
        explanation:
          "Food passes straight from the stomach into the small intestine and never enters the liver; the liver is an accessory organ that makes bile outside the alimentary canal. Putting the liver, gall bladder or pancreas into the path of food is one of the most frequent exam errors.",
        guideRef: "alimentary-canal",
      },
      {
        id: "digestion-mcq-p6-q12",
        question:
          "While food is chewed in the mouth, saliva is mixed into it. Which pair of roles does saliva perform during this first stage of digestion?",
        options: [
          "It kills microbes with hydrochloric acid and starts digesting protein with protease.",
          "It emulsifies fat droplets with bile and absorbs glucose directly through the cheeks.",
          "It lubricates food for swallowing and adds amylase to start digesting starch.",
          "It absorbs excess water from food and neutralises alkaline enzymes from the pancreas.",
        ],
        answerIndex: 2,
        hint: "Think about one physical benefit for swallowing and one enzyme present in saliva.",
        explanation:
          "Saliva lubricates chewed food to make swallowing easy and contains the enzyme amylase to begin breaking starch down into sugars in the mouth. A common trap is thinking saliva only wets food without doing any chemical digestion, or thinking protease or stomach acid is present in saliva.",
        guideRef: "alimentary-canal",
      },
      {
        id: "digestion-mcq-p6-q13",
        question:
          "On a test, a pupil writes: 'Bile is an enzyme that digests fat molecules into fatty acids and glycerol.' Which correction makes this statement scientifically accurate?",
        options: [
          "Bile is an enzyme that digests protein into amino acids rather than digesting fat.",
          "Bile is an acidic hormone that dissolves fat molecules directly into glucose and water.",
          "Bile is not made by the liver; it is a catalyst released by the stomach to split starch.",
          "Bile is not an enzyme; it emulsifies fat into droplets so lipase digests it faster.",
        ],
        answerIndex: 3,
        hint: "Separate the physical action of bile from the chemical bond-breaking action of lipase.",
        explanation:
          "Bile is not an enzyme and breaks no chemical bonds; it physically emulsifies large fat globules into tiny droplets with a bigger surface area so that the enzyme lipase can chemically digest fats into fatty acids and glycerol much faster. Saying bile 'digests' fat is one of the top exam mistakes in digestion.",
        guideRef: "enzymes",
      },
      {
        id: "digestion-mcq-p6-q14",
        question:
          "A student mixes pure egg-white protein with salivary amylase at body temperature for an hour, then adds biuret solution. The mixture still turns purple. Why did the protein remain undigested?",
        options: [
          "Enzymes are specific like a lock and key, so amylase only fits starch and cannot break down protein.",
          "Salivary amylase requires strong hydrochloric acid before it can break chemical bonds in protein.",
          "Egg-white protein must first be emulsified by bile before amylase can turn it into amino acids.",
          "Amylase molecules are used up in the first few seconds before they can reach the egg white.",
        ],
        answerIndex: 0,
        hint: "Recall the lock-and-key property of digestive enzymes.",
        explanation:
          "Each digestive enzyme is specific to one type of substrate molecule, like a key fitting a single lock: amylase only fits starch, so egg-white protein stays intact and still gives a purple biuret result. Students often mistakenly think any digestive enzyme can digest any food if given enough time.",
        guideRef: "enzymes",
      },
      {
        id: "digestion-mcq-p6-q15",
        question:
          "An astronaut floating weightlessly in space swallows a mouthful of dinner, and the food still travels reliably down the oesophagus to the stomach. What pushes the food along without help from gravity?",
        options: [
          "Millions of tiny finger-like villi lining the oesophagus pulling the food downward.",
          "Waves of muscle contraction called peristalsis squeezing behind the food to push it forward.",
          "Suction created as the large intestine rapidly absorbs water from the stomach.",
          "Bile released from the gall bladder flushing the food down the throat like a jet of water.",
        ],
        answerIndex: 1,
        hint: "Think of the muscular squeezing motion compared to pushing toothpaste along a tube.",
        explanation:
          "Food moves along the entire alimentary canal by peristalsis—waves of muscle contraction that squeeze behind the food and push it forward, like squeezing toothpaste along a tube—so gravity is not required. A common misconception is assuming food simply drops down the oesophagus under its own weight.",
        guideRef: "absorption-villi",
      },
      {
        id: "digestion-mcq-p6-q16",
        question:
          "If a gut condition flattens the millions of tiny finger-like villi inside a person's small intestine so the inner wall becomes smooth, how would absorption be affected?",
        options: [
          "Absorption would speed up because soluble molecules would no longer bump into folded walls.",
          "Absorption would stay the same because the stomach would take over absorbing all amino acids.",
          "Absorption would slow sharply because the gut's surface area would drop.",
          "Water absorption would stop completely while glucose absorption doubled across the smoother wall.",
        ],
        answerIndex: 2,
        hint: "Connect the folded shape of villi to the rate at which small soluble molecules diffuse into the blood.",
        explanation:
          "The millions of finger-like villi give the small intestine a huge surface area for fast diffusion into the blood; flattening them drastically shrinks that surface area and slows nutrient absorption. Students sometimes wrongly believe a smooth pipe lets food absorb more cleanly or that the stomach absorbs most nutrients.",
        guideRef: "absorption-villi",
      },
      {
        id: "digestion-mcq-p6-q17",
        question:
          "As chewed food moves toward the back of the mouth, broad bumpy premolars and large flat molars crush and grind it into a soft pulp. How does this grinding affect the food?",
        options: [
          "It increases surface area physically for enzymes, without changing food chemically.",
          "It chemically converts large starch chains into soluble glucose before saliva touches the food.",
          "It breaks protein molecules into amino acids using pressure alone, replacing stomach protease.",
          "It removes water from the food pulp so the large intestine has less work to do later.",
        ],
        answerIndex: 0,
        hint: "Remember the boundary between mechanical digestion by teeth and chemical digestion by enzymes.",
        explanation:
          "Premolars and molars crush and grind food mechanically into a soft pulp, greatly increasing its surface area for enzymes to attack later without breaking any chemical bonds themselves. A common trap is thinking thorough chewing chemically turns food into new substances on its own.",
        guideRef: "teeth",
      },
      {
        id: "digestion-mcq-p6-q18",
        question:
          "In an investigation, two identical cubes of bread are placed in equal volumes of amylase solution, but one cube is first crushed into tiny crumbs to model thorough chewing. Why does starch disappear much faster in the crushed sample?",
        options: [
          "Crushing creates extra amylase molecules inside the bread crumbs to double the enzyme supply.",
          "Breaking the bread into tiny pieces creates a much larger surface area for amylase to work on.",
          "Crushing heats the bread up enough to turn starch into glucose without needing amylase.",
          "Whole bread cubes are chemically different from crumbs and contain fat instead of starch.",
        ],
        answerIndex: 1,
        hint: "Link smaller physical pieces to how much of the bread the enzyme solution can touch at once.",
        explanation:
          "Breaking food into smaller pieces dramatically increases the surface area exposed to amylase, so chemical digestion happens far faster even though crushing breaks no chemical bonds itself. Students often wrongly assume chewing changes the chemical identity of starch or somehow creates extra enzymes.",
        guideRef: "teeth",
      },
      {
        id: "digestion-mcq-p6-q19",
        question:
          "Breathing out carbon dioxide from the lungs is scientifically classed as excretion rather than egestion. What is the key reason?",
        options: [
          "Carbon dioxide is undigested food that travelled through the alimentary canal without entering the blood.",
          "Any gas leaving the body is automatically called excretion, whereas every solid is called egestion.",
          "Carbon dioxide is swallowed with meals and stored in the lungs before being pushed out.",
          "Carbon dioxide is a waste product made inside the body's cells by chemical reactions during respiration.",
        ],
        answerIndex: 3,
        hint: "Ask where carbon dioxide actually came from before reaching the lungs.",
        explanation:
          "Excretion is the removal of waste products made by the body's own chemical reactions (metabolism); carbon dioxide is made inside cells during respiration and removed by the lungs, so it is true excretion. A common misconception is deciding between egestion and excretion based on solid versus gas rather than whether the waste came from cell metabolism.",
        guideRef: "egestion-excretion",
      },
      {
        id: "digestion-mcq-p6-q20",
        question:
          "Using the scientific test of whether waste came from unused food or from the body's own reactions, which pairing correctly gives one example of egestion and one example of excretion?",
        options: [
          "Egestion: carbon dioxide breathed out by the lungs; Excretion: undigested fibre leaving through the anus.",
          "Egestion: urea leaving the kidneys in urine; Excretion: dead gut cells leaving as faeces.",
          "Egestion: undigested plant fibre leaving as faeces; Excretion: water, salts and urea leaving in urine.",
          "Egestion: sweat leaving through the skin; Excretion: food swallowed down the oesophagus.",
        ],
        answerIndex: 2,
        hint: "Check that the egestion item was never absorbed into cells, and the excretion item came from inside the body.",
        explanation:
          "Undigested fibre forming faeces was never absorbed into the body's cells, making its removal egestion, whereas urea, water and salts removed in urine (and water and salts in sweat) are metabolic wastes leaving the body by excretion. Mixing up faeces with urine or swapping carbon dioxide into egestion are classic traps on this topic.",
        guideRef: "egestion-excretion",
      },
    ],
  },
];
