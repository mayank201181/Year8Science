/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Cell", "A single electrical energy source, such as one 1.5 V unit."], ["Battery", "Two or more cells joined together to supply a circuit."]],
      qs: [
        { q: "What is the difference between a cell and a battery?", o: ["A battery is one unit; a cell is two or more joined.", "A cell is one unit; a battery is two or more cells joined.", "A cell uses rubber bands; a battery uses only metal wires.", "A cell and a battery both mean a single 1.5 V unit."], a: 1, e: "One individual power unit is a cell, whereas two or more cells joined together make a battery." },
        { q: "A torch holds two 1.5 V cells joined together, while Cecil sits alone in the drawer. Which statement is correct?", o: ["The torch has a single cell, and Cecil is a single cell too.", "Both the torch's cells and Cecil are batteries.", "The torch has a single cell, and Cecil is a battery.", "The torch has a battery, and Cecil is a single cell."], a: 3, e: "Two or more cells joined together form a battery, while one 1.5 V unit on its own is a single cell." }
      ]
    },
    loop: {
      title: "No loop, no glow",
      words: [["Electric current", "The flow of electric charge around a complete circuit."], ["Electrons", "Tiny negatively charged particles in wires that flow from negative to positive."], ["Complete loop", "An unbroken circuit path; any gap stops current everywhere."], ["Conductor", "A material, such as metals or carbon, that lets current flow."], ["Insulator", "Material like plastic, rubber, glass or wood that does not let current flow."], ["Conventional current", "The agreed current direction drawn on diagrams, from positive to negative."]],
      qs: [
        { q: "On a circuit diagram, which direction do conventional current arrows point, and which way do electrons actually move?", o: ["Conventional current goes + to −, and electrons actually move − to +.", "Conventional current goes − to +, and electrons actually move + to −.", "Both conventional current and electrons move from + to −.", "Both conventional current and electrons move from − to +."], a: 0, e: "Conventional current is drawn from + to − by agreement, while negatively charged electrons actually flow from − to +." },
        { q: "A student replaces one copper wire in a working lamp circuit with a rubber band. What happens, and why?", o: ["The lamp gets brighter because rubber speeds up the electrons.", "The lamp stays lit because current only needs one copper wire.", "The lamp goes out because rubber is an insulator, breaking the conducting loop.", "The lamp glows dimly because rubber uses up half of the current."], a: 2, e: "Rubber is an insulator that does not let current flow, so the circuit is no longer a complete conducting loop." }
      ]
    },
    series: {
      title: "Two lamps, one loop",
      words: [["Series circuit", "One single loop: same current everywhere, shared voltage, one break stops all."], ["Circuit symbols", "Standard shapes for components: cell (long and short lines), lamp (crossed circle)."], ["Ammeter", "Measures current in amps (A); connected in series inside the loop."], ["Voltmeter", "Measures voltage (potential difference) in volts (V); connected across in parallel."], ["Voltage", "Also called potential difference; measured in volts (V), shared in series."]],
      qs: [
        { q: "How should an ammeter and a voltmeter be connected, and what units do they measure?", o: ["Ammeter in parallel (volts); voltmeter in series (amps).", "Ammeter in series (amps); voltmeter in parallel (volts).", "Both in series; ammeter in amps and voltmeter in volts.", "Both in parallel; ammeter in volts and voltmeter in amps."], a: 1, e: "An ammeter goes in series to measure current in amps (A), and a voltmeter goes in parallel across a component to measure voltage in volts (V)." },
        { q: "Two identical lamps are in series with a 1.5 V cell, and an ammeter before them reads 0.2 A. What does an ammeter after them read, and what happens if one lamp is unscrewed?", o: ["0.1 A, and the other lamp goes out.", "0.2 A, and the other lamp stays lit.", "0.4 A, and the other lamp gets brighter.", "0.2 A, and the other lamp goes out."], a: 3, e: "In a series circuit, current is the same everywhere (0.2 A), and unscrewing one lamp breaks the single loop so all lamps go out." }
      ]
    },
    parallel: {
      title: "Branches, and Auntie Rez",
      words: [["Parallel circuit", "Separate branches: each gets full cell voltage and works independently if one breaks."], ["Current in parallel", "Current splits at junctions so branch currents add up to the total."], ["Resistance", "How hard it is for current to flow, measured in ohms (Ω)."], ["Resistor", "A component that limits current to protect other parts of a circuit."], ["Wire resistance", "Longer wires and thinner wires have more resistance, giving a smaller current."], ["Variable resistor (rheostat)", "An adjustable resistor that controls current in dimmer switches and volume controls."]],
      qs: [
        { q: "What is resistance measured in, and how does increasing resistance affect the current for the same cell?", o: ["Measured in volts (V); more resistance gives a larger current.", "Measured in amps (A); more resistance keeps current the same.", "Measured in ohms (Ω); more resistance gives a smaller current.", "Measured in ohms (Ω); more resistance gives a larger current."], a: 2, e: "Resistance is measured in ohms (Ω), and higher resistance makes it harder for charge to flow, giving a smaller current." },
        { q: "Two lamps are connected in parallel to a cell, and each branch carries 0.4 A. What is the total current leaving the cell, and what happens if one lamp breaks?", o: ["0.4 A total, and the other lamp goes out.", "0.8 A total, and the other lamp stays on.", "0.8 A total, and the other lamp goes out.", "0.2 A total, and the other lamp stays on."], a: 1, e: "In a parallel circuit, branch currents add up to the total current (0.4 A + 0.4 A = 0.8 A), and each branch works independently." }
      ]
    },
    magnets: {
      title: "Forty years, two poles",
      words: [["Magnetic poles", "North and south ends: like poles repel, unlike poles attract, never isolated alone."], ["Magnetic materials", "Iron, steel, nickel and cobalt; metals like copper, aluminium and gold are non-magnetic."], ["Magnetic field", "The region around a magnet where magnetic materials feel a force."], ["Field lines", "Go north to south outside a magnet, never cross, closest at poles (strongest)."], ["Plotting compass", "Shows magnetic field direction, whereas iron filings only show the field pattern."], ["Earth's magnetic field", "Made by molten iron in Earth's core; magnetic south lies near geographic North."]],
      qs: [
        { q: "Which list contains ONLY magnetic materials?", o: ["Iron, steel, nickel, cobalt", "Iron, copper, nickel, cobalt", "Steel, aluminium, nickel, gold", "Copper, aluminium, gold, plastic"], a: 0, e: "The four magnetic materials are iron, steel, nickel and cobalt; metals like copper, aluminium and gold are non-magnetic." },
        { q: "A compass needle's north pole points toward geographic North. Which explanation is correct?", o: ["Like poles attract, so it is pulled by a magnetic north pole near geographic North.", "Copper in the needle is pulled toward the Earth's geographic North Pole.", "Unlike poles attract, so it is pulled by a magnetic south pole near geographic North.", "Earth's field lines cross at the equator and push the needle north."], a: 2, e: "Unlike poles attract, so the compass's north pole is attracted to the Earth's magnetic south pole near geographic North." }
      ]
    },
    electro: {
      title: "The magnet with an off switch",
      words: [["Electromagnet", "A current-carrying coil that works like a magnet and switches on and off."], ["Solenoid", "A coil of wire whose loops' magnetic fields add together when current flows."], ["Stronger electromagnet (TIC)", "Increase strength with more turns of wire, more current, or an iron core."], ["Temporary magnet", "Pure iron that loses its magnetism easily once the current switches off."], ["Permanent magnet", "Steel that keeps its magnetism for years; demagnetised by heating or hammering."], ["Domains", "Tiny magnetic regions that line up when magnetised and jumble when demagnetised."]],
      qs: [
        { q: "Which three changes make an electromagnet stronger?", o: ["Fewer turns of wire, lower current, and a copper core", "More turns of wire, heating the core, and hammering the coil", "A bigger cell, a plastic core, and reversing the current", "More turns of wire, higher current, and an iron core"], a: 3, e: "Remember TIC: more Turns, Increase the current, and add an iron Core to strengthen an electromagnet." },
        { q: "Why does a scrapyard crane use an electromagnet with a pure iron core instead of a steel core?", o: ["Pure iron is permanent, so it stays magnetic after switching off.", "Pure iron is temporary, so it loses magnetism to drop cars when switched off.", "Steel is non-magnetic, so it will not work inside a coil of wire.", "Pure iron stops current from reversing, keeping the poles fixed."], a: 1, e: "Pure iron is a temporary magnet that loses its magnetism easily when the current is switched off, letting the crane drop the car." }
      ]
    },
    static: {
      title: "Test day, bad hair day",
      words: [["Static electricity", "Electric charge that builds up and stays put instead of flowing."], ["Charging by friction", "Rubbing two insulators moves only electrons; gainer becomes negative, loser becomes positive."], ["Like and unlike charges", "Like charges repel and unlike charges attract; charged objects attract uncharged paper."], ["Earthing", "A conductor to the ground that lets unwanted static charge flow away."], ["Lightning", "A giant static discharge spark between a cloud and the ground."]],
      qs: [
        { q: "When two insulators are rubbed together, which particles move, and what charge does an object get if it gains them?", o: ["Electrons move; gaining electrons makes the object negatively charged.", "Positive charges move; gaining them makes the object positively charged.", "Electrons move; gaining electrons makes the object positively charged.", "Both positive and negative charges move equally between the insulators."], a: 0, e: "Only negatively charged electrons move during friction, so an object that gains electrons becomes negatively charged." },
        { q: "Before refuelling, a fuel tanker is connected to the ground with a metal conductor. What is this process called, and why is it used?", o: ["Insulating, to keep electrons trapped on the tanker.", "Charging by friction, to build up charge on the tanker.", "Earthing, to let static charge flow safely to the ground.", "Demagnetising, to jumble the tanker's magnetic domains."], a: 2, e: "Earthing uses a conductor to the ground so unwanted static charge flows safely away instead of causing a dangerous spark." }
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
