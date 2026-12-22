import type { MCQ, Paper } from "../../types";

export const soundExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "sound-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "sound-mcq-p5-q1",
        question:
          "A pupil holds a plastic ruler firmly over a desk edge and twangs it. First 20 cm overhangs the edge, then only 8 cm overhangs. How does the ruler's motion change when the overhang is shortened to 8 cm?",
        options: [
          "It moves back and forth more slowly, producing a lower buzz",
          "It swings through a much wider arc, producing a louder buzz",
          "It moves back and forth more rapidly, producing a higher buzz",
          "It stops vibrating altogether because less plastic is free to bend",
        ],
        answerIndex: 2,
        hint: "Compare how quickly a short, stiff overhang springs back and forth compared with a long, floppy overhang.",
        explanation:
          "Shortening the overhanging section makes the ruler spring back and forth more rapidly, raising its frequency and giving a higher-pitched buzz. A common trap is confusing faster vibrations (higher pitch) with a wider back-and-forth swing (larger amplitude and louder sound), or thinking a longer piece vibrates faster.",
        guideRef: "what-is-sound",
      },
      {
        id: "sound-mcq-p5-q2",
        question:
          "Ten pupils stand shoulder to shoulder in a straight queue. The pupil at one end gives a gentle shove so a bump passes down the line while everyone finishes in their original spot. In this sound-wave model, what represents a compression?",
        options: [
          "The moment neighbouring pupils are bunched tightly together as the bump passes",
          "The moment a pupil walks permanently to the far end of the queue",
          "The wide space left between pupils just after the bump has moved on",
          "The full distance from the start of the queue to the far end",
        ],
        answerIndex: 0,
        hint: "Think about what the word 'compress' means for particles in a sound wave.",
        explanation:
          "A compression is a region where particles are squeezed closely together, modelled by neighbouring pupils bunching up as the shove passes along. Students often mix this up with a rarefaction (the spread-out gap) or mistakenly think particles travel permanently to the far end with the wave.",
        guideRef: "sound-as-a-wave",
      },
      {
        id: "sound-mcq-p5-q3",
        question:
          "During a bell-jar demonstration, why must the electric bell hang freely from soft leads instead of resting directly against the glass wall?",
        options: [
          "Touching the glass would block light rays from crossing the jar",
          "Resting metal against the wall would break the vacuum pump seal",
          "The cold glass wall would cool the bell and lower its frequency",
          "Vibrations could travel through the solid glass to the air outside",
        ],
        answerIndex: 3,
        hint: "Remember which state of matter carries sound vibrations best.",
        explanation:
          "Sound travels very well through solids. If the ringing bell touched the glass jar, vibrations would pass straight through the solid glass wall into the air outside, bypassing the vacuum inside. A frequent misconception is forgetting that solid walls are effective sound mediums rather than barriers.",
        guideRef: "vacuum",
      },
      {
        id: "sound-mcq-p5-q4",
        question:
          "A track engineer strikes a steel railway rail 1500 m away. Sound travels at 5000 m/s in steel and 340 m/s in air. Roughly how long does the sound take to travel along the steel rail?",
        options: [
          "About 4.4 s, arriving together with the sound through air",
          "About 0.3 s, arriving over 4 seconds before the air sound",
          "About 3.3 s, arriving well after the sound through air",
          "About 0.000005 s, arriving at nearly the speed of light",
        ],
        answerIndex: 1,
        hint: "Use time = distance ÷ speed with the speed of sound in steel, not air.",
        explanation:
          "In steel, time = 1500 m ÷ 5000 m/s = 0.3 s, whereas in air it takes 1500 ÷ 340 ≈ 4.4 s, so the rail sound arrives over 4 s earlier. Common traps are using the air speed (4.4 s), inverting the formula to 5000 ÷ 1500 (3.3 s), or assuming sound moves faster in gases than in solids.",
        guideRef: "speed-of-sound",
      },
      {
        id: "sound-mcq-p5-q5",
        question:
          "A musician switches from plucking a thick, loose cello string hard to plucking a thin, tight violin string very gently. How does the second note compare with the first?",
        options: [
          "Higher pitched because frequency rises, and quieter because amplitude falls",
          "Higher pitched because frequency rises, and louder because pitch is higher",
          "Lower pitched because amplitude falls, and quieter because frequency falls",
          "Lower pitched because the string is thinner, and louder because it is tighter",
        ],
        answerIndex: 0,
        hint: "Treat pitch (frequency) and loudness (amplitude) separately — one depends on string build and tension, the other on plucking force.",
        explanation:
          "A thin, tight string vibrates faster, giving a higher frequency and higher pitch, while plucking very gently produces a smaller amplitude and a quieter sound. A classic misconception is thinking that a higher-pitched note must automatically be louder, when pitch and loudness are independent.",
        guideRef: "pitch-and-loudness",
      },
      {
        id: "sound-mcq-p5-q6",
        question:
          "On identical oscilloscope settings, Trace P shows 3 complete waves reaching 4 squares above the centre line, while Trace Q shows 6 complete waves reaching 2 squares above the centre line. Compared with Trace P, the sound shown by Trace Q is:",
        options: [
          "Lower in pitch and louder in volume",
          "Higher in pitch and louder in volume",
          "Higher in pitch and quieter in volume",
          "Lower in pitch and quieter in volume",
        ],
        answerIndex: 2,
        hint: "Count the number of waves across the screen for pitch, and check the height from the centre line for loudness.",
        explanation:
          "Trace Q fits 6 waves into the same time width as Trace P's 3 waves, so its frequency is double (higher pitch). Its height is 2 squares instead of 4, so its amplitude is half (quieter). Students often trap themselves by thinking more packed waves mean a louder sound, confusing frequency with amplitude.",
        guideRef: "oscilloscope",
      },
      {
        id: "sound-mcq-p5-q7",
        question:
          "After sound waves reach the ear drum and make it vibrate, which part directly passes those vibrations onward to the cochlea?",
        options: [
          "The outer pinna flap on the side of the head",
          "The tiny bones located inside the middle ear",
          "The column of air inside the outer ear canal",
          "The nerve pathway leading out from the brain",
        ],
        answerIndex: 1,
        hint: "Think about the middle section of the ear sitting between the ear drum and the fluid-filled inner ear.",
        explanation:
          "Vibrations from the thin, tight ear drum pass across the tiny bones in the middle ear to reach the coiled, fluid-filled cochlea. A common error is jumbling the ear pathway by placing the pinna or ear canal after the ear drum instead of before it.",
        guideRef: "ear-and-hearing",
      },
      {
        id: "sound-mcq-p5-q8",
        question:
          "A survey boat sends an ultrasound pulse straight down into seawater, where sound travels at 1500 m/s. The echo returns 0.6 s later. How deep is the seabed beneath the boat?",
        options: [
          "900 m, found by multiplying 1500 m/s by 0.6 s",
          "1800 m, found by doubling the round-trip distance",
          "2500 m, found by dividing 1500 m/s by 0.6 s",
          "450 m, found by halving the 900 m round-trip distance",
        ],
        answerIndex: 3,
        hint: "In 0.6 s the sonar pulse travels all the way down to the seabed AND back up to the boat.",
        explanation:
          "Total distance travelled by the pulse is 1500 m/s × 0.6 s = 900 m. Because this is a round trip down and back, the seabed depth is half of 900 m, which is 450 m. The most common exam trap is forgetting to halve the echo distance and answering 900 m.",
        guideRef: "echoes-ultrasound",
      },
      {
        id: "sound-mcq-p5-q9",
        question:
          "A sound wave travelling across a hall has a frequency of 170 Hz and a wavelength of 2.0 m. Using the wave equation, what is the speed of this sound wave?",
        options: [
          "85 m/s, found by dividing frequency by wavelength",
          "172 m/s, found by adding frequency and wavelength",
          "340 m/s, found by multiplying frequency by wavelength",
          "680 m/s, found by doubling the product of both values",
        ],
        answerIndex: 2,
        hint: "Recall the wave equation linking speed, frequency and wavelength: speed = frequency × wavelength.",
        explanation:
          "Using speed = frequency × wavelength gives 170 Hz × 2.0 m = 340 m/s, matching the speed of sound in air. Students commonly fall into the trap of dividing frequency by wavelength (getting 85 m/s) or adding the two values together (172 m/s).",
        guideRef: "wave-properties",
      },
      {
        id: "sound-mcq-p5-q10",
        question:
          "A teacher stretches a slinky spring along a bench and pushes one end rapidly in and out along its length. Which type of wave does this model, and why?",
        options: [
          "A longitudinal wave like sound, because coils vibrate along the direction the wave travels",
          "A transverse wave like light, because coils move at right angles to the wave's travel",
          "A longitudinal wave like water ripples, because crests and troughs travel down the coils",
          "A transverse wave like sound, because squashes and stretches travel sideways across the spring",
        ],
        answerIndex: 0,
        hint: "Compare the direction the coils vibrate with the direction the squash travels along the spring.",
        explanation:
          "Pushing the slinky in and out makes each coil vibrate back and forth along the same line that the wave moves, forming compressions and rarefactions — exactly modelling a longitudinal sound wave. A frequent trap is mixing up longitudinal and transverse vibration directions or labelling water ripples as longitudinal.",
        guideRef: "longitudinal-vs-transverse",
      },
      {
        id: "sound-mcq-p5-q11",
        question:
          "African elephants communicate across kilometres using deep rumbles at around 14 Hz. Why does a wildlife ranger standing close by fail to hear these calls?",
        options: [
          "The rumbles are above 20,000 Hz, putting them in the ultrasound range",
          "The rumbles travel as light waves instead of vibrations in a medium",
          "The rumbles have zero amplitude so they carry no wave energy at all",
          "The rumbles are infrasound below 20 Hz, under the lower limit of human hearing",
        ],
        answerIndex: 3,
        hint: "Compare 14 Hz with the human hearing range of roughly 20 Hz to 20,000 Hz.",
        explanation:
          "14 Hz lies below 20 Hz, making it infrasound — real sound waves that are too low in frequency for human ears to detect. A common misconception is confusing infrasound (below 20 Hz) with ultrasound (above 20,000 Hz) or thinking an unheard call has no energy.",
        guideRef: "infrasound",
      },
      {
        id: "sound-mcq-p5-q12",
        question:
          "A vibrating source emits a low hum with a frequency of 25 Hz. What is the time period (T) of one complete sound wave?",
        options: [
          "25 s, because time period is always equal to frequency",
          "0.04 s, because time period equals 1 divided by frequency",
          "0.25 s, because frequency is divided by 100 to get seconds",
          "50 s, because each complete vibration lasts two full seconds",
        ],
        answerIndex: 1,
        hint: "If 25 complete waves pass every 1 second, how long does just 1 wave take? Use T = 1 ÷ f.",
        explanation:
          "Time period and frequency are inverses: T = 1 ÷ f = 1 ÷ 25 = 0.04 s per wave. A typical mistake is assuming time period equals frequency (25 s), forgetting that more waves per second means each individual wave takes a shorter time.",
        guideRef: "wave-properties",
      },
      {
        id: "sound-mcq-p5-q13",
        question:
          "A tiny speck of light fluff hangs in still air directly in front of a loudspeaker cone. When the speaker plays a steady low note, how does the fluff move?",
        options: [
          "It drifts steadily across the room until it hits the far wall",
          "It bobs strictly up and down at right angles to the speaker cone",
          "It jiggles back and forth along the wave's direction, staying near its starting spot",
          "It stays completely motionless because sound passes between particles untouched",
        ],
        answerIndex: 2,
        hint: "Ask yourself whether air particles travel with a sound wave or stay around their original positions.",
        explanation:
          "Because sound is a longitudinal wave, the air particles — and the tiny speck carried by them — vibrate back and forth along the wave's direction and return near their starting point while energy travels onward. Students frequently fall for the trap that air particles blow all the way across the room with the sound.",
        guideRef: "sound-as-a-wave",
      },
      {
        id: "sound-mcq-p5-q14",
        question:
          "At a harbour firework display, you see a rocket burst and hear the bang 4.5 s later. Taking the speed of sound in air as 340 m/s and treating the flash as arriving instantly, how far away did the rocket explode?",
        options: [
          "1530 m, because the sound travels one way from the burst to your ears",
          "765 m, because every sound-timing distance must be divided by two",
          "3060 m, because the distances travelled by light and sound are added",
          "76 m, because distance is found by dividing speed by time",
        ],
        answerIndex: 0,
        hint: "Does the bang from a firework travel there and back like an echo, or just one way to you?",
        explanation:
          "The bang travels one way only, so distance = speed × time = 340 m/s × 4.5 s = 1530 m. A sneaky exam trap is automatically halving the answer to 765 m as if it were an echo, even though no reflection happened here.",
        guideRef: "speed-of-sound",
      },
      {
        id: "sound-mcq-p5-q15",
        question:
          "A singer holds the exact same musical note steady while smoothly swelling their voice from a whisper to a powerful roar. What happens to the frequency and amplitude of the sound wave?",
        options: [
          "Both frequency and amplitude increase together as the voice grows louder",
          "Frequency rises steadily while amplitude stays fixed throughout the note",
          "Frequency drops while amplitude rises so the pitch stays balanced",
          "Frequency stays constant while amplitude increases throughout the note",
        ],
        answerIndex: 3,
        hint: "Match 'same musical note' to one wave property and 'growing louder' to the other.",
        explanation:
          "Holding the same note means the pitch — and therefore frequency — does not change, while getting louder requires a steadily larger amplitude. Many students wrongly assume loudness and frequency must rise together, forgetting that pitch and volume are independent.",
        guideRef: "pitch-and-loudness",
      },
      {
        id: "sound-mcq-p5-q16",
        question:
          "A signal generator plays a pure tone into a microphone connected to an oscilloscope. The operator lowers the pitch without altering the loudness. How does the trace on the screen change?",
        options: [
          "The waves become shorter vertically while keeping the same horizontal spacing",
          "The waves spread further apart horizontally while keeping the same height",
          "The waves pack closer together horizontally while also growing taller",
          "The trace collapses into a flat straight line across the middle of the screen",
        ],
        answerIndex: 1,
        hint: "Lower pitch means fewer complete waves arrive each second; unchanged loudness keeps amplitude fixed.",
        explanation:
          "Lowering the pitch lowers the frequency, so fewer waves fit across the same screen width and the waves appear more spread out horizontally; unchanged loudness keeps the wave height (amplitude) constant. A common error is shrinking the trace height, confusing lower pitch with quieter volume.",
        guideRef: "oscilloscope",
      },
      {
        id: "sound-mcq-p5-q17",
        question:
          "A classroom signal generator sweeps smoothly upwards from 100 Hz. Most 13-year-old pupils stop hearing it around 19,000 Hz, while their 55-year-old teacher stops hearing it around 13,000 Hz. What explains this difference?",
        options: [
          "The upper frequency limit of human hearing naturally decreases with age",
          "The loudspeaker stops vibrating completely once the dial passes 13,000 Hz",
          "Sound waves above 13,000 Hz slow down too much to reach the teacher",
          "Older ears can only detect infrasound frequencies sitting below 20 Hz",
        ],
        answerIndex: 0,
        hint: "Think about how the human hearing range of 20 Hz to 20,000 Hz changes as people get older.",
        explanation:
          "It is completely normal for the upper limit of human hearing to fall with age, so older adults lose sensitivity to the highest frequencies first while younger ears still hear near 20,000 Hz. A common misconception is assuming the speaker stopped producing sound simply because someone can no longer hear it.",
        guideRef: "ear-and-hearing",
      },
      {
        id: "sound-mcq-p5-q18",
        question:
          "Acoustic engineers line the walls of a recording studio with thick foam panels and heavy curtains. What is the main scientific reason for covering hard walls with these soft materials?",
        options: [
          "Soft panels speed up sound waves so musicians stay tightly in time",
          "Soft panels convert audible notes into harmless ultrasound above 20,000 Hz",
          "Soft panels absorb sound energy, preventing distracting echoes from reflecting back",
          "Soft panels create a vacuum layer inside the studio to stop air vibrating",
        ],
        answerIndex: 2,
        hint: "Compare how hard, flat walls and soft, porous fabrics interact with incoming sound waves.",
        explanation:
          "Hard, flat walls reflect sound strongly to create echoes, whereas soft materials like thick foam and heavy curtains absorb sound energy instead, keeping recordings crisp. Students sometimes mistakenly think soft linings reflect sound better or change wave speed.",
        guideRef: "echoes-ultrasound",
      },
      {
        id: "sound-mcq-p5-q19",
        question:
          "A pebble splashes into a calm pond, sending ripples across the water surface while the splash sound spreads through the air above. How do these two waves compare?",
        options: [
          "Both are longitudinal waves made of compressions and rarefactions",
          "Both are transverse waves made of crests and troughs",
          "Water ripples are longitudinal, whereas the splash sound in air is transverse",
          "Water ripples are transverse, whereas the splash sound in air is longitudinal",
        ],
        answerIndex: 3,
        hint: "Water surface moves up and down as ripples pass outward; how do air particles vibrate when sound passes?",
        explanation:
          "Water ripples are transverse waves (particles move up and down at right angles to wave travel, forming crests and troughs), whereas sound in air is longitudinal (particles vibrate back and forth along the wave's direction). A common trap is thinking all waves through matter are longitudinal, or thinking sound is transverse.",
        guideRef: "longitudinal-vs-transverse",
      },
      {
        id: "sound-mcq-p5-q20",
        question:
          "Scientists operate special infrasound monitoring arrays hundreds of kilometres from active volcanoes and storm systems. Why are these detectors valuable for early warnings?",
        options: [
          "Volcanoes emit high-frequency ultrasound above 20,000 Hz that everyone hears clearly",
          "Volcanoes, earthquakes and big storms generate waves below 20 Hz that travel huge distances",
          "Infrasound travels at 300,000,000 m/s, arriving faster than any radio alert",
          "Infrasound travels directly through the vacuum of space to warn satellites",
        ],
        answerIndex: 1,
        hint: "Recall which frequency band sits below human hearing and which natural events produce it.",
        explanation:
          "Earthquakes, volcanoes and large storms emit powerful infrasound (below 20 Hz) that travels vast distances and can be picked up by sensitive detectors, which can help warn of eruptions. Students often confuse infrasound with ultrasound (>20,000 Hz) or think it travels at light speed through space like radio waves.",
        guideRef: "infrasound",
      },
    ],
  },
  {
    id: "sound-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "sound-mcq-p6-q1",
        question:
          "A pupil rests two fingertips gently against their throat while humming quietly, then stops humming. They feel a rapid buzzing sensation that vanishes the instant the hum ends. What does this best demonstrate?",
        options: [
          "Sound is created only when warm breath rises out of the lungs",
          "Sound is produced by rapid vibrations of the vocal cords, even when unseen",
          "Sound travels faster when fingers press lightly against the throat",
          "The vocal cords make sound by creating a tiny vacuum in the windpipe",
        ],
        answerIndex: 1,
        hint: "Notice that the buzzing feeling starts and stops at the exact same moment as the sound.",
        explanation:
          "Feeling the rapid tingling stop the instant the hum stops confirms that vibrating vocal cords are the source of the voice, even though you cannot see them moving. A common misconception is thinking something is not vibrating simply because its movement is hidden or too fast to see.",
        guideRef: "what-is-sound",
      },
      {
        id: "sound-mcq-p6-q2",
        question:
          "Two astronauts floating a metre apart on a spacewalk cannot hear each other shout, yet when they press the solid visors of their helmets firmly together, they can hear muffled voices. Why does touching helmets allow sound to pass?",
        options: [
          "Touching visors converts light waves directly into audible sound waves",
          "Pressing the visors together heats the helmets and creates sound energy",
          "Moving closer removes the delay caused by the slow speed of light",
          "The touching helmets create a continuous path of particles instead of a vacuum gap",
        ],
        answerIndex: 3,
        hint: "Think about what separates the astronauts before and after their helmets touch.",
        explanation:
          "Empty space is a vacuum with no particles, so shouted vibrations cannot cross the gap between helmets. Pressing the solid visors together gives vibrations a continuous medium of particles (air inside helmet → solid visors → air inside the other helmet) to pass through. A frequent mistake is thinking shouting fails in space only because of distance.",
        guideRef: "vacuum",
      },
      {
        id: "sound-mcq-p6-q3",
        question:
          "A boat engine backfires at the surface 750 m from a diver whose head is submerged underwater. Sound travels at 1500 m/s in water and 340 m/s in air. How long does the underwater bang take to reach the diver?",
        options: [
          "0.5 s, because the sound travels one way through water at 1500 m/s",
          "0.25 s, because every underwater sound time must be divided by two",
          "2.2 s, because sound always travels at 340 m/s in any material",
          "2.0 s, because travel time is found by dividing speed by distance",
        ],
        answerIndex: 0,
        hint: "Use time = distance ÷ speed with the speed of sound in water, and check whether there is any echo.",
        explanation:
          "The sound travels one way through water, so time = 750 m ÷ 1500 m/s = 0.5 s. Common student traps include using the air speed of 340 m/s (giving 2.2 s), inverting the formula to 1500 ÷ 750 (2.0 s), or wrongly halving a one-way travel time as if it were sonar.",
        guideRef: "speed-of-sound",
      },
      {
        id: "sound-mcq-p6-q4",
        question:
          "A musical note with a frequency of 680 Hz travels through air at 340 m/s. Using speed = frequency × wavelength, what is the wavelength of this sound wave?",
        options: [
          "2.0 m, found by dividing frequency by wave speed",
          "340 m, found by subtracting wave speed from frequency",
          "0.5 m, found by dividing wave speed by frequency",
          "231,200 m, found by multiplying wave speed by frequency",
        ],
        answerIndex: 2,
        hint: "Rearrange speed = frequency × wavelength to solve for wavelength.",
        explanation:
          "Rearranging gives wavelength = speed ÷ frequency = 340 m/s ÷ 680 Hz = 0.5 m. A very common algebra trap is dividing the bigger number by the smaller one (680 ÷ 340 = 2.0 m) or multiplying the two numbers together instead of dividing.",
        guideRef: "wave-properties",
      },
      {
        id: "sound-mcq-p6-q5",
        question:
          "A mosquito's wings beat 1800 times in 3 seconds, whereas a bumblebee's wings beat 400 times in 2 seconds. What are their frequencies, and which insect makes the higher-pitched buzz?",
        options: [
          "Mosquito 5400 Hz and bumblebee 800 Hz; the mosquito buzzes higher",
          "Mosquito 200 Hz and bumblebee 600 Hz; the bumblebee buzzes higher",
          "Mosquito 600 Hz and bumblebee 200 Hz; the bumblebee buzzes higher",
          "Mosquito 600 Hz and bumblebee 200 Hz; the mosquito buzzes higher",
        ],
        answerIndex: 3,
        hint: "Frequency in hertz means vibrations per ONE second — divide total beats by the time in seconds.",
        explanation:
          "Frequency equals beats per second: the mosquito is 1800 ÷ 3 = 600 Hz and the bumblebee is 400 ÷ 2 = 200 Hz, so the mosquito has the higher frequency and higher-pitched buzz. Students often multiply beats by seconds by mistake (getting 5400 Hz and 800 Hz) or link lower frequency to higher pitch.",
        guideRef: "pitch-and-loudness",
      },
      {
        id: "sound-mcq-p6-q6",
        question:
          "The full horizontal width of an oscilloscope screen represents 0.02 s. A steady musical tone displays exactly 4 complete waves across the entire screen. What is the frequency of this tone?",
        options: [
          "50 Hz, because 1 divided by 0.02 s gives the frequency directly",
          "200 Hz, because 4 complete waves fit into 0.02 s (0.005 s per wave)",
          "0.08 Hz, because 4 complete waves are multiplied by 0.02 s",
          "0.005 Hz, because 0.02 s is divided by 4 complete waves",
        ],
        answerIndex: 1,
        hint: "Find how long one single wave takes (T = 0.02 ÷ 4), then calculate how many waves occur in 1 full second (f = 1 ÷ T).",
        explanation:
          "Each single wave takes 0.02 s ÷ 4 = 0.005 s, so frequency f = 1 ÷ 0.005 s = 200 Hz (equivalently, 4 waves ÷ 0.02 s = 200 Hz). Frequent exam traps are stopping at the time period (0.005 s) and calling it Hz, or forgetting to multiply by 4 waves and answering 50 Hz.",
        guideRef: "oscilloscope",
      },
      {
        id: "sound-mcq-p6-q7",
        question:
          "Airport ground crew wear thick, padded ear defenders near roaring jet engines. How do ear defenders protect the crew from permanent hearing loss?",
        options: [
          "They absorb sound energy so much smaller vibrations reach the sensitive cells in the cochlea",
          "They lower the engine's frequency until the roar drops into harmless infrasound",
          "They slow the speed of sound in air so fewer waves arrive at the ear each second",
          "They stop the outer pinna from turning sound waves into electrical nerve signals",
        ],
        answerIndex: 0,
        hint: "Remember which inner-ear part loud sound damages, and what soft padded materials do to sound energy.",
        explanation:
          "Very loud sounds carry lots of energy that can permanently damage delicate cells in the cochlea; padded ear defenders absorb much of that sound energy, lowering the amplitude reaching the inner ear. A common trap is thinking ear defenders shift pitch or speed, or crediting the pinna rather than the cochlea with making nerve signals.",
        guideRef: "ear-and-hearing",
      },
      {
        id: "sound-mcq-p6-q8",
        question:
          "A hiker shouts towards a steep rock canyon wall and hears a clear echo 2.5 s later. Taking the speed of sound in air as 340 m/s, how far away is the canyon wall?",
        options: [
          "850 m, found by multiplying 340 m/s by 2.5 s",
          "1700 m, found by doubling the round-trip distance",
          "425 m, found by halving the 850 m round-trip distance",
          "136 m, found by dividing 340 m/s by 2.5 s",
        ],
        answerIndex: 2,
        hint: "Calculate the total distance covered in 2.5 s, then remember the sound went to the wall and returned.",
        explanation:
          "The total round-trip distance is 340 m/s × 2.5 s = 850 m, so the one-way distance to the canyon wall is 850 ÷ 2 = 425 m. Forgetting to halve the round-trip distance (answering 850 m) is the single most common mistake in echo questions.",
        guideRef: "echoes-ultrasound",
      },
      {
        id: "sound-mcq-p6-q9",
        question:
          "A student ties one end of a skipping rope to a fence post and flicks the free end briskly up and down. As the wave travels horizontally towards the post, how does a ribbon tied to the middle of the rope move?",
        options: [
          "Up and down at right angles to the wave's travel, modelling a transverse wave like light",
          "Back and forth along the rope's length, modelling a longitudinal wave like sound",
          "Steadily forward all the way to the fence post, showing matter travels with the wave",
          "In pulses that squeeze and stretch the rope into compressions and rarefactions",
        ],
        answerIndex: 0,
        hint: "Watch a single point on the rope rather than the moving wave crest — which direction does that point move?",
        explanation:
          "Each bit of rope moves up and down at right angles to the horizontal travel of the wave while staying at the same position along the rope — the defining feature of a transverse wave like light or water ripples. Students often fall into the trap of thinking the ribbon moves forward to the post, or mixing up transverse and longitudinal models.",
        guideRef: "longitudinal-vs-transverse",
      },
      {
        id: "sound-mcq-p6-q10",
        question:
          "Just before an earthquake strikes, pets and farm animals sometimes act unusually restless even though nearby humans hear nothing. Which scientific explanation fits what we know about the sound spectrum?",
        options: [
          "Earthquakes pull air out of the area to create a vacuum only animals detect",
          "Earthquakes emit visible light flashes deep underground that animals can see",
          "Earthquakes only make sounds around 3000 Hz, which humans choose to ignore",
          "Earthquakes produce infrasound below 20 Hz that some animals may sense before humans notice",
        ],
        answerIndex: 3,
        hint: "Think about sound frequencies sitting below the lower limit of human hearing.",
        explanation:
          "Earthquakes generate powerful infrasound below 20 Hz that sits beneath human hearing, and some animals appear able to sense these low-frequency waves before people notice anything. A common misconception is assuming that if humans hear nothing, no sound waves are present.",
        guideRef: "infrasound",
      },
      {
        id: "sound-mcq-p6-q11",
        question:
          "In a concert hall where the speed of sound stays constant at 340 m/s, a flautist plays a note of 400 Hz and then leaps up to 800 Hz. What happens to the wavelength of the sound in the room?",
        options: [
          "The wavelength doubles because higher notes stretch out further through air",
          "The wavelength halves because frequency doubled while wave speed stayed constant",
          "The wavelength stays unchanged because the air in the concert hall did not change",
          "The wavelength drops to zero because twice as many waves pass each second",
        ],
        answerIndex: 1,
        hint: "Keep speed = frequency × wavelength balanced: if speed stays at 340 m/s and frequency doubles, what must wavelength do?",
        explanation:
          "Since speed = frequency × wavelength stays fixed at 340 m/s, doubling the frequency from 400 Hz to 800 Hz forces the wavelength to halve (from 0.85 m to 0.425 m). A widespread misconception is thinking higher frequency means longer wavelength, or thinking wavelength stays fixed in the same room.",
        guideRef: "wave-properties",
      },
      {
        id: "sound-mcq-p6-q12",
        question:
          "A struck metal tuning fork hums loudly, yet its prongs appear almost still from across the room. When the teacher dips the humming prongs lightly onto a bowl of water, droplets spray everywhere. What does the spray prove?",
        options: [
          "Sound waves only begin when warm metal cools suddenly in water",
          "Water generates sound energy on its own whenever it touches solid metal",
          "The humming prongs are vibrating rapidly back and forth even though hard to see",
          "Sound waves travel much more slowly through water than through metal prongs",
        ],
        answerIndex: 2,
        hint: "Why would water droplets suddenly fly off the surface when touched by a humming metal fork?",
        explanation:
          "The flying water droplets give visible proof that the humming prongs are vibrating rapidly back and forth, even though the tiny, fast motion is hard to see directly. Students often assume a sounding object is stationary when its vibrations are too small or rapid to spot.",
        guideRef: "what-is-sound",
      },
      {
        id: "sound-mcq-p6-q13",
        question:
          "You can hear muffled voices through a closed wooden door, hear splashing underwater in a pool, and hear birds across a park. What essential feature do wood, water and air all share that allows them to carry sound?",
        options: [
          "All three are transparent substances that let light and sound travel together",
          "All three are gases whose particles drift freely from the source to your ear",
          "All three contain pockets of empty vacuum that guide sound energy forward",
          "All three consist of particles that can vibrate and pass energy to their neighbours",
        ],
        answerIndex: 3,
        hint: "Wood is a solid, water is a liquid and air is a gas — what do all three states of matter contain?",
        explanation:
          "Solids, liquids and gases can all act as a sound medium because all three contain particles able to vibrate and bump into neighbouring particles, passing wave energy along. A frequent misconception is thinking sound only travels through air (gases) or needs transparent materials like light does.",
        guideRef: "sound-as-a-wave",
      },
      {
        id: "sound-mcq-p6-q14",
        question:
          "During a bell-jar demonstration, the vacuum pump stalls when only half of the air has been removed from the sealed jar. What would observers notice at that stage?",
        options: [
          "The ringing sounds noticeably quieter than at the start, while the hammer looks just as clear",
          "The ringing stops completely the instant any air leaves, and the bell fades from view",
          "The ringing sounds louder because fewer air particles are left to block the sound",
          "The ringing stays at full volume, while the glass jar turns dark and blurry",
        ],
        answerIndex: 0,
        hint: "Think about what happens gradually to sound and to light as air particles become sparser inside the jar.",
        explanation:
          "With half the air removed, fewer particles remain to pass vibrations along, so the ringing gets noticeably quieter — while light needs no medium, so the striking hammer looks just as clear as before. A classic misconception is thinking removing air makes sound louder because fewer particles 'get in the way'.",
        guideRef: "vacuum",
      },
      {
        id: "sound-mcq-p6-q15",
        question:
          "During a storm, Maya counts 12 seconds between a first lightning flash and its thunder. Ten minutes later, she counts only 3 seconds between a second flash and its thunder. Using the storm rule, how far away was each strike, and is the storm approaching or moving away?",
        options: [
          "36 km then 9 km away; the storm is moving away",
          "4 m then 1 m away; the storm is moving away",
          "4 km then 1 km away; the storm is approaching",
          "12 km then 3 km away; the storm is approaching",
        ],
        answerIndex: 2,
        hint: "Divide the seconds counted by 3 to estimate kilometres, then compare the first distance with the second.",
        explanation:
          "Because sound travels roughly 1 km every 3 s, 12 ÷ 3 = 4 km and 3 ÷ 3 = 1 km; the shrinking distance shows the storm is approaching. Common traps are multiplying seconds by 3 (giving 36 km and 9 km) or reporting the answer in metres instead of kilometres.",
        guideRef: "speed-of-sound",
      },
      {
        id: "sound-mcq-p6-q16",
        question:
          "A guitarist plays a quiet, low note on an open string. Next, they press a finger down partway along the string to shorten the vibrating length and pluck it with the exact same gentle force. How does the new sound compare?",
        options: [
          "It becomes louder at the same pitch, because shortening increases amplitude",
          "It becomes higher in pitch at the same loudness, because the shorter string vibrates faster",
          "It becomes lower in pitch and quieter, because less of the string is moving",
          "It becomes both higher in pitch and much louder, because frequency and amplitude rise together",
        ],
        answerIndex: 1,
        hint: "Shortening a vibrating string changes its frequency; plucking with the exact same force keeps amplitude steady.",
        explanation:
          "Shortening the vibrating section makes the string vibrate at a higher frequency, raising the pitch, while plucking with the same gentle force keeps the amplitude and loudness unchanged. Students often confuse shortening a string (pitch) with plucking harder (loudness), or think a shorter string makes a lower note.",
        guideRef: "pitch-and-loudness",
      },
      {
        id: "sound-mcq-p6-q17",
        question:
          "An oscilloscope trace rises 3 cm above the central rest line and dips 3 cm below it, giving a total vertical height of 6 cm from trough to peak. What is the amplitude of this wave?",
        options: [
          "6 cm, because amplitude is the full distance from trough to peak",
          "12 cm, because both halves of the full wave cycle are doubled",
          "1.5 cm, because amplitude is half of the height above the rest line",
          "3 cm, because amplitude is measured from the rest line to the furthest peak",
        ],
        answerIndex: 3,
        hint: "Check the exact definition of amplitude: it starts from the middle rest position, not from the bottom trough.",
        explanation:
          "Amplitude is the maximum displacement measured from the central rest position to a peak (or trough), which is 3 cm here. One of the most frequent exam mistakes is measuring the full peak-to-trough height (6 cm) and calling it the amplitude.",
        guideRef: "oscilloscope",
      },
      {
        id: "sound-mcq-p6-q18",
        question:
          "A jeweller places a tarnished silver ring into an ultrasonic cleaning bath filled with liquid, and within minutes dirt lifts out of microscopic engravings. How does ultrasound clean crevices a cloth cannot reach?",
        options: [
          "Its rapid vibrations above 20,000 Hz shake the liquid vigorously to scrub dirt from tiny gaps",
          "Its loud shockwaves melt the outer silver slightly so grime slides off smoothly",
          "Its waves race through water at the speed of light to dissolve tarnish chemically",
          "Its reflections pull water out of the bath to form a dry cleaning vacuum",
        ],
        answerIndex: 0,
        hint: "Think about what high-frequency sound waves physically do to the liquid surrounding the jewellery.",
        explanation:
          "Ultrasonic cleaners send high-frequency sound (above 20,000 Hz) into a liquid bath, shaking the liquid rapidly enough to dislodge dirt from delicate crevices without harsh scrubbing. A common misconception is thinking ultrasonic cleaning works by melting surfaces or using light-speed radiation.",
        guideRef: "echoes-ultrasound",
      },
      {
        id: "sound-mcq-p6-q19",
        question:
          "Even though an oscilloscope displays sound as a wavy up-and-down line with peaks and dips, physicists still classify sound in air as a longitudinal wave. Why?",
        options: [
          "Because air particles travel forward along the entire path from speaker to ear",
          "Because air particles vibrate along the wave's travel direction, while the screen simply plots voltage against time",
          "Because sound changes from transverse inside a microphone into longitudinal on the screen",
          "Because sound waves can cross empty space without vibrating any medium particles",
        ],
        answerIndex: 1,
        hint: "Remember what the oscilloscope axes actually plot — it is NOT a side-on photograph of air particles bouncing up and down.",
        explanation:
          "An oscilloscope plots electrical voltage from a microphone against time, which looks like an up-and-down wave, but the actual air particles vibrate back and forth along the wave's direction of travel — making sound longitudinal. Many students are tricked by oscilloscope traces into classifying sound as a transverse wave.",
        guideRef: "longitudinal-vs-transverse",
      },
      {
        id: "sound-mcq-p6-q20",
        question:
          "Four sound sources emit waves at 12 Hz, 440 Hz, 15,000 Hz and 35,000 Hz. Which pairing correctly identifies the infrasound source and the ultrasound source?",
        options: [
          "440 Hz is infrasound, and 15,000 Hz is ultrasound",
          "35,000 Hz is infrasound, and 12 Hz is ultrasound",
          "12 Hz is infrasound, and 35,000 Hz is ultrasound",
          "12 Hz is infrasound, and 15,000 Hz is ultrasound",
        ],
        answerIndex: 2,
        hint: "Compare each number against the two boundaries of human hearing: 20 Hz at the bottom and 20,000 Hz at the top.",
        explanation:
          "Infrasound is below 20 Hz (12 Hz) and ultrasound is above 20,000 Hz (35,000 Hz), while both 440 Hz and 15,000 Hz fall inside the human hearing range of 20 Hz to 20,000 Hz. Common traps are swapping the prefixes 'infra-' and 'ultra-' or mislabelling 15,000 Hz as ultrasound.",
        guideRef: "infrasound",
      },
    ],
  },
];
