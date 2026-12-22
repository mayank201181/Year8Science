import type { TopicExtras } from "../types";

// Engagement extras for respiration. Content (hook, didYouKnow, experiments,
// bonusDiagrams) is filled by a content agent; interactive widget is wired here.
export const respirationExtras: TopicExtras = {
  interactive: "respiration-lab",
  lesson: { href: "/lessons/respiration.html", minutes: 14, chapters: 12 },
  hook: "Right now, inside trillions of your cells, something is quietly burning your breakfast — without any flames, smoke or heat that could cook you. How does your body release the energy locked inside a piece of toast as gently as a candle, and what happens to that energy when you sprint until your legs burn?",
  didYouKnow: [
    "Most types of cell in your body contain hundreds of tiny 'power stations' called mitochondria, and a busy liver cell can have more than a thousand. Red blood cells are the odd ones out: they have none at all, so they rely on anaerobic respiration.",
    "Respiration and burning are almost the same chemical reaction (glucose + oxygen → carbon dioxide + water + energy) — your cells just do it in tiny, controlled steps instead of one fiery burst.",
    "The burning ache in your muscles during a hard sprint isn't from lactic acid alone, as people used to think — it's a build-up of several chemicals when your cells respire WITHOUT enough oxygen (anaerobic respiration).",
    "Yeast carries out anaerobic respiration too, but it makes alcohol and carbon dioxide instead. That carbon dioxide is what makes bread dough rise.",
    "Your brain is only about 2% of your body weight but uses roughly 20% of all the energy your respiration releases, even while you sleep.",
  ],
  experiments: [
    {
      title: "Blow Up a Balloon With Living Yeast",
      emoji: "🎈",
      materials: [
        "A clean small plastic bottle",
        "A sachet of dried baking yeast",
        "Two teaspoons of sugar",
        "Warm (not hot) water",
        "A balloon",
      ],
      steps: [
        "Pour about 3 cm of warm water into the bottle.",
        "Stir in the sugar until it dissolves, then add the yeast and swirl gently.",
        "Stretch the balloon a few times, then fit its neck tightly over the top of the bottle.",
        "Put the bottle somewhere warm and leave it for 30–60 minutes.",
        "Watch the balloon slowly stand up and inflate, and listen for a faint fizzing.",
      ],
      science:
        "Yeast are living single-celled fungi. With sugar to feed on but little oxygen, they carry out anaerobic respiration (fermentation), releasing carbon dioxide gas. The gas can't escape, so it fills the balloon. Warm water wakes the yeast up; water that is too hot would kill them and nothing would happen.",
      safety: "Use warm, not boiling, water — ask an adult if you're unsure.",
    },
    {
      title: "Feel Your Own Energy Being Released",
      emoji: "💪",
      materials: [
        "A clock or phone timer",
        "A clear space to do star jumps",
        "Your own hands",
      ],
      steps: [
        "Sit still for two minutes, then place a hand flat on your chest and count your breaths for 30 seconds.",
        "Now do star jumps as fast as you safely can for one minute.",
        "Immediately place your hand back on your chest and count your breaths for 30 seconds again.",
        "Touch your forehead and the back of your neck — notice anything about the temperature?",
        "Rest and watch how quickly your breathing slows back down.",
      ],
      science:
        "Exercise makes your muscle cells respire much faster to release energy, so they need more oxygen and produce more carbon dioxide — which is why you breathe harder and faster afterwards. Respiration also releases heat as a by-product, so your skin feels warmer and you may sweat to cool down.",
    },
  ],
  bonusDiagrams: [
    {
      title: "Aerobic respiration: the word equation",
      svg: `<svg viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Word equation showing glucose plus oxygen reacting to form carbon dioxide plus water plus energy">
  <rect x="0" y="0" width="420" height="160" fill="#fff6f0"/>
  <rect x="15" y="50" width="90" height="50" rx="8" fill="#ffd9a8" stroke="#c2701b" stroke-width="2"/>
  <text x="60" y="80" font-size="12" text-anchor="middle" fill="#7a3e00">Glucose</text>
  <text x="118" y="80" font-size="22" text-anchor="middle" fill="#444">+</text>
  <rect x="135" y="50" width="90" height="50" rx="8" fill="#bfe3ff" stroke="#1f6aa8" stroke-width="2"/>
  <text x="180" y="80" font-size="12" text-anchor="middle" fill="#0d3f6b">Oxygen</text>
  <text x="245" y="80" font-size="22" text-anchor="middle" fill="#444">→</text>
  <rect x="270" y="20" width="135" height="36" rx="8" fill="#d6d6d6" stroke="#666" stroke-width="2"/>
  <text x="337" y="43" font-size="11" text-anchor="middle" fill="#333">Carbon dioxide</text>
  <rect x="270" y="62" width="63" height="36" rx="8" fill="#bfe3ff" stroke="#1f6aa8" stroke-width="2"/>
  <text x="301" y="85" font-size="11" text-anchor="middle" fill="#0d3f6b">Water</text>
  <rect x="338" y="62" width="67" height="36" rx="8" fill="#ffe98a" stroke="#c2a000" stroke-width="2"/>
  <text x="371" y="85" font-size="11" text-anchor="middle" fill="#6b5600">Energy</text>
  <text x="210" y="135" font-size="11" text-anchor="middle" fill="#a05a00">Energy is released in living cells, using oxygen</text>
</svg>`,
      caption:
        "Aerobic respiration breaks down glucose using oxygen, releasing energy plus carbon dioxide and water as waste.",
    },
    {
      title: "A mitochondrion: the cell's power station",
      svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section of a mitochondrion showing its smooth outer membrane and folded inner membrane"><rect x="0" y="0" width="360" height="200" fill="#fbf0f4"/><text x="180" y="20" font-size="13" text-anchor="middle" fill="#7a1f42">Mitochondrion</text><ellipse cx="180" cy="96" rx="150" ry="66" fill="#f4b9cf" stroke="#b03a66" stroke-width="4"/><path d="M42 96A138 55 0 0 1 82.5 57.1V98.5Q82.5 104 88 104Q93.5 104 93.5 98.5V53.1A138 55 0 0 1 122.5 46V106.5Q122.5 112 128 112Q133.5 112 133.5 106.5V44.2A138 55 0 0 1 162.5 41.4V106.5Q162.5 112 168 112Q173.5 112 173.5 106.5V41.1A138 55 0 0 1 202.5 41.7V106.5Q202.5 112 208 112Q213.5 112 213.5 106.5V42.6A138 55 0 0 1 242.5 47V104.5Q242.5 110 248 110Q253.5 110 253.5 104.5V49.5A138 55 0 0 1 318 96A138 55 0 0 1 273.5 136.5V93.5Q273.5 88 268 88Q262.5 88 262.5 93.5V140.1A138 55 0 0 1 233.5 146.7V85.5Q233.5 80 228 80Q222.5 80 222.5 85.5V148.3A138 55 0 0 1 193.5 150.7V85.5Q193.5 80 188 80Q182.5 80 182.5 85.5V151A138 55 0 0 1 153.5 150V85.5Q153.5 80 148 80Q142.5 80 142.5 85.5V148.9A138 55 0 0 1 113.5 144.2V85.5Q113.5 80 108 80Q102.5 80 102.5 85.5V141.5A138 55 0 0 1 42 96Z" fill="#f9d3e0" stroke="#7a1f42" stroke-width="3" stroke-linejoin="round"/><text x="16" y="190" font-size="11" fill="#b03a66">Outer membrane</text><path d="M58 178L70 142" stroke="#b03a66" stroke-width="1.5"/><text x="222" y="190" font-size="11" fill="#7a1f42">Folded inner membrane</text><path d="M254 178L248 112" stroke="#7a1f42" stroke-width="1.3"/><circle cx="248" cy="110" r="2.6" fill="#7a1f42"/></svg>`,
      caption:
        "Most respiration happens inside mitochondria. The inner membrane is folded to pack in a huge surface area for releasing energy.",
    },
  ],
};
