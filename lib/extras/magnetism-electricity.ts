import type { TopicExtras } from "../types";

// Engagement extras for magnetism-electricity. Content (hook, didYouKnow, experiments,
// bonusDiagrams) is filled by a content agent; interactive widget is wired here.
export const magnetismElectricityExtras: TopicExtras = {
  lesson: { href: "/lessons/magnetism-electricity.html", minutes: 16, chapters: 15 },
  interactive: "circuit-lab",
  hook: "Wrap a plain iron nail in some wire, connect a single battery, and suddenly the nail can grab a fistful of paperclips. Disconnect the battery and they all clatter to the floor. How can a piece of wire switch magnetism on and off?",
  didYouKnow: [
    "The Earth itself is a giant magnet, and that invisible magnetic field is what swings a compass needle to point north and shields us from harmful particles streaming off the Sun.",
    "Electricity and magnetism are really two sides of the same thing: every electric current makes a magnetic field, and a moving magnet can push electricity through a wire — that is how most power stations generate electricity.",
    "A single bolt of lightning can have a voltage of up to a billion volts and is roughly five times hotter than the surface of the Sun.",
    "Magnets always have two poles; if you snap a bar magnet in half you do not get a single north and a single south — you get two smaller magnets, each with its own north and south.",
    "Some animals can sense magnetic fields: pigeons, sea turtles and certain birds use the Earth's magnetism like a built-in compass to navigate thousands of kilometres.",
  ],
  experiments: [
    {
      title: "Build Your Own Electromagnet",
      emoji: "🧲",
      materials: [
        "A large iron nail",
        "About 1 metre of thin insulated (plastic-coated) wire",
        "One 1.5 volt AA or AAA battery",
        "A pile of steel paperclips",
      ],
      steps: [
        "Leave a short tail of wire free, then wrap the wire neatly around the nail in a tight coil, going round and round 30 or more times the same way.",
        "Ask an adult to help you strip a little plastic off each end of the wire so the bare metal shows.",
        "Press one bare end onto the '+' end of the battery and the other onto the '-' end.",
        "Dip the tip of the nail into the pile of paperclips and count how many it lifts.",
        "Lift the wire off the battery and watch the paperclips drop.",
      ],
      science:
        "When current flows through the coil it creates a magnetic field, and the iron nail concentrates that field to make a strong temporary magnet called an electromagnet. The more turns of wire you add, the stronger it gets. Because the magnetism only exists while the current flows, switching the battery off makes it instantly let go.",
      safety:
        "Use only a single small battery — never mains electricity and never a rechargeable battery. Connect it for no more than about 10 seconds at a time, because the wire and battery can quickly get hot. Let them cool between tries, and stop if anything feels hot.",
    },
    {
      title: "Map a Magnet's Field With a Compass",
      emoji: "🧭",
      materials: [
        "A bar magnet (not a fridge magnet: most don't have one pole at each end)",
        "A small compass",
        "A sheet of paper and a pencil",
      ],
      steps: [
        "Lay the magnet flat in the middle of the paper and draw around it.",
        "Place the compass near one end of the magnet and mark a dot at each end of the needle.",
        "Move the compass a little, line it up with your last dot, and mark again.",
        "Join the dots into a smooth curving line, then repeat starting from different points.",
      ],
      science:
        "A magnet is surrounded by an invisible magnetic field, and the compass needle lines up with that field wherever you place it. By following the needle you trace out field lines that loop from the north pole around to the south pole, revealing the hidden shape of the field.",
    },
  ],
  bonusDiagrams: [
    {
      title: "Magnetic field around a bar magnet",
      svg: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bar magnet with curved field lines looping from the north pole to the south pole">
  <rect x="110" y="80" width="40" height="22" fill="#e21b1b" />
  <rect x="150" y="80" width="40" height="22" fill="#1b6be2" />
  <text x="122" y="96" font-size="14" fill="#fff">N</text>
  <text x="166" y="96" font-size="14" fill="#fff">S</text>
  <path d="M110 82 C85 76 95 48 150 48 C205 48 215 76 190 82" fill="none" stroke="#555" stroke-width="1.5" />
  <path d="M110 87 C55 84 65 22 150 22 C235 22 245 84 190 87" fill="none" stroke="#555" stroke-width="1.5" />
  <path d="M110 100 C85 106 95 134 150 134 C205 134 215 106 190 100" fill="none" stroke="#555" stroke-width="1.5" />
  <path d="M110 95 C55 98 65 160 150 160 C235 160 245 98 190 95" fill="none" stroke="#555" stroke-width="1.5" />
  <path d="M110 91 L45 91 M255 91 L190 91" fill="none" stroke="#555" stroke-width="1.5" />
  <polygon points="146,43 156,48 146,53" fill="#555" />
  <polygon points="146,17 156,22 146,27" fill="#555" />
  <polygon points="146,129 156,134 146,139" fill="#555" />
  <polygon points="146,155 156,160 146,165" fill="#555" />
  <polygon points="76,86 66,91 76,96" fill="#555" />
  <polygon points="234,86 224,91 234,96" fill="#555" />
  <text x="8" y="12" font-size="10" fill="#333">field lines run N to S</text>
</svg>`,
      caption:
        "Field lines leave the north pole, curve around through the air and return to the south pole. Where the lines are closest the field is strongest.",
    },
    {
      title: "How an electromagnet is built",
      svg: `<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An iron nail with one wire coiled round it many times, both ends joined to a cell, forming an electromagnet"><path d="M86 59L91 83M99 59L104 83M112 59L117 83M125 59L130 83M138 59L143 83M151 59L156 83M164 59L169 83M177 59L182 83M190 59L195 83" stroke="#8a5a00" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M50 57H57V64H222L242 71L222 78H57V85H50Z" fill="#b8bcc2" stroke="#6b7280"/><path d="M78 83L86 59M91 83L99 59M104 83L112 59M117 83L125 59M130 83L138 59M143 83L151 59M156 83L164 59M169 83L177 59M182 83L190 59" stroke="#d98f00" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M78 83V130H124M170 130H195V83" fill="none" stroke="#d98f00" stroke-width="2.2"/><rect x="128" y="119" width="42" height="22" rx="2" fill="#333"/><rect x="124" y="125" width="4" height="10" fill="#888"/><g font-size="11"><text x="136" y="46" text-anchor="middle" fill="#9a6400">coil of wire</text><text x="206" y="102" fill="#333">iron nail</text><text x="149" y="134" text-anchor="middle" fill="#fff">cell</text></g><path d="M226 91V79" stroke="#333" stroke-width="0.9"/></svg>`,
      caption:
        "Current from the cell flows through the coil and turns the iron nail into a magnet. No current means no magnetism.",
    },
  ],
};
