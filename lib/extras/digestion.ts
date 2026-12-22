import type { TopicExtras } from "../types";

// Engagement extras for digestion. Content (hook, didYouKnow, experiments,
// bonusDiagrams) is filled by a content agent; interactive widget is wired here.
export const digestionExtras: TopicExtras = {
  lesson: { href: "/lessons/digestion.html", minutes: 15, chapters: 12 },
  interactive: "digestion-lab",
  hook: "Right now, coiled up inside you, is a tube about as long as two cars parked end to end — and a sandwich you ate at lunch is being taken apart, molecule by molecule, in acid strong enough to dissolve metal. So why doesn't your stomach simply digest itself?",
  didYouKnow: [
    "Your small intestine is about 6–7 metres long, but it folds up to fit inside you — and its inner wall has so many tiny finger-like folds that, spread flat, the lining would cover about 30 square metres, roughly half a badminton court.",
    "Stomach acid is hydrochloric acid with a pH of around 1.5–2, strong enough to dissolve a razor blade over time — your stomach protects itself with a thick layer of slimy mucus, and replaces the cells of its lining every few days.",
    "It takes food roughly 24–72 hours to travel all the way through you, but it leaves your stomach in just 2–4 hours.",
    "The muscular squeezing called peristalsis means you could swallow and digest a meal even while hanging upside down — gravity is not what moves food along.",
    "You make around 1–1.5 litres of saliva every single day, and it already contains an enzyme (amylase) that starts breaking down starch before food even leaves your mouth.",
  ],
  experiments: [
    {
      title: "Stomach in a Bag",
      emoji: "🥪",
      materials: [
        "A strong zip-lock sandwich bag",
        "A slice of bread or a few crackers",
        "A small cup of water (or watery juice)",
        "A bit of squeezing power from your hands",
      ],
      steps: [
        "Tear the bread into small pieces and drop them into the bag — this is like your teeth doing the first cutting.",
        "Pour in enough water to make everything wet and slushy, then push out the extra air and seal the bag tightly.",
        "Squeeze, squish and roll the bag with your hands for a couple of minutes — keep the food moving the way muscles move it.",
        "Look at what is left: a soft, soupy mush instead of solid bread.",
      ],
      science: "Your hands act like the muscles of your stomach wall, squeezing in a wave called peristalsis, while the water stands in for digestive juices. Together they turn solid food into a smooth liquid mush called chyme. This mechanical breakdown gives enzymes a huge wet surface to work on so chemical digestion can happen faster.",
      safety: "Use a clean bag and clean food; do not eat the squished mush afterwards.",
    },
    {
      title: "Spit Attack on Starch",
      emoji: "💧",
      materials: [
        "A plain cracker or a small piece of white bread",
        "Your own clean mouth",
        "A timer or clock",
      ],
      steps: [
        "Put a small piece of cracker on your tongue but do NOT chew or swallow it yet.",
        "Let it sit and mix with your saliva, holding it there for about a minute (longer if you can).",
        "Notice the taste slowly changing as the minute goes by.",
        "Now compare: the cracker started bland, but it begins to taste slightly sweet.",
      ],
      science: "Crackers are made of starch, which is a long chain of sugar molecules with almost no taste. An enzyme in your saliva called amylase snips the starch chain into small sugar molecules called maltose, which your tongue can taste as sweet. This proves chemical digestion begins in the mouth, not the stomach.",
    },
  ],
  bonusDiagrams: [
    {
      title: "The Journey of Food",
      svg: `<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of the digestive system showing the path of food in order: mouth, oesophagus, stomach, small intestine, large intestine, then waste leaving at the anus"><rect x="0" y="0" width="360" height="270" fill="#fffdf7"/><path d="M111 119C94 116 90 130 92 146Q94 172 104 172H128a7 7 0 0 1 0 14H94a7 7 0 0 0 0 14H128a7 7 0 0 1 0 14H67" fill="none" stroke="#c2410c" stroke-width="10.7"/><path d="M111 119C94 116 90 130 92 146Q94 172 104 172H128a7 7 0 0 1 0 14H94a7 7 0 0 0 0 14H128a7 7 0 0 1 0 14H67" fill="none" stroke="#fdba74" stroke-width="8.5"/><path d="M110 24V72.3" fill="none" stroke="#b91c1c" stroke-width="10.2"/><path d="M110 24V72.3" fill="none" stroke="#fca5a5" stroke-width="8"/><path d="M105.3 72H114.7C122 62 150 66 154 88C158 112 138 128 109 124.4V113.6C124 116 132 108 126 100C120 92 106 90 105.3 72Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.1"/><path d="M106.2 72H113.8" stroke="#fca5a5" stroke-width="2.4"/><path d="M112 237V256" fill="none" stroke="#713f12" stroke-width="11.4"/><path d="M64 219V166Q64 156 74 156H150Q160 156 160 166V214Q160 228 146 228H124Q112 228 112 238" fill="none" stroke="#713f12" stroke-width="13.4"/><path d="M64 219V166Q64 156 74 156H150Q160 156 160 166V214Q160 228 146 228H124Q112 228 112 238" fill="none" stroke="#d6a15c" stroke-width="11"/><path d="M112 237V256" fill="none" stroke="#a8622a" stroke-width="9"/><path d="M58 219a6 6 0 0 0 12 0" fill="#d6a15c" stroke="#713f12" stroke-width="1.2"/><path d="M70.2 209.8V218.2" stroke="#fdba74" stroke-width="2"/><ellipse cx="110" cy="19" rx="21" ry="11" fill="#fde68a" stroke="#b45309"/><circle cx="112" cy="260" r="4" fill="#7c2d12"/><text x="110" y="22" font-size="8.5" text-anchor="middle" fill="#5a2a2a">Mouth</text><path d="M132 19H192M116 48H192M155 96H192M126 172H192M167 206H192M117 259L192 240" stroke="#6b7280" stroke-width="0.8" fill="none"/><circle cx="126" cy="172" r="1.7" fill="#6b7280"/><g font-size="10.5"><text x="196" y="23" fill="#444">1. Food enters here</text><text x="196" y="52" fill="#6a4a1a">2. Oesophagus</text><text x="196" y="100" fill="#5a2a2a">3. Stomach (acid)</text><text x="196" y="176" fill="#6a4a1a">4. Small intestine</text><text x="196" y="210" fill="#4a3a1a">5. Large intestine</text><text x="196" y="243" fill="#4a3a1a">6. Waste leaves (anus)</text></g></svg>`,
      caption: "Food travels in one direction through a long muscular tube, getting broken down a bit more at each stop.",
    },
    {
      title: "Villi: Tiny Folds That Soak Up Food",
      svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of villi, the finger-like folds lining the small intestine that absorb digested food">
  <rect x="0" y="0" width="360" height="200" fill="#fffdf7"/>
  <rect x="20" y="120" width="320" height="50" fill="#f6d8c0" stroke="#b07a3a" stroke-width="2"/>
  <text x="180" y="160" font-size="11" text-anchor="middle" fill="#6a4a1a">Intestine wall</text>
  <path d="M40 120 q12 -70 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <path d="M80 120 q12 -80 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <path d="M120 120 q12 -70 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <path d="M160 120 q12 -82 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <path d="M200 120 q12 -72 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <path d="M240 120 q12 -80 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <path d="M280 120 q12 -70 24 0 Z" fill="#f4a3a3" stroke="#a84747" stroke-width="1.5"/>
  <line x1="172" y1="78" x2="172" y2="20" stroke="#444" stroke-width="1"/>
  <text x="178" y="24" font-size="10" fill="#444">Each fold is a villus</text>
  <text x="284" y="50" font-size="10" text-anchor="middle" fill="#2a7a2a">food soaks in here</text>
  <path d="M268 55L257 82M284 55L288 82" stroke="#2a7a2a" stroke-width="1.5"/><path d="M255.6 88.5L254.1 78.5L262.1 81.8ZM289 90L283.4 81.6L292 80.4Z" fill="#2a7a2a"/>
</svg>`,
      caption: "Millions of finger-like villi give the gut a massive surface area, so digested food can be absorbed into the blood quickly.",
    },
  ],
};
