/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [['Luminous', 'makes its own light (e.g. the Sun)'], ['Straight lines', 'light always travels in straight lines'], ['Speed of light', 'about 300,000 km/s: nothing is faster']],
      qs: [
        { q: 'The Sun makes its own light. What word describes it?', o: ['Opaque', 'Luminous', 'Translucent', 'Non-luminous'], a: 1, e: 'Luminous objects make their own light.' },
        { q: 'How does light travel?', o: ['In curves', 'In straight lines', 'Only through air', 'Slower than sound'], a: 1, e: 'Light travels in straight lines, at about 300,000 km/s.' }
      ]
    },
    seeing: {
      title: 'Your eyes are not lasers',
      words: [['Transparent', 'lets light straight through (glass)'], ['Translucent', 'lets light through but scatters it (curtains)'], ['Opaque', 'lets no light through (a blanket)'], ['Non-luminous', 'gives no light of its own; we see it by reflected light (the Moon)'], ['Shadow', 'dark area where an opaque object blocks light'], ['Umbra / penumbra', 'full dark shadow / lighter, partial shadow']],
      qs: [
        { q: 'Frosted bathroom glass lets light through but you cannot see clearly through it. It is…', o: ['transparent', 'opaque', 'translucent', 'luminous'], a: 2, e: 'Translucent: light gets through but is scattered.' },
        { q: 'How do we see a book in a lit room?', o: ['Our eyes send out light to it', 'Light reflects off the book into our eyes', 'The book is luminous', 'Light goes around the book'], a: 1, e: 'Eyes only RECEIVE light: it reflects off the book into the eye.' }
      ]
    },
    mirror: {
      title: 'Mirabel, the plane mirror',
      words: [['Normal', 'imaginary line at 90° to the surface; measure all angles from it'], ['Law of reflection', 'angle of incidence = angle of reflection (i = r)'], ['Diffuse reflection', 'rough surface scatters light in all directions'], ['Regular (specular) reflection', 'smooth surface: parallel rays stay parallel, clear image'], ['Virtual image', 'cannot be caught on a screen'], ['VUSL', 'mirror image: Virtual, Upright, Same size, Laterally inverted']],
      qs: [
        { q: 'A ray hits a mirror with an angle of incidence of 40°. What is the angle of reflection?', o: ['50°', '40°', '80°', '90°'], a: 1, e: 'i = r, both measured from the normal.' },
        { q: 'Which is NOT true of the image in a plane mirror?', o: ['It is virtual', 'It is the same size', 'It is upside down', 'It is laterally inverted'], a: 2, e: 'A plane mirror image is upright (VUSL), not upside down.' }
      ]
    },
    pool: {
      title: 'Deeper than he looks',
      words: [['Refraction', 'light bends because its speed changes when it enters a new medium at an angle'], ['Optically dense', 'a medium where light travels more slowly (water, glass)'], ['SloTo, FastAway', 'slows down → bends towards the normal; speeds up → bends away'], ['Along the normal', 'speed changes but no bending'], ['Critical angle', 'about 42° in glass'], ['Total internal reflection', 'beyond the critical angle all light reflects back inside (optical fibres)']],
      qs: [
        { q: 'Light passes from air into water at an angle. Which way does it bend?', o: ['Away from the normal', 'Towards the normal', 'It does not bend', 'Back the way it came'], a: 1, e: 'It slows down in water, so it bends towards the normal.' },
        { q: 'Why does a swimming pool look shallower than it really is?', o: ['Water absorbs light', 'Light refracts as it leaves the water', 'Light reflects off the bottom', 'Water is luminous'], a: 1, e: 'Light bends away from the normal as it leaves the water, so the bottom appears higher.' }
      ]
    },
    prism: {
      title: 'Seven colours in a trench coat',
      words: [['White light', 'a mixture of all the colours'], ['Dispersion', 'a prism splits white light into colours because each colour refracts by a different amount'], ['Visible spectrum', 'red, orange, yellow, green, blue, indigo, violet (Richard Of York Gave Battle In Vain)'], ['Violet / red', 'violet bends the most, red bends the least']],
      qs: [
        { q: 'Which colour is refracted the MOST by a prism?', o: ['Red', 'Green', 'Violet', 'Yellow'], a: 2, e: 'Violet bends the most; red bends the least.' },
        { q: 'What does a prism do to white light?', o: ['Adds colours to it', 'Separates the colours already in it', 'Turns it red', 'Stops it completely'], a: 1, e: 'Dispersion: the colours were there all along; the prism only separates them.' }
      ]
    },
    filter: {
      title: 'Not on the list',
      words: [['Coloured object', 'reflects its own colour and absorbs the others'], ['White / black object', 'white reflects all colours; black absorbs all'], ['Filter', 'transmits its own colour and absorbs the rest (“a filter is selfish”)'], ['Primary colours of light', 'red, green, blue; all three make white'], ['Secondary colours', 'red+green = yellow, green+blue = cyan, red+blue = magenta']],
      qs: [
        { q: 'A green leaf is lit only by red light. What colour does it look?', o: ['Green', 'Red', 'Black', 'Yellow'], a: 2, e: 'There is no green light to reflect, and it absorbs red, so it looks black.' },
        { q: 'Red light + green light make…', o: ['Yellow', 'Cyan', 'Magenta', 'Brown'], a: 0, e: 'Red + green = yellow (light, not paint).' }
      ]
    },
    eye: {
      title: 'Final destination: the eye',
      words: [['Cornea', 'clear front window; does most of the bending'], ['Iris & pupil', 'iris muscle makes the pupil smaller in bright light, wider in dim light'], ['Lens', 'fine-tunes the focus'], ['Accommodation', 'ciliary muscles change the lens shape to focus near or far'], ['Retina', 'where the image forms: real and upside down (inverted)'], ['Optic nerve', 'carries signals to the brain']],
      qs: [
        { q: 'Which part of the eye detects light and is where the image forms?', o: ['Cornea', 'Iris', 'Retina', 'Pupil'], a: 2, e: 'The image forms on the retina, upside down.' },
        { q: 'Which part of the eye does MOST of the bending (refraction) of light?', o: ['Lens', 'Cornea', 'Optic nerve', 'Iris'], a: 1, e: 'The cornea does most of the bending; the lens fine-tunes the focus.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.94);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.8;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:6px;margin:0 0 12px;padding:0;list-style:none}#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:10px;padding:7px 10px;font-size:15px}' +
      '#cp-ov .cp-words b{color:#fde68a}#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Quick check: ' + esc(c.title) + '</h3><p class="cp-sub">New words from this scene</p><ul class="cp-words">' +
        c.words.map(function (w) { return '<li><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      ov.addEventListener('click', function (e) {
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
      var first = ov.querySelector('.cp-o'); if (first) try { first.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
