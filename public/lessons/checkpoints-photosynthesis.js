/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [['Chloroplast', 'the tiny green structure in leaf cells where photosynthesis happens'], ['Chlorophyll', 'the green pigment INSIDE chloroplasts (don’t mix up the names!)']],
      qs: [
        { q: 'Where in a plant cell does photosynthesis happen?', o: ['Nucleus', 'Chloroplast', 'Cell wall', 'Vacuole'], a: 1, e: 'In the chloroplasts. Chlorophyll is the green pigment inside them.' },
        { q: 'What is chlorophyll?', o: ['A green pigment that absorbs light', 'A type of cell', 'A gas made by plants', 'A mineral from the soil'], a: 0, e: 'Chlorophyll is the green pigment; the chloroplast is the structure it is in.' }
      ]
    },
    lights: {
      title: 'Lights on',
      words: [['Pigment', 'chlorophyll absorbs light energy, mostly red and blue'], ['Reflects green', 'that is why leaves look green'], ['Photosynthesis', 'photo = light, synthesis = making: making food using light'], ['Producers', 'plants make their own food; from the soil they take only water and minerals'], ['Needs', 'light, carbon dioxide and water']],
      qs: [
        { q: 'Why do leaves look green?', o: ['Chlorophyll absorbs green light', 'Chlorophyll reflects green light', 'They contain green water', 'They make green light'], a: 1, e: 'Chlorophyll absorbs mostly red and blue light and reflects green.' },
        { q: 'Plants are called producers because they…', o: ['eat other plants', 'make their own food', 'produce soil', 'only grow in light'], a: 1, e: 'Producers make their own food by photosynthesis.' }
      ]
    },
    tour: {
      title: 'The factory tour',
      words: [['Leaf shape', 'broad and flat to catch light; thin so gases don’t travel far'], ['Waxy cuticle', 'clear (lets light in) and waterproof (keeps water in)'], ['Palisade cells', 'tall, packed with chloroplasts; most food made here'], ['Spongy layer', 'air spaces let gases reach every cell'], ['Stomata & guard cells', 'pores (mostly underneath) opened and closed by guard cells: gas exchange and water loss'], ['Diffusion', 'CO₂ moves from high to low concentration; needs no energy'], ['Xylem / phloem', 'xylem carries water up from the roots; phloem carries sugar away'], ['Transpiration', 'water evaporating from leaves pulls more water up']],
      qs: [
        { q: 'What carries water from the roots up to the leaves?', o: ['Phloem', 'Xylem', 'Stomata', 'Chlorophyll'], a: 1, e: 'Xylem brings water in; phloem carries sugar away.' },
        { q: 'What are stomata?', o: ['Green pigments', 'Tiny pores that let gases in and out', 'Root cells', 'Sugar tubes'], a: 1, e: 'Stomata are pores, mostly on the underside of the leaf, opened and closed by guard cells.' }
      ]
    },
    recipe: {
      title: 'The recipe',
      words: [['Word equation', 'carbon dioxide + water → glucose + oxygen (Cars Won’t Go On Grass)'], ['Light & chlorophyll', 'go OVER the arrow: energy source, not ingredients'], ['Glucose', 'the sugar made; light energy stored as chemical energy'], ['Oxygen', 'the waste product; comes from splitting water'], ['Symbol equation', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂']],
      qs: [
        { q: 'Which is the correct word equation for photosynthesis?', o: ['glucose + oxygen → carbon dioxide + water', 'carbon dioxide + water → glucose + oxygen', 'oxygen + water → glucose + carbon dioxide', 'carbon dioxide + light → glucose'], a: 1, e: 'Carbon dioxide + water → glucose + oxygen, with light and chlorophyll over the arrow.' },
        { q: 'In the equation, where does LIGHT go?', o: ['As a reactant', 'As a product', 'Over the arrow', 'It is not needed'], a: 2, e: 'Light is the energy source, not an ingredient, so it goes over the arrow.' }
      ]
    },
    careers: {
      title: 'Gus’s careers day',
      words: [['Uses of glucose', 'respiration, starch (storage), cellulose (cell walls), proteins (growth) — Really Sweet Crunchy Plants'], ['Starch', 'insoluble, so it is good for storage'], ['Plants respire all the time', 'day and night'], ['Nitrates', 'needed to make proteins'], ['Magnesium & chlorosis', 'magnesium is needed for chlorophyll; without it leaves turn yellow (chlorosis)'], ['Dry mass', 'most comes from carbon dioxide in the air']],
      qs: [
        { q: 'A plant’s leaves turn yellow. Which mineral, needed to make chlorophyll, is most likely missing?', o: ['Nitrate', 'Magnesium', 'Iron oxide', 'Calcium carbonate'], a: 1, e: 'Magnesium is needed to make chlorophyll; without it leaves go yellow (chlorosis).' },
        { q: 'Why do plants store glucose as starch?', o: ['Starch is green', 'Starch is insoluble', 'Starch is a gas', 'Starch makes light'], a: 1, e: 'Starch is insoluble, so it does not upset the cell’s water balance.' }
      ]
    },
    limits: {
      title: 'Kavya tries to help',
      words: [['Limiting factor', 'whatever is in shortest supply holds the rate back'], ['Plateau', 'flat part of the graph: another factor is now limiting'], ['Three factors', 'light intensity, carbon dioxide concentration, temperature (Light Cools Things)'], ['Too hot', 'above about 40–45 °C enzymes denature and the rate crashes'], ['Night', 'no photosynthesis; plants only respire (take in O₂, give out CO₂)']],
      qs: [
        { q: 'The rate of photosynthesis stops rising even though the light keeps getting brighter. Why?', o: ['The plant is full', 'Another factor is now limiting', 'Light is harmful', 'The plant has died'], a: 1, e: 'A plateau means another factor, e.g. CO₂ or temperature, is now limiting.' },
        { q: 'What happens to photosynthesis above about 45 °C?', o: ['It speeds up', 'It stays the same', 'It slows sharply because enzymes denature', 'It only happens at night'], a: 2, e: 'Enzymes are denatured, so the rate crashes.' }
      ]
    },
    starch: {
      title: 'The starch inspection',
      words: [['Destarching', 'keep the plant in the dark for 1–2 days to use up old starch'], ['Starch test', 'boil in water → boil in ethanol (water bath, flame OFF) → warm water → iodine (We End With Iodine)'], ['Iodine result', 'orange-brown turns blue-black where there is starch'], ['Controls', 'foil-covered part (no light) and white parts of a variegated leaf (no chlorophyll) stay orange-brown'], ['Food chains & oxygen', 'photosynthesis starts nearly every food chain and makes the oxygen we breathe']],
      qs: [
        { q: 'Why is the leaf boiled in ethanol during the starch test?', o: ['To kill it', 'To remove the chlorophyll', 'To add starch', 'To soften it'], a: 1, e: 'Ethanol removes the green chlorophyll so the colour change is easy to see.' },
        { q: 'What colour does iodine turn where there is starch?', o: ['Orange-brown', 'Blue-black', 'Green', 'Red'], a: 1, e: 'Iodine turns from orange-brown to blue-black when starch is present.' }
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
