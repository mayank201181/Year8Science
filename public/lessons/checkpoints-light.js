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

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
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
