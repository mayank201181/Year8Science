import type { TopicExtras } from "../types";

// Engagement extras for light. Content (hook, didYouKnow, experiments,
// bonusDiagrams) is filled by a content agent; interactive widget is wired here.
export const lightExtras: TopicExtras = {
  lesson: { href: "/lessons/light.html", minutes: 16, chapters: 14 },
  interactive: "light-ray",
  hook: "Dip a straight pencil into a glass of water and it suddenly looks snapped in half — yet pull it out and it is perfectly whole. What is breaking the light on its way to your eye?",
  didYouKnow: [
    "Light is the fastest thing in the universe, travelling about 300,000 kilometres every second — fast enough to circle the Earth seven and a half times in one tick of a clock.",
    "When you look at the stars you are looking into the past: the light from some stars set off so long ago that the star may have already died before its glow reaches you.",
    "Sunlight takes roughly 8 minutes and 20 seconds to reach Earth, so you always see the Sun where it was, not where it is now.",
    "The sky is blue because air scatters short blue wavelengths much more than red ones; at sunset the light travels through more air, the blue is scattered away, and the leftover reds and oranges reach your eyes.",
    "Your eye sees colour in much the same way as a screen makes it: it has just three kinds of colour-detecting cone cells (red, green and blue), and your brain mixes their signals into every shade you experience. That is why a screen needs only red, green and blue dots.",
  ],
  experiments: [
    {
      title: "The Bending Pencil",
      emoji: "🥤",
      materials: ["A clear glass", "Water", "A straight pencil or a straw"],
      steps: [
        "Fill the glass about three-quarters full with water.",
        "Stand the pencil upright in the glass and look at it straight on from the side.",
        "Notice how the part underwater looks shifted, fatter or even broken from the part above the water.",
        "Slowly look from different angles and watch the 'break' move.",
      ],
      science:
        "Light travels more slowly in water than in air, so when light rays leave the water and enter the air they change direction. This bending is called refraction, and it makes the underwater part of the pencil appear to be in a different place than it really is.",
    },
    {
      title: "Catch a Rainbow With a CD",
      emoji: "🌈",
      materials: ["An old CD or DVD", "A bright lamp or sunlight from a window"],
      steps: [
        "Hold the shiny side of the CD up towards a bright light. SAFETY: never look straight at the Sun or at its dazzling reflection in the CD, and don't flash it into anyone's eyes.",
        "Tilt it slowly back and forth until you see bands of colour appear.",
        "Move the CD to spread the colours across a wall or your hand.",
      ],
      science:
        "White light is actually a mixture of all the colours of the rainbow. The tiny, closely spaced grooves on a CD split that white light into its separate colours by sending each colour off at a slightly different angle. This is called diffraction — a different effect from the refraction in a glass prism, but it proves the same thing: the colours were in the white light all along.",
    },
  ],
  bonusDiagrams: [
    {
      title: "Refraction at a boundary",
      svg: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A light ray bending as it passes from air into water">
  <rect x="0" y="0" width="300" height="100" fill="#e8f4ff" />
  <rect x="0" y="100" width="300" height="100" fill="#bcdcff" />
  <line x1="0" y1="100" x2="300" y2="100" stroke="#3b6ea5" stroke-width="2" />
  <line x1="150" y1="0" x2="150" y2="200" stroke="#888" stroke-width="1" stroke-dasharray="4 4" />
  <line x1="60" y1="20" x2="150" y2="100" stroke="#e07b00" stroke-width="3" />
  <polygon points="150,100 138.5,96.4 145.1,89" fill="#e07b00" />
  <line x1="150" y1="100" x2="210" y2="190" stroke="#e07b00" stroke-width="3" />
  <polygon points="210,190 199.7,183.6 208.1,178.1" fill="#e07b00" />
  <text x="20" y="40" font-size="12" fill="#333">Air</text>
  <text x="20" y="130" font-size="12" fill="#333">Water</text>
  <text x="155" y="20" font-size="11" fill="#555">normal</text>
  <text x="98" y="78" font-size="11" text-anchor="end" fill="#b45309">incoming ray</text>
  <text x="200" y="150" font-size="11" fill="#b45309">bent ray</text>
</svg>`,
      caption:
        "Light slows down as it enters the denser water and bends towards the normal line. This bending is refraction.",
    },
    {
      title: "Splitting white light with a prism",
      svg: `<svg viewBox="0 0 316 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="White light entering a prism and splitting into red, orange, yellow, green, blue, indigo and violet; red is bent least and violet most"><polygon points="148,28 86,148 210,148" fill="#dfe9f5" stroke="#7f9cc0" stroke-width="2"/><path d="M113.3 95.2L180.8 91.4L276 104.1" fill="none" stroke="#e21b1b" stroke-width="2"/><path d="M113.3 95.2L181.4 92.7L276 110.8" fill="none" stroke="#ff8a00" stroke-width="2"/><path d="M113.3 95.2L182 93.9L276 117.3" fill="none" stroke="#e8c800" stroke-width="2"/><path d="M113.3 95.2L182.6 94.9L276 123.8" fill="none" stroke="#2faa2f" stroke-width="2"/><path d="M113.3 95.2L183.1 95.9L276 130.4" fill="none" stroke="#1b6be2" stroke-width="2"/><path d="M113.3 95.2L183.5 96.8L276 137.1" fill="none" stroke="#4338ca" stroke-width="2"/><path d="M113.3 95.2L183.9 97.6L276 144.1" fill="none" stroke="#7a1be2" stroke-width="2"/><path d="M8 129.4L113.3 95.2" stroke="#444" stroke-width="3.5"/><polygon points="75.3,107.5 65.4,116 62.3,106.5" fill="#444"/><g font-size="11"><text x="8" y="99.4" fill="#444">white light</text><text x="148" y="138" text-anchor="middle" fill="#555">prism</text><text x="280" y="108.1" fill="#c81414">red</text><text x="280" y="148.1" fill="#6d17cc">violet</text></g></svg>`,
      caption:
        "A prism bends each colour by a different amount, fanning white light out into the visible spectrum.",
    },
  ],
};
