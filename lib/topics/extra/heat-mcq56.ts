import type { MCQ, Paper } from "../../types";

export const heatExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "heat-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "heat-mcq-p5-q1",
        question:
          "A potter places a freshly fired ceramic mug cooled to 75 °C into a large tub of rinse water at 20 °C. What happens to the thermal energy and temperatures of the mug and the water?",
        options: [
          "Cold flows out of the 20 °C rinse water into the mug until the mug drops to 20 °C",
          "Thermal energy flows from the water into the mug because the tub holds far more water than the mug",
          "Thermal energy flows from the hotter mug to the cooler water until both reach the same temperature",
          "Thermal energy flows equally in both directions so the mug stays at 75 °C while the water warms",
        ],
        answerIndex: 2,
        hint: "Apply the golden rule for the direction of thermal energy flow between two objects at different temperatures.",
        explanation:
          "Thermal energy always flows from the hotter object (75 °C mug) to the colder object (20 °C water) until both reach the same temperature (thermal equilibrium). A common misconception is thinking cold is a substance that flows into hot objects, or assuming a larger mass of cooler water sends energy to a hotter object.",
        guideRef: "heat-vs-temp",
      },
      {
        id: "heat-mcq-p5-q2",
        question:
          "A single drop of water at 95 °C splashes onto a bench, while a full bucket beside it holds 10 kg of water at 30 °C. Which comparison of the drop and the bucket is scientifically correct?",
        options: [
          "The drop has a higher temperature, but the bucket stores far more thermal energy in joules",
          "The drop holds more thermal energy because its temperature is more than three times higher",
          "Both store the exact same thermal energy because both are made of pure liquid water",
          "The bucket has a higher temperature because it contains a much larger mass of water",
        ],
        answerIndex: 0,
        hint: "Separate how hot something is (°C) from how much total thermal energy (J) is stored in all of its water.",
        explanation:
          "Temperature (°C) measures how hot something is, so the 95 °C drop has the higher temperature; thermal energy (J) also depends on how much matter is present, so the 10 kg bucket stores vastly more thermal energy. Students often fall into the trap of assuming a higher temperature automatically means a greater amount of heat energy.",
        guideRef: "heat-vs-temp",
      },
      {
        id: "heat-mcq-p5-q3",
        question:
          "A blacksmith warms a solid iron horseshoe from 20 °C to 90 °C without melting it. How does the motion of the iron particles change?",
        options: [
          "They break free from fixed positions and slide past one another like liquid particles",
          "They swell to a larger size while continuing to vibrate at the exact same speed",
          "They slow down because extra heat makes the iron particles heavier to move",
          "They vibrate faster and more widely while staying around their fixed positions",
        ],
        answerIndex: 3,
        hint: "Remember that the horseshoe remains a solid throughout, so think about how solid particles move when heated.",
        explanation:
          "In a solid, particles vibrate about fixed positions, and heating gives them more kinetic energy so they vibrate faster and more widely. A common trap is imagining solid particles start flowing past one another before melting, or believing individual particles swell in size when heated.",
        guideRef: "particles",
      },
      {
        id: "heat-mcq-p5-q4",
        question:
          "A tiny bronze coin and a giant bronze statue have stood inside the same 22 °C museum gallery all day. How do their particles compare?",
        options: [
          "The statue's particles have a higher average kinetic energy because the statue is much larger",
          "Both have the same average kinetic energy per particle, but the statue has greater total kinetic energy",
          "The coin's particles move faster on average because its energy is packed into a smaller volume",
          "Neither object has moving particles because both are solids at room temperature",
        ],
        answerIndex: 1,
        hint: "Link temperature to average kinetic energy per particle, and thermal energy to the total across all particles.",
        explanation:
          "Because both are at 22 °C, their particles have the same average kinetic energy; however, the giant statue contains far more particles, so its total kinetic energy (thermal energy) is much greater. A frequent misconception is mixing up average particle energy with total energy, or thinking room-temperature solid particles stand still.",
        guideRef: "particles",
      },
      {
        id: "heat-mcq-p5-q5",
        question:
          "During a lab test, one end of a solid glass rod is placed in a gentle flame while a thermometer touches the far end. Why does the far end warm up much more slowly than a copper rod of identical size?",
        options: [
          "Glass has no free electrons, so energy passes only slowly through particle-to-particle vibrations",
          "Glass particles are completely rigid and cannot vibrate even when heated by a flame",
          "Copper is shinier than glass, and a shiny surface is what makes solids conduct rapidly",
          "Thermal energy can only travel through glass by convection currents rather than conduction",
        ],
        answerIndex: 0,
        hint: "Think about the special mobile charged particles present in metals like copper that non-metals lack.",
        explanation:
          "Copper contains free electrons that carry thermal energy rapidly from the hot end to the cold end, whereas glass is a non-metal insulator without free electrons and must rely on slower particle-to-particle vibrations alone. A common exam mistake is claiming metals conduct well because they are shiny, rather than because of free electrons.",
        guideRef: "conduction",
      },
      {
        id: "heat-mcq-p5-q6",
        question:
          "Maya holds one end of an aluminium skewer while toasting food over glowing embers, and the handle soon becomes uncomfortably hot. What actually travelled along the skewer to Maya's hand?",
        options: [
          "Hot aluminium atoms flowed down the solid skewer into her fingers",
          "Warm air pockets circulated sideways inside the solid aluminium bar",
          "Thermal energy passed along via vibrating particles and free electrons while the metal stayed put",
          "Cold particles migrated from Maya's hand towards the embers to balance the skewer",
        ],
        answerIndex: 2,
        hint: "Recall what moves and what stays in place during conduction through a solid metal.",
        explanation:
          "Conduction transfers thermal energy through a solid without the material itself moving along — vibrating metal particles and free electrons pass energy step by step to the cool end. A typical student trap is saying the solid metal atoms flow down the rod (confusing conduction with convection) or claiming cold flows toward the fire.",
        guideRef: "conduction",
      },
      {
        id: "heat-mcq-p5-q7",
        question:
          "A classroom wall heater switches on during a chilly morning. Which sequence accurately explains how air next to the heater begins moving upwards?",
        options: [
          "Air particles shrink when warmed, making the air denser so it pushes upwards",
          "Air particles move faster and spread out, so the air expands, becomes less dense and rises",
          "Each air particle loses mass when heated, allowing the lighter air to float to the ceiling",
          "Heated air passes energy to the ceiling by conduction, which then pulls the air upwards",
        ],
        answerIndex: 1,
        hint: "Follow the chain of reasoning from particle speed to volume, density and upward movement.",
        explanation:
          "When air is heated, its particles move faster and spread further apart, so the air expands, becomes less dense than the cooler surrounding air and rises. A classic trap is saying warm air rises because its particles lose mass or become denser, or forgetting to mention lower density.",
        guideRef: "convection",
      },
      {
        id: "heat-mcq-p5-q8",
        question:
          "A chef heats a pot of vegetable broth on one hob burner while a solid iron griddle warms on another burner. Why can convection currents form in the broth but never inside the solid iron griddle?",
        options: [
          "Iron has a higher density than broth, and convection only works in low-density liquids",
          "Iron contains free electrons that stop warm regions from rising upwards",
          "Solid iron cannot expand when heated, so its density stays fixed at every temperature",
          "Iron particles are held in fixed positions and cannot flow, whereas broth is a fluid that can move",
        ],
        answerIndex: 3,
        hint: "Think about the key physical requirement for convection to take place in a material.",
        explanation:
          "Convection requires a fluid (liquid or gas) whose particles can flow and carry energy with them; solid iron particles are fixed in place so solids cannot circulate. Students often fall into the trap of thinking solids do not expand at all or claiming high density prevents convection, rather than the inability of solids to flow.",
        guideRef: "convection",
      },
      {
        id: "heat-mcq-p5-q9",
        question:
          "Two identical ceramic teapots are filled with freshly brewed tea at 85 °C. One is covered with a shiny silver cosy and the other with a dull matt-black cosy of the same thickness. Which teapot keeps its tea hot for longer, and why?",
        options: [
          "The shiny silver cosy, because shiny light surfaces are poor emitters and reflect infrared radiation back",
          "The matt-black cosy, because dark surfaces trap all infrared radiation inside and never emit it",
          "The matt-black cosy, because dull dark surfaces reflect more thermal radiation than silver surfaces",
          "Both cool at the exact same rate because surface colour only affects absorption, never emission",
        ],
        answerIndex: 0,
        hint: "Remember that a surface's ability to emit radiation matches its ability to absorb it.",
        explanation:
          "Light, shiny surfaces are poor emitters and reflect infrared radiation back towards the teapot, slowing heat loss, whereas dark matt surfaces are the best emitters and radiate thermal energy away quickly. A common misconception is assuming black keeps heat inside because black absorbs well, forgetting that good absorbers are also good emitters.",
        guideRef: "radiation",
      },
      {
        id: "heat-mcq-p5-q10",
        question:
          "Astronauts repairing a satellite outside a space station float in the vacuum of space, exposed to fierce sunlight. Why are their spacesuits made bright white and shiny rather than matt black?",
        options: [
          "Shiny white fabric stops hot air in space from warming the astronauts by convection",
          "White material contains more free electrons to conduct the Sun's energy away into space",
          "Light shiny surfaces reflect most of the Sun's infrared radiation, reducing absorption in a vacuum",
          "Infrared waves cannot travel through empty space unless a black surface pulls them in",
        ],
        answerIndex: 2,
        hint: "Think about which transfer method operates across empty space and how light shiny surfaces interact with it.",
        explanation:
          "In the vacuum of space there are no particles for conduction or convection, so the Sun's energy arrives solely as infrared radiation; light, shiny white suits reflect most of this radiation and absorb very little. A common student trap is thinking space has air for convection or claiming infrared radiation cannot travel through a vacuum on its own.",
        guideRef: "radiation",
      },
      {
        id: "heat-mcq-p5-q11",
        question:
          "At a summer picnic, Liam wraps a chilled 4 °C carton of juice inside a thick woollen fleece jumper, while an identical carton sits uncovered on the table in 28 °C air. What will happen after one hour?",
        options: [
          "The wrapped carton warms up faster because woollen jumpers naturally generate warmth",
          "Both cartons warm at the same rate because wool only insulates hot objects, not cold ones",
          "The wrapped carton cools below 4 °C because the fleece draws coldness into the juice",
          "The wrapped carton stays cooler for longer because trapped air in the fleece slows thermal energy flowing in",
        ],
        answerIndex: 3,
        hint: "Remember whether an insulator adds energy or simply slows energy transfer in either direction.",
        explanation:
          "Insulators like wool add no heat; they trap air and slow the transfer of thermal energy in either direction, so the wrapped carton takes longer for thermal energy from the 28 °C air to enter. A classic misconception is thinking a 'warm' material like wool generates heat and would therefore warm up a cold drink faster.",
        guideRef: "insulation",
      },
      {
        id: "heat-mcq-p5-q12",
        question:
          "An engineer designs cooling fins to remove unwanted thermal energy from a hot computer processor as rapidly as possible. Which choice of material and surface finish works best?",
        options: [
          "Thick plastic painted shiny white to trap air pockets around the processor",
          "Aluminium metal painted matt black so it conducts heat rapidly and emits infrared radiation well",
          "Polished wood wrapped in silver foil so it reflects infrared energy back to the processor",
          "Double-layered glass with a vacuum gap so energy passes quickly into the surrounding room",
        ],
        answerIndex: 1,
        hint: "To speed up heat transfer away from the chip, pick both a strong conductor and the best radiator surface.",
        explanation:
          "Aluminium is a metal conductor (with free electrons) that pulls thermal energy quickly away from the chip, and a matt-black finish is the best emitter of infrared radiation to release that energy to the surroundings. A frequent trap is picking a shiny finish for cooling fins, forgetting that shiny surfaces are poor emitters that keep heat in.",
        guideRef: "insulation",
      },
      {
        id: "heat-mcq-p5-q13",
        question:
          "Inside a vacuum flask, the inner double-walled glass vessel rests on small plastic supports rather than metal brackets. Why does this design detail matter?",
        options: [
          "Plastic reflects infrared radiation far better than polished silvered glass",
          "Plastic stops the vacuum from leaking out through the stainless-steel lid",
          "Plastic is a poor conductor, minimising the small remaining conduction where the inner flask touches the outer case",
          "Plastic sets up strong convection currents inside the gap to keep the drink evenly heated",
        ],
        answerIndex: 2,
        hint: "Even with a vacuum around the sides, the inner bottle still has to be held up physically at a few contact points.",
        explanation:
          "Wherever the inner flask physically touches the outer case, thermal energy could escape by conduction; using insulating plastic supports instead of metal reduces those small remaining conduction losses. A common trap is confusing plastic's role (slowing conduction) with reflecting radiation, which is the job of the silvered walls.",
        guideRef: "insulation",
      },
      {
        id: "heat-mcq-p5-q14",
        question:
          "A brass ball fits snugly through a brass ring at room temperature. After the ball is heated in a flame for two minutes, it can no longer pass through the ring. Which statement accurately describes the heated ball?",
        options: [
          "Its volume has increased because its particles moved further apart, while its mass stayed unchanged",
          "Its mass has increased because heating added extra brass particles to the ball",
          "Each individual brass atom swelled larger while the spaces between atoms shrank",
          "Its volume shrank slightly while its surface became rougher and caught on the ring",
        ],
        answerIndex: 0,
        hint: "Think carefully about what changes and what stays exactly the same during thermal expansion.",
        explanation:
          "Heating gives the brass particles more energy so they move further apart, increasing the ball's volume (thermal expansion) while its mass remains unchanged because no material was added. A well-known misconception is thinking an expanding solid gains extra mass or that individual atoms inflate rather than spreading further apart.",
        guideRef: "expansion",
      },
      {
        id: "heat-mcq-p5-q15",
        question:
          "Engineers measure the expansion gap between two sections of a steel railway bridge on a freezing -5 °C winter morning and again on a 35 °C summer afternoon. How will the gap compare?",
        options: [
          "The gap is narrower in winter because freezing air pushes the steel sections together",
          "The gap stays the exact same width all year because steel is too strong to change length",
          "The gap is wider in summer because steel contracts when warmed by bright sunlight",
          "The gap is wider in winter because the steel contracts as its particles move closer together",
        ],
        answerIndex: 3,
        hint: "Compare thermal contraction in cold winter weather with thermal expansion in hot summer weather.",
        explanation:
          "In cold winter temperatures the steel particles move closer together and the bridge sections undergo thermal contraction, making the gap wider; on hot summer days the steel expands and closes up part of the gap. Students often reverse expansion and contraction or wrongly believe strong steel cannot change length.",
        guideRef: "expansion",
      },
      {
        id: "heat-mcq-p5-q16",
        question:
          "While measuring the temperature of warm soup heated in a glass beaker over a burner, Priya rests the thermometer bulb firmly against the hot glass base. Why will her measurement be inaccurate?",
        options: [
          "Touching glass creates parallax error even when Priya reads the scale at eye level",
          "The bulb will respond to the hotter beaker base rather than measuring the true temperature of the soup",
          "Pressing the bulb stops the alcohol inside from expanding up the capillary tube",
          "The glass beaker shifts the 0 °C and 100 °C fixed points printed on the thermometer",
        ],
        answerIndex: 1,
        hint: "Think about what is actually in direct contact with the thermometer bulb when it rests on the heated base.",
        explanation:
          "Good thermometer practice is to keep the bulb suspended in the liquid without touching the sides or bottom, because the heated container base is hotter than the soup and would distort the reading. A common trap is confusing container contact with parallax error, which is caused by viewing the scale at an angle rather than at eye level.",
        guideRef: "thermometers",
      },
      {
        id: "heat-mcq-p5-q17",
        question:
          "Two alcohol thermometers have identical bulbs, but Thermometer X has a very narrow capillary tube while Thermometer Y has a wide tube. Both are moved from 20 °C water into 25 °C water. What happens?",
        options: [
          "The liquid column rises much further in Thermometer X, making small temperature changes easier to see",
          "The liquid column rises further in Thermometer Y because a wide tube allows more heat to enter",
          "Both liquid columns rise by the exact same height because both bulbs expanded by the same volume",
          "Thermometer X stops working because liquid cannot expand upwards inside a narrow tube",
        ],
        answerIndex: 0,
        hint: "Imagine pouring the exact same small volume of extra liquid into a thin straw versus a wide mug.",
        explanation:
          "Because both identical bulbs expand by the same volume of alcohol, forcing that extra volume into the very narrow capillary tube of Thermometer X makes the liquid climb a much greater distance, clearly showing small temperature changes. A common trap is assuming equal volume expansion produces an equal height rise regardless of tube width.",
        guideRef: "thermometers",
      },
      {
        id: "heat-mcq-p5-q18",
        question:
          "A shallow puddle of rainwater slowly evaporates on a mild 18 °C afternoon. Why does the temperature of the remaining puddle water decrease during evaporation?",
        options: [
          "The slowest water particles escape first, leaving higher-energy particles behind in the puddle",
          "Cold air particles dive into the puddle to replace the water that turned into gas",
          "The fastest-moving surface particles escape, lowering the average kinetic energy of the particles left behind",
          "Evaporation cannot occur below 100 °C, so any cooling must come only from conduction into the ground",
        ],
        answerIndex: 2,
        hint: "Consider which particles have enough energy to break away from the liquid surface and what that does to the remaining average.",
        explanation:
          "During evaporation, the fastest-moving particles near the surface escape to become a gas even well below boiling point, so the particles left behind have a lower average kinetic energy and therefore a lower temperature. A common misconception is thinking evaporation only occurs at 100 °C or mixing up whether the fastest or slowest particles escape.",
        guideRef: "evaporation-cooling",
      },
      {
        id: "heat-mcq-p5-q19",
        question:
          "After climbing out of an outdoor swimming pool on a breezy afternoon, Noah shivers and feels much colder than his dry friend sitting beside him in the exact same air. Why does Noah feel colder?",
        options: [
          "Pool water conducts coldness directly from the moving breeze straight into Noah's skin",
          "Water evaporates from his skin — sped up by the breeze removing escaped particles — carrying away the highest-energy particles",
          "Wet skin becomes shiny like a mirror and emits infrared radiation far faster than dry skin",
          "The breeze instantly freezes the thin layer of water on Noah's arms down to 0 °C",
        ],
        answerIndex: 1,
        hint: "Think about what happens to the water film on Noah's skin and how moving air affects that process.",
        explanation:
          "Water evaporating from Noah's skin removes the highest-energy particles and lowers skin temperature, and the breeze sweeps escaped vapour particles away so even more water can evaporate rapidly. Students often fall into the trap of saying cold flows from the breeze into wet skin, or confusing evaporation cooling with radiation.",
        guideRef: "evaporation-cooling",
      },
      {
        id: "heat-mcq-p5-q20",
        question:
          "Four identical wet cotton towels are left to dry in different conditions. Which towel will dry the fastest?",
        options: [
          "A tightly folded towel placed inside a cool, still, damp cupboard",
          "A spread-out towel hung inside a cool, windless, humid bathroom",
          "A tightly rolled towel left outdoors in warm, still air",
          "A fully spread-out towel hung outdoors in warm, dry, windy weather",
        ],
        answerIndex: 3,
        hint: "Check all four conditions that speed up evaporation: temperature, air movement, dryness and surface area.",
        explanation:
          "Evaporation is fastest when it is warmer, windier, drier and the liquid has a larger surface area, so spreading the towel out in warm, dry, windy weather maximises all four factors. A common trap is picking warm air while forgetting that rolling a towel tightly shrinks its exposed surface area and slows drying.",
        guideRef: "evaporation-cooling",
      },
    ],
  },
  {
    id: "heat-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "heat-mcq-p6-q1",
        question:
          "A student lowers a 90 °C iron bolt into a beaker of water at 20 °C and waits ten minutes. If very little energy escapes to the room, which outcome shows thermal equilibrium has been reached?",
        options: [
          "The bolt cools to 20 °C while the water heats all the way up to 90 °C",
          "Both the bolt and the water settle at the same intermediate temperature, such as 32 °C, with no net energy flow",
          "The bolt stays permanently warmer than the water because metals always hold a higher temperature than liquids",
          "The water cools below 20 °C while the bolt warms above 90 °C as energy flows both ways",
        ],
        answerIndex: 1,
        hint: "Recall what happens to both temperatures as thermal energy moves from the hot bolt to the cooler water.",
        explanation:
          "Thermal energy flows from the 90 °C bolt into the 20 °C water until both reach the same intermediate temperature (thermal equilibrium), at which point net energy flow stops. A common student trap is thinking the two objects swap their starting temperatures or believing metal stays hotter than water forever.",
        guideRef: "heat-vs-temp",
      },
      {
        id: "heat-mcq-p6-q2",
        question:
          "A revision notebook contains four sentences written by students about a hot-water bottle placed in a cold bed. Which sentence uses physics terms and units accurately?",
        options: [
          "The hot-water bottle has a high heat of 65 °C, so it warms the bed quickly",
          "The chilly bedsheets transfer 500 °C of cold into the hot-water bottle overnight",
          "A teacup of water at 65 °C contains the exact same joules of thermal energy as a 2-litre hot-water bottle at 65 °C",
          "The water inside has a temperature of 65 °C and transfers thermal energy in joules to the cooler duvet",
        ],
        answerIndex: 3,
        hint: "Check that °C is paired with temperature, joules with thermal energy, and that energy flows hot to cold.",
        explanation:
          "Temperature is measured in °C (65 °C) and heat is thermal energy measured in joules, flowing from the hotter bottle to the cooler duvet. Common exam mistakes include giving °C as the unit of heat, saying cold flows out of the sheets, or assuming equal temperatures mean equal total thermal energy regardless of volume.",
        guideRef: "heat-vs-temp",
      },
      {
        id: "heat-mcq-p6-q3",
        question:
          "Cooking oil sits in a frying pan as its temperature rises from 25 °C to 80 °C while remaining a liquid. How are the oil particles behaving?",
        options: [
          "They stay close together and move past one another, speeding up as their kinetic energy increases",
          "They stay locked in fixed positions and only vibrate gently without ever changing neighbours",
          "They immediately separate very far apart with large empty gaps like gas particles",
          "They travel at an unchanging speed because liquid particles only speed up at boiling point",
        ],
        answerIndex: 0,
        hint: "Picture how particles are arranged in a liquid and what heating does to their speed.",
        explanation:
          "In a liquid, particles are close together yet able to move past each other, and heating gives them more kinetic energy so they move faster. Students often mix up liquid motion with solid vibrations in fixed positions, or wrongly think liquid particles stay the same speed until the liquid boils.",
        guideRef: "particles",
      },
      {
        id: "heat-mcq-p6-q4",
        question:
          "An electric kettle holds 1000 g of water at 70 °C. Exactly half of the water (500 g) is poured cleanly into a pre-warmed jug already at 70 °C. Compared with the original 1000 g in the kettle, how do the temperature and thermal energy of the 500 g in the jug compare?",
        options: [
          "Both its temperature and its thermal energy are halved to 35 °C and half the joules",
          "Both its temperature and its thermal energy remain identical to the full kettle",
          "Its temperature is still 70 °C, but its total thermal energy is only half as much",
          "Its temperature doubles to 140 °C while its total thermal energy stays unchanged",
        ],
        answerIndex: 2,
        hint: "Decide which quantity is an average per particle and which quantity adds up all the particles present.",
        explanation:
          "Temperature measures the average kinetic energy per particle, so halving the amount of water leaves the temperature at 70 °C; thermal energy is the total kinetic energy of all particles, so half as many particles hold half the thermal energy. A classic trap is assuming splitting a liquid in half also cuts its temperature in half.",
        guideRef: "particles",
      },
      {
        id: "heat-mcq-p6-q5",
        question:
          "Two identical ice cubes at 0 °C are placed at the same moment onto a flat aluminium block and a flat plastic block, both at 20 °C room temperature. The ice cube on the aluminium melts far more quickly. Why?",
        options: [
          "The aluminium block must secretly be at a much higher room temperature than the plastic block",
          "Plastic blocks send out cold waves that slow down the melting of the ice cube",
          "Aluminium traps warm pockets of air beneath the ice cube to melt it rapidly",
          "Aluminium is a good conductor, so it transfers thermal energy from the 20 °C block into the 0 °C ice much faster than plastic",
        ],
        answerIndex: 3,
        hint: "Both blocks start at 20 °C — think which material passes thermal energy into the 0 °C ice faster.",
        explanation:
          "Both blocks are at 20 °C, which is warmer than the 0 °C ice; aluminium's free electrons let it conduct thermal energy rapidly into the ice, whereas plastic is an insulator that conducts slowly. A common misconception is predicting ice melts slower on metal because metal feels cold to warm hands — in fact, metal conducts rapidly in either direction.",
        guideRef: "conduction",
      },
      {
        id: "heat-mcq-p6-q6",
        question:
          "A designer builds a stovetop kettle meant to heat water quickly over a flame while keeping the user's hand safe when lifting it. Which material pairing best applies the physics of conduction?",
        options: [
          "A thick glass base to speed up conduction and a copper handle to block heat",
          "A copper or aluminium base to conduct energy rapidly into the water, and a plastic or wooden handle to slow conduction to the hand",
          "An iron base and an iron handle because metals only conduct energy upwards, not sideways",
          "A wool-coated base to pass heat rapidly and an aluminium handle so it always feels cool",
        ],
        answerIndex: 1,
        hint: "Match a good conductor to the part touching the flame and an insulator to the part held by your hand.",
        explanation:
          "Metals such as copper and aluminium are good conductors that transfer thermal energy swiftly from the flame to the water, while wood and plastic are insulators that slow conduction to the handle. A common trap is thinking a metal handle stays cool because metal feels cold at room temperature, forgetting that hot metal conducts heat rapidly into your hand.",
        guideRef: "conduction",
      },
      {
        id: "heat-mcq-p6-q7",
        question:
          "In many homes, a radiator is positioned directly beneath a chilly windowpane. Using convection, why is this a smart place to put it?",
        options: [
          "Cool, dense air sinking down off the cold window gets warmed right away by the radiator and rises into a room-wide convection current",
          "The glass window conducts all the radiator's thermal energy outdoors before convection can start",
          "Warm air from the radiator sinks down below the window and pushes cold air back through the glass",
          "Placing the radiator under a window forces infrared radiation to travel only along the floor",
        ],
        answerIndex: 0,
        hint: "Trace what happens to cold air cooled by the windowpane and where it goes when it meets the radiator below.",
        explanation:
          "Air chilled by the cold window becomes denser and sinks straight towards the radiator below, where it is immediately heated, becomes less dense and rises to circulate around the room instead of creating a cold draught along the floor. A common student trap is thinking warm air sinks or failing to link cold sinking window air with the rising convection current.",
        guideRef: "convection",
      },
      {
        id: "heat-mcq-p6-q8",
        question:
          "A student holds a sealed cold pack at 10 °C near the top surface of a tall tank of 45 °C water and releases a tiny drop of food colouring beside the pack. Which movement of the coloured water will be seen?",
        options: [
          "The chilled water stays floating at the top because cooling makes water less dense",
          "The coloured water spreads sideways only, because convection currents never move downwards",
          "Water cooled by the pack becomes denser and sinks, while warmer less-dense water rises to take its place",
          "No circulation occurs because convection currents can only form when heating from the bottom",
        ],
        answerIndex: 2,
        hint: "Ask yourself how cooling affects the density of the 45 °C water right next to the cold pack.",
        explanation:
          "Cooling the 45 °C water next to the cold pack makes its particles move slower and closer together, so that water becomes denser and sinks while warmer, less-dense water rises to replace it, setting up a convection current. A frequent misconception is thinking convection only happens when heating from underneath, forgetting that cooling from above also drives density-based circulation.",
        guideRef: "convection",
      },
      {
        id: "heat-mcq-p6-q9",
        question:
          "Four identical metal plates with different surface finishes are placed at the same distance in front of an infrared heat lamp for five minutes. Which plate reaches the highest temperature, and which reaches the lowest?",
        options: [
          "Highest: shiny silver; lowest: matt black",
          "Highest: matt black; lowest: shiny silver",
          "Highest: shiny white; lowest: dull dark grey",
          "All four reach the same temperature because infrared waves are absorbed equally by every surface",
        ],
        answerIndex: 1,
        hint: "Compare which surface absorbs infrared radiation best and which reflects it most.",
        explanation:
          "Dark, matt surfaces are the best absorbers of infrared radiation, so the matt-black plate gains the most energy and reaches the highest temperature; light, shiny surfaces reflect radiation and are poor absorbers, so shiny silver stays coolest. A frequent exam mistake is claiming shiny surfaces are good absorbers.",
        guideRef: "radiation",
      },
      {
        id: "heat-mcq-p6-q10",
        question:
          "A mug of hot coffee (80 °C), a glass of tap water (20 °C) and a block of ice (0 °C) sit side by side on a lab bench. Which statement about infrared radiation from these three objects is correct?",
        options: [
          "Only the 80 °C coffee emits infrared radiation because an object must feel hot to radiate",
          "The coffee and tap water emit infrared radiation, while the 0 °C ice emits none at all",
          "All three emit the exact same amount of infrared radiation because they share the same room",
          "All three emit infrared radiation, with the 80 °C coffee emitting the most and the 0 °C ice emitting the least",
        ],
        answerIndex: 3,
        hint: "Recall which objects emit infrared radiation and how an object's temperature affects the rate of emission.",
        explanation:
          "All objects emit infrared radiation, and the hotter an object is, the more radiation it emits — so all three radiate, led by the 80 °C coffee and least by the 0 °C ice. A common student misconception is believing that cold objects like ice emit no thermal radiation whatsoever.",
        guideRef: "radiation",
      },
      {
        id: "heat-mcq-p6-q11",
        question:
          "Inside a vacuum-sealed glass heat lamp, a glowing filament reaches a high temperature with no air surrounding it. How does thermal energy travel from the hot filament across the vacuum to the glass bulb?",
        options: [
          "By infrared radiation travelling as electromagnetic waves, which require no particles or medium",
          "By convection currents swirling upwards through the empty vacuum inside the bulb",
          "By conduction carried by free electrons drifting across the empty space",
          "By thermal expansion stretching the filament until it touches the outer glass",
        ],
        answerIndex: 0,
        hint: "Identify the only heat-transfer mechanism that does not depend on particles.",
        explanation:
          "Thermal (infrared) radiation travels as electromagnetic waves and needs no medium, so it is the only way energy crosses the vacuum from the filament to the glass. A common exam mistake is claiming radiation needs air to travel or thinking convection/conduction can operate without particles.",
        guideRef: "radiation",
      },
      {
        id: "heat-mcq-p6-q12",
        question:
          "An energy auditor inspects a brick house that has empty air cavities between its inner and outer walls. How does injecting insulating foam into those wall cavities cut winter heat loss?",
        options: [
          "The foam acts like a silver mirror that reflects all infrared radiation from the living room",
          "The foam pumps all the air out to create a total vacuum between the brick walls",
          "The foam traps tiny pockets of air, stopping convection currents from circulating inside the wall gap",
          "The foam increases conduction through the outer brick wall so warmth cannot escape",
        ],
        answerIndex: 2,
        hint: "Think about what air inside a wide empty wall gap would otherwise do when one wall is warm and the other is cold.",
        explanation:
          "In an empty wall cavity, air warmed by the inner wall rises and cools at the outer wall in convection currents; filling the gap with foam traps tiny pockets of still air and stops convection currents inside the wall. A common trap is thinking cavity wall foam creates a vacuum or acts like silver foil to reflect radiation.",
        guideRef: "insulation",
      },
      {
        id: "heat-mcq-p6-q13",
        question:
          "A school replaces single-pane classroom windows with double-glazed units made of two glass panes separated by a sealed air gap. How does this upgrade reduce winter heat loss?",
        options: [
          "The trapped air gap between the two glass panes is a poor conductor, slowing conduction through the window",
          "Air conducts thermal energy faster than solid glass, pushing warmth back indoors",
          "Two clear glass panes turn shiny in winter and reflect all infrared radiation back into the room",
          "The sealed air gap generates extra thermal energy whenever daylight passes through the window",
        ],
        answerIndex: 0,
        hint: "Focus on how a thin layer of trapped air affects conduction across the window.",
        explanation:
          "Air is a poor thermal conductor, so trapping a gap of air (or vacuum) between two panes of glass greatly reduces conduction out through the window compared with a single pane of glass. Students often mistakenly think air conducts faster than glass or believe clear double glazing works by generating warmth.",
        guideRef: "insulation",
      },
      {
        id: "heat-mcq-p6-q14",
        question:
          "A thermostat switch uses a bimetallic strip made of brass firmly bonded to steel. Brass expands more than steel for the same rise in temperature. When the strip is heated, what happens?",
        options: [
          "It stays perfectly straight because the stronger steel stops the brass from expanding",
          "It bends towards the brass side because the brass becomes shorter than the steel",
          "It splits into two separate bars because metals never expand at different rates when joined",
          "It bends towards the steel side because the brass lengthens more and forms the longer outer curve",
        ],
        answerIndex: 3,
        hint: "Picture two joined strips where one grows longer than the other — which side must sit on the outside of the bend?",
        explanation:
          "Because brass expands more than steel when heated, the brass becomes longer and forms the outer edge of the arc, forcing the bimetallic strip to bend towards the shorter steel side to open or close the thermostat switch. A common trap is assuming the strip bends towards the metal that expands more rather than away from it.",
        guideRef: "expansion",
      },
      {
        id: "heat-mcq-p6-q15",
        question:
          "A teacher warms equal volumes of air, coloured water and solid copper by 20 °C. Why does the air expand by a much greater volume than the copper?",
        options: [
          "Air particles gain far more mass during heating than copper particles do",
          "Gas particles are far apart and free to spread out easily, whereas solid copper particles are tightly bound in fixed positions",
          "Copper is a good conductor, so its particles lose kinetic energy instead of moving apart",
          "Air warms up solely by radiation while copper warms up solely by convection",
        ],
        answerIndex: 1,
        hint: "Compare how tightly particles are held together in a gas versus a solid.",
        explanation:
          "For the same temperature rise, gases expand most, then liquids, then solids, because gas particles are free and unbound while solid particles are held tightly together. Students often fall into the misconception that heating adds mass to gas particles or that good conductors cannot expand.",
        guideRef: "expansion",
      },
      {
        id: "heat-mcq-p6-q16",
        question:
          "An unmarked liquid-in-glass thermometer shows its alcohol level at 2 cm in melting pure ice (0 °C) and at 22 cm in boiling pure water (100 °C) at normal pressure. What temperature corresponds to a liquid level of 12 cm?",
        options: [
          "12 °C",
          "25 °C",
          "50 °C",
          "60 °C",
        ],
        answerIndex: 2,
        hint: "Find the total length between the 0 °C mark (2 cm) and the 100 °C mark (22 cm), then see how far 12 cm sits along that span.",
        explanation:
          "The 100 equal Celsius degrees span 22 cm - 2 cm = 20 cm, and 12 cm sits 10 cm above the 0 °C mark — exactly halfway along the 20 cm span, which corresponds to 50 °C. A very common trap is forgetting to subtract the 2 cm offset at 0 °C (calculating 12 ÷ 20 × 100 = 60 °C) or reading 12 cm directly as 12 °C.",
        guideRef: "thermometers",
      },
      {
        id: "heat-mcq-p6-q17",
        question:
          "A food technician needs a thermometer that gives a quick, easy-to-read number inside a beaker of cooling custard by using a component whose electrical resistance changes with temperature. Which thermometer matches this description?",
        options: [
          "An alcohol liquid-in-glass thermometer",
          "A mercury capillary thermometer",
          "An infrared non-contact radiation thermometer",
          "A digital thermistor thermometer",
        ],
        answerIndex: 3,
        hint: "Recall which type of thermometer relies on changing electrical resistance rather than liquid expansion or infrared waves.",
        explanation:
          "A digital (thermistor) thermometer contains a thermistor whose electrical resistance changes with temperature, giving fast and easy-to-read digital measurements. A common trap is confusing a thermistor probe with an infrared thermometer (which detects emitted radiation without touching) or a liquid-in-glass thermometer (which relies on liquid expansion).",
        guideRef: "thermometers",
      },
      {
        id: "heat-mcq-p6-q18",
        question:
          "While checking the temperature of warm water, Sam looks steeply down at the thermometer scale from above instead of lowering his eyes level with the top of the liquid column. What mistake is Sam making?",
        options: [
          "Parallax error, because viewing the scale at an angle makes the liquid appear lined up with the wrong mark",
          "Thermal contraction, because looking down from above cools the alcohol inside the glass tube",
          "Fixed-point error, because looking at an angle shifts the freezing point of pure water",
          "Radiation error, because infrared waves from Sam's eyes push the liquid column downwards",
        ],
        answerIndex: 0,
        hint: "Remember the specific name for the reading error avoided by placing your eye level with the scale.",
        explanation:
          "Reading a liquid-in-glass thermometer at an angle instead of at eye level causes parallax error, making the liquid top appear opposite the wrong number on the scale. A common trap is imagining that looking from above physically cools or pushes the liquid rather than simply misaligning the viewer's line of sight.",
        guideRef: "thermometers",
      },
      {
        id: "heat-mcq-p6-q19",
        question:
          "During a football match on a warm afternoon, players sweat heavily to prevent overheating. How does sweating lower skin temperature?",
        options: [
          "Sweat is produced inside the body at 0 °C, so cold droplets directly chill the skin",
          "Sweat forms a thick insulating layer that traps air against the skin",
          "As sweat evaporates, the fastest-moving particles escape into the air, lowering the average kinetic energy left on the skin",
          "Sweat makes the skin dark and matt so it stops absorbing infrared radiation from the Sun",
        ],
        answerIndex: 2,
        hint: "Use the particle model of evaporation to explain how turning liquid sweat into gas removes energy.",
        explanation:
          "When sweat evaporates from skin, the highest-energy (fastest-moving) particles escape as a gas, leaving behind particles with a lower average kinetic energy and therefore cooling the skin. A common misconception is thinking sweat starts out cold when secreted, rather than cooling the body through evaporation removing high-energy particles.",
        guideRef: "evaporation-cooling",
      },
      {
        id: "heat-mcq-p6-q20",
        question:
          "A student claims that water in a shallow dish at 22 °C cannot turn into water vapour because water only turns into a gas at 100 °C. Why is the student mistaken?",
        options: [
          "A shallow dish secretly heats the water up to 100 °C by conduction from the tabletop",
          "Particles in a liquid move at a range of speeds, so the fastest ones near the surface can escape by evaporation well below 100 °C",
          "All water particles at 22 °C move at the exact same speed, which is already fast enough to boil",
          "Water turns into gas at 22 °C because the slowest particles float away from the surface first",
        ],
        answerIndex: 1,
        hint: "Think about whether every particle in a 22 °C liquid moves at the same speed or at a range of speeds.",
        explanation:
          "Particles in a liquid move at a range of speeds (some slow, some fast), so even well below the 100 °C boiling point the fastest particles near the surface have enough energy to escape into the air by evaporation. Students often fall into the trap of assuming every particle shares the exact same speed or confusing evaporation with boiling.",
        guideRef: "evaporation-cooling",
      },
    ],
  },
];
