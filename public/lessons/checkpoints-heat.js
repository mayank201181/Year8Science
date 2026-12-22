/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Thermal energy (heat)", "A form of energy, commonly called heat, that only flows from hotter to colder."], ["Joule (J)", "The unit used to measure thermal energy (heat)."], ["Thermometer", "A device that measures temperature and reads it out in °C."]],
      qs: [
        { q: "What unit is thermal energy (heat) measured in?", o: ["Degrees Celsius (°C)", "Joules (J)", "Newtons (N)", "Kilograms (kg)"], a: 1, e: "Thermal energy, commonly called heat, is measured in joules (J)." },
        { q: "A student records two readings in a science lab: 500 J and 34 °C. Which reading measures thermal energy (heat)?", o: ["500 J, because thermal energy is measured in joules", "34 °C, because °C is the unit for thermal energy", "Both readings measure thermal energy on different scales", "Neither reading relates to thermal energy or a thermometer"], a: 0, e: "Thermal energy (heat) is measured in joules (J), while a thermometer displays temperature in °C." }
      ]
    },
    temp: {
      title: "Heat is not temperature",
      words: [["Temperature", "How hot something is, measured in degrees Celsius (°C)."], ["Heat", "Thermal energy, measured in joules (J), flowing only from hot to cold."], ["Cold", "Not a substance that flows; it simply means less thermal energy."], ["Thermal equilibrium", "When objects reach the same temperature so thermal energy stops flowing."], ["Liquid-in-glass thermometer", "Measures temperature as warmed liquid expands and climbs a thin tube."], ["Celsius scale", "Fixed at 0 °C (pure water freezes) and 100 °C (pure water boils)."]],
      qs: [
        { q: "What is thermal equilibrium?", o: ["When cold flows out of an object into the surrounding air", "When liquid in a thermometer reaches 100 °C and stops", "When objects reach the same temperature so thermal energy stops flowing", "When an object has equal numbers of joules and degrees Celsius"], a: 2, e: "Thermal energy flows from hot to cold until both objects reach the same temperature: thermal equilibrium." },
        { q: "You hold a glass of iced water and your fingers feel chilly. What is actually happening?", o: ["Cold flows out of the iced water into your fingers", "Temperature moves from the glass into your hand", "Thermal energy flows equally in both directions from the start", "Thermal energy flows from your warmer fingers into the colder glass"], a: 3, e: "Cold is not a thing that flows; thermal energy always transfers from the hotter object to the colder one." }
      ]
    },
    party: {
      title: "The particle party",
      words: [["Kinetic energy", "The energy of movement; heating gives particles more so they move faster."], ["Thermal energy", "The total kinetic energy of all the particles in an object."], ["Temperature", "A measure of the average kinetic energy of an object's particles."], ["Particle movement", "In solids, particles vibrate; in liquids, they slide past; in gases, they move freely."], ["Evaporation", "Fastest particles escape a liquid's surface, lowering the remaining average kinetic energy."]],
      qs: [
        { q: "In terms of particles, what does temperature measure?", o: ["The average kinetic energy of the particles", "The total kinetic energy of all the particles added up", "The total number of particles inside an object", "How closely packed particles are in a solid"], a: 0, e: "Temperature measures the average kinetic energy of the particles, whereas thermal energy is the total." },
        { q: "After exercise, sweat evaporates from your skin and cools you down. Why does evaporation cause cooling?", o: ["The slowest particles escape, leaving faster particles behind", "The fastest particles escape the surface, lowering the remaining average kinetic energy", "Evaporation turns liquid sweat directly into tiny solid ice crystals", "Evaporation stops all remaining particles from moving at all"], a: 1, e: "When the fastest particles escape from the surface, those left behind have a lower average kinetic energy, so it cools." }
      ]
    },
    floor: {
      title: "The floor is the coolest",
      words: [["Conduction", "Thermal energy transfer mainly through solids as particles pass energy to neighbours."], ["Conductors", "Materials that let thermal energy pass easily; metals are the best."], ["Free electrons", "Electrons free to move through metals, carrying thermal energy very quickly."], ["Insulators", "Materials that slow thermal energy down, such as wood, plastic, wool, air."]],
      qs: [
        { q: "Why are metals the best conductors of thermal energy?", o: ["Because their shiny surfaces pull thermal energy inwards", "Because their particles flow around freely like a liquid", "Because they contain free electrons that carry energy very quickly", "Because metals stay at a lower temperature than wood"], a: 2, e: "Metals conduct fastest because they contain free electrons that zoom through the metal carrying thermal energy." },
        { q: "A metal spoon and a wooden spoon sit in the same 25 °C room. Why does the metal spoon feel colder to touch?", o: ["The metal spoon is at a lower temperature than the wooden spoon", "Cold flows out of the metal spoon into your hand faster", "Wood generates its own thermal energy to warm your fingers", "Metal conducts thermal energy away from your hand faster than wood"], a: 3, e: "Both spoons are 25 °C, but metal is a better conductor and transfers thermal energy out of your hand faster." }
      ]
    },
    ray: {
      title: "Ray goes live",
      words: [["Infrared radiation", "Electromagnetic waves that transfer thermal energy without needing any particles."], ["Vacuum", "Totally empty space with no particles; only radiation can cross it."], ["Radiation emission", "All objects emit infrared radiation; the hotter the object, the more emitted."], ["Dark, matt surfaces", "The best absorbers and best emitters of infrared radiation."], ["Light, shiny surfaces", "Poor absorbers and poor emitters that reflect infrared radiation instead."]],
      qs: [
        { q: "How does thermal energy from the Sun reach Earth across empty space?", o: ["By infrared radiation, which travels as electromagnetic waves through a vacuum", "By conduction passed from particle to particle across space", "By convection currents of warm gas flowing from the Sun", "By free electrons travelling across space from the Sun"], a: 0, e: "Infrared radiation travels as electromagnetic waves and needs no particles, so it is the only method that crosses a vacuum." },
        { q: "On a hot, sunny day, why does placing a shiny silver sunshade behind a car windscreen help keep the car cooler?", o: ["Shiny surfaces are the best absorbers of infrared radiation", "Shiny surfaces conduct thermal energy out through the glass", "Shiny surfaces are poor absorbers and reflect infrared radiation away", "Shiny surfaces create a vacuum inside the car cabin"], a: 2, e: "Light, shiny surfaces are poor absorbers and reflect infrared radiation, reducing how much the car heats up." }
      ]
    },
    flask: {
      title: "Woolly and the flask",
      words: [["Insulation", "Slows thermal energy transfer in either direction without adding any heat."], ["Trapped air", "Still air held in wool or layers, acting as a great insulator."], ["Vacuum gap", "Empty space between flask walls stopping conduction and convection (no particles)."], ["Silvered walls", "Shiny flask surfaces that reduce heat transfer by reflecting infrared radiation."], ["Stopper", "Seals the flask top to prevent warm or cool air sneaking through."]],
      qs: [
        { q: "In a vacuum flask, which heat transfer methods are stopped by the vacuum between the walls?", o: ["Conduction and radiation only", "Convection and radiation only", "Radiation only", "Conduction and convection"], a: 3, e: "A vacuum contains no particles, so conduction and convection cannot occur; silvered walls reduce radiation." },
        { q: "A woolly jumper keeps you warm in a cold train. What happens if you wrap a bottle of iced water in the same jumper on a hot day?", o: ["The trapped air slows thermal energy entering, keeping the water cold longer", "The wool adds heat of its own and melts the ice faster", "The jumper adds cold to the bottle so the water freezes solid", "The shiny wool reflects all infrared radiation from the room"], a: 0, e: "Insulators add no heat; trapped air slows thermal energy transfer in either direction, so the iced water warms more slowly." }
      ]
    },
    aircon: {
      title: "Nine p.m.: the aircon goes on",
      words: [["Thermal expansion", "When heated, particles spread further apart; volume increases while mass stays the same."], ["Expansion order", "When heated, gases expand the most, then liquids, then solids."], ["Expansion gaps", "Spaces left in bridges so they can expand without buckling when hot."], ["Convection", "Thermal energy transfer by moving fluids (liquids and gases), never solids."], ["Convection current", "Loop where warm, less dense fluid rises and cool, denser fluid sinks."], ["Fluid", "A liquid or gas that can flow, allowing convection currents to form."]],
      qs: [
        { q: "When a solid metal bridge heats up and expands on a hot day, what happens to its volume and its mass?", o: ["Its volume increases and its mass increases", "Its volume increases and its mass stays the same", "Its volume stays the same and its mass decreases", "Both its volume and its mass stay the same"], a: 1, e: "During thermal expansion, the same particles spread further apart, so volume increases while mass stays exactly the same." },
        { q: "A room heater is placed low on a wall. Using convection, how does it warm the whole room?", o: ["Warm air contracts, becomes denser, and rises to the ceiling", "Heat rises on its own without any movement of air particles", "Warm air expands, becomes less dense, and rises while cooler, denser air sinks", "Warm air sinks to the floor while colder, less dense air rises"], a: 2, e: "Heating makes air expand and become less dense so it rises, while cooler, denser air sinks to form a convection current." }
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
