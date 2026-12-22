import type { MCQ, Paper } from "../../types";

export const magnetismElectricityExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "magnetism-electricity-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "magnetism-electricity-mcq-p5-q1",
        question:
          "A student holds the north pole of a bar magnet near end X of an unlabelled metal bar, and end X is attracted. When she turns the bar magnet around so its south pole faces end X, end X is attracted again. What does this prove about the unlabelled metal bar?",
        options: [
          "It is a permanent magnet with a south pole at end X",
          "It is made of a non-magnetic metal such as copper or aluminium",
          "It is an unmagnetised magnetic material such as iron or nickel",
          "It is a permanent magnet that has only a single pole",
        ],
        answerIndex: 2,
        hint: "Think about what happens when BOTH poles of a known magnet pull on the same end of a metal bar instead of one pole repelling it.",
        explanation:
          "An unmagnetised magnetic material (iron, steel, nickel or cobalt) is attracted to either pole of a magnet, whereas an actual magnet would be repelled by one of the poles. A common student trap is assuming attraction alone proves an object is a magnet — only repulsion proves both objects are magnets.",
        guideRef: "magnets-and-poles",
      },
      {
        id: "magnetism-electricity-mcq-p5-q2",
        question:
          "A technician snaps a 12 cm ceramic bar magnet cleanly into three 4 cm pieces along its length. How many north poles and south poles exist across all three pieces combined?",
        options: [
          "Three north poles and three south poles",
          "One north pole, one south pole and one unmagnetised middle piece",
          "Two north poles on the end pieces and one south pole in the middle",
          "Three north poles on one piece and three south poles on another",
        ],
        answerIndex: 0,
        hint: "Remember the rule about breaking a magnet: can any piece ever be left with just one pole?",
        explanation:
          "Every piece of a broken magnet still has both a north pole and a south pole, so three pieces have three north poles and three south poles in total. A classic misconception is thinking the original north and south poles separate onto the two outer pieces while the middle piece loses its magnetism.",
        guideRef: "magnets-and-poles",
      },
      {
        id: "magnetism-electricity-mcq-p5-q3",
        question:
          "On a field-line diagram of a bar magnet, point P is just outside the north pole where five lines are tightly packed, point Q is beside the middle of the bar where lines are further apart, and point R is far away where only one line passes nearby. How do the magnetic field strengths compare?",
        options: [
          "Strongest at Q because it lies halfway between both poles",
          "Equal at P, Q and R because every point lies inside the same field",
          "Strongest at R because the field line reaches furthest into space",
          "Strongest at P and weakest at R, matching how closely packed the lines are",
        ],
        answerIndex: 3,
        hint: "Use the spacing between the field lines — not the position along the middle of the bar — to judge field strength.",
        explanation:
          "Where magnetic field lines are closest together the field is strongest, so the field is strongest near the poles at P and weakest where the lines are spread furthest apart at R. A frequent student trap is thinking the field is strongest beside the middle of the magnet or uniform everywhere around it.",
        guideRef: "magnetic-fields",
      },
      {
        id: "magnetism-electricity-mcq-p5-q4",
        question:
          "A hiker checks a pocket compass whose north-seeking end is painted red and whose south-seeking end is painted white. Thinking of the Earth as a giant bar magnet, which of its magnetic poles attracts the white south end of the compass needle?",
        options: [
          "The Earth's magnetic south pole, located near the geographic South Pole",
          "The Earth's magnetic north pole, located near the geographic South Pole",
          "The Earth's magnetic north pole, located near the geographic North Pole",
          "The Earth's magnetic south pole, located near the geographic North Pole",
        ],
        answerIndex: 1,
        hint: "Apply 'unlike poles attract' to the compass's south end, and recall which magnetic pole sits near each geographic pole.",
        explanation:
          "Because the Earth has a magnetic south pole near geographic North, its magnetic north pole lies near geographic South, and unlike poles attract the compass's white south end toward it. Students often fall into the trap of assuming the geographic North Pole and magnetic north pole are in the same place.",
        guideRef: "earth-as-magnet",
      },
      {
        id: "magnetism-electricity-mcq-p5-q5",
        question:
          "While exploring an underground tunnel close to heavy iron machinery and power cables, a surveyor notices her compass needle swings 90 degrees away from geographic north. What is the best scientific explanation?",
        options: [
          "A stronger local magnetic field is overpowering Earth's weaker field at the compass",
          "The Earth's molten iron outer core temporarily stopped moving beneath the tunnel",
          "The red paint on the compass needle lost its colour in the dark tunnel",
          "A compass only lines up with Earth's field when the night sky is visible",
        ],
        answerIndex: 0,
        hint: "Think about which magnetic field a compass needle lines up with when two fields are present at once.",
        explanation:
          "A compass needle lines up with the overall magnetic field at its location, so nearby iron machinery or current-carrying cables can overpower Earth's weak field and deflect the needle. A common misconception is believing a compass always points to geographic north regardless of nearby magnets or currents.",
        guideRef: "earth-as-magnet",
      },
      {
        id: "magnetism-electricity-mcq-p5-q6",
        question:
          "A workshop technician wants to demagnetise a steel screwdriver without damaging its plastic handle using a flame or a hammer. Which method will jumble its domains safely?",
        options: [
          "Stroking the steel blade repeatedly in one direction with a strong bar magnet",
          "Leaving the blade inside a coil carrying a steady direct current",
          "Pulling the blade slowly out of a coil carrying an alternating current",
          "Storing the blade overnight resting against a permanent fridge magnet",
        ],
        answerIndex: 2,
        hint: "Recall the third demagnetising method besides strong heating and repeated hammering.",
        explanation:
          "Pulling a magnet slowly out of a coil carrying alternating current jumbles its magnetic domains into random directions so their fields cancel out. A common student trap is picking stroking in one direction or using a steady current coil, both of which magnetise the steel by lining up its domains.",
        guideRef: "permanent-vs-temporary",
      },
      {
        id: "magnetism-electricity-mcq-p5-q7",
        question:
          "Four students build electromagnets to pick up steel paperclips. Which combination will produce the strongest magnetic field and pick up the greatest number of paperclips?",
        options: [
          "40 turns of wire, 1 cell, plastic straw core",
          "80 turns of wire, 2 cells in series, pure iron nail core",
          "80 turns of wire, 1 cell, copper rod core",
          "40 turns of wire, 2 cells in series, hollow air core",
        ],
        answerIndex: 1,
        hint: "Check all three ways to strengthen an electromagnet: turns of wire, current and core material.",
        explanation:
          "More turns of wire (80), a larger current from more cells (2 cells) and a magnetic iron core all combine to make the strongest electromagnet. Students often fall into the trap of choosing a copper rod core because copper is a metal, forgetting that copper is non-magnetic.",
        guideRef: "electromagnets",
      },
      {
        id: "magnetism-electricity-mcq-p5-q8",
        question:
          "A factory worker accidentally builds an electromagnet for a metal-sorting crane using a hardened steel bar as the core instead of pure iron. What problem will happen when the operator switches the current off?",
        options: [
          "The crane will be unable to lift any scrap iron even while the current is on",
          "The copper coil will melt immediately because steel is an electrical insulator",
          "The electromagnet's poles will swap back and forth on their own every second",
          "The steel core will keep much of its magnetism, so scrap metal will stay stuck instead of dropping",
        ],
        answerIndex: 3,
        hint: "Compare how steel (permanent) and pure iron (temporary) behave once the current stops flowing.",
        explanation:
          "Steel is a permanent magnetic material that keeps its domain alignment after the current stops, so the sorting crane would fail to release its load cleanly; pure iron is used because it is temporary and loses its magnetism immediately. A common student trap is thinking any magnetic metal works equally well as an electromagnet core.",
        guideRef: "electromagnets",
      },
      {
        id: "magnetism-electricity-mcq-p5-q9",
        question:
          "A student leaves a small gap in a simple circuit containing a cell and a bulb, then bridges the gap with four everyday objects one at a time. Which object will let current flow and light the bulb?",
        options: [
          "A dry wooden lolly stick",
          "A strip of clear glass from a microscope slide",
          "A sharpened pencil core made of graphite",
          "A thick rubber eraser",
        ],
        answerIndex: 2,
        hint: "All metals are conductors, and there is one well-known non-metal in the guide that also conducts.",
        explanation:
          "Graphite (a form of carbon) conducts electricity well, so bridging the gap with a pencil core completes the loop and lights the bulb. Students frequently fall into the trap of assuming only metals can conduct and overlooking carbon (graphite), or mistaking smooth glass for a conductor.",
        guideRef: "current-and-circuits",
      },
      {
        id: "magnetism-electricity-mcq-p5-q10",
        question:
          "On a circuit diagram, a student spots a rectangle with a single straight line running right through the middle of it. What is this component and what is its job?",
        options: [
          "A fuse — a safety device that melts to break the circuit if the current gets too high",
          "A variable resistor — an adjustable component used to dim a lamp",
          "A fixed resistor — a plain rectangle that keeps current steady at all times",
          "A diode — a component that lets electric current flow in only one direction",
        ],
        answerIndex: 0,
        hint: "Compare a plain rectangle, a rectangle with a diagonal arrow across it and a rectangle with a wire running straight through it.",
        explanation:
          "A rectangle with a straight line running through it represents a fuse, a safety device designed to melt and break the circuit if the current becomes too high. A common student trap is confusing the fuse symbol with a plain resistor (no line through it) or a variable resistor (a diagonal arrow through the rectangle).",
        guideRef: "circuit-symbols-diagrams",
      },
      {
        id: "magnetism-electricity-mcq-p5-q11",
        question:
          "A circuit diagram contains a triangle pointing at a vertical line, with two small arrows pointing outwards away from it. Which statement correctly identifies this symbol and how it works?",
        options: [
          "A buzzer that produces a loud sound whenever current flows in either direction",
          "A standard lamp that glows equally brightly whichever way the cell is wired",
          "A variable resistor that adjusts current whenever light shines on it",
          "An LED (light-emitting diode) that gives off light and only lets current pass one way",
        ],
        answerIndex: 3,
        hint: "Read the two clues in the symbol: the diode triangle-and-line shape, plus two arrows pointing outwards to show light leaving.",
        explanation:
          "A triangle pointing at a line is a diode that only lets current flow one way, and the two outward arrows represent light being emitted, making it an LED (light-emitting diode). Students often confuse an LED with an ordinary lamp (circle with a cross) and forget that an LED only conducts in one direction.",
        guideRef: "circuit-symbols-diagrams",
      },
      {
        id: "magnetism-electricity-mcq-p5-q12",
        question:
          "A display board has two identical bulbs wired in parallel across a fresh battery. A designer adds a third identical bulb on its own new parallel branch across the same battery. What happens to the brightness of the original two bulbs?",
        options: [
          "They both become noticeably dimmer because the battery's push is now shared three ways",
          "They stay at full brightness because each parallel branch still receives the full push of the battery",
          "They go completely out until the third bulb is disconnected",
          "They glow brighter because the third branch pushes extra voltage into them",
        ],
        answerIndex: 1,
        hint: "Ask whether adding a separate parallel branch changes the voltage (push) received by the existing branches.",
        explanation:
          "In a parallel circuit every branch connects across the full push of the battery, so adding a third branch leaves the original two bulbs shining at full brightness. A common misconception is applying the series rule — where extra bulbs share voltage and turn dimmer — to a parallel circuit.",
        guideRef: "series-and-parallel",
      },
      {
        id: "magnetism-electricity-mcq-p5-q13",
        question:
          "A voltmeter is connected in parallel across a lamp to measure its potential difference. Why is a voltmeter built so that almost no current can flow through it?",
        options: [
          "So it does not divert current away from the lamp and disturb the circuit being measured",
          "So it traps and stores all of the cell's electric charge inside the meter",
          "So it acts as a fuse and melts immediately whenever the lamp is switched on",
          "So it forces all of the current to bypass the lamp completely",
        ],
        answerIndex: 0,
        hint: "Think about what would happen to the lamp if a parallel meter provided an easy shortcut for current.",
        explanation:
          "A voltmeter lets almost no current flow through it so that virtually all the current keeps flowing through the lamp, giving an accurate reading without disturbing the circuit. Students often mix this up with an ammeter, which must let current pass through almost unchanged in series.",
        guideRef: "ammeters-voltmeters-static",
      },
      {
        id: "magnetism-electricity-mcq-p5-q14",
        question:
          "To test a single lamp connected to a cell, Sam places meter X directly in the main loop and meter Y on a separate branch across the lamp. Meter X displays 0.5 and meter Y displays 3.0. Which description matches both meters and their units?",
        options: [
          "Meter X is a voltmeter reading 0.5 V; meter Y is an ammeter reading 3.0 A",
          "Meter X is an ammeter reading 0.5 V; meter Y is a voltmeter reading 3.0 A",
          "Meter X is a voltmeter reading 0.5 A; meter Y is an ammeter reading 3.0 V",
          "Meter X is an ammeter reading 0.5 A; meter Y is a voltmeter reading 3.0 V",
        ],
        answerIndex: 3,
        hint: "Match each meter to its wiring position first (series vs parallel), then pair it with the correct unit.",
        explanation:
          "An ammeter is wired in series in the main loop and measures current in amps (0.5 A), while a voltmeter is wired in parallel across a component and measures voltage in volts (3.0 V). A frequent exam mistake is swapping either the connection positions or the units A and V.",
        guideRef: "ammeters-voltmeters-static",
      },
      {
        id: "magnetism-electricity-mcq-p5-q15",
        question:
          "Four plain copper wires of different dimensions are tested one by one across the same cell. Which wire has the HIGHEST resistance and therefore allows the SMALLEST current to flow?",
        options: [
          "A short, thick wire",
          "A short, thin wire",
          "A long, thin wire",
          "A long, thick wire",
        ],
        answerIndex: 2,
        hint: "Consider both length (how far charge must push) and thickness (how much room charge has to flow).",
        explanation:
          "A longer wire forces charge to push further and a thinner wire gives less room to flow, so a long, thin wire has the highest resistance and lets the smallest current flow. A common misconception is thinking a thicker wire resists current more, or that higher resistance creates a bigger current.",
        guideRef: "resistance",
      },
      {
        id: "magnetism-electricity-mcq-p5-q16",
        question:
          "In a circuit diagram, a cell's long thin line (+) is on the left and its short thick line (−) is on the right. As charge flows around the wires outside the cell, which way do conventional current and real electrons travel?",
        options: [
          "Both conventional current and electrons leave the left (+) side and travel around to the right (−) side",
          "Conventional current leaves the left (+) side towards the right (−) side, while electrons leave the right (−) side towards the left (+) side",
          "Both conventional current and electrons leave the right (−) side and travel around to the left (+) side",
          "Conventional current leaves the right (−) side towards the left (+) side, while electrons leave the left (+) side towards the right (−) side",
        ],
        answerIndex: 1,
        hint: "Remember which direction we draw conventional current (+ to −) and that negatively charged electrons move the opposite way.",
        explanation:
          "Conventional current is drawn leaving the positive (+) terminal around the circuit to the negative (−) terminal, while negatively charged electrons are pushed away from the negative (−) terminal and travel the opposite way towards the positive (+) terminal. A common trap is assuming both move in the same direction or swapping the cell's + and − lines.",
        guideRef: "conventional-current",
      },
      {
        id: "magnetism-electricity-mcq-p5-q17",
        question:
          "Why do physics books and exam diagrams still show conventional current flowing from positive (+) to negative (−) even though we know electrons move from negative (−) to positive (+)?",
        options: [
          "Because electrons reverse direction and flow from + to − whenever they enter a lamp",
          "Because conventional current only applies to parallel circuits while electron flow applies to series",
          "Because positive protons carry half the current through a metal wire from + to −",
          "Because scientists fixed the + to − convention before electrons were discovered, and using it consistently still predicts circuits accurately",
        ],
        answerIndex: 3,
        hint: "Think about when the + to − direction was chosen relative to the discovery of electrons, and whether it causes wrong answers.",
        explanation:
          "Scientists agreed on the + to − convention long before electrons were discovered, and kept it because circuit behaviour works out identically as long as you stay consistent. A common student misconception is thinking positive particles actually flow through metal wires or that conventional current gives wrong results.",
        guideRef: "conventional-current",
      },
      {
        id: "magnetism-electricity-mcq-p5-q18",
        question:
          "A 6.0 V battery is wired in series with two different components: a lamp and a resistor. A voltmeter across the lamp reads 2.5 V. What will a voltmeter connected across the resistor read?",
        options: [
          "3.5 V",
          "6.0 V",
          "2.5 V",
          "8.5 V",
        ],
        answerIndex: 0,
        hint: "In a series loop, the separate voltages across all components must add up to the battery's total voltage.",
        explanation:
          "In a series circuit the battery's voltage is shared between the components so their separate voltages add up to 6.0 V: 6.0 V − 2.5 V = 3.5 V across the resistor. Students often fall into the trap of giving the resistor the full 6.0 V (which is the parallel rule) or assuming two different components must always get equal voltages.",
        guideRef: "series-parallel-rules",
      },
      {
        id: "magnetism-electricity-mcq-p5-q19",
        question:
          "A cell supplies a total current of 0.9 A into a parallel circuit with two separate branches. An ammeter on one branch reads 0.4 A. What does an ammeter on the other branch read?",
        options: [
          "0.9 A, because current is always identical at every point in every circuit",
          "0.5 A, because the total current splits at the junction so the branch currents add up to 0.9 A",
          "1.3 A, because the cell current and branch current add together in the other branch",
          "0.4 A, because parallel branches always carry identical currents even with different bulbs",
        ],
        answerIndex: 1,
        hint: "Apply the parallel current rule: the current leaving the cell divides between the branches at the junction.",
        explanation:
          "In a parallel circuit the current splits at the junction so the branch currents add up to the total current from the cell: 0.9 A − 0.4 A = 0.5 A. A common student trap is thinking every branch carries the full 0.9 A (confusing the series current rule with parallel) or adding 0.9 A and 0.4 A instead of subtracting.",
        guideRef: "series-parallel-rules",
      },
      {
        id: "magnetism-electricity-mcq-p5-q20",
        question:
          "A negatively charged plastic comb is held close to tiny neutral scraps of paper, and the scraps jump up towards it. How does induction cause this attraction?",
        options: [
          "The comb turns the paper scraps into small magnets whose south poles pull on the comb",
          "Positive charges break free from the paper and jump across the air gap onto the comb",
          "The comb pulls opposite positive charges slightly closer on the paper's near side and pushes negative charges away, so attraction beats repulsion",
          "The dry air becomes a conductor and creates a complete circuit through the scraps",
        ],
        answerIndex: 2,
        hint: "Even though the paper has zero overall charge, think about how charges shift slightly inside it near a charged object.",
        explanation:
          "By induction, the negatively charged comb pushes negative charges slightly towards the far side of the neutral paper and pulls positive charges slightly closer on the near side, so the closer near side is attracted more strongly than the far side is repelled. Students often mistake electrostatic induction for magnetism or think neutral objects cannot feel an electrostatic force.",
        guideRef: "static-electricity",
      },
    ],
  },
  {
    id: "magnetism-electricity-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "magnetism-electricity-mcq-p6-q1",
        question:
          "A recycling plant uses a powerful magnetic drum to separate magnetic metals from mixed scrap containing iron cans, copper pipes, nickel coins, aluminium foil, steel screws and cobalt-alloy drill bits. Which items stay behind as non-magnetic scrap?",
        options: [
          "Iron cans and steel screws",
          "Copper pipes and aluminium foil",
          "Nickel coins and cobalt-alloy drill bits",
          "Steel screws and copper pipes",
        ],
        answerIndex: 1,
        hint: "Recall the four magnetic (ferromagnetic) materials — every other metal feels no magnetic pull.",
        explanation:
          "Only iron, steel, nickel and cobalt are magnetic, so copper pipes and aluminium foil feel no force from the magnet and stay behind. A very common misconception is thinking all metals are magnetic and expecting copper or aluminium to be picked up.",
        guideRef: "magnets-and-poles",
      },
      {
        id: "magnetism-electricity-mcq-p6-q2",
        question:
          "Maya sketches the magnetic field outside a bar magnet and asks her teacher to inspect it. Which feature in Maya's sketch is a scientific mistake that MUST be fixed?",
        options: [
          "The field lines bunch closest together right next to the north and south poles",
          "The arrows on the curved lines outside the bar point away from N and towards S",
          "The curves loop symmetrically both above and below the bar magnet",
          "Two curved field lines cross over each other near the side of the magnet",
        ],
        answerIndex: 3,
        hint: "Check the three agreed rules for drawing magnetic field lines outside a bar magnet.",
        explanation:
          "Magnetic field lines must never cross, because the field at any single point can point in only one direction. Students sometimes mistakenly think crossing lines mean a stronger field, when closer spacing — never crossing — indicates a stronger field.",
        guideRef: "magnetic-fields",
      },
      {
        id: "magnetism-electricity-mcq-p6-q3",
        question:
          "A bar magnet lies flat on a desk with its south pole at the left end and its north pole at the right end. If you place a small plotting compass directly to the left of the south pole, which way does the compass needle's north tip point?",
        options: [
          "To the right, pointing towards the south pole",
          "To the left, pointing straight away from the south pole",
          "Straight upwards towards the ceiling",
          "Sideways at right angles to the magnet",
        ],
        answerIndex: 0,
        hint: "Recall that outside a magnet, field lines enter the south pole, and unlike poles attract each other.",
        explanation:
          "Outside a magnet, field lines point into the south pole, and the compass needle's north tip is attracted to the south pole, so it points right towards the south pole. A common trap is reversing field-line arrows at the south pole and making them point away from S instead of into S.",
        guideRef: "magnetic-fields",
      },
      {
        id: "magnetism-electricity-mcq-p6-q4",
        question:
          "When you draw the Earth's magnetic field lines curving through space outside the planet, which way do the arrows on those field lines point?",
        options: [
          "From near the geographic North Pole down towards the geographic South Pole",
          "Straight outwards from the equator into deep space without returning",
          "From near the geographic South Pole up towards the geographic North Pole",
          "In flat circles running east to west parallel to the equator",
        ],
        answerIndex: 2,
        hint: "Combine two rules: external field lines run from magnetic N to magnetic S, and Earth's magnetic south pole lies near geographic North.",
        explanation:
          "External field lines run from a magnet's north pole to its south pole; because Earth's magnetic south pole lies near geographic North, the field lines run from near geographic South up towards geographic North (which aligns a compass north tip northward). A classic exam mistake is drawing Earth's field arrows from geographic North to South by forgetting that geographic North holds a magnetic south pole.",
        guideRef: "earth-as-magnet",
      },
      {
        id: "magnetism-electricity-mcq-p6-q5",
        question:
          "A textbook shows domain diagrams for two steel bars. Bar X has all its tiny domain arrows pointing to the right, while Bar Y has its domain arrows pointing in random directions. Which conclusion is correct?",
        options: [
          "Bar X is demagnetised because parallel arrows cancel out, while Bar Y is strongly magnetised",
          "Bar X must be made of copper, while Bar Y must be made of pure iron",
          "Both bars have identical magnetic strength because both contain the same number of domains",
          "Bar X is magnetised because its domains are lined up, while Bar Y is unmagnetised because its random domains cancel out",
        ],
        answerIndex: 3,
        hint: "Decide whether aligned magnetic regions add their fields together or cancel each other out.",
        explanation:
          "When domains line up pointing the same way (Bar X), their tiny fields add together to make the steel a magnet; when they point randomly (Bar Y), they cancel out so the bar is unmagnetised. A common student trap is thinking an unmagnetised bar contains no domains at all, rather than randomly jumbled ones.",
        guideRef: "permanent-vs-temporary",
      },
      {
        id: "magnetism-electricity-mcq-p6-q6",
        question:
          "A student tries to magnetise a steel knitting needle by rubbing a bar magnet back and forth across it ten times instead of stroking repeatedly in one direction. Why does back-and-forth rubbing fail to magnetise the needle properly?",
        options: [
          "Reversing the stroke pulls domains back the opposite way instead of lining them all up in one direction",
          "Rubbing back and forth chemically turns the steel into non-magnetic aluminium",
          "Friction cools the steel down too much for the domains to rotate",
          "A permanent magnet can only ever magnetise pure iron and never steel",
        ],
        answerIndex: 0,
        hint: "Think about what happens to the tiny magnetic domains inside the steel each time you reverse the rubbing direction.",
        explanation:
          "Magnetising works by stroking repeatedly in the same direction (lifting the magnet between strokes) so all the domains line up one way; rubbing back and forth pushes domains one way and then pulls them back again. A common student trap is treating magnetising like polishing, forgetting that stroke direction controls domain alignment.",
        guideRef: "permanent-vs-temporary",
      },
      {
        id: "magnetism-electricity-mcq-p6-q7",
        question:
          "A vehicle uses a small dashboard switch carrying a tiny current to turn on a heavy starter motor that requires a very large current. Which electromagnet-based device links the two circuits safely?",
        options: [
          "A permanent ceramic bar magnet glued behind the dashboard",
          "A relay, where a small current in a coil pulls a switch closed in the high-current circuit",
          "A voltmeter connected in series with the heavy starter motor",
          "A thick plastic insulator wrapped around the vehicle's battery",
        ],
        answerIndex: 1,
        hint: "Recall the electromagnet use defined as a switch operated by a small current.",
        explanation:
          "A relay uses a small current in an electromagnet coil to move a switch closed in a separate circuit carrying a much larger current, keeping the driver's switch safe. Students often confuse a relay with a fixed resistor or think a permanent magnet can switch a circuit on and off on demand.",
        guideRef: "electromagnets",
      },
      {
        id: "magnetism-electricity-mcq-p6-q8",
        question:
          "Priya builds a single-loop circuit with a fresh cell, connecting leads, a working lamp and a closed switch, yet the lamp stays completely dark. She discovers one crocodile clip is gripping the plastic sleeve of a lead rather than the bare copper wire inside. Why does no current flow?",
        options: [
          "Copper is an insulator that blocks electric charge whenever a clip touches it",
          "A single cell cannot push charge unless at least two lamps are connected",
          "Plastic is an insulator, so clipping onto it breaks the conducting loop and stops current everywhere",
          "Current flows from the cell to the lamp and gets used up before reaching the clip",
        ],
        answerIndex: 2,
        hint: "Compare how copper and plastic treat electric charge, and remember what any break in a loop does to current.",
        explanation:
          "Plastic is an insulator that blocks charge flow, so gripping the plastic coating creates a break in the conducting loop and stops current everywhere instantly. A common misconception is believing current still flows through the wires up to the break, or thinking electricity can pass easily through plastic.",
        guideRef: "current-and-circuits",
      },
      {
        id: "magnetism-electricity-mcq-p6-q9",
        question:
          "A camping torch holds three identical 1.5 V power units stacked end-to-end inside its handle to push charge around the bulb circuit. Which scientific description is accurate?",
        options: [
          "Each unit is a cell, and the three joined together form a battery that acts as the circuit's energy source",
          "Each unit is a battery, and three joined together form a single cell that consumes current",
          "Each unit is a fixed resistor that limits the current so the bulb lasts longer",
          "Each unit creates fresh copper particles that flow down the wire to light the bulb",
        ],
        answerIndex: 0,
        hint: "Check the exact scientific distinction between a 'cell' and a 'battery' in physics.",
        explanation:
          "In physics, a single unit is a cell, and several cells joined together form a battery, which acts like a pump providing the energy to push charge around the complete loop. An everyday misconception is calling one single unit a 'battery' and mixing up the two terms.",
        guideRef: "current-and-circuits",
      },
      {
        id: "magnetism-electricity-mcq-p6-q10",
        question:
          "A neatly drawn circuit diagram includes two symbols: a solid black dot where three straight wire lines meet, and a small half-circle (dome) shape inside one branch. What do these two symbols represent?",
        options: [
          "An open switch and a lamp",
          "A fuse and a motor",
          "A cell and an ammeter",
          "A wire junction and a buzzer",
        ],
        answerIndex: 3,
        hint: "Check the standard circuit symbols for joined wires and for a component that makes sound.",
        explanation:
          "A solid dot marks a junction where wires join together, and a small half-circle (dome) shape is the standard circuit symbol for a buzzer. Students often overlook what the solid junction dot means or confuse the buzzer's dome shape with a lamp or motor circle.",
        guideRef: "circuit-symbols-diagrams",
      },
      {
        id: "magnetism-electricity-mcq-p6-q11",
        question:
          "A model house has a bedroom lamp and a kitchen lamp wired in parallel across one battery. Where should an electrician place a switch so that it switches ONLY the kitchen lamp off while the bedroom lamp stays lit?",
        options: [
          "Directly beside the battery on the main wire before the branches split",
          "On the shared return wire carrying current from both rooms back to the battery",
          "On the separate parallel branch that contains only the kitchen lamp",
          "Connected across the two terminals of the kitchen lamp in parallel with it",
        ],
        answerIndex: 2,
        hint: "Look for the wire that carries current exclusively for the kitchen lamp rather than both lamps together.",
        explanation:
          "Putting a switch on the kitchen lamp's own branch breaks only that loop, letting the bedroom branch stay complete and lit. A common student trap is placing the switch next to the battery in the main wire, which switches off both rooms together.",
        guideRef: "series-and-parallel",
      },
      {
        id: "magnetism-electricity-mcq-p6-q12",
        question:
          "A sealed circuit box has two identical bulbs visible on top. When a student unscrews bulb 1, bulb 2 goes dark immediately; with both screwed in, they shine noticeably dimmer than one bulb alone on the same cell. How are the two bulbs connected inside?",
        options: [
          "In parallel on two independent branches",
          "In series on one single loop",
          "With bulb 1 on a conductor and bulb 2 on an insulator",
          "In parallel with a voltmeter wired in series in each branch",
        ],
        answerIndex: 1,
        hint: "Match BOTH clues — dimmer together, and removing one stops the other — to series or parallel wiring.",
        explanation:
          "In a series circuit, both bulbs share one loop so unscrewing one breaks the circuit for the other, and sharing the cell's push makes both bulbs dimmer. Students often confuse this behaviour with parallel circuits, where each bulb keeps full brightness and stays on if the other breaks.",
        guideRef: "series-and-parallel",
      },
      {
        id: "magnetism-electricity-mcq-p6-q13",
        question:
          "When a dry cloth is rubbed firmly against an insulating acrylic rod, electrons transfer from the acrylic rod onto the cloth. What charges do they end up with, and what happens when they are held close together?",
        options: [
          "Both become negatively charged and repel each other",
          "The rod becomes negative and the cloth becomes positive, so they repel",
          "The rod stays neutral and the cloth becomes positive, so no force acts",
          "The rod becomes positive and the cloth becomes negative, so they attract each other",
        ],
        answerIndex: 3,
        hint: "Track which object LOST negative electrons and which GAINED them, then apply the like/unlike charge rule.",
        explanation:
          "Because electrons are negatively charged, losing them leaves the acrylic rod positively charged while gaining them makes the cloth negatively charged; unlike charges then attract. A frequent trap is thinking the object that loses electrons becomes negative, or saying unlike charges repel.",
        guideRef: "ammeters-voltmeters-static",
      },
      {
        id: "magnetism-electricity-mcq-p6-q14",
        question:
          "A lighting technician adjusts a variable resistor (rheostat) connected in series with a stage lamp so that the lamp becomes dimmer. How did the resistance and current change?",
        options: [
          "The resistance increased, which made the current smaller",
          "The resistance decreased, which made the current smaller",
          "The resistance increased, which made the current larger",
          "The resistance stayed constant while the cell stopped providing voltage",
        ],
        answerIndex: 0,
        hint: "Recall how changing resistance affects current for the same power supply: more resistance makes charge harder to push through.",
        explanation:
          "Turning up a variable resistor increases resistance, which reduces the current and dims the lamp — the idea behind a simple dimmer switch. A common student trap is assuming higher resistance produces a larger current, or forgetting that dimming a bulb means lowering the current.",
        guideRef: "resistance",
      },
      {
        id: "magnetism-electricity-mcq-p6-q15",
        question:
          "An electronics kit includes a fixed 220 Ω resistor to wire in series with a delicate LED. What unit does the symbol Ω represent, and why is the fixed resistor needed?",
        options: [
          "Volts — to multiply the cell's voltage so the LED shines brighter",
          "Amps — to measure the size of the current reaching the LED",
          "Ohms — to add a fixed resistance that limits the current and protects the LED",
          "Joules — to store extra energy inside the circuit when the switch opens",
        ],
        answerIndex: 2,
        hint: "Recognise the Greek letter omega (Ω) as the unit of resistance, and recall how fixed resistors protect components.",
        explanation:
          "Resistance is measured in ohms (Ω), and a fixed resistor adds a known resistance to limit the current and protect delicate components from too much current. Students frequently confuse ohms (Ω) with volts (V) or amps (A), or think resistors boost current instead of limiting it.",
        guideRef: "resistance",
      },
      {
        id: "magnetism-electricity-mcq-p6-q16",
        question:
          "Inside a metal wire carrying current from a cell, which particles actually move along the wire, and which terminal of the cell pushes them away?",
        options: [
          "Positively charged protons pushed away from the positive (+) terminal",
          "Negatively charged electrons pushed away from the negative (−) terminal",
          "Negatively charged electrons pushed away from the positive (+) terminal",
          "Neutral metal atoms pushed away from both terminals equally",
        ],
        answerIndex: 1,
        hint: "Identify the charge carried by electrons and apply 'like charges repel' at the cell terminals.",
        explanation:
          "In a metal wire, negatively charged electrons are the particles that really move; like charges repel, so they are pushed away from the negative (−) terminal and travel towards the positive (+) terminal. A common misconception is thinking positive charges move in metal wires because conventional current arrows point from + to −.",
        guideRef: "conventional-current",
      },
      {
        id: "magnetism-electricity-mcq-p6-q17",
        question:
          "A 9 V battery is connected to a parallel circuit with three separate branches: branch 1 holds a bright lamp, branch 2 holds a dim lamp and branch 3 holds a buzzer. What is the voltage across each of the three branches?",
        options: [
          "9 V across every branch, because each parallel branch gets the full battery voltage",
          "3 V across every branch, because 9 V must be divided equally among three branches",
          "9 V across branch 1, and 0 V across branches 2 and 3",
          "27 V across each branch, because parallel branches multiply the battery voltage",
        ],
        answerIndex: 0,
        hint: "Remember the rule: series shares voltage, while parallel keeps voltage the same across every branch.",
        explanation:
          "In a parallel circuit every branch connects across the battery and gets the full 9 V — it is the current, not the voltage, that splits between branches. A classic student trap is dividing 9 V by 3 to get 3 V, wrongly applying the series voltage-sharing rule to a parallel circuit.",
        guideRef: "series-parallel-rules",
      },
      {
        id: "magnetism-electricity-mcq-p6-q18",
        question:
          "Two identical lamps are wired across a 6 V battery first in series, and then rewired in parallel across the same 6 V battery. What voltage does EACH lamp receive in series compared with in parallel?",
        options: [
          "6 V in series and 3 V in parallel",
          "6 V in series and 6 V in parallel",
          "3 V in series and 3 V in parallel",
          "3 V in series and 6 V in parallel",
        ],
        answerIndex: 3,
        hint: "Share the 6 V equally between the two identical lamps in series, and give each branch the full 6 V in parallel.",
        explanation:
          "In series the 6 V battery voltage is shared equally between the two identical lamps (3 V each), whereas in parallel each branch gets the full 6 V, which is why parallel lamps glow brighter. A common exam error is swapping the two rules and thinking parallel wiring halves the voltage.",
        guideRef: "series-parallel-rules",
      },
      {
        id: "magnetism-electricity-mcq-p6-q19",
        question:
          "Before pumping fuel into an aircraft, ground staff clip a metal earthing cable from the fuel tanker to the ground. Why is earthing the tanker vital for safety?",
        options: [
          "It adds extra positive charge to the fuel so the pump works faster",
          "It insulates the tanker so static charge stays safely trapped on its metal body",
          "It gives built-up electrons a conducting path to flow safely to or from the ground, preventing a spark",
          "It demagnetises the tanker's tyres so iron scraps do not stick to them",
        ],
        answerIndex: 2,
        hint: "Think about how flowing fuel creates static charge and how connecting a conductor to the ground neutralises it.",
        explanation:
          "Flowing fuel can charge a tanker by friction and a static spark could ignite the fuel; earthing with a conductor lets extra electrons flow safely away (or be topped up from the ground) so the tanker stays neutral. A common misconception is confusing earthing with insulating, when earthing specifically uses a conductor to remove charge.",
        guideRef: "static-electricity",
      },
      {
        id: "magnetism-electricity-mcq-p6-q20",
        question:
          "Which everyday example is a USEFUL application of static electricity rather than an unwanted hazard?",
        options: [
          "A lightning bolt discharging between charged storm clouds and the ground",
          "A charged drum inside a photocopier or laser printer attracting toner powder onto paper",
          "A sharp electric shock jumping to a metal door handle after walking across a carpet",
          "A static spark igniting fuel vapour while refuelling a tanker",
        ],
        answerIndex: 1,
        hint: "Separate dangerous or annoying static discharges from an office machine that puts electrostatic attraction to work.",
        explanation:
          "Photocopiers and laser printers use charged drums to attract fine toner powder onto the page, making static electricity useful, whereas lightning, door-handle shocks and refuelling sparks are hazards or nuisances. Students often assume static electricity is only dangerous and overlook useful devices like photocopiers.",
        guideRef: "static-electricity",
      },
    ],
  },
];
