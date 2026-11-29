import type { MCQ, Paper } from "../../types";

export const forcesExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "forces-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "forces-mcq-p5-q1",
        question:
          "On a force diagram of a wooden crate, arrow P points east and is 3 cm long, representing a 15 N push. Arrow Q points west and is 9 cm long on the same scale. What force does arrow Q represent?",
        options: [
          "5 N acting towards the west",
          "45 N acting towards the east",
          "45 N acting towards the west",
          "21 N acting towards the west",
        ],
        answerIndex: 2,
        hint: "Use arrow P to find how many newtons each centimetre represents, and pay attention to which way arrow Q points.",
        explanation:
          "Because 3 cm represents 15 N, each centimetre equals 5 N, so a 9 cm arrow pointing west represents 9 x 5 = 45 N west. A common student trap is adding the extra 6 cm directly to 15 N to get 21 N, or overlooking the westward arrowhead.",
        guideRef: "what-is-a-force",
      },
      {
        id: "forces-mcq-p5-q2",
        question:
          "A shopper hangs a light cloth bag holding two 1 kg packets of sugar and three small apples from a newtonmeter on Earth. Roughly what reading should the newtonmeter show?",
        options: [
          "About 23 N",
          "About 5 N",
          "About 2.3 N",
          "About 230 N",
        ],
        answerIndex: 0,
        hint: "Recall the approximate Earth weight of a 1 kg bag of sugar and a small apple, then add all five items together.",
        explanation:
          "On Earth, each 1 kg packet of sugar weighs about 10 N (20 N total) and each small apple weighs about 1 N (3 N total), giving roughly 23 N. A frequent mistake is treating 1 kg as 1 N to get 5 N, or multiplying 23 by 10 to get 230 N.",
        guideRef: "what-is-a-force",
      },
      {
        id: "forces-mcq-p5-q3",
        question:
          "A cyclist rides around a wide circular bend at a completely steady speed of 6 m/s. Which observation proves an unbalanced force is acting on the bicycle?",
        options: [
          "The bicycle stays balanced upright on its two rubber tyres",
          "The bicycle's speedometer reading stays fixed at 6 m/s",
          "The bicycle frame and rider have a mass measured in kilograms",
          "The bicycle is continuously changing its direction of movement",
        ],
        answerIndex: 3,
        hint: "Forces do not only make things speed up or slow down — recall the other ways a force changes motion.",
        explanation:
          "Changing direction is a change in motion and always requires an unbalanced force, even when speed stays constant. Many students fall into the misconception that balanced forces act whenever speed is steady, forgetting that balanced forces produce constant speed only in a straight line.",
        guideRef: "what-is-a-force",
      },
      {
        id: "forces-mcq-p5-q4",
        question:
          "A heavy wooden crate rests motionless on a tilted wooden ramp. In which direction does the normal (reaction) force from the ramp act on the crate?",
        options: [
          "Straight vertically upwards, directly opposite to gravity",
          "Outwards from the ramp at right angles to the sloped surface",
          "Downwards along the slope in the direction the crate might slide",
          "Upwards along the slope, parallel to the wooden planks",
        ],
        answerIndex: 1,
        hint: "Remember what the word 'normal' means when describing how a supporting surface pushes on an object.",
        explanation:
          "The normal (reaction) force always acts at right angles (perpendicular) to the supporting surface, so on a tilted ramp it pushes outwards at 90 degrees to the slope. A common trap is assuming the normal force always points straight vertically upwards, or confusing it with friction acting parallel up the slope.",
        guideRef: "types-of-force",
      },
      {
        id: "forces-mcq-p5-q5",
        question:
          "A hollow plastic marker buoy is held completely underwater by a taut steel chain anchored to the seabed. Which list correctly names the three vertical forces acting on the buoy?",
        options: [
          "Weight downwards, tension downwards from the chain, and upthrust upwards from the water",
          "Weight downwards, normal force upwards from the seabed, and friction downwards",
          "Electrostatic pull downwards, tension upwards in the chain, and air drag upwards",
          "Weight downwards, water drag upwards, and magnetic pull downwards from the seabed",
        ],
        answerIndex: 0,
        hint: "Think about gravity, the upward push of the surrounding water, and which way the taut chain must pull to stop the buoy floating up.",
        explanation:
          "Water pushes up on the submerged buoy with upthrust, gravity pulls down with weight, and the stretched chain pulls downwards with tension to keep it from rising to the surface. A common error is assuming tension always pulls upwards or calling the water's upward push a normal reaction force.",
        guideRef: "types-of-force",
      },
      {
        id: "forces-mcq-p5-q6",
        question:
          "While a go-kart rolls forwards, two friends push it forwards with forces of 45 N and 35 N, while friction and drag together oppose it with 95 N. What is the resultant force and what happens to the go-kart?",
        options: [
          "175 N forwards, so the go-kart speeds up rapidly",
          "15 N forwards, so the go-kart speeds up gradually",
          "0 N, so the go-kart rolls along at a steady speed",
          "15 N backwards, so the go-kart slows down",
        ],
        answerIndex: 3,
        hint: "First add the two pushes acting in the same direction, then compare their sum with the backward opposing force.",
        explanation:
          "The combined forward push is 45 + 35 = 80 N, which is less than the 95 N opposing force, leaving a resultant of 95 - 80 = 15 N backwards that slows the moving go-kart down. Students often fall into the trap of adding all three forces (175 N) or assuming any forward push must cause speeding up.",
        guideRef: "balanced-unbalanced",
      },
      {
        id: "forces-mcq-p5-q7",
        question:
          "A deep-space probe far from any planets shuts off its engines while moving at 4000 m/s in a straight line, with zero drag and zero gravity acting on it. How will the probe move next?",
        options: [
          "It will gradually slow down until it stops because the engine push has run out",
          "It will continue travelling at a steady 4000 m/s in a straight line",
          "It will stop immediately as soon as the forward thrust becomes zero",
          "It will drift into a tight curve while steadily losing speed",
        ],
        answerIndex: 1,
        hint: "What happens to a moving object when the resultant force acting on it is zero?",
        explanation:
          "With no unbalanced forces (zero resultant), a moving object keeps moving at a constant speed in a straight line. A major misconception is believing a moving object always needs a forward force to keep going; everyday objects only slow down on Earth because friction and drag push backwards on them.",
        guideRef: "balanced-unbalanced",
      },
      {
        id: "forces-mcq-p5-q8",
        question:
          "A hot-air balloon rises straight upwards at a steady speed of 2 m/s (ignoring air drag). The balloon's weight is 12 000 N. What must the upward upthrust from the surrounding air be?",
        options: [
          "Greater than 12 000 N so it can keep rising upwards",
          "Less than 12 000 N because hot air is lighter than cold air",
          "Exactly 12 000 N because forces are balanced at a steady speed",
          "Zero, because the balloon is already moving upwards",
        ],
        answerIndex: 2,
        hint: "Check whether the balloon is speeding up or travelling at a steady speed before comparing the two forces.",
        explanation:
          "Because the balloon moves in a straight line at a steady speed, the forces on it are balanced (zero resultant), so upthrust equals the 12 000 N weight. A very common trap is thinking the upward force must exceed the weight whenever something moves upwards; an excess upward force would make it speed up.",
        guideRef: "balanced-unbalanced",
      },
      {
        id: "forces-mcq-p5-q9",
        question:
          "A lunar rover carries a 15 kg rock drill from Earth (g = 10 N/kg) to the Moon (g = 1.6 N/kg). What are the drill's mass and weight on the Moon?",
        options: [
          "Mass 2.4 kg and weight 24 N",
          "Mass 15 kg and weight 150 N",
          "Mass 24 kg and weight 15 N",
          "Mass 15 kg and weight 24 N",
        ],
        answerIndex: 3,
        hint: "Decide which quantity never changes when you travel to another world, then apply W = m x g using the Moon's g.",
        explanation:
          "Mass is the amount of matter and stays 15 kg everywhere, while weight on the Moon is W = 15 x 1.6 = 24 N. Students commonly fall into the trap of shrinking the mass to 2.4 kg too, or forgetting to swap Earth's g (10 N/kg) for the Moon's 1.6 N/kg and giving 150 N.",
        guideRef: "mass-vs-weight",
      },
      {
        id: "forces-mcq-p5-q10",
        question:
          "A physics lab calculates the weight of a 5 kg brass block using Earth's more precise gravitational field strength of g = 9.8 N/kg instead of the rounded value 10 N/kg. How much smaller is the precise weight?",
        options: [
          "1 N smaller",
          "0.2 N smaller",
          "49 N smaller",
          "10 N smaller",
        ],
        answerIndex: 0,
        hint: "Work out the block's weight with both 10 N/kg and 9.8 N/kg, then subtract to find the difference.",
        explanation:
          "Using 10 N/kg gives 5 x 10 = 50 N, while using 9.8 N/kg gives 5 x 9.8 = 49 N, which is 1 N smaller. A common error is taking 10 - 9.8 = 0.2 N without multiplying by the 5 kg mass, or reporting the new weight (49 N) instead of the difference.",
        guideRef: "mass-vs-weight",
      },
      {
        id: "forces-mcq-p5-q11",
        question:
          "Two highly polished flat sheets of glass still experience noticeable friction when slid across each other. Why does friction still act between surfaces that look completely smooth to the eye?",
        options: [
          "Gravity pulls sideways across smooth sheets to slow down their sliding",
          "Air trapped between the glass pushes forwards in the direction of travel",
          "Even smooth-looking surfaces have tiny microscopic bumps that grip each other",
          "Polishing increases the mass of the glass, creating magnetic attraction",
        ],
        answerIndex: 2,
        hint: "Think about what any 'smooth' surface really looks like when magnified up close.",
        explanation:
          "Friction occurs because even surfaces that look smooth to our eyes are rough up close, with tiny bumps that catch and grip one another as they slide. A common misconception is assuming only visibly rough surfaces like sandpaper can create friction.",
        guideRef: "friction-drag",
      },
      {
        id: "forces-mcq-p5-q12",
        question:
          "A delivery van speeds up from 10 m/s to 25 m/s while carrying a large flat signboard upright on its roof. How do these two factors affect the air resistance (drag) opposing the van?",
        options: [
          "The higher speed reduces drag, while the upright board increases drag",
          "Both the higher speed and the larger area pushing through the air increase drag",
          "Drag stays the same because air resistance depends only on the van's weight",
          "Only the higher speed increases drag; the area facing the air has no effect",
        ],
        answerIndex: 1,
        hint: "Recall the two factors from the guide that make fluid drag grow larger.",
        explanation:
          "Drag gets bigger the faster an object moves and the larger the surface area pushing through the fluid, so both speeding up and adding a large flat board increase drag. Students often wrongly assume drag stays fixed at all speeds or depends on weight instead of speed and area.",
        guideRef: "friction-drag",
      },
      {
        id: "forces-mcq-p5-q13",
        question:
          "Workers need to move a heavy stone statue slowly across a rough warehouse floor with less solid-surface friction, without altering the statue. Which method best reduces that friction?",
        options: [
          "Placing round wooden rollers under the statue so it rolls instead of scraping",
          "Carving deep tread grooves into the wooden sled beneath the statue",
          "Attaching a wide open parachute to the back of the statue",
          "Taping a pointed cone onto the front of the statue while dragging it slowly",
        ],
        answerIndex: 0,
        hint: "Separate methods that reduce solid-on-solid friction from methods that increase grip or target high-speed air drag.",
        explanation:
          "Placing rollers or wheels under a heavy load reduces the friction between solid surfaces compared with sliding directly across the floor. A common trap is choosing a pointed cone (streamlining), which reduces air drag at speed rather than slow floor friction, or adding treads, which increases grip.",
        guideRef: "friction-drag",
      },
      {
        id: "forces-mcq-p5-q14",
        question:
          "A commuter cycles 480 m in 40 s, waits completely still at traffic lights for 20 s, and then cycles another 240 m in 20 s. What is the commuter's average speed for the whole journey?",
        options: [
          "12 m/s",
          "24 m/s",
          "6 m/s",
          "9 m/s",
        ],
        answerIndex: 3,
        hint: "Use average speed = total distance / total time, making sure you include the waiting time at the lights.",
        explanation:
          "Total distance is 480 + 240 = 720 m and total time is 40 + 20 + 20 = 80 s, so average speed = 720 / 80 = 9 m/s. A classic student trap is leaving out the 20 s stop and calculating 720 / 60 = 12 m/s, which overstates the true journey average.",
        guideRef: "speed-motion",
      },
      {
        id: "forces-mcq-p5-q15",
        question:
          "On a distance-time graph, a straight sloping segment starts at time 10 s, distance 40 m and ends at time 30 s, distance 180 m. What steady speed does this section represent?",
        options: [
          "6 m/s",
          "7 m/s",
          "9 m/s",
          "4 m/s",
        ],
        answerIndex: 1,
        hint: "Find the extra distance travelled and the time elapsed during this segment alone, then divide distance by time.",
        explanation:
          "The gradient equals speed: the object covers 180 - 40 = 140 m during 30 - 10 = 20 s, giving 140 / 20 = 7 m/s. Common exam traps are dividing the final coordinates directly (180 / 30 = 6 m/s) or dividing 180 by 20 (9 m/s) without subtracting the starting 40 m.",
        guideRef: "speed-motion",
      },
      {
        id: "forces-mcq-p5-q16",
        question:
          "An unstretched coil spring is 12 cm long. Hanging a 2 N weight stretches it to a total length of 15 cm. Within its elastic limit, what will its total length be with a 6 N weight?",
        options: [
          "45 cm",
          "9 cm",
          "21 cm",
          "19 cm",
        ],
        answerIndex: 2,
        hint: "First calculate the extension for 2 N, treble that extension for 6 N, and add it back onto the original length.",
        explanation:
          "A 2 N load gives an extension of 15 - 12 = 3 cm. By Hooke's law, trebling the force to 6 N trebles the extension to 9 cm, so total length = 12 + 9 = 21 cm. Students often fall into the trap of trebling the whole length (15 x 3 = 45 cm) or giving just the 9 cm extension.",
        guideRef: "hookes-law",
      },
      {
        id: "forces-mcq-p5-q17",
        question:
          "A student tests a spring and records these extensions: 2 N gives 4 cm, 4 N gives 8 cm, 6 N gives 12 cm, and 8 N gives 19 cm. What does the 8 N reading reveal?",
        options: [
          "The spring has passed its elastic limit and no longer obeys Hooke's law",
          "The spring obeys Hooke's law more strongly once the force reaches 8 N",
          "The spring will still return to its exact original length when unloaded",
          "The spring's original unstretched length shrank by 3 cm during the test",
        ],
        answerIndex: 0,
        hint: "Compare the 8 N extension against the proportional pattern of 2 cm for every 1 N shown by the earlier readings.",
        explanation:
          "Up to 6 N the extension is 2 cm per newton, so Hooke's law predicts 16 cm at 8 N; jumping to 19 cm shows the straight-line proportionality has broken down past the elastic limit. A common misconception is assuming a spring stays elastic and obeys Hooke's law no matter how hard it is pulled.",
        guideRef: "hookes-law",
      },
      {
        id: "forces-mcq-p5-q18",
        question:
          "Maya pushes a heavy gate with 40 N at 1.2 m from the hinges, while Leo pushes an identical gate with 60 N at 0.5 m from the hinges. Whose push produces the larger turning effect, and by how much?",
        options: [
          "Leo, by 20 Nm because his pushing force is 20 N bigger than Maya's",
          "Leo, by 18 Nm because pushing closer to the hinges concentrates the turn",
          "Both produce the exact same moment because force and distance cancel out",
          "Maya, by 18 Nm because her force acts much further from the hinges",
        ],
        answerIndex: 3,
        hint: "Work out moment = force x distance from the pivot separately for Maya and Leo before comparing.",
        explanation:
          "Maya's moment is 40 x 1.2 = 48 Nm while Leo's is 60 x 0.5 = 30 Nm, so Maya produces a moment 18 Nm larger despite pushing with a smaller force. A classic misconception is thinking a larger force always gives a bigger turning effect, ignoring the distance from the pivot.",
        guideRef: "moments-pressure",
      },
      {
        id: "forces-mcq-p5-q19",
        question:
          "A crowbar balances on a stone pivot. A heavy rock pushes down with 360 N at 0.25 m to the left of the pivot. What downward force applied 1.5 m to the right of the pivot just balances the rock?",
        options: [
          "360 N",
          "135 N",
          "60 N",
          "2160 N",
        ],
        answerIndex: 2,
        hint: "For a balanced lever, force x distance on the left equals force x distance on the right.",
        explanation:
          "The rock's turning effect is 360 x 0.25 = 90 Nm, so at 1.5 m on the right the balancing force is 90 / 1.5 = 60 N. Common student traps include assuming you must push with the full 360 N, or multiplying 90 by 1.5 (135 N) instead of dividing by the distance.",
        guideRef: "moments-pressure",
      },
      {
        id: "forces-mcq-p5-q20",
        question:
          "A solid concrete block weighing 120 N lies flat on its widest face of area 0.4 m^2, and is then stood upright on its smallest end of area 0.1 m^2. How does the pressure on the floor change?",
        options: [
          "It stays at 300 Pa because the block's weight has not changed",
          "It becomes four times larger, rising from 300 Pa to 1200 Pa",
          "It drops to one quarter, falling from 48 Pa to 12 Pa",
          "It halves, dropping from 1200 Pa to 600 Pa",
        ],
        answerIndex: 1,
        hint: "Calculate pressure = force / area in both positions using the same 120 N weight.",
        explanation:
          "Lying flat gives 120 / 0.4 = 300 Pa, whereas standing on the 0.1 m^2 end gives 120 / 0.1 = 1200 Pa — four times bigger because the contact area is four times smaller. Students often wrongly think pressure cannot change when weight stays constant, or multiply force by area to get 48 Pa and 12 Pa.",
        guideRef: "moments-pressure",
      },
    ],
  },
  {
    id: "forces-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "forces-mcq-p6-q1",
        question:
          "A student lists four everyday pushes and pulls: wind blowing a yacht's sail, a compass needle swinging north, a stretched bowstring pulling an arrow, and a rubbed plastic comb lifting tissue scraps. Which two are non-contact forces?",
        options: [
          "Wind blowing the sail and the compass needle swinging",
          "The compass needle swinging and the rubbed comb lifting tissue",
          "The stretched bowstring and the rubbed comb lifting tissue",
          "Wind blowing the sail and the stretched bowstring",
        ],
        answerIndex: 1,
        hint: "Decide which two interactions act across a gap without the two objects touching each other.",
        explanation:
          "Magnetism (turning the compass needle) and electrostatic force (the charged comb lifting tissue) both act at a distance without touching, making them non-contact forces. A common trap is calling wind non-contact because air is invisible, even though moving air particles physically touch the sail.",
        guideRef: "what-is-a-force",
      },
      {
        id: "forces-mcq-p6-q2",
        question:
          "A potter presses inwards equally from both sides on a lump of soft clay sitting still on a table, squashing it into a flat disc. Which statement correctly describes what the forces do?",
        options: [
          "The equal pushes increase the clay's mass by packing matter tightly",
          "The pushes must be non-contact forces because the clay never slides",
          "An unbalanced forward force speeds the clay up as it flattens",
          "Balanced opposing forces change the clay's shape without moving it sideways",
        ],
        answerIndex: 3,
        hint: "Recall all five things a force can do — can two equal opposite pushes produce a visible effect even when the object stays still?",
        explanation:
          "Although the equal opposite pushes cancel so the clay stays in place, forces can still change an object's shape by squashing or bending it. A frequent misconception is thinking balanced forces have no observable effect at all, forgetting they can deform flexible objects.",
        guideRef: "what-is-a-force",
      },
      {
        id: "forces-mcq-p6-q3",
        question:
          "Two polar explorers stand on opposite sides of the globe — one at the North Pole and one at the South Pole. In what direction does the weight of each explorer act?",
        options: [
          "Straight towards the centre of the Earth for both explorers",
          "Towards the bottom of a wall map for both explorers",
          "Towards Earth's centre at the North Pole, and out into space at the South Pole",
          "Sideways along the icy ground in the direction Earth rotates",
        ],
        answerIndex: 0,
        hint: "Recall the exact direction in which weight (gravity) always pulls on an object near Earth.",
        explanation:
          "Weight is the pull of gravity and always acts straight down towards the centre of the Earth, wherever on the globe a person stands. A common misconception is treating 'down' as the bottom of a map, which would wrongly imply people at the South Pole get pulled off the planet.",
        guideRef: "types-of-force",
      },
      {
        id: "forces-mcq-p6-q4",
        question:
          "A dockside crane lifts a heavy metal container straight upwards using a taut steel cable. Which named contact force pulls upwards on the container through the stretched cable?",
        options: [
          "Upthrust",
          "Magnetic force",
          "Tension",
          "Normal reaction force",
        ],
        answerIndex: 2,
        hint: "Recall the specific physics name for the pulling force inside a stretched rope, string, or cable.",
        explanation:
          "Tension is the contact pulling force in a stretched cable, rope, string, or spring. Students often fall into the trap of calling any upward supporting force a normal reaction force or upthrust, or choosing magnetic force simply because the cable and container contain steel.",
        guideRef: "types-of-force",
      },
      {
        id: "forces-mcq-p6-q5",
        question:
          "Two identical plastic strips are rubbed with the same dry cloth and held near each other, causing them to swing apart without touching. Which force produces this push?",
        options: [
          "Air resistance pushing the lightweight plastic strips sideways",
          "Electrostatic force acting as a non-contact push between electric charges",
          "Friction acting between the two plastic strips as they separate",
          "Magnetic force created whenever plastic is rubbed with dry cloth",
        ],
        answerIndex: 1,
        hint: "Notice that rubbing creates electric charges and the strips repel each other across an empty gap.",
        explanation:
          "Rubbing builds up electric charges that exert a non-contact electrostatic force, which can either push (repel) or pull (attract) across a distance. A common trap is confusing static electricity with magnetism because both are non-contact forces capable of pushing and pulling.",
        guideRef: "types-of-force",
      },
      {
        id: "forces-mcq-p6-q6",
        question:
          "A skydiver falling steadily at 50 m/s opens their parachute, making upward air resistance suddenly much greater than their weight. What is the direction of the resultant force, and how does their motion change immediately?",
        options: [
          "Upwards, so the skydiver slows down while still moving downwards",
          "Upwards, so the skydiver immediately shoots back up into the sky",
          "Downwards, so the skydiver keeps falling at a steady 50 m/s",
          "Zero, so the skydiver instantly hovers motionless in mid-air",
        ],
        answerIndex: 0,
        hint: "Compare the larger upward drag against downward weight, then recall what an opposing resultant force does to a moving object.",
        explanation:
          "Because upward drag now exceeds downward weight, the resultant force points upwards — opposing the downward motion — so the skydiver slows down while still falling downwards. A very common misconception is assuming an upward resultant force immediately makes the skydiver travel upwards.",
        guideRef: "balanced-unbalanced",
      },
      {
        id: "forces-mcq-p6-q7",
        question:
          "A speedboat accelerates forwards with an engine thrust of 850 N, giving a forward resultant force of 520 N. How large is the water resistance (drag) opposing the boat?",
        options: [
          "1370 N",
          "520 N",
          "850 N",
          "330 N",
        ],
        answerIndex: 3,
        hint: "Along a straight line, forward resultant force equals forward thrust minus backward drag.",
        explanation:
          "Because thrust minus drag equals the forward resultant, water resistance = 850 - 520 = 330 N. Students often mistakenly add the two numbers (850 + 520 = 1370 N) or assume drag equals thrust (850 N), which would mean balanced forces and no speeding up.",
        guideRef: "balanced-unbalanced",
      },
      {
        id: "forces-mcq-p6-q8",
        question:
          "A space lander lowers a 12 kg sensor onto the surface of an exoplanet, where a newtonmeter reads a weight of 180 N. What is the gravitational field strength g on that exoplanet?",
        options: [
          "2160 N/kg",
          "10 N/kg",
          "15 N/kg",
          "168 N/kg",
        ],
        answerIndex: 2,
        hint: "Rearrange weight = mass x gravitational field strength to solve for g.",
        explanation:
          "Rearranging W = m x g gives g = W / m = 180 / 12 = 15 N/kg. Frequent exam traps include multiplying 180 by 12 (2160 N/kg), subtracting 12 from 180 (168 N/kg), or assuming g is always Earth's 10 N/kg everywhere in space.",
        guideRef: "mass-vs-weight",
      },
      {
        id: "forces-mcq-p6-q9",
        question:
          "Inside a tall vacuum tube with all the air pumped out, a 5 kg iron ball and a 0.01 kg bird feather are dropped together from the same height. What happens?",
        options: [
          "Both fall at the exact same rate and hit the bottom together",
          "The iron ball lands far sooner because heavier objects always fall faster",
          "The feather floats at the top because there is no air to push it down",
          "Neither object falls because pumping out the air removes gravity",
        ],
        answerIndex: 0,
        hint: "Think about what slows a feather down in everyday air, and whether that force still acts in a vacuum.",
        explanation:
          "Without air resistance, all objects fall at the same rate regardless of mass, so the iron ball and feather hit the bottom together; in normal air, drag alone holds the feather back. Common misconceptions are thinking heavier objects always fall faster or confusing a vacuum with zero gravity.",
        guideRef: "mass-vs-weight",
      },
      {
        id: "forces-mcq-p6-q10",
        question:
          "Astronaut A has a mass of 60 kg standing on Earth (g = 10 N/kg), while Astronaut B has a mass of 90 kg standing on the Moon (g = 1.6 N/kg). Which comparison between them is correct?",
        options: [
          "Astronaut B has a larger mass (90 kg) and also a larger weight (900 N)",
          "Astronaut A has a larger mass (600 kg) and also a larger weight (600 N)",
          "Both astronauts have the same weight because mass and gravity balance out",
          "Astronaut B has a larger mass (90 kg), yet Astronaut A has a larger weight (600 N)",
        ],
        answerIndex: 3,
        hint: "Compare their masses in kilograms directly, then calculate each astronaut's weight using their local value of g.",
        explanation:
          "Astronaut B has more matter (90 kg vs 60 kg), yet Astronaut A weighs 60 x 10 = 600 N on Earth compared with only 90 x 1.6 = 144 N for Astronaut B on the Moon. Students who confuse mass with weight fall into the trap of assuming the bigger mass must automatically have the bigger weight.",
        guideRef: "mass-vs-weight",
      },
      {
        id: "forces-mcq-p6-q11",
        question:
          "A mechanic puts lubricating oil inside a car's engine while fitting tyres with deep rubber treads onto the wheels. Why are opposite approaches to friction used on the same vehicle?",
        options: [
          "Engine pistons need extra grip to slide, while tyres need low friction to stop overheating",
          "Oil cuts unhelpful heat waste and wear in the engine, while treads increase useful road grip",
          "Oil increases air drag around the engine, while treads streamline the wheels at speed",
          "Engine friction is a non-contact force to block, while tyre friction is useful fluid drag",
        ],
        answerIndex: 1,
        hint: "Decide where friction wastes energy and wears parts out, and where friction is needed for safe grip.",
        explanation:
          "Inside an engine, friction wastes energy as heat and wears moving parts out, so oil lubricates them; at the road, friction is essential so tyres grip when driving and braking. A common misconception is thinking friction is always unhelpful and should be removed everywhere.",
        guideRef: "friction-drag",
      },
      {
        id: "forces-mcq-p6-q12",
        question:
          "Two model submarines of equal mass cruise underwater at the same steady speed. Model X has a flat squared-off front, whereas Model Y has a smooth, tapered nose. Why does Model Y need a smaller driving force?",
        options: [
          "Its tapered nose lowers its mass so gravity pulls down less strongly",
          "Its narrow point generates extra upthrust that pushes it forwards",
          "Its streamlined shape lets water flow past easily, reducing water resistance",
          "Water cannot produce drag on smooth surfaces once speed is steady",
        ],
        answerIndex: 2,
        hint: "Compare how easily water flows past a smooth pointed shape versus a flat blunt front.",
        explanation:
          "Model Y's smooth, pointed (streamlined) shape lets water flow past smoothly, reducing water resistance (drag) so less forward thrust is needed to balance it. Students often mistakenly think streamlining reduces weight or mass, or that drag vanishes at steady speed.",
        guideRef: "friction-drag",
      },
      {
        id: "forces-mcq-p6-q13",
        question:
          "A high-speed ferry crosses a calm channel at a steady speed of 15 m/s. How long does it take to travel 900 m?",
        options: [
          "13 500 s",
          "0.017 s",
          "45 s",
          "60 s",
        ],
        answerIndex: 3,
        hint: "Rearrange speed = distance / time to find the time taken.",
        explanation:
          "Rearranging speed = distance / time gives time = distance / speed = 900 / 15 = 60 s. Common student traps include multiplying distance by speed (900 x 15 = 13 500 s) or dividing speed by distance (15 / 900 = 0.017 s).",
        guideRef: "speed-motion",
      },
      {
        id: "forces-mcq-p6-q14",
        question:
          "On a distance-time graph, Runner P starts at 0 s (0 m) and reaches 100 m at 20 s along a straight line. Runner Q starts later at 5 s (0 m) and also reaches 100 m at 20 s along a straight line. Which statement is correct?",
        options: [
          "Runner Q's line is steeper because Runner Q covered 100 m in less time and ran faster",
          "Both runners had the same steady speed because both lines meet at 100 m and 20 s",
          "Runner P's line is steeper because Runner P started earlier and ran for a longer time",
          "Runner Q stayed completely stationary because their line did not begin at 0 s",
        ],
        answerIndex: 0,
        hint: "Calculate how many seconds each runner actually spent covering the 100 m, and link speed to the steepness of the line.",
        explanation:
          "Runner Q covered 100 m in only 15 s (from 5 s to 20 s), faster than Runner P's 20 s, so Runner Q has a higher speed and a steeper line. A common trap is assuming two lines ending at the same point must show the same speed, overlooking when each runner started.",
        guideRef: "speed-motion",
      },
      {
        id: "forces-mcq-p6-q15",
        question:
          "A warehouse robot's distance-time graph slopes steadily up from 0 m to 60 m in 15 s, then stays completely flat at 60 m from 15 s to 25 s. What is the robot doing between 15 s and 25 s?",
        options: [
          "Moving forwards at a constant speed of 4 m/s",
          "Reversing back towards the start at 6 m/s",
          "Standing completely stationary 60 m from the start",
          "Speeding up steadily because time keeps increasing",
        ],
        answerIndex: 2,
        hint: "Look at the vertical distance axis: is the robot's distance changing at all between 15 s and 25 s?",
        explanation:
          "Because the distance remains fixed at 60 m from 15 s to 25 s, the robot covers zero extra distance and is stationary. Classic exam mistakes include misreading a flat line on a distance-time graph as moving backwards or confusing it with constant speed.",
        guideRef: "speed-motion",
      },
      {
        id: "forces-mcq-p6-q16",
        question:
          "Within its elastic limit, a hanging spring measures 18 cm long with a 4 N load and 22 cm long with an 8 N load. What is the original unstretched length of the spring?",
        options: [
          "9 cm",
          "14 cm",
          "4 cm",
          "11 cm",
        ],
        answerIndex: 1,
        hint: "Find how much extra extension the second 4 N added; by Hooke's law, the first 4 N added the exact same amount.",
        explanation:
          "Increasing the load by 4 N (from 4 N to 8 N) extends the spring by 22 - 18 = 4 cm, so the first 4 N must also have caused a 4 cm extension, giving an original length of 18 - 4 = 14 cm. A common trap is halving 18 cm to 9 cm, forgetting that extension — not total length — is proportional to force.",
        guideRef: "hookes-law",
      },
      {
        id: "forces-mcq-p6-q17",
        question:
          "On a newtonmeter, the numbered scale marks are evenly spaced: the distance from 1 N to 2 N is identical to the distance from 7 N to 8 N. Which feature of Hooke's law makes this evenly spaced scale possible?",
        options: [
          "Gravity pulls less strongly on larger loads, keeping the spring from overstretching",
          "The internal spring is stretched past its elastic limit before the scale is printed",
          "The mass of the spring increases evenly whenever heavier objects are hung on it",
          "Within the elastic limit, extension is proportional to force so each extra newton stretches it equally",
        ],
        answerIndex: 3,
        hint: "Think about how much extra stretch each 1 N step in force produces when a spring obeys Hooke's law.",
        explanation:
          "Because extension is proportional to force up to the elastic limit (a straight line through the origin), every extra 1 N stretches the spring by the exact same amount, allowing evenly spaced scale divisions. A common misconception is thinking evenly spaced readings still hold past the elastic limit, where permanent deformation ruins accuracy.",
        guideRef: "hookes-law",
      },
      {
        id: "forces-mcq-p6-q18",
        question:
          "Two different springs both obey Hooke's law. Under a 12 N force, Spring X extends by 6 cm while Spring Y extends by 18 cm. How much will each spring extend under a 4 N force?",
        options: [
          "Spring X extends by 2 cm and Spring Y extends by 6 cm",
          "Spring X extends by 18 cm and Spring Y extends by 54 cm",
          "Spring X extends by 3 cm and Spring Y extends by 9 cm",
          "Both springs extend by 4 cm because the same 4 N force pulls them",
        ],
        answerIndex: 0,
        hint: "Compare 4 N with 12 N to see what fraction of the original force is now stretching each spring.",
        explanation:
          "Because 4 N is one third of 12 N and extension is proportional to force, both extensions divide by 3: Spring X extends 6 / 3 = 2 cm and Spring Y extends 18 / 3 = 6 cm. Students commonly fall into the trap of assuming equal forces produce equal extensions on different springs, or multiplying by 3 instead of dividing.",
        guideRef: "hookes-law",
      },
      {
        id: "forces-mcq-p6-q19",
        question:
          "On a playground seesaw, a 250 N child sits 2.0 m to the left of the pivot, while a 400 N adult sits 1.2 m to the right of the pivot. Which way does the seesaw tip?",
        options: [
          "Down on the right because the 400 N adult weighs far more than the child",
          "Down on the left because the child's 500 Nm moment exceeds the adult's 480 Nm moment",
          "It balances level because the heavier adult is sitting closer to the pivot",
          "Down on the right because 400 + 1.2 gives a larger total than 250 + 2.0",
        ],
        answerIndex: 1,
        hint: "Calculate moment = force x distance separately for the left side and the right side before deciding.",
        explanation:
          "The child's left moment is 250 x 2.0 = 500 Nm, which beats the adult's right moment of 400 x 1.2 = 480 Nm, so the seesaw tips down on the child's side. A classic misconception is assuming the heavier person always tips the seesaw down, or adding force and distance instead of multiplying them.",
        guideRef: "moments-pressure",
      },
      {
        id: "forces-mcq-p6-q20",
        question:
          "A 500 N dancer balances briefly on a shoe tip of area 0.005 m^2, while a 4000 N statue stands on a wide base of area 2 m^2. Which exerts the greater pressure on the floor, and what is it?",
        options: [
          "The statue, exerting 8000 Pa because its weight is eight times larger",
          "The statue, exerting 2000 Pa while the dancer exerts only 2.5 Pa",
          "The dancer, exerting 100 000 Pa compared with 2000 Pa for the statue",
          "Both exert equal pressure because the statue's bigger weight offsets its bigger base",
        ],
        answerIndex: 2,
        hint: "Calculate pressure = force / area for both the dancer and the statue, dividing carefully by 0.005.",
        explanation:
          "The dancer's pressure is 500 / 0.005 = 100 000 Pa, fifty times larger than the statue's 4000 / 2 = 2000 Pa, because the dancer's force is concentrated onto a tiny area. Students frequently multiply force by area (getting 2.5 Pa and 8000 Pa) or wrongly assume the heavier object always causes greater pressure.",
        guideRef: "moments-pressure",
      },
    ],
  },
];
