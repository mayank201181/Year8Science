/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Law of conservation of energy", "Energy cannot be created or destroyed, only transferred from one store to another."], ["Energy transfer", "Energy shifting from one store to another without changing the total amount."], ["'Used up' misconception", "Appliances never destroy energy; they only transfer it from one store to another."]],
      qs: [
        { q: "What does the law of conservation of energy state?", o: ["Energy is slowly used up and destroyed whenever appliances run", "Energy cannot be created or destroyed, only transferred between stores", "Energy can be created inside an electricity meter when a switch is turned on", "Energy stays trapped in one store forever and cannot move"], a: 1, e: "The law of conservation of energy states that energy cannot be created or destroyed, only transferred from one store to another." },
        { q: "Kavya's mum says running the aircon all morning is 'using up' all the energy. According to the law of conservation of energy, what is actually happening?", o: ["The energy is being destroyed inside the aircon unit", "New energy is being created by the electricity meter", "The energy is being transferred to other stores rather than destroyed", "The total amount of energy in the universe is getting smaller"], a: 2, e: "Energy is never destroyed or 'used up'; the aircon only transfers energy from one store to another." }
      ]
    },
    stores: {
      title: "The eight departments",
      words: [["Joule (J)", "Standard unit of energy; lifting a small apple one metre takes about 1 J."], ["Kilojoule (kJ)", "Larger unit of energy equal to 1000 joules."], ["Eight energy stores", "Kinetic, gravitational, elastic, chemical, thermal, nuclear, electrostatic and magnetic."], ["Kinetic & thermal stores", "Kinetic is in moving objects; thermal is in warm objects with jiggling particles."], ["Chemical & nuclear stores", "Chemical is in food, fuels and batteries; nuclear is in atomic nuclei."], ["Position & field stores", "Gravitational (height), elastic (stretched or squashed), electrostatic (charges) and magnetic (magnets)."]],
      qs: [
        { q: "What is the standard unit of energy, and how many make 1 kilojoule (kJ)?", o: ["Joules (J); 1 kJ = 1000 J", "Watts (W); 1 kW = 1000 W", "Joules (J); 1 kJ = 100 J", "Degrees (°C); 1 kJ = 1000 °C"], a: 0, e: "Energy is measured in joules (J), and 1 kilojoule equals 1000 joules (1 kJ = 1000 J)." },
        { q: "A stretched rubber band and a sandwich sit on a high shelf. Which stores match the stretched band, the sandwich, and their height?", o: ["Kinetic, thermal, and magnetic", "Light, electrical, and gravitational potential", "Elastic potential, kinetic, and nuclear", "Elastic potential, chemical, and gravitational potential"], a: 3, e: "A stretched band holds elastic potential energy, food holds chemical energy, and height gives gravitational potential energy." }
      ]
    },
    pat: {
      title: "Pat is not a store",
      words: [["Transfer pathway", "How energy moves between stores, whereas stores are where energy is held."], ["Mechanically", "Energy transferred when a force pushes, pulls, lifts or stretches an object."], ["Electrically", "Energy transferred by an electric current flowing in a circuit."], ["By heating", "Energy transferred from a hotter object to a colder object."], ["By radiation", "Energy carried by waves such as light, infrared and sound."], ["Stores vs pathways", "Heat, light, sound and electricity are pathways, not energy stores."]],
      qs: [
        { q: "What is the key difference between an energy store and a transfer pathway?", o: ["A store is how energy moves; a pathway is where energy is kept", "Stores only hold heat and light; pathways only hold moving objects", "A store is where energy is held; a pathway is how energy moves between stores", "Stores are destroyed over time; pathways create replacement energy"], a: 2, e: "Stores are where energy is held, while pathways (mechanically, electrically, by heating, by radiation) are how energy moves between them." },
        { q: "You push a shopping trolley forward, and later a cold spoon warms up in hot soup. Which transfer pathways transfer energy in each case?", o: ["Mechanically, then by heating", "Electrically, then by radiation", "By heating, then mechanically", "By radiation, then electrically"], a: 0, e: "Pushing with a force transfers energy mechanically, and energy flowing from hot soup to a colder spoon transfers by heating." }
      ]
    },
    tea: {
      title: "The bubble tea incident",
      words: [["Total energy before equals after", "Because energy is conserved, total energy before a change equals total energy after."], ["Energy flow diagram", "Traces how energy shifts between stores during a change using arrows."], ["Falling object", "Gravitational potential store empties into kinetic store, then thermal and sound on landing."], ["Wind-up toy", "Elastic potential store in the spring transfers to kinetic, plus thermal from friction."]],
      qs: [
        { q: "Which energy flow diagram correctly describes a cup of bubble tea falling from a table and hitting the floor?", o: ["Kinetic → gravitational potential → chemical", "Thermal → kinetic → gravitational potential", "Elastic potential → kinetic → magnetic", "Gravitational potential → kinetic → thermal + sound"], a: 3, e: "On the table the cup has gravitational potential energy, which transfers to kinetic as it falls, then thermal and sound on impact." },
        { q: "A ball is dropped from a balcony with 50 J in its gravitational potential store. Ignoring air resistance, how much energy is in its kinetic store just before it hits the ground?", o: ["0 J, because gravitational energy is destroyed as it falls", "50 J, because total energy before equals total energy after", "25 J, because half the energy always disappears in mid-air", "100 J, because falling doubles the total amount of energy"], a: 1, e: "Total energy before equals total energy after, so all 50 J from the gravitational potential store transfers into the kinetic store." }
      ]
    },
    basement: {
      title: "Theo's basement",
      words: [["Useful energy", "Energy transferred to the store we want for the job."], ["Wasted energy", "Energy transferred to stores we do not want, usually thermal in the surroundings."], ["Dissipation", "Wasted energy spreading thinly into the surroundings, making it very hard to reuse."], ["Friction & air resistance", "Forces that transfer kinetic energy to thermal stores, causing wasted energy."]],
      qs: [
        { q: "What happens to 'wasted' energy from a device like an old fan?", o: ["It dissipates, spreading out into the thermal store of the surroundings", "It is permanently destroyed inside the motor", "It returns along the wire to the power station", "It turns into a chemical store inside the fan blades"], a: 0, e: "Wasted energy is never destroyed; it dissipates by spreading thinly into the thermal store of the surroundings." },
        { q: "An electric drill is used to make a hole in wood, and the drill bit becomes hot. What transfers energy into the drill bit's thermal store, and is this energy useful or wasted?", o: ["Gravity; useful energy", "Air resistance; destroyed energy", "Friction; wasted energy that dissipates into the surroundings", "Radiation; useful energy stored in the wood"], a: 2, e: "Friction transfers kinetic energy to the thermal store of the drill bit; this is wasted energy because we want movement, not heat." }
      ]
    },
    review: {
      title: "Effie's performance review",
      words: [["Efficiency", "Fraction or percentage of supplied energy transferred usefully to do the job."], ["Efficiency formula", "Useful energy transferred divided by total energy supplied; multiply by 100 for a percentage."], ["Maximum efficiency", "Always less than 100%; no real device has zero wasted energy."], ["Sankey diagram", "Chart where arrow width shows energy; useful goes straight, wasted branches off."]],
      qs: [
        { q: "In a Sankey diagram, what does the width of each arrow represent?", o: ["The temperature of the device in degrees Celsius", "The time taken for the energy to transfer", "The weight of the appliance", "The amount of energy transferred"], a: 3, e: "In a Sankey diagram, arrow width represents the amount of energy, with useful energy continuing straight and wasted energy branching off." },
        { q: "An electric motor is supplied with 500 J of energy and transfers 300 J usefully to its kinetic store. What is its efficiency?", o: ["40%", "60%", "167%", "200%"], a: 1, e: "Efficiency = useful energy ÷ total energy = 300 ÷ 500 = 0.6, which is 60% (and always less than 100%)." }
      ]
    },
    supply: {
      title: "Where the joules come from",
      words: [["Fossil fuels", "Coal, oil and natural gas; non-renewable fuels that emit CO₂ when burned."], ["Non-renewable resource", "Energy resource that will run out: coal, oil, natural gas and nuclear (uranium)."], ["Renewable resource", "Constantly replaced: solar, wind, hydroelectric, tidal, wave, geothermal and biomass."], ["Thermal power station", "Fuel heats water to steam, spinning a turbine to turn a generator."], ["Reliability & energy mix", "Many renewables are unreliable, so countries combine a mix of energy resources."], ["Saving energy", "Wasting less by insulating homes, using efficient appliances and switching off standby."]],
      qs: [
        { q: "In a coal or gas power station, what is the correct sequence of parts used to generate electricity?", o: ["Generator → steam → turbine", "Solar cell → turbine → steam", "Steam → turbine → generator", "Steam → generator → turbine"], a: 2, e: "Burning fuel heats water into steam, the steam spins a turbine, and the turbine turns a generator to produce electricity." },
        { q: "A student argues that nuclear power must be a renewable resource because it releases almost no carbon dioxide. Why is the student incorrect?", o: ["Nuclear power uses uranium, which is mined and will eventually run out", "Nuclear power is a fossil fuel made from dead plants underground", "Nuclear power only works when the Sun is shining", "Nuclear power stations cannot spin a turbine to generate electricity"], a: 0, e: "Nuclear power emits very little CO₂, but it is non-renewable because uranium is mined and will eventually run out." }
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
