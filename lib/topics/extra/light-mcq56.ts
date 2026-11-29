import type { MCQ, Paper } from "../../types";

export const lightExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "light-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "light-mcq-p5-q1",
        question:
          "The Sun is about 150,000,000 km away from Earth, and light travels through space at about 300,000 km/s. Roughly how long does sunlight take to reach Earth?",
        options: [
          "About 5 seconds",
          "About 50 seconds",
          "About 500 seconds",
          "About 5,000 seconds",
        ],
        answerIndex: 2,
        hint: "Use time = distance ÷ speed, and cancel five zeros from both numbers carefully.",
        explanation:
          "Time = 150,000,000 km ÷ 300,000 km/s = 1,500 ÷ 3 = 500 seconds (just over 8 minutes). A common student trap is dropping or adding a zero when dividing big numbers, giving 50 seconds or 5,000 seconds, or assuming light crosses space instantaneously.",
        guideRef: "how-light-travels",
      },
      {
        id: "light-mcq-p5-q2",
        question:
          "In a completely sealed, pitch-black bedroom with every light switched off, Mia opens her eyes wide and stares straight at a bright white poster. What will she see, and why?",
        options: [
          "Nothing at all, because no light is reflecting off the poster into her eyes",
          "A faint white glow, because white posters produce a small amount of their own light",
          "A clear outline of the poster, because her eyes send out rays to detect nearby objects",
          "A dark grey shape, because white surfaces store daylight and emit it slowly",
        ],
        answerIndex: 0,
        hint: "Ask whether a poster is luminous and which direction light must travel for you to see it.",
        explanation:
          "A white poster is non-luminous — it makes no light of its own, so in total darkness no light reflects off it into Mia's eyes and she sees nothing. A classic misconception is thinking our eyes send out light rays to scan objects, or that white surfaces glow on their own.",
        guideRef: "how-light-travels",
      },
      {
        id: "light-mcq-p5-q3",
        question:
          "A small torch shines on an opaque cardboard star, casting a sharp shadow on a fixed wall. If you move the star closer to the wall (further from the torch), how does the shadow change?",
        options: [
          "It becomes larger and flips upside down",
          "It disappears because straight rays curve around the star",
          "It stays the same size because the cardboard star has not changed",
          "It becomes smaller while keeping roughly the same star shape",
        ],
        answerIndex: 3,
        hint: "Moving an object closer to the source makes a bigger shadow, so consider the opposite movement.",
        explanation:
          "Moving the star further from the torch and closer to the wall makes it block a narrower part of the spreading beam, so the shadow becomes smaller while keeping the star's shape. Students often reverse the distance rule or assume shadow size stays fixed because the object's size has not changed.",
        guideRef: "transparent-shadows",
      },
      {
        id: "light-mcq-p5-q4",
        question:
          "A narrow ray strikes a flat mirror so that the angle between the incident ray and the mirror surface is 28°. What is the total angle between the incident ray and the reflected ray?",
        options: ["56°", "124°", "62°", "28°"],
        answerIndex: 1,
        hint: "First find the angle of incidence from the normal (90° − 28°), then add i and r.",
        explanation:
          "The normal is at 90° to the mirror surface, so the angle of incidence is i = 90° − 28° = 62°. By the law of reflection, r = 62° as well, giving a total angle between incident and reflected rays of 62° + 62° = 124°. The classic exam trap is measuring from the surface and doubling 28° to get 56°, or stopping after finding 62°.",
        guideRef: "reflection",
      },
      {
        id: "light-mcq-p5-q5",
        question:
          "A parallel beam of light strikes a flat, smooth sheet of kitchen foil and then strikes a crumpled sheet of the exact same foil. Which statement correctly compares the two reflections?",
        options: [
          "Both obey i = r at every tiny point, but only the flat foil keeps parallel rays parallel",
          "Only the flat foil obeys i = r, because the bumps on crumpled foil break the law of reflection",
          "The crumpled foil absorbs all the rays, whereas the flat foil reflects all of them",
          "Both sheets scatter light equally in all directions because foil is an opaque metal",
        ],
        answerIndex: 0,
        hint: "Think about which direction the normal points at different bumps on a rough surface.",
        explanation:
          "Every tiny patch on both sheets obeys the law of reflection (i = r), but on crumpled foil the bumps face different ways so the normals tilt differently and rays scatter (diffuse reflection), whereas flat foil gives regular reflection. A common student trap is thinking diffuse reflection breaks the law of reflection.",
        guideRef: "reflection",
      },
      {
        id: "light-mcq-p5-q6",
        question:
          "Leo stands 1.8 m in front of a large flat mirror and then steps 0.5 m backwards, away from the mirror. What is the new total distance between Leo and his virtual image?",
        options: ["2.3 m", "2.6 m", "4.6 m", "3.6 m"],
        answerIndex: 2,
        hint: "Find Leo's new distance to the mirror first; his image sits the exact same distance behind it.",
        explanation:
          "After stepping 0.5 m back, Leo is 1.8 + 0.5 = 2.3 m in front of the mirror, so his image is 2.3 m behind it — making the total distance from Leo to his image 2.3 + 2.3 = 4.6 m. A frequent trap is giving only the image's distance behind the mirror (2.3 m) instead of the full distance between object and image.",
        guideRef: "mirror-images",
      },
      {
        id: "light-mcq-p5-q7",
        question:
          "A ray of light travelling underwater reaches the flat surface and passes out into air at an angle of incidence of 30°. How do its speed and angle of refraction in air compare?",
        options: [
          "It slows down, and the angle of refraction is less than 30°",
          "It speeds up, and the angle of refraction is greater than 30°",
          "It speeds up, and the angle of refraction is less than 30°",
          "Its speed stays unchanged, and the angle of refraction equals 30°",
        ],
        answerIndex: 1,
        hint: "Air is less dense than water — recall the rule 'FastAway'.",
        explanation:
          "Moving from denser water into less dense air, light speeds up and bends away from the normal, so the angle of refraction in air is larger than 30°. A common exam mistake is assuming light always bends towards the normal regardless of which way it crosses the boundary.",
        guideRef: "refraction",
      },
      {
        id: "light-mcq-p5-q8",
        question:
          "A narrow torch beam enters a tank of water at 90° to the flat water surface. What happens to the beam as it crosses from air into the water?",
        options: [
          "It bends sharply towards the normal while keeping the same speed",
          "It bends sharply away from the normal while slowing down",
          "It keeps both the same speed and the same straight-line direction",
          "It keeps the same straight-line direction but slows down inside the water",
        ],
        answerIndex: 3,
        hint: "A ray at 90° to the surface is travelling right along the normal (angle of incidence = 0°).",
        explanation:
          "Hitting the surface at 90° means the ray travels along the normal (i = 0°), so it does not bend — yet it still slows down when entering denser water. Students often fall into two traps here: thinking 90° to the surface means i = 90°, or assuming no bending means no change in speed.",
        guideRef: "refraction",
      },
      {
        id: "light-mcq-p5-q9",
        question:
          "A laser ray enters a rectangular glass block from air at an angle of incidence of 40° and exits through the opposite parallel face back into air. What angle does the emerging ray make with the normal?",
        options: [
          "40°, because the bends at the two parallel faces are equal and opposite",
          "Less than 40°, because glass permanently slows the ray even after it exits",
          "Greater than 40°, because the ray bends away from the normal at both faces",
          "0°, because passing through glass lines the ray up along the normal",
        ],
        answerIndex: 0,
        hint: "Compare the direction of the emerging ray with the direction of the incoming ray.",
        explanation:
          "Because the opposite sides of a rectangular glass block are parallel, the ray bends towards the normal on entering and away from the normal by the exact same amount on leaving, emerging parallel to the incoming ray at 40°. A common trap is thinking the ray stays bent at a smaller angle after leaving the glass.",
        guideRef: "rectangular-block",
      },
      {
        id: "light-mcq-p5-q10",
        question:
          "When you view printed words at an angle through a thick rectangular glass block, the text looks shifted slightly sideways without tilting. What is this sideways shift of the emerging ray called?",
        options: [
          "Total internal reflection",
          "Spectral dispersion",
          "Lateral displacement",
          "Diffuse scattering",
        ],
        answerIndex: 2,
        hint: "The ray emerges parallel to its original line, just offset to one side.",
        explanation:
          "A rectangular glass block shifts the line of an oblique ray sideways while keeping it parallel to the incoming ray — a shift called lateral displacement. Students sometimes confuse this sideways offset with dispersion (splitting into colours) or diffuse scattering (rough-surface reflection).",
        guideRef: "rectangular-block",
      },
      {
        id: "light-mcq-p5-q11",
        question:
          "A student splits white sunlight into a spectrum using a glass prism, then places a second identical prism upside-down directly in the path of the colours. What comes out of the second prism, and what does this show?",
        options: [
          "Only violet light emerges, showing red light is absorbed by glass",
          "A wider double rainbow emerges, showing prisms create brand-new colours",
          "No light emerges at all, showing two prisms cancel light energy out",
          "White light re-forms, showing the first prism only separated colours already inside white light",
        ],
        answerIndex: 3,
        hint: "An upside-down identical prism reverses the refractions of the first prism.",
        explanation:
          "The inverted second prism refracts each colour back together to remake white light, proving the first prism did not add or create colour — it only separated colours already mixed in white light. A common misconception is believing a prism dyes or adds rainbow colours to light.",
        guideRef: "dispersion-spectrum",
      },
      {
        id: "light-mcq-p5-q12",
        question:
          "On a dark stage, a dancer wears a red tunic with a white star on the front and blue trousers. If only a pure green spotlight illuminates the dancer, how do the tunic, star and trousers appear?",
        options: [
          "Black tunic, white star, black trousers",
          "Black tunic, green star, black trousers",
          "Red tunic, green star, blue trousers",
          "Green tunic, green star, green trousers",
        ],
        answerIndex: 1,
        hint: "Check which parts can reflect green light and which parts absorb it.",
        explanation:
          "Both the red tunic and blue trousers absorb green light and have none of their own colour to reflect, so they appear black; the white star reflects all colours, so it reflects the green light and looks green. A classic student trap is assuming a white object still appears white under coloured light.",
        guideRef: "colour",
      },
      {
        id: "light-mcq-p5-q13",
        question:
          "A stage technician tries to make yellow light by shining a single white spotlight beam through a pure green filter and then immediately through a pure red filter. What reaches the white screen beyond both filters, and why?",
        options: [
          "Bright yellow light, because red and green always combine to form yellow",
          "Bright white light, because two coloured filters cancel each other out",
          "Almost no light, because the green filter transmits only green light and the red filter absorbs it",
          "Pure blue light, because red and green filters remove themselves from white light",
        ],
        answerIndex: 2,
        hint: "Trace what passes through the green filter first, then decide whether the red filter will transmit it.",
        explanation:
          "The green filter transmits only green light and absorbs all other colours; the red filter after it transmits only red and absorbs that green, leaving almost no light (darkness). Students commonly confuse stacking filters in one beam (subtractive absorption) with overlapping separate red and green beams (additive mixing to yellow).",
        guideRef: "colour",
      },
      {
        id: "light-mcq-p5-q14",
        question:
          "In a darkened studio, a lighting designer overlaps a beam of pure green light and a beam of pure blue light on a white backdrop. Which secondary colour of light appears where the beams overlap?",
        options: ["Cyan", "Magenta", "Yellow", "Black"],
        answerIndex: 0,
        hint: "Think of the greenish-blue secondary colour made from green and blue lights.",
        explanation:
          "Green light and blue light add together to produce cyan, a greenish-blue secondary colour. Students often mix up the three secondary colours — confusing cyan (green + blue) with magenta (red + blue) or yellow (red + green) — or assume overlapping beams darken like paint.",
        guideRef: "secondary-colours",
      },
      {
        id: "light-mcq-p5-q15",
        question:
          "A tablet displays a bright magenta icon. If you look closely at that glowing magenta patch with a powerful magnifier, which tiny coloured light dots are switched on?",
        options: [
          "Only tiny magenta light dots glowing at full brightness",
          "Tiny green and blue light dots glowing together",
          "Tiny red and green light dots glowing together",
          "Tiny red and blue light dots glowing together",
        ],
        answerIndex: 3,
        hint: "Screens only have red, green and blue dots — which pair adds to make magenta?",
        explanation:
          "Screens have no magenta, yellow or cyan lights — they only contain tiny red, green and blue dots, and red + blue light adds to produce magenta. A common trap is thinking screens have separate magenta LEDs or confusing the red + blue mix with red + green (yellow).",
        guideRef: "secondary-colours",
      },
      {
        id: "light-mcq-p5-q16",
        question:
          "Light reflected from a textbook enters a student's eye to form an image. In which order does the light pass through these structures?",
        options: [
          "Pupil → cornea → retina → lens",
          "Cornea → pupil → lens → retina",
          "Cornea → lens → pupil → retina",
          "Retina → lens → pupil → cornea",
        ],
        answerIndex: 1,
        hint: "Start at the clear curved layer at the very front of the eye and end at the light-sensitive back layer.",
        explanation:
          "Incoming light first refracts at the clear cornea at the front, passes through the pupil opening, is fine-tuned by the lens behind the iris, and finally focuses on the retina at the back. Students often swap the order of the pupil and lens, or reverse the entire path from retina outwards.",
        guideRef: "the-eye",
      },
      {
        id: "light-mcq-p5-q17",
        question:
          "When you read small print held close to your face, your eye adjusts by accommodation. What happens to the ciliary muscles, suspensory ligaments and lens?",
        options: [
          "Ciliary muscles contract, suspensory ligaments slacken, and the lens becomes fatter",
          "Ciliary muscles relax, suspensory ligaments pull tight, and the lens becomes fatter",
          "Ciliary muscles contract, suspensory ligaments pull tight, and the lens becomes thinner",
          "Ciliary muscles relax, suspensory ligaments slacken, and the lens becomes thinner",
        ],
        answerIndex: 0,
        hint: "Near objects need stronger bending from a thicker lens, and the ciliary muscle forms a ring around it.",
        explanation:
          "To focus on near objects, the ring of ciliary muscles contracts, which slackens the suspensory ligaments and allows the lens to bulge fatter and bend light more strongly. A notorious exam trap is thinking contracting muscles pull the suspensory ligaments tight — contracting the ring actually releases tension on the ligaments.",
        guideRef: "eye-focusing-detail",
      },
      {
        id: "light-mcq-p5-q18",
        question:
          "Every human eye has a small blind spot where incoming light cannot be detected. What causes this blind spot?",
        options: [
          "The iris covers a tiny circle directly in front of the retina",
          "The tough white sclera blocks light from reaching the centre of the retina",
          "The lens cannot bend rays that travel through the middle of the pupil",
          "There are no light-sensitive cells where the optic nerve leaves the retina",
        ],
        answerIndex: 3,
        hint: "Think about the place on the retina where signals exit towards the brain.",
        explanation:
          "The blind spot is the small patch on the retina where the optic nerve leaves the eyeball, because that exit point contains no light-sensitive cells. Students often wrongly blame the pupil, iris or sclera for blocking part of the image.",
        guideRef: "eye-focusing-detail",
      },
      {
        id: "light-mcq-p5-q19",
        question:
          "A light ray inside a glass block strikes the flat glass–air boundary at an angle of incidence of 48°. Given that the critical angle of glass is 42°, what happens to the ray?",
        options: [
          "It refracts out into the air at an angle of 48° to the normal",
          "It totally internally reflects back into the glass at an angle of reflection of 48°",
          "It travels right along the glass–air boundary surface at 90° to the normal",
          "It escapes into the air, bending towards the normal at less than 42°",
        ],
        answerIndex: 1,
        hint: "Compare 48° with the 42° critical angle, and remember the ray is inside the denser glass.",
        explanation:
          "Because the light is in denser glass heading towards air and 48° is greater than the 42° critical angle, none escapes — total internal reflection occurs, obeying i = r so it reflects back at 48°. A common trap is confusing angles above the critical angle with the critical angle itself (where light skims along the boundary).",
        guideRef: "total-internal-reflection",
      },
      {
        id: "light-mcq-p5-q20",
        question:
          "Which pair of conditions must BOTH be met for total internal reflection to happen at a boundary between two transparent materials?",
        options: [
          "Light moves from less dense to denser material, and i is less than the critical angle",
          "Light moves from less dense to denser material, and i is greater than the critical angle",
          "Light moves from denser to less dense material, and i is greater than the critical angle",
          "Light moves from denser to less dense material, and i equals 0°",
        ],
        answerIndex: 2,
        hint: "Light must be trying to bend away from the normal, and the angle must exceed a threshold.",
        explanation:
          "Total internal reflection only occurs when light travels in a denser medium heading towards a less dense one (so it would bend away from the normal) AND the angle of incidence exceeds the critical angle. Students often forget the denser-to-less-dense requirement and assume TIR can occur going from air into glass.",
        guideRef: "total-internal-reflection",
      },
    ],
  },
  {
    id: "light-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "light-mcq-p6-q1",
        question:
          "On a night hike, four bright-looking things catch Sam's eye: a campfire flame, a shining full Moon, a glowing torch bulb, and a shiny silver water bottle reflecting torchlight. Which pair are BOTH non-luminous?",
        options: [
          "The campfire flame and the glowing torch bulb",
          "The shining full Moon and the shiny silver water bottle",
          "The glowing torch bulb and the shining full Moon",
          "The shiny silver water bottle and the campfire flame",
        ],
        answerIndex: 1,
        hint: "Ask which two objects only look bright because they bounce light from another source.",
        explanation:
          "Neither the Moon nor the silver water bottle makes its own light — the Moon reflects sunlight and the bottle reflects torchlight, so both are non-luminous. A very common exam mistake is classifying the Moon (or any bright, shiny surface) as luminous just because it appears bright.",
        guideRef: "how-light-travels",
      },
      {
        id: "light-mcq-p6-q2",
        question:
          "On a sunny day, Maya notices her shadow on the playground is very short at midday but stretches far across the ground near sunset. Why does her shadow grow so much longer near sunset?",
        options: [
          "Sunlight slows down in cool evening air and curves behind her body",
          "The Sun shrinks near the horizon and turns into a narrow point source",
          "Her body becomes more opaque as the afternoon goes on",
          "Straight-line rays from the lower Sun hit her at a shallower angle",
        ],
        answerIndex: 3,
        hint: "Picture straight rays coming from overhead at midday versus from low near the horizon at sunset.",
        explanation:
          "Light travels in straight lines, so when the Sun is low near sunset its rays arrive at a shallow angle and the blocked region stretches far across the ground. Students sometimes wrongly think light curves in evening air or that the person's opacity changes.",
        guideRef: "transparent-shadows",
      },
      {
        id: "light-mcq-p6-q3",
        question:
          "A long, wide fluorescent ceiling lamp casts the shadow of a solid wooden ruler onto a desk below. What kind of shadow does this extended light source produce?",
        options: [
          "A fully dark central umbra bordered by a partly-lit, fuzzy penumbra",
          "A single crisp, razor-sharp dark outline with no fuzzy border",
          "A brightly lit white centre surrounded by a completely black fringe",
          "No shadow at all, because light from a wide lamp bends around wood",
        ],
        answerIndex: 0,
        hint: "Light arrives from many points along the wide tube, so some parts of the edge are only partly blocked.",
        explanation:
          "An extended source sends rays from many positions, creating a fully dark middle (umbra) where all rays are blocked and a fuzzy, partly-lit outer fringe (penumbra) where only some rays are blocked. A common trap is assuming every opaque object makes a sharp-edged shadow (which only happens with a small point source).",
        guideRef: "transparent-shadows",
      },
      {
        id: "light-mcq-p6-q4",
        question:
          "A horizontal ray enters the top of a periscope and hits a flat mirror tilted at 45° so the angle of incidence is 45°. Through what total angle does that mirror turn the ray?",
        options: [
          "0°, because the ray continues straight through the mirror",
          "45°, because the ray turns by the same value as the angle of incidence",
          "90°, sending the horizontal ray straight down the vertical tube",
          "180°, bouncing the ray directly back along its incoming path",
        ],
        answerIndex: 2,
        hint: "Add the angle of incidence and the angle of reflection to find the angle between the two rays.",
        explanation:
          "With i = 45°, the law of reflection gives r = 45°, so the angle between the horizontal incoming ray and the reflected ray is 45° + 45° = 90°, turning it straight down the periscope. Students often fall for the trap of answering 45° by confusing r with the total turn between incident and reflected rays.",
        guideRef: "reflection",
      },
      {
        id: "light-mcq-p6-q5",
        question:
          "A student stands facing a plane mirror wearing a watch on their left wrist and a cap on top of their head. Where do the watch and cap appear on the mirror image?",
        options: [
          "Watch on the image's left wrist, cap flipped to the bottom of the image",
          "Watch on the image's right wrist, cap still on top of the image's head",
          "Watch on the image's right wrist, cap flipped upside down below the image",
          "Watch on the image's left wrist, cap still on top of the image's head",
        ],
        answerIndex: 1,
        hint: "Plane mirrors cause lateral inversion (left–right swap), while staying upright.",
        explanation:
          "A plane mirror produces an upright, laterally inverted image: left and right appear swapped (so the watch appears on the image's right wrist), while up and down are unchanged (the cap stays on top). A common misconception is thinking a mirror reverses up and down as well as left and right.",
        guideRef: "mirror-images",
      },
      {
        id: "light-mcq-p6-q6",
        question:
          "Zara places a lit candle 12 cm in front of a plane mirror and holds a white card 12 cm behind the mirror to catch the image. Why does no image appear on the card?",
        options: [
          "The image is virtual, so no real light rays actually travel behind the mirror to hit the card",
          "The card is in the wrong place, because the mirror forms the image 24 cm behind the glass",
          "Luminous objects like flames cannot form images in flat plane mirrors",
          "The plane mirror absorbs all the candle's light rather than reflecting it",
        ],
        answerIndex: 0,
        hint: "Consider what 'virtual image' means about where light rays truly go.",
        explanation:
          "A plane-mirror image is virtual: light reflects off the front of the mirror and only appears to come from 12 cm behind it, so no rays physically pass behind the mirror to illuminate a screen. A frequent exam mistake is describing a plane-mirror image as real and projectable.",
        guideRef: "mirror-images",
      },
      {
        id: "light-mcq-p6-q7",
        question:
          "A heron looks down from the riverbank at a fish swimming near the bottom of a clear stream. Because light from the fish refracts at the water–air surface, where does the fish appear to be?",
        options: [
          "Deeper than it really is, because light bends towards the normal leaving water",
          "At its exact true depth, because clear water is transparent and does not refract light",
          "Deeper than it really is, because light slows down when it enters air",
          "Shallower than it really is, because light bends away from the normal leaving water",
        ],
        answerIndex: 3,
        hint: "Trace rays leaving the denser water into less dense air — which way do they bend?",
        explanation:
          "Light from the fish speeds up as it leaves denser water into air and bends away from the normal; the heron's eye traces those bent rays straight back, making the fish appear raised and shallower than its true depth. A common trap is reversing the rule and thinking rays bend towards the normal when exiting water.",
        guideRef: "refraction",
      },
      {
        id: "light-mcq-p6-q8",
        question:
          "A ray of light passes at an angle from air through a flat-sided rectangular glass block and emerges back into air on the far side. How does the ray bend at the entry face and then at the exit face?",
        options: [
          "Away from the normal entering; away from the normal leaving",
          "Towards the normal entering; towards the normal leaving",
          "Towards the normal entering; away from the normal leaving",
          "Away from the normal entering; towards the normal leaving",
        ],
        answerIndex: 2,
        hint: "Check whether light slows down or speeds up at each boundary.",
        explanation:
          "Entering denser glass from air, light slows down and bends towards the normal; leaving glass back into air, it speeds up and bends away from the normal. Students often lose marks by stating the ray bends in the same direction at both faces.",
        guideRef: "rectangular-block",
      },
      {
        id: "light-mcq-p6-q9",
        question:
          "Why does a light ray leaving a rectangular glass block travel parallel to its original incoming path, whereas a ray leaving a triangular glass prism changes direction overall?",
        options: [
          "A rectangular block only refracts light at one face, while a prism refracts it twice",
          "A rectangular block has parallel opposite faces so the two bends cancel, while a prism's faces are angled",
          "Light keeps the same speed inside a rectangular block, whereas it slows inside a prism",
          "A rectangular block reflects the ray internally, while a prism transmits it without bending",
        ],
        answerIndex: 1,
        hint: "Compare the geometry of the two faces where the ray enters and leaves each glass shape.",
        explanation:
          "In a rectangular block, the entry and exit faces are parallel, so the inward bend on entering and outward bend on leaving are equal and opposite, leaving the ray parallel (just displaced sideways); a prism's non-parallel faces bend the ray further in the same overall direction. A common trap is assuming a rectangular block causes no refraction because the final direction matches the original.",
        guideRef: "rectangular-block",
      },
      {
        id: "light-mcq-p6-q10",
        question:
          "When white light disperses through a glass prism, why do red light and violet light appear at opposite ends of the spectrum?",
        options: [
          "Red slows down the most in glass and therefore refracts more than violet",
          "Both colours travel at the exact same speed in glass, but red bends more",
          "Violet speeds up inside glass and therefore refracts less than red",
          "Violet slows down more than red in glass and therefore refracts the most",
        ],
        answerIndex: 3,
        hint: "Remember the order from least bent to most bent: Red, Orange, Yellow, Green, Blue, Indigo, Violet.",
        explanation:
          "Inside glass, different colours travel at slightly different speeds: violet is slowed the most so it bends the most, while red is slowed the least so it bends the least. One of the top exam mistakes is getting the ends backwards and claiming red bends the most.",
        guideRef: "dispersion-spectrum",
      },
      {
        id: "light-mcq-p6-q11",
        question:
          "A student shines a beam of pure red laser light (not white light) through a triangular glass prism onto a white card. What appears on the card?",
        options: [
          "A single bent red spot, because a prism can only refract colours already present in the beam",
          "A complete seven-colour spectrum, because a glass prism turns any light into a rainbow",
          "A red, orange and yellow band, because prisms split each colour into nearby colours",
          "A bright white spot, because passing red light through glass removes its colour",
        ],
        answerIndex: 0,
        hint: "Does a prism create new colours, or only separate colours already mixed together?",
        explanation:
          "Pure red light contains only red, so the prism refracts it into a single deflected red spot without producing other colours. This tests the classic misconception that a prism adds or manufactures rainbow colours out of any light beam.",
        guideRef: "dispersion-spectrum",
      },
      {
        id: "light-mcq-p6-q12",
        question:
          "An artist mixes red, green and blue paints thoroughly on a palette, while a stage crew shines red, green and blue spotlights onto the same white backdrop. What colours result on the palette and the backdrop?",
        options: [
          "Bright white on the palette; dark muddy brown on the backdrop",
          "Bright white on both the palette and the backdrop",
          "Dark muddy brown on the palette; bright white on the backdrop",
          "Bright yellow on the palette; pale cyan on the backdrop",
        ],
        answerIndex: 2,
        hint: "Distinguish additive mixing (coloured lights) from subtractive mixing (paints/pigments).",
        explanation:
          "Paints work by subtracting (absorbing) light, so mixing red, green and blue pigments absorbs most colours and makes a dark muddy colour; coloured lights work by adding together, so red, green and blue beams combine to make white. Treating paint mixing and light mixing as identical is a very common student error.",
        guideRef: "colour",
      },
      {
        id: "light-mcq-p6-q13",
        question:
          "Three primary-coloured spotlights — red, green and blue — overlap on a white screen. What colour appears in the region where only the red and green beams overlap, and why?",
        options: [
          "Cyan, because green light absorbs red light when they meet",
          "Magenta, because red and green subtract to leave pinkish-purple",
          "White, because overlapping any two primary lights produces white",
          "Yellow, because red and green lights add together to make a secondary colour",
        ],
        answerIndex: 3,
        hint: "Recall the three additive pairs: red + green, green + blue, and red + blue.",
        explanation:
          "In additive light mixing, overlapping red and green light produces the secondary colour yellow (whereas all three primaries are needed for white). Students often confuse red + green light with paint mixing (expecting a muddy brown) or mix up yellow with cyan and magenta.",
        guideRef: "secondary-colours",
      },
      {
        id: "light-mcq-p6-q14",
        question:
          "A stadium LED screen creates bright white letters using only tiny red, green and blue dots. If every blue dot in one square panel stops working while the red and green dots stay on, what colour will that panel display?",
        options: ["Cyan", "Yellow", "Magenta", "Black"],
        answerIndex: 1,
        hint: "White uses red + green + blue; identify the secondary colour made by the two remaining lights.",
        explanation:
          "With blue switched off, only red and green light remain, and red + green light adds to make yellow. A tempting trap is choosing cyan or magenta — forgetting that both of those secondary colours require blue light — or assuming the whole panel turns black.",
        guideRef: "secondary-colours",
      },
      {
        id: "light-mcq-p6-q15",
        question:
          "Which statement accurately compares the jobs of the cornea and the lens inside the human eye?",
        options: [
          "The cornea does most of the refraction, while the lens changes shape to fine-tune focus",
          "The lens does most of the refraction, while the cornea changes shape to fine-tune focus",
          "The cornea controls the pupil size, while the lens sends electrical signals to the brain",
          "The lens protects the eyeball from impact, while the cornea forms a virtual image",
        ],
        answerIndex: 0,
        hint: "One curved layer at the front does the bulk of the bending; the flexible structure behind the pupil makes fine adjustments.",
        explanation:
          "The clear curved cornea at the front of the eye performs most of the refraction of incoming light, while the flexible lens changes shape to fine-tune focus for near or far objects. Students very frequently swap these two roles and credit the lens with doing most of the bending.",
        guideRef: "the-eye",
      },
      {
        id: "light-mcq-p6-q16",
        question:
          "How does the image formed directly on your retina compare with the image you see of yourself in a plane mirror?",
        options: [
          "The retinal image is virtual and upright, whereas the plane-mirror image is real and inverted",
          "Both images are virtual, because light cannot physically converge inside the eye",
          "The retinal image is real and inverted, whereas the plane-mirror image is virtual and upright",
          "Both images are upright, because the lens flips the image before it reaches the retina",
        ],
        answerIndex: 2,
        hint: "Check whether real rays actually hit each image surface, and remember what the brain flips.",
        explanation:
          "The cornea and lens converge real light rays onto the retina to form a real, inverted (upside-down) image that the brain interprets upright, whereas a plane mirror forms a virtual, upright image behind the glass. A major misconception is assuming the image on the retina is already upright because we see the world upright.",
        guideRef: "the-eye",
      },
      {
        id: "light-mcq-p6-q17",
        question:
          "After finishing a chapter of a book, Aisha looks up through a window at a faraway hilltop. How do the structures around her lens adjust to focus on the distant view?",
        options: [
          "Ciliary muscles contract, suspensory ligaments slacken, and the lens becomes fatter",
          "Ciliary muscles contract, suspensory ligaments pull tight, and the lens becomes fatter",
          "Ciliary muscles relax, suspensory ligaments slacken, and the lens becomes thinner",
          "Ciliary muscles relax, suspensory ligaments pull tight, and the lens becomes thinner",
        ],
        answerIndex: 3,
        hint: "Light from distant objects needs less bending, so the lens must be stretched flatter.",
        explanation:
          "For distant objects, the ciliary muscles relax, which pulls the suspensory ligaments tight and stretches the lens thinner and flatter so it bends light less strongly. Students commonly assume that relaxing the muscles makes the ligaments go slack, when relaxing the ring actually tightens the ligaments.",
        guideRef: "eye-focusing-detail",
      },
      {
        id: "light-mcq-p6-q18",
        question:
          "Which part of the human eye is the tough, white outer coat that protects the eyeball and keeps its rounded shape?",
        options: ["The sclera", "The retina", "The iris", "The cornea"],
        answerIndex: 0,
        hint: "The front edge of this tough protective coat is the 'white' of your eye.",
        explanation:
          "The sclera is the tough, white outer coat surrounding the eyeball that protects it and holds its shape. Students often confuse it with the cornea (the clear front window that refracts light) or the retina (the inner light-sensitive layer at the back).",
        guideRef: "eye-focusing-detail",
      },
      {
        id: "light-mcq-p6-q19",
        question:
          "During a lab experiment, a student slowly increases the angle of incidence of a ray inside glass until it reaches the critical angle of 42°. Which path does the refracted ray follow at this exact angle?",
        options: [
          "Straight out into the air along the normal at 0°",
          "Out into the air, bending towards the normal at less than 42°",
          "Right along the glass–air boundary surface, at 90° to the normal",
          "Straight back along the incoming path inside the glass",
        ],
        answerIndex: 2,
        hint: "As i increases towards 42°, the refracted ray bends further and further away from the normal until it just skims the surface.",
        explanation:
          "At the exact critical angle (about 42° in glass), the refracted ray bends all the way to 90° from the normal and runs right along the glass–air surface. A common trap is confusing the critical angle with angles greater than 42° (where all light reflects back inside) or thinking it travels along the normal.",
        guideRef: "total-internal-reflection",
      },
      {
        id: "light-mcq-p6-q20",
        question:
          "Doctors use flexible bundles of thin glass optical fibres (endoscopes) to see inside the body, and broadband networks use similar fibres to carry internet data. Why does light stay trapped inside a curving optical fibre?",
        options: [
          "The glass core is opaque on the outside so light cannot reach the surface",
          "Light strikes the inside walls above the critical angle and repeatedly totally internally reflects",
          "Light slows to a halt inside thin glass fibres and is pushed along by electricity",
          "Light always hits the inside walls at 0° to the normal so it cannot refract out",
        ],
        answerIndex: 1,
        hint: "Think about the angle at which zig-zagging rays meet the sides of the denser glass core.",
        explanation:
          "Light shone into an optical fibre hits the inner glass walls at angles larger than the critical angle, so it undergoes total internal reflection again and again, zig-zagging safely to the far end with almost no leakage. A common misconception is thinking optical fibres rely on opaque paint or rays hitting the walls at 0° (which would actually let light escape straight out).",
        guideRef: "total-internal-reflection",
      },
    ],
  },
];
