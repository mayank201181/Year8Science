/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [['Air particles', 'air is mostly nitrogen (78%); sound is passed on by particles'], ['Pass it on', 'particles pass the sound along; they do not carry it across the room'], ['Echo', 'a reflected sound']],
      qs: [
        { q: 'How does sound get from the triangle to your ear?', o: ['Air particles run across the room carrying it', 'Particles pass the vibration on to their neighbours', 'It travels as light', 'The triangle throws it'], a: 1, e: 'Each particle vibrates and passes the energy on; it does not travel across the room.' },
        { q: 'What is an echo?', o: ['A louder sound', 'A reflected sound', 'A very high sound', 'Sound in a vacuum'], a: 1, e: 'An echo is sound that has reflected off a hard surface.' }
      ]
    },
    vibrate: {
      title: 'Something is always vibrating',
      words: [['Vibration', 'moving quickly back and forth about a fixed position'], ['Source', 'every sound starts with something vibrating (drum skin, string, speaker cone, vocal cords)'], ['Energy', 'sound is a form of energy'], ['Stop the vibration', 'stop the sound']],
      qs: [
        { q: 'What causes every sound?', o: ['Light', 'Something vibrating', 'Electricity', 'Heat'], a: 1, e: 'Vibration is the source of all sound.' },
        { q: 'Kavya grips the triangle after striking it. Why does the sound stop?', o: ['Her hand absorbs light', 'The vibrations stop', 'The air disappears', 'The triangle gets heavier'], a: 1, e: 'Stop the vibration and you stop the sound.' }
      ]
    },
    relay: {
      title: 'Pass it on',
      words: [['Sound wave', 'a travelling disturbance: the energy travels, the particles stay put'], ['Longitudinal', 'particles vibrate in the SAME direction the wave travels (sound)'], ['Compression / rarefaction', 'particles bunched up / spread out'], ['Transverse', 'vibrations ACROSS the direction of travel (light, water ripples)'], ['Medium', 'the material sound travels through: solid, liquid or gas']],
      qs: [
        { q: 'In a sound wave, a region where the particles are squashed close together is a…', o: ['rarefaction', 'compression', 'wavelength', 'vacuum'], a: 1, e: 'Bunched up = compression; spread out = rarefaction.' },
        { q: 'Sound is a longitudinal wave. This means the particles vibrate…', o: ['across the direction of travel', 'in the same direction the wave travels', 'not at all', 'in circles'], a: 1, e: 'Longitudinal: vibrations along the direction of travel. Light is transverse.' }
      ]
    },
    jar: {
      title: 'Belle in a jar',
      words: [['Bell-jar experiment', 'pump the air out and the ringing gets quieter, though you still see the hammer'], ['Vacuum', 'a space with no particles: sound cannot travel through it'], ['Light needs no medium', 'that is why you can still see the bell'], ['Space is silent', 'astronauts talk by radio (radio waves cross a vacuum)']],
      qs: [
        { q: 'Air is pumped out of the bell jar. What happens to the sound of the bell?', o: ['It gets louder', 'It gets quieter and quieter', 'It gets higher pitched', 'Nothing changes'], a: 1, e: 'With fewer and fewer particles, less and less sound is passed on.' },
        { q: 'Why can you still SEE the bell in the vacuum?', o: ['Light needs no medium to travel', 'The glass makes light', 'Sound turns into light', 'The vacuum is luminous'], a: 0, e: 'Light can travel through a vacuum; sound cannot.' }
      ]
    },
    storm: {
      title: 'Lightning alert',
      words: [['Light vs sound', 'light ~300,000,000 m/s; sound in air ~340 m/s: light is about a million times faster'], ['Storm distance', 'count seconds from flash to bang, divide by 3 → distance in km'], ['Speed in materials', 'air ~340 m/s, water ~1,500 m/s, steel ~5,000 m/s'], ['Solids speed, gases go slow', 'closer-packed particles pass sound on faster']],
      qs: [
        { q: 'In which material does sound travel fastest?', o: ['Air', 'Water', 'Steel', 'A vacuum'], a: 2, e: 'Solids (about 5,000 m/s in steel); particles are closest together.' },
        { q: 'You count 6 seconds between the lightning and the thunder. Roughly how far away is the storm?', o: ['6 km', '2 km', '18 km', '0.5 km'], a: 1, e: '6 ÷ 3 = 2 km.' }
      ]
    },
    scope: {
      title: 'Freq and Amp',
      words: [['Frequency', 'vibrations per second, in hertz (Hz); decides the PITCH'], ['Amplitude', 'how far particles move from their rest position; decides the LOUDNESS'], ['Oscilloscope trace', 'taller waves = louder; closer waves = higher pitch'], ['Higher note on a string', 'tighten it, shorten it, or use a thinner string'], ['Wavelength / period', 'length of one wave (m); T = 1 ÷ f'], ['Wave equation', 'speed = frequency × wavelength']],
      qs: [
        { q: 'What decides the PITCH of a sound?', o: ['Amplitude', 'Frequency', 'Speed', 'The medium'], a: 1, e: 'High frequency = high pitch. Amplitude decides loudness.' },
        { q: 'On an oscilloscope, trace A has taller waves than trace B, with the same spacing. Sound A is…', o: ['higher pitched', 'louder', 'quieter', 'lower pitched'], a: 1, e: 'Taller waves = bigger amplitude = louder; same spacing = same pitch.' }
      ]
    },
    ear: {
      title: 'Out of range',
      words: [['Path through the ear', 'pinna → ear canal → ear drum vibrates → three tiny bones → cochlea → nerve signals to the brain'], ['Hearing range', 'about 20 Hz to 20,000 Hz; the top end drops with age'], ['Ultrasound / infrasound', 'above 20,000 Hz / below 20 Hz'], ['Echo & absorption', 'hard, flat surfaces reflect sound; soft materials absorb it'], ['Uses of ultrasound', 'medical scans, cleaning, sonar'], ['Echo sums', 'sound goes there and back: halve the distance']],
      qs: [
        { q: 'Which part of the ear turns vibrations into nerve signals?', o: ['Pinna', 'Ear drum', 'Cochlea', 'Ear canal'], a: 2, e: 'The cochlea’s cells make nerve signals for the brain.' },
        { q: 'A ship’s sonar echo returns after 2 s. Sound travels at 1,500 m/s in water. How deep is the sea?', o: ['3,000 m', '1,500 m', '750 m', '6,000 m'], a: 1, e: '1,500 × 2 = 3,000 m there and back, so the depth is 1,500 m.' }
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
