import type { MCQ, Paper } from "../../types";

export const energyExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "energy-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "energy-mcq-p5-q1",
        question:
          "A tiny crumb of cereal bar supplies 0.85 kJ of energy, while a crumb of biscuit supplies 750 J. Which crumb transfers more energy, and by how much?",
        options: [
          "The biscuit, by 749.15 J",
          "The cereal bar, by 10 J",
          "The cereal bar, by 100 J",
          "Both transfer the exact same amount of energy",
        ],
        answerIndex: 2,
        hint: "Convert both values into joules using 1 kJ = 1000 J before comparing them.",
        explanation:
          "Because 1 kJ = 1000 J, 0.85 kJ equals 850 J, which is 100 J more than 750 J. A common student trap is comparing 0.85 directly against 750 without converting units, or multiplying by 100 instead of 1000.",
        guideRef: "what-is-energy",
      },
      {
        id: "energy-mcq-p5-q2",
        question:
          "Lifting a small apple 1 metre takes about 1 J of energy. Roughly how much energy is needed to lift a bag holding 10 identical small apples up by 2 metres?",
        options: [
          "About 20 J",
          "About 2 J",
          "About 2000 J",
          "About 12 J",
        ],
        answerIndex: 0,
        hint: "Scale up from 1 J for one apple lifted 1 metre: multiply for 10 apples and again for 2 metres.",
        explanation:
          "Lifting 10 small apples by 1 metre takes about 10 J, and lifting them twice as high (2 metres) takes about 20 J. Students often fall into the trap of adding 10 + 2 to get 12 J, or confusing joules with kilojoules and scaling by 1000.",
        guideRef: "what-is-energy",
      },
      {
        id: "energy-mcq-p5-q3",
        question:
          "Four vehicles are on a straight road at the same moment. Which vehicle holds the largest kinetic energy store?",
        options: [
          "A heavy lorry parked motionless at traffic lights",
          "A lightweight bicycle rolling slowly downhill",
          "A small hatchback cruising at moderate speed",
          "A loaded delivery truck travelling at highway speed",
        ],
        answerIndex: 3,
        hint: "Recall the two factors that make an object's kinetic store larger: how fast it moves and how heavy it is.",
        explanation:
          "An object's kinetic store increases with both its speed and its mass, so a heavy loaded truck moving at highway speed holds the largest kinetic store. A common misconception is choosing a stationary heavy lorry because of its mass, forgetting that a non-moving object has zero kinetic energy.",
        guideRef: "energy-stores",
      },
      {
        id: "energy-mcq-p5-q4",
        question:
          "A revision chart groups the eight energy stores by what they depend on. Which pair of stores are BOTH locked inside matter itself (in atomic bonds or nuclei)?",
        options: [
          "Kinetic and thermal",
          "Chemical and nuclear",
          "Electrostatic and magnetic",
          "Gravitational and elastic",
        ],
        answerIndex: 1,
        hint: "Think about the stores held inside fuels, food and the centres of atoms rather than by position or motion.",
        explanation:
          "Chemical energy is locked in the bonds between atoms and nuclear energy is held in atomic nuclei, so both are locked inside matter itself. Students often mix this up with electrostatic and magnetic (which are field/position stores) or kinetic and thermal (which are about movement).",
        guideRef: "energy-stores",
      },
      {
        id: "energy-mcq-p5-q5",
        question:
          "Two identical metal spoons sit on a kitchen counter: one was just lifted from boiling soup and the other from iced water. Why does the hot spoon hold a larger thermal (internal) store?",
        options: [
          "Its particles are jiggling with greater total energy than those in the cold spoon",
          "It has gained extra chemical bonds from being dipped in the boiling soup",
          "Heat has turned into an elastic potential store inside the metal handle",
          "Its particles have stopped moving so more energy can stay trapped inside",
        ],
        answerIndex: 0,
        hint: "Think about what the thermal (internal) store actually describes inside a warm object.",
        explanation:
          "The thermal (internal) store is the total energy of an object's jiggling particles, so the hotter spoon has particles with greater total energy. A common trap is thinking warmth comes from gaining chemical bonds or imagining that particles stop moving when hot.",
        guideRef: "energy-stores",
      },
      {
        id: "energy-mcq-p5-q6",
        question:
          "A crane uses a steel cable to pull a heavy concrete block straight up onto a roof. Along which pathway is energy transferred from the crane to the block's gravitational potential store?",
        options: [
          "By radiation, because the concrete block rises through the open air",
          "Electrically, because the lifting cable is made of metal steel",
          "Mechanically, because a pulling force moves the block upwards",
          "By heating, because the cable warms slightly as it tightens",
        ],
        answerIndex: 2,
        hint: "Focus on what physically lifts the concrete block — a force moving an object, a current, waves or temperature difference.",
        explanation:
          "Energy is transferred mechanically whenever a force moves an object — here the upward pulling force in the cable lifts the block. A common misconception is choosing electrically just because the cable is metal or the crane motor runs on electricity.",
        guideRef: "transfers",
      },
      {
        id: "energy-mcq-p5-q7",
        question:
          "Around a campfire, glowing flames light up campers' faces while crackling logs reach their ears. Which single transfer pathway carries BOTH the light and the sound to the campers?",
        options: [
          "Mechanically, because hot air pushes directly on their faces and ears",
          "By radiation, because both light and sound are carried by waves",
          "Electrically, because glowing sparks jump from the burning logs",
          "By chemical transfer, because wood is reacting with oxygen",
        ],
        answerIndex: 1,
        hint: "Check which of the four pathways covers energy carried by waves such as light, infrared and sound.",
        explanation:
          "In the four-pathway model, energy carried by waves — including light, infrared and sound — travels by radiation. Students frequently fall into the trap of calling 'light' and 'sound' separate energy stores, or thinking radiation applies only to heat and never to sound waves.",
        guideRef: "transfers",
      },
      {
        id: "energy-mcq-p5-q8",
        question:
          "A stone held on a balcony has 120 J in its gravitational potential store and 0 J in its kinetic store. Ignoring air resistance, when it has fallen partway down and its gravitational store drops to 45 J, how much energy is in its kinetic store?",
        options: ["45 J", "165 J", "120 J", "75 J"],
        answerIndex: 3,
        hint: "By conservation of energy, the gravitational store plus the kinetic store must still add up to 120 J.",
        explanation:
          "Total energy stays constant at 120 J, so when 45 J remains in the gravitational store, 120 J − 45 J = 75 J has transferred to the kinetic store. Common student traps are adding 120 + 45 to get 165 J (which would create energy) or assuming both stores must be equal at 45 J.",
        guideRef: "conservation",
      },
      {
        id: "energy-mcq-p5-q9",
        question:
          "An unpowered roller-coaster car is released from rest at the top of Hill 1 (30 m high). Even with smooth wheels, why can it NEVER climb over a second hill that is 32 m high?",
        options: [
          "Gravity switches direction as soon as the car passes the bottom of the valley",
          "Its kinetic store becomes destroyed once it begins rolling uphill",
          "Climbing 32 m needs more energy than it started with, and friction wastes some energy too",
          "All of its gravitational potential store vanishes when it speeds up down Hill 1",
        ],
        answerIndex: 2,
        hint: "Compare the gravitational store needed at 32 m with the total energy the car started with at 30 m.",
        explanation:
          "Energy cannot be created, so the car can never gain a larger gravitational potential store than it started with at 30 m; in addition, friction and air resistance transfer some energy to thermal stores. A classic misconception is thinking the car destroys its gravitational energy on the way down rather than transferring it to kinetic energy.",
        guideRef: "conservation",
      },
      {
        id: "energy-mcq-p5-q10",
        question:
          "A girl stretches a slingshot and fires a small pebble straight upwards. Which energy flow diagram best traces the main stores from just before release to the pebble's highest point?",
        options: [
          "Elastic potential → kinetic → gravitational potential",
          "Gravitational potential → elastic potential → kinetic",
          "Chemical → magnetic → gravitational potential",
          "Kinetic → elastic potential → thermal only",
        ],
        answerIndex: 0,
        hint: "Follow the pebble in order: first stretched rubber, then fast movement, then maximum height.",
        explanation:
          "The stretched rubber holds an elastic potential store, which transfers to the pebble's kinetic store at launch and then to its gravitational potential store as it rises and slows to a brief stop at the top. Students often put gravitational potential first by confusing a launched pebble with a falling ball.",
        guideRef: "conservation",
      },
      {
        id: "energy-mcq-p5-q11",
        question:
          "Only about one-tenth of the energy supplied to a filament light bulb becomes useful light. If a filament bulb is supplied with 600 J, roughly how much energy is wasted as thermal energy?",
        options: ["60 J", "100 J", "300 J", "540 J"],
        answerIndex: 3,
        hint: "First find one-tenth of 600 J for the useful light, then subtract that from the total 600 J supplied.",
        explanation:
          "One-tenth of 600 J is 60 J of useful light, leaving 600 J − 60 J = 540 J wasted as thermal energy heating the surrounding air. A frequent exam trap is stopping after finding 60 J and giving the useful energy instead of the wasted energy.",
        guideRef: "useful-wasted",
      },
      {
        id: "energy-mcq-p5-q12",
        question:
          "A cyclist speeds down a hill and squeezes the brakes hard to stop at the bottom. Afterwards, the brake pads feel very warm. What caused this temperature rise?",
        options: [
          "Thermal energy was created inside the brake pads out of nothing",
          "Friction transferred the bike's kinetic store into the thermal store of the brakes and surroundings",
          "The cyclist's gravitational store turned directly into an electrostatic store",
          "Cold air was destroyed as the spinning wheels slowed to a halt",
        ],
        answerIndex: 1,
        hint: "Identify the force rubbing between the brake pads and wheel rim, and which energy stores change.",
        explanation:
          "Friction between the brake pads and wheel transfers the bike's kinetic energy into the thermal store of the pads, rim and surrounding air. A common misconception is thinking rubbing creates brand-new heat energy rather than transferring existing kinetic energy.",
        guideRef: "useful-wasted",
      },
      {
        id: "energy-mcq-p5-q13",
        question:
          "An electric hoist is supplied with 800 J of energy and transfers 640 J usefully to lift a steel beam. What is its efficiency written as a decimal?",
        options: ["0.80", "1.25", "0.20", "0.64"],
        answerIndex: 0,
        hint: "Use efficiency = useful energy transferred ÷ total energy supplied, and keep the answer between 0 and 1.",
        explanation:
          "Efficiency = 640 J ÷ 800 J = 0.80 (or 80%). Classic traps include dividing the wrong way (800 ÷ 640 = 1.25, which is impossible because efficiency cannot exceed 1), finding the wasted fraction (160 ÷ 800 = 0.20), or dividing 640 by 1000 to get 0.64.",
        guideRef: "efficiency",
      },
      {
        id: "energy-mcq-p5-q14",
        question:
          "A modern washing machine motor is 85% efficient. If 400 J of energy is supplied to the motor, how much useful energy does it transfer?",
        options: ["60 J", "315 J", "340 J", "470 J"],
        answerIndex: 2,
        hint: "Find 85% of 400 J (multiply 400 by 0.85), and check that the useful output is less than 400 J.",
        explanation:
          "Useful energy = 0.85 × 400 J = 340 J, while the remaining 60 J (15%) is wasted mainly as heat. Students commonly stumble by subtracting 85 from 400 to get 315 J, dividing 400 by 0.85 to get an impossible 470 J, or giving the wasted 60 J instead.",
        guideRef: "efficiency",
      },
      {
        id: "energy-mcq-p5-q15",
        question:
          "On a scale Sankey diagram for a food blender, the input arrow is 40 mm wide and the downwards wasted-energy branch is 14 mm wide. How wide is the straight-on useful arrow, and what is the blender's efficiency?",
        options: [
          "14 mm wide; 35% efficient",
          "26 mm wide; 35% efficient",
          "54 mm wide; 135% efficient",
          "26 mm wide; 65% efficient",
        ],
        answerIndex: 3,
        hint: "The input arrow splits into the useful and wasted branches, so their widths must add up to 40 mm.",
        explanation:
          "By conservation of energy, the useful arrow width is 40 mm − 14 mm = 26 mm, giving an efficiency of 26 ÷ 40 = 0.65 = 65%. Common traps are calculating 14 ÷ 40 = 35% (the wasted percentage) or adding 40 + 14 = 54 mm, which breaks conservation of energy.",
        guideRef: "efficiency",
      },
      {
        id: "energy-mcq-p5-q16",
        question:
          "A regional council compares building a nuclear power station with building a coal power station. Which pair of disadvantages is matched to the correct resource?",
        options: [
          "Nuclear emits large amounts of carbon dioxide; coal produces radioactive waste",
          "Nuclear produces radioactive waste; coal releases carbon dioxide linked to climate change",
          "Nuclear is unreliable on calm nights; coal is renewable so it never runs out",
          "Nuclear produces no waste at all; coal releases zero greenhouse gases",
        ],
        answerIndex: 1,
        hint: "Compare the harmful by-product of nuclear fuel with the gas released when fossil fuels burn.",
        explanation:
          "Nuclear power emits very little carbon dioxide while running but produces radioactive waste and uses finite uranium; burning coal releases carbon dioxide (a greenhouse gas) and other pollution. A common misconception is assuming nuclear stations emit lots of carbon dioxide simply because they are non-renewable.",
        guideRef: "resources",
      },
      {
        id: "energy-mcq-p5-q17",
        question:
          "A planning report notes that building a large hydroelectric dam will flood a river valley and cost billions to construct. What does this show about renewable energy resources?",
        options: [
          "Hydroelectric power must actually be classified as a fossil fuel",
          "Renewable resources always emit more carbon dioxide than coal stations",
          "Even renewable resources can be expensive to build, need special locations and disturb habitats",
          "Renewable resources run out completely as soon as a dam is finished",
        ],
        answerIndex: 2,
        hint: "Remember that being renewable means a resource will not run out — not that it has zero drawbacks.",
        explanation:
          "Although renewable resources will not run out and emit little carbon dioxide while running, many are expensive to build, need special locations and can disturb local habitats. A common exam mistake is claiming that renewable energy resources never have any disadvantages.",
        guideRef: "resources",
      },
      {
        id: "energy-mcq-p5-q18",
        question:
          "A farm ferments crop waste to produce biogas, which is burned to generate electricity. How is this biomass resource classified, and why?",
        options: [
          "Renewable, because new plants and organic waste can be continually replaced",
          "Non-renewable, because anything that is burned must be a fossil fuel",
          "Non-renewable, because biogas is mined alongside uranium ore",
          "Renewable, because burning biogas uses no chemical store of energy",
        ],
        answerIndex: 0,
        hint: "Check whether plants and organic waste can be replaced on a human timescale.",
        explanation:
          "Biomass (plants and waste that are burned or fermented) is renewable because new crops and waste are continually replaced on a human timescale. A classic student trap is assuming that any resource that is burned must be a non-renewable fossil fuel.",
        guideRef: "resources",
      },
      {
        id: "energy-mcq-p5-q19",
        question:
          "Inside a gas-fired power station, high-pressure steam rushes past a turbine connected by a shaft to a generator. What is the specific job of the generator?",
        options: [
          "To burn the natural gas and boil cold water into steam",
          "To cool down used steam and pump it back into the river",
          "To convert sunlight straight into electricity with no moving parts",
          "To use the turbine's spinning kinetic store to produce electricity",
        ],
        answerIndex: 3,
        hint: "Follow the final link of the power-station chain: steam → turbine → generator → electricity.",
        explanation:
          "The spinning turbine transfers its kinetic store to the generator, whose job is to produce electricity. Students often mix up the boiler (which heats water to steam), the turbine (spun by steam), and the generator (which makes the electricity).",
        guideRef: "generating-saving",
      },
      {
        id: "energy-mcq-p5-q20",
        question:
          "A household seals gaps around doors and windows (draught-proofing) and replaces an old fridge with an energy-efficient model. How do these two actions reduce energy use?",
        options: [
          "Draught-proofing generates extra indoor heat, while an efficient fridge destroys its wasted thermal energy",
          "Draught-proofing slows heat escaping so heating runs less, while an efficient fridge wastes less energy",
          "Draught-proofing raises room efficiency above 100%, while an efficient fridge creates electrical energy",
          "Draught-proofing stops thermal stores forming, while an efficient fridge eliminates all friction inside",
        ],
        answerIndex: 1,
        hint: "Think about how insulation reduces heat loss and what makes a modern appliance more efficient.",
        explanation:
          "Draught-proofing reduces the thermal energy escaping from the house so heating systems work less, while an efficient fridge transfers a larger share of its energy usefully and wastes less. A common misconception is thinking insulation makes heat itself or that efficient appliances can exceed 100% efficiency.",
        guideRef: "generating-saving",
      },
    ],
  },
  {
    id: "energy-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "energy-mcq-p6-q1",
        question:
          "An electric kettle transfers 42 kJ of energy to warm a mug of water. Written in the standard unit named after James Joule, how much energy is this?",
        options: ["420 J", "42,000 J", "0.042 J", "4,200 J"],
        answerIndex: 1,
        hint: "Remember that the prefix 'kilo' means one thousand, so 1 kJ = 1000 J.",
        explanation:
          "Since 1 kJ = 1000 J, multiplying 42 by 1000 gives 42,000 J. A frequent student error is multiplying by 100 to get 4,200 J, or dividing by 1000 instead of multiplying to get 0.042 J.",
        guideRef: "what-is-energy",
      },
      {
        id: "energy-mcq-p6-q2",
        question:
          "After an hour of driving, a remote-control car stops because its battery has run flat. What happened to the 18,000 J of energy that started in the battery?",
        options: [
          "All 18,000 J was destroyed by the motor once the wheels stopped turning",
          "Half of the energy vanished and the other half stayed trapped inside the flat battery",
          "The total energy shrank to 0 J because kinetic energy cannot turn into heat",
          "All 18,000 J was transferred into other stores, ending up mainly as thermal energy in the surroundings",
        ],
        answerIndex: 3,
        hint: "Apply the law of conservation of energy: can running a toy ever destroy energy?",
        explanation:
          "Energy cannot be created or destroyed, so all 18,000 J was transferred out of the battery's chemical store into useful movement and wasted thermal energy that spread into the surroundings. The classic misconception is thinking a 'flat' battery means energy has been destroyed.",
        guideRef: "what-is-energy",
      },
      {
        id: "energy-mcq-p6-q3",
        question:
          "Four students record a lab measurement of the energy needed to warm a beaker of water. Which student used the correct scientific unit for energy?",
        options: [
          "Amir recorded 2.4 kJ",
          "Bella recorded 2.4 °C",
          "Callum recorded 2.4 N",
          "Dev recorded 2.4 W",
        ],
        answerIndex: 0,
        hint: "Check which symbol stands for a unit of energy rather than temperature, force or power.",
        explanation:
          "Energy is measured in joules (J) or kilojoules (kJ), so Amir's 2.4 kJ is the only valid energy unit. A common exam mistake is confusing energy units with degrees Celsius (temperature), newtons (force) or watts (power).",
        guideRef: "what-is-energy",
      },
      {
        id: "energy-mcq-p6-q4",
        question:
          "A teacher demonstrates two setups: Setup X shows a storm thundercloud holding electric charge above the ground, and Setup Y shows an electromagnet pulling on an iron bar held just above it. Which energy stores are mainly involved?",
        options: [
          "Setup X: magnetic store; Setup Y: nuclear store",
          "Setup X: thermal store; Setup Y: electrostatic store",
          "Setup X: electrostatic store; Setup Y: magnetic store",
          "Setup X: chemical store; Setup Y: elastic potential store",
        ],
        answerIndex: 2,
        hint: "Match attracting or repelling electric charges to one store, and magnets or magnetic materials to the other.",
        explanation:
          "A thundercloud holds energy in the electrostatic store (electric charges attracting or repelling), whereas an electromagnet and iron bar hold energy in the magnetic store. Students frequently swap electrostatic and magnetic because both involve invisible attraction and repulsion.",
        guideRef: "energy-stores",
      },
      {
        id: "energy-mcq-p6-q5",
        question:
          "An unlit wooden match sits cold inside a closed matchbox. Which energy store is locked inside the match head and wood before it is struck?",
        options: [
          "Thermal (internal) store, because matches always hold heat inside the box",
          "Chemical store, locked in the bonds between atoms of the match materials",
          "Nuclear store, held inside the nuclei of the wooden splint",
          "Kinetic store, because the match is ready to burst into flames",
        ],
        answerIndex: 1,
        hint: "Think about where energy is stored in fuels, food, batteries and unlit matches before any reaction starts.",
        explanation:
          "An unlit match stores energy in its chemical store — locked in the bonds between atoms — which is only transferred to thermal energy when struck and burned. A common student trap is naming the thermal store just because matches produce flames once lit.",
        guideRef: "energy-stores",
      },
      {
        id: "energy-mcq-p6-q6",
        question:
          "Strong wind spins the blades of a coastal wind turbine, sending electricity through cables to nearby homes. Which sequence correctly gives the starting store, the pathway turning the blades, and the pathway to homes?",
        options: [
          "Kinetic store of air → mechanically → electrically",
          "Chemical store of air → by heating → by radiation",
          "Gravitational store of air → electrically → mechanically",
          "Thermal store of air → by radiation → mechanically",
        ],
        answerIndex: 0,
        hint: "Moving air pushes the blades with a force, and then a current flows through power cables to homes.",
        explanation:
          "Moving air holds energy in its kinetic store; it pushes the blades with a force (mechanically), and the generator sends energy through cables by an electric current (electrically). A common trap is saying the blades are turned electrically or naming electricity as the starting store.",
        guideRef: "transfers",
      },
      {
        id: "energy-mcq-p6-q7",
        question:
          "A chef places a cold metal saucepan onto a glowing hot hob ring. Why is the energy moving from the hot ring into the cold pan classed as a transfer 'by heating'?",
        options: [
          "Because an electric current flows straight through the soup inside the pan",
          "Because a mechanical pushing force lifts the saucepan off the hob",
          "Because sound waves from the kitchen make the water boil",
          "Because energy is flowing from a hotter object to a colder object",
        ],
        answerIndex: 3,
        hint: "Recall the exact condition that defines the 'by heating' transfer pathway.",
        explanation:
          "Transfer 'by heating' occurs whenever energy flows from a hotter object to a colder object (by conduction, convection or radiation). Students often confuse 'by heating' (the pathway) with the 'thermal store' (where energy is held), or assume an electric hob transfers energy electrically directly into the pan.",
        guideRef: "transfers",
      },
      {
        id: "energy-mcq-p6-q8",
        question:
          "In a homework notebook, Leo writes: 'A phone speaker transfers energy from the battery's electrical store to the sound store of the room.' What is the main scientific mistake in Leo's sentence?",
        options: [
          "A phone speaker cannot transfer energy at all when powered by a battery",
          "Phone batteries hold energy in a nuclear store rather than a chemical store",
          "He named 'electrical' and 'sound' as stores, when both are transfer pathways rather than energy stores",
          "He forgot that sound waves transfer energy mechanically through empty space",
        ],
        answerIndex: 2,
        hint: "Check whether 'electrical' and 'sound' appear on the list of the eight energy stores.",
        explanation:
          "A battery holds energy in a chemical store; 'electrical' (current) and 'sound' (carried by waves / radiation) are transfer pathways, not energy stores. Mixing up energy stores (where energy is held) with pathways (how it transfers) is one of the most common exam mistakes.",
        guideRef: "transfers",
      },
      {
        id: "energy-mcq-p6-q9",
        question:
          "A wound-up clockwork car holds 50 J in the elastic potential store of its spring. When released, 32 J transfers to its kinetic store and 5 J spreads out as sound. How much energy transfers to thermal stores through friction?",
        options: ["37 J", "13 J", "87 J", "18 J"],
        answerIndex: 1,
        hint: "Total energy after release must still equal 50 J, so subtract both the kinetic and sound amounts from 50 J.",
        explanation:
          "By conservation of energy, total output equals 50 J, so 50 J − 32 J − 5 J = 13 J transfers to thermal stores. Common traps are forgetting to subtract the 5 J of sound (giving 18 J) or adding 32 + 5 = 37 J without subtracting from 50 J.",
        guideRef: "conservation",
      },
      {
        id: "energy-mcq-p6-q10",
        question:
          "A lump of modelling clay is dropped from shoulder height and lands with a dull thud, sticking flat to the floor without bouncing. Just after it stops, where has its original gravitational potential energy gone?",
        options: [
          "It stays inside the clay's kinetic store even though the clay is motionless",
          "It was destroyed the instant the clay flattened against the floor",
          "It turned back into a larger gravitational potential store inside the floor",
          "It spread out by sound and heating, ending up in the thermal stores of the clay, floor and air",
        ],
        answerIndex: 3,
        hint: "The clay is now low and stationary, so neither gravitational nor kinetic holds the energy — apply conservation of energy.",
        explanation:
          "As the clay falls, gravitational potential transfers to kinetic energy; on impact, that energy spreads out by sound waves and by heating, ending up in the thermal stores of the clay, floor and air. Students often fall into the trap of saying the energy was destroyed because the clay does not bounce.",
        guideRef: "conservation",
      },
      {
        id: "energy-mcq-p6-q11",
        question:
          "Energy is conserved, so the 90 J of wasted thermal energy from a filament bulb still exists in the room air. Why can we NOT simply gather it back to light another bulb?",
        options: [
          "It has dissipated thinly into the surroundings as low-temperature thermal energy that is very hard to reuse",
          "Thermal energy disappears completely after a few seconds once it leaves the hot glass of a bulb",
          "Energy can only be transferred from a supply once and can never shift into another store again",
          "Wasted energy loses its joules in open air and turns permanently into air resistance around the room",
        ],
        answerIndex: 0,
        hint: "Think about what happens to the spread and temperature of thermal energy once it mixes into a whole room.",
        explanation:
          "Dissipated energy spreads out thinly into the surroundings as low-temperature thermal energy, making it very hard to collect back and use again. A common misconception is believing wasted thermal energy vanishes or stops existing once it cools down.",
        guideRef: "useful-wasted",
      },
      {
        id: "energy-mcq-p6-q12",
        question:
          "Both an electric toaster and an electric ceiling fan become warm while running. How should this thermal energy be classified in each device?",
        options: [
          "Wasted in both devices, because thermal energy can never be a useful output",
          "Useful in both devices, because extra warmth always makes electrical motors spin faster",
          "Useful for browning bread in the toaster, but wasted in the ceiling fan",
          "Useful for moving air in the ceiling fan, but wasted in the toaster",
        ],
        answerIndex: 2,
        hint: "Decide what job each device is meant to do — heating bread versus moving air.",
        explanation:
          "Useful energy is energy transferred to the store we want for the device's job: thermal energy is wanted in a toaster, whereas a ceiling fan is meant to increase the air's kinetic store so heating the motor is wasted. A common student trap is assuming thermal energy is always wasted in every appliance.",
        guideRef: "useful-wasted",
      },
      {
        id: "energy-mcq-p6-q13",
        question:
          "When a fast skydiver opens a parachute, strong air resistance slows the fall. Which energy transfer does air resistance mainly cause?",
        options: [
          "Thermal store of the air → chemical store of the parachute canopy",
          "Elastic store of the harness → nuclear store of the surrounding air",
          "Gravitational store of the ground → magnetic store of the falling skydiver",
          "Kinetic store of the falling skydiver → thermal store of the surrounding air",
        ],
        answerIndex: 3,
        hint: "Friction and air resistance are forces that oppose motion and warm up the surroundings.",
        explanation:
          "Like friction, air resistance transfers energy from a moving object's kinetic store into the thermal store of the surroundings, where it dissipates. Students often mistakenly think air resistance simply erases kinetic energy rather than transferring it to thermal stores.",
        guideRef: "useful-wasted",
      },
      {
        id: "energy-mcq-p6-q14",
        question:
          "Four electric motors are tested: Motor P gives 400 J useful from 1000 J supplied; Motor Q gives 90 J useful from 120 J supplied; Motor R gives 180 J useful from 300 J supplied; Motor S gives 250 J useful from 500 J supplied. Which motor is the MOST efficient?",
        options: ["Motor P", "Motor Q", "Motor R", "Motor S"],
        answerIndex: 1,
        hint: "Calculate useful ÷ total for every motor rather than just looking for the largest useful joules.",
        explanation:
          "Calculating useful ÷ total gives Motor Q = 90 ÷ 120 = 75%, ahead of Motor R (60%), Motor S (50%) and Motor P (40%). A very common student trap is picking Motor P just because 400 J is the biggest useful output, ignoring that it needed 1000 J of input and wasted 600 J.",
        guideRef: "efficiency",
      },
      {
        id: "energy-mcq-p6-q15",
        question:
          "An electric drill is supplied with 250 J. Its Sankey diagram shows two downwards wasted branches: 80 J of thermal energy and 20 J of sound. What is the drill's efficiency?",
        options: ["60%", "40%", "68%", "32%"],
        answerIndex: 0,
        hint: "Add both wasted branches together first, subtract from 250 J to find the useful energy, then divide by 250 J.",
        explanation:
          "Total wasted energy is 80 J + 20 J = 100 J, so useful energy is 250 J − 100 J = 150 J, giving an efficiency of 150 ÷ 250 = 0.60 = 60%. Common student traps are ignoring the 20 J sound branch (giving 170 ÷ 250 = 68%) or dividing wasted energy by total energy (100 ÷ 250 = 40%).",
        guideRef: "efficiency",
      },
      {
        id: "energy-mcq-p6-q16",
        question:
          "On a still, dark winter evening, home demand for heating and lighting peaks while wind turbines and solar panels generate almost no electricity. How do most countries keep power reliable while still cutting carbon emissions over the year?",
        options: [
          "By switching off all home heating and lighting across the country whenever the Sun sets",
          "By removing every power station so only solar panels remain connected to the national grid",
          "By using a mix of resources combining low-carbon renewables with reliable on-demand power stations",
          "By relying on wind turbines alone because calm evenings never happen during winter months",
        ],
        answerIndex: 2,
        hint: "Think about how countries balance reliable on-demand generation with low-carbon renewable supplies.",
        explanation:
          "Because wind and solar are unreliable on calm, dark evenings, most countries use a mix of resources to balance reliability, cost and cutting carbon emissions. A common misconception is assuming renewables alone can supply electricity at any moment without backup or storage.",
        guideRef: "resources",
      },
      {
        id: "energy-mcq-p6-q17",
        question:
          "Coal, oil, natural gas and uranium are all non-renewable energy resources. How does uranium differ from the three fossil fuels in the way its energy is stored and released?",
        options: [
          "Uranium holds a chemical store released by burning, whereas fossil fuels rely on nuclear reactions",
          "Uranium holds a nuclear store released by nuclear reactions, whereas fossil fuels burn a chemical store",
          "Uranium is replaced each year by growing plants, whereas fossil fuels come from underground heat",
          "Uranium emits large amounts of carbon dioxide when used, whereas fossil fuels emit almost none",
        ],
        answerIndex: 1,
        hint: "Compare the energy store locked in atomic nuclei with the store locked in chemical bonds.",
        explanation:
          "Fossil fuels (coal, oil and natural gas) release their chemical store by burning, whereas uranium releases its nuclear store through nuclear reactions and emits very little carbon dioxide. Students often assume uranium is burned like coal or misclassify it as renewable because it is low-carbon.",
        guideRef: "resources",
      },
      {
        id: "energy-mcq-p6-q18",
        question:
          "Which row correctly matches each way of generating electricity with whether it uses steam and whether it uses a spinning turbine?",
        options: [
          "Nuclear: no steam, no turbine | Hydroelectric: steam, turbine | Solar cell: steam, no turbine",
          "Nuclear: steam, no turbine | Hydroelectric: no steam, no turbine | Solar cell: no steam, turbine",
          "Nuclear: steam, turbine | Hydroelectric: steam, turbine | Solar cell: no steam, turbine",
          "Nuclear: steam, turbine | Hydroelectric: no steam, turbine | Solar cell: no steam, no turbine",
        ],
        answerIndex: 3,
        hint: "Check which method boils water into steam, which uses falling water to spin blades, and which turns light directly into electricity.",
        explanation:
          "A nuclear station heats water into steam to spin a turbine; a hydroelectric station uses falling water to spin a turbine directly without steam; and a solar (photovoltaic) cell converts light straight into electricity with no steam and no turbine. A common trap is assuming hydroelectric stations make steam or that solar panels contain turbines.",
        guideRef: "generating-saving",
      },
      {
        id: "energy-mcq-p6-q19",
        question:
          "A power station burns wood pellets (biomass) to boil water into steam and generate electricity for the grid. Which energy chain matches this power station?",
        options: [
          "Chemical (biomass) → thermal (steam) → kinetic (turbine) → electrical (generator)",
          "Nuclear (biomass) → elastic (steam) → kinetic (turbine) → electrical (generator)",
          "Gravitational (biomass) → kinetic (water) → thermal (turbine) → electrical (generator)",
          "Thermal (biomass) → light (steam) → magnetic (turbine) → electrical (generator)",
        ],
        answerIndex: 0,
        hint: "Wood pellets are a fuel whose energy is held in chemical bonds and released by burning to heat water into steam.",
        explanation:
          "Burning biomass releases its chemical store to heat water into steam (thermal), which spins a turbine (kinetic) to drive a generator (electrical). Students often forget that biomass power stations use steam and turbines just like coal or gas stations, or mix up biomass with nuclear fuel.",
        guideRef: "generating-saving",
      },
      {
        id: "energy-mcq-p6-q20",
        question:
          "A school replaces filament classroom lights with LED bulbs and sets computers to shut down instead of staying on standby overnight. Why does this cut carbon dioxide emissions even though the school burns no coal or gas on site?",
        options: [
          "LED bulbs chemically absorb carbon dioxide from classroom air whenever they are switched on",
          "Switching computers off overnight destroys the carbon dioxide already travelling along the power cables",
          "Using less electricity means fossil-fuel power stations burn less fuel and release less carbon dioxide",
          "Computers left on standby burn small amounts of gas inside their cooling fans overnight",
        ],
        answerIndex: 2,
        hint: "Trace where the school's electricity actually comes from when it is generated.",
        explanation:
          "Using less electricity at school lowers demand on power stations, so fossil-fuel stations burn less coal or gas and release less carbon dioxide. A common misconception is thinking electrical appliances emit carbon dioxide directly or forgetting how saving electricity cuts power-station emissions.",
        guideRef: "generating-saving",
      },
    ],
  },
];
