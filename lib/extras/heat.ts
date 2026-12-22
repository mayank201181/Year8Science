import type { TopicExtras } from "../types";

// Engagement extras for heat. Content (hook, didYouKnow, experiments,
// bonusDiagrams) is filled by a content agent; interactive widget is wired here.
export const heatExtras: TopicExtras = {
  lesson: { href: "/lessons/heat.html", minutes: 14, chapters: 12 },
  interactive: "convection",
  hook: "Step out of bed onto a tiled floor and it feels freezing, but the wooden floor next door feels cosy — even though a thermometer says they are exactly the same temperature. So why does one feel so much colder than the other?",
  didYouKnow: [
    "Hot air really does rise, which is how hot-air balloons fly: heating the air inside makes it spread out, become less dense than the air outside, and float upward.",
    "Metal feels colder than wood at the same temperature only because metal pulls heat out of your warm hand much faster — the chill is your own heat escaping.",
    "Heat from the Sun crosses 150 million kilometres of empty space with no air to travel through, because radiation needs no material at all.",
    "A vacuum flask keeps drinks hot for hours by attacking all three heat routes at once: a vacuum gap blocks conduction and convection, and a shiny silver coating bounces radiation back.",
    "Most things expand when heated, so engineers leave gaps in railway tracks and bridges; without them the metal would buckle on a hot day.",
  ],
  experiments: [
    {
      title: "Which surface conducts heat fastest?",
      emoji: "🧊",
      materials: [
        "Two or three ice cubes the same size",
        "A metal tray or large spoon",
        "A wooden chopping board",
        "A plastic plate",
        "A clock or phone timer",
      ],
      steps: [
        "Lay the metal, wood and plastic items side by side so they are all at room temperature.",
        "Place one ice cube on each surface at exactly the same moment and start the timer.",
        "Watch closely and write down which ice cube starts melting first.",
        "Time how long each one takes to melt fully and compare.",
      ],
      science:
        "All three surfaces are the same temperature, but metal is a brilliant conductor, so it carries its heat into the ice very quickly and melts it fastest. Wood and plastic are insulators, so they pass heat slowly and their ice cubes last longer. This is exactly why a metal floor feels colder to your feet than a wooden one.",
    },
    {
      title: "The spinning convection snake",
      emoji: "🐍",
      materials: [
        "A sheet of paper",
        "Scissors",
        "A pencil, a length of thread and sticky tape",
        "A warm radiator or a safely placed lamp",
      ],
      steps: [
        "Draw a spiral on the paper, starting from the edge and curling inward to the centre.",
        "Cut along the line so the paper opens out into a dangling coil.",
        "Tape a thread to the very centre of the spiral.",
        "Hold the thread so the spiral hangs in the warm rising air above a radiator.",
        "Watch the spiral begin to turn on its own.",
      ],
      science:
        "Air warmed by the radiator expands, becomes less dense and rises in a current called convection. As this stream of rising air pushes past the angled paper, it gives the spiral a tiny twist and it spins. You are literally watching invisible moving heat.",
      safety:
        "Keep the paper near a warm radiator or a cool LED lamp, never over a flame, a hot bulb or a stove.",
    },
  ],
  bonusDiagrams: [
    {
      title: "Three ways heat travels",
      svg: `<svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three panels showing conduction through a metal bar, convection in heated water, and radiation from the Sun">
  <rect x="0" y="0" width="460" height="180" fill="#ffffff"/>
  <text x="230" y="22" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle" fill="#1f2937">Three ways heat travels</text>
  <text x="75" y="44" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#b45309">Conduction</text>
  <rect x="25" y="70" width="100" height="16" fill="#fdba74" stroke="#b45309" stroke-width="1"/>
  <line x1="30" y1="100" x2="120" y2="100" stroke="#dc2626" stroke-width="2"/>
  <polygon points="120,100 112,95 112,105" fill="#dc2626"/>
  <text x="75" y="120" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#374151">through a solid</text>
  <text x="230" y="44" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e40af">Convection</text>
  <rect x="190" y="60" width="80" height="50" fill="#bfdbfe" stroke="#1e40af" stroke-width="1"/>
  <path d="M210 105 C205 90 215 80 210 65" stroke="#dc2626" stroke-width="2" fill="none"/>
  <polygon points="210,65 205,73 215,73" fill="#dc2626"/>
  <path d="M250 65 C245 80 255 90 250 105" stroke="#1e40af" stroke-width="2" fill="none"/>
  <polygon points="250,105 245,97 255,97" fill="#1e40af"/>
  <text x="230" y="128" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#374151">in liquids and gases</text>
  <text x="385" y="44" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#92400e">Radiation</text>
  <circle cx="385" cy="80" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
  <line x1="385" y1="100" x2="385" y2="120" stroke="#ca8a04" stroke-width="2"/>
  <line x1="365" y1="95" x2="350" y2="110" stroke="#ca8a04" stroke-width="2"/>
  <line x1="405" y1="95" x2="420" y2="110" stroke="#ca8a04" stroke-width="2"/>
  <text x="385" y="138" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#374151">across empty space</text>
</svg>`,
      caption:
        "Conduction passes heat through touching particles, convection carries it in moving liquids and gases, and radiation beams it through empty space.",
    },
    {
      title: "Why a vacuum flask keeps drinks hot",
      svg: `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section of a vacuum flask showing the vacuum gap between two shiny silvered walls, with a stopper on top and the hot drink inside"><rect x="0" y="0" width="320" height="190" fill="#ffffff"/><rect x="110" y="52" width="100" height="126" rx="10" fill="#e5e7eb" stroke="#6b7280" stroke-width="1.5"/><path d="M122 46V152Q122 168 138 168H182Q198 168 198 152V46H186V148Q186 156 178 156H142Q134 156 134 148V46Z" fill="#ffffff" stroke="#8494a8" stroke-width="3" stroke-linejoin="round"/><path d="M136 70H184V148Q184 154 178 154H142Q136 154 136 148Z" fill="#fca5a5"/><path d="M136 70H184" stroke="#dc2626" stroke-width="1"/><path d="M131 36H189V44.5H184.5V62H135.5V44.5H131Z" fill="#d6b38a" stroke="#92400e" stroke-width="1"/><text x="160" y="22" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#1f2937">Inside a vacuum flask</text><g font-family="sans-serif" font-size="10"><text x="160" y="124" font-size="11" text-anchor="middle" fill="#7f1d1d">hot drink</text><text x="160" y="55" text-anchor="middle" fill="#5b3410">stopper</text><text x="238" y="98" fill="#374151">vacuum gap</text><text x="82" y="138" text-anchor="end" fill="#374151">shiny walls</text></g><path d="M234 95H192M85 135L121.5 128M85 137L133.5 150" stroke="#374151" stroke-width="1" fill="none"/><circle cx="192" cy="95" r="1.9" fill="#374151"/><circle cx="122.4" cy="127.8" r="1.9" fill="#374151"/><circle cx="134.3" cy="150.2" r="1.9" fill="#374151"/></svg>`,
      caption:
        "The vacuum gap stops conduction and convection while the shiny silvered walls reflect radiation back, so the drink stays hot far longer.",
    },
  ],
};
