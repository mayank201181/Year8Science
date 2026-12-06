/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Chemical reaction", "A change that turns starting substances into one or more new substances."], ["Arrow (→)", "Symbol in chemical equations meaning 'turns into', never an equals sign."]],
      qs: [
        { q: "What does the arrow (→) mean in a chemical equation?", o: ["Equals", "Turns into", "Is mixed with", "Is heated by"], a: 1, e: "In chemical equations, the arrow (→) always means 'turns into', never an equals sign." },
        { q: "Kavya mixes two starting substances in a test tube and a brand-new substance forms. Which summary is written correctly?", o: ["starting substances = new substance", "new substance = starting substances", "starting substances → new substance", "starting substances → same starting substances"], a: 2, e: "A chemical reaction turns starting substances into a new substance, shown with an arrow (→) rather than an equals sign." }
      ]
    },
    newdish: {
      title: "Is it a new dish?",
      words: [["Physical change", "Alters appearance or state with no new substance made; usually easy to reverse."], ["Chemical change", "Makes one or more new substances with new properties; usually hard to reverse."], ["Signs of a reaction", "Clues of a reaction: colour change, gas, temperature change, precipitate, light or sound."], ["Precipitate", "An insoluble solid that forms when two solutions are mixed and react."]],
      qs: [
        { q: "What is a precipitate in a chemical reaction?", o: ["An insoluble solid formed when two solutions react", "A gas that fizzes out of a heated liquid", "A solid that dissolves completely when stirred into tea", "A bright flame or loud pop given off during burning"], a: 0, e: "A precipitate is a cloudy, insoluble solid that forms when two solutions mix and react." },
        { q: "Kavya heats water in a beaker and sees lots of bubbles rising. Why is this a physical change rather than a chemical reaction?", o: ["Bubbles are never a clue for a chemical reaction", "No temperature change happens when water is heated", "Water cannot take part in any chemical change", "The bubbles are only water vapour, so no new substance is made"], a: 3, e: "Boiling only turns liquid water into water vapour (still water), so no new substance is made." }
      ]
    },
    menu: {
      title: "Writing the menu",
      words: [["Reactants", "The starting substances on the left side of a chemical equation."], ["Products", "The new substances made, written on the right side of an equation."], ["Word equation", "Shows reactants turning into products using substance names and an arrow."], ["Symbol equation", "Uses chemical formulae so you can count the exact atoms present."], ["Subscript", "Small number after an element symbol multiplying only the atom before it."], ["Coefficient", "Big number in front of a formula that multiplies every atom inside it."]],
      qs: [
        { q: "In a chemical equation, what are the starting substances on the left of the arrow called?", o: ["Products", "Reactants", "Subscripts", "Coefficients"], a: 1, e: "Reactants are the starting substances on the left of the arrow, and products are the new substances made." },
        { q: "Using the rules for coefficients and subscripts, how many hydrogen and oxygen atoms are in 3H₂O?", o: ["3 hydrogen atoms and 1 oxygen atom", "5 hydrogen atoms and 3 oxygen atoms", "6 hydrogen atoms and 3 oxygen atoms", "6 hydrogen atoms and 1 oxygen atom"], a: 2, e: "The coefficient 3 multiplies the whole formula H₂O, giving 3 × 2 = 6 hydrogen atoms and 3 × 1 = 3 oxygen atoms." }
      ]
    },
    audit: {
      title: "The audit",
      words: [["Law of conservation of mass", "Atoms are rearranged, never created or destroyed, so product mass equals reactant mass."], ["Sealed (closed) system", "A container where nothing enters or escapes, so total mass never changes."], ["Balanced equation", "Symbol equation with equal numbers of each type of atom on both sides."], ["Balancing rule", "Add big coefficients in front of formulae only; never change small subscripts."]],
      qs: [
        { q: "According to the law of conservation of mass, why does the mass of the products equal the mass of the reactants?", o: ["New atoms are created to replace any gas that escapes", "Atoms are destroyed on the left and rebuilt on the right", "Reactants always stay in the exact same state of matter", "Atoms are only rearranged — none are created or destroyed"], a: 3, e: "In a chemical reaction, atoms are only rearranged — never created or destroyed — so total mass stays the same." },
        { q: "Given the unbalanced equation Mg + O₂ → MgO, which equation is correctly balanced?", o: ["Mg + O₂ → MgO₂", "2Mg + O₂ → 2MgO", "Mg₂ + O₂ → 2MgO", "2Mg + 2O₂ → 2MgO"], a: 1, e: "Only big coefficients may be added, never subscripts; 2Mg + O₂ → 2MgO has 2 Mg and 2 O atoms on each side." }
      ]
    },
    heat: {
      title: "The heat round",
      words: [["Exothermic", "Reaction that gives out heat, making the surroundings get hotter."], ["Endothermic", "Reaction that takes in heat, making the surroundings get colder."], ["Combustion", "Burning a fuel in oxygen, releasing energy as an exothermic reaction."], ["Complete combustion", "Burning with plenty of oxygen, giving CO₂, water, blue flame and most energy."], ["Incomplete combustion", "Burning with limited oxygen, giving carbon monoxide, soot, yellow flame and less energy."], ["Carbon monoxide", "Colourless, odourless, toxic gas from incomplete combustion that stops blood carrying oxygen."]],
      qs: [
        { q: "Why is carbon monoxide from incomplete combustion so dangerous?", o: ["It is a thick black soot that blocks lungs immediately", "It is an endothermic gas that freezes the air in a room", "It reacts with water to make a strong acid on the skin", "It is colourless, odourless and toxic, stopping blood from carrying oxygen"], a: 3, e: "Carbon monoxide cannot be seen or smelled and is toxic because it stops your blood carrying oxygen." },
        { q: "Kavya mixes two chemicals in a beaker and the thermometer reading drops from 22 °C to 15 °C. What type of reaction happened, and which way did heat move?", o: ["Endothermic — heat moved from the surroundings into the reaction", "Exothermic — heat moved from the reaction into the surroundings", "Endothermic — the reaction pushed cold out into the thermometer", "Exothermic — heat moved from the surroundings into the reaction"], a: 0, e: "A temperature fall shows an endothermic reaction (endo = enter), which takes in heat from the surroundings." }
      ]
    },
    ferris: {
      title: "Ferris and the reaction families",
      words: [["Oxidation", "A reaction in which a substance gains oxygen."], ["Rusting", "Slow oxidation of iron needing oxygen and water to form hydrated iron oxide."], ["Reduction", "The opposite of oxidation: a reaction where a substance loses oxygen."], ["Thermal decomposition", "Using heat to break one compound down into two or more simpler substances."], ["Neutralisation", "Reaction where an acid and a base form a salt and water."], ["Displacement", "A more reactive element pushes a less reactive element out of its compound."]],
      qs: [
        { q: "What two substances are both needed for an iron nail to rust?", o: ["Oxygen and carbon dioxide", "Oxygen and water", "Water and salt only", "Carbon and heat"], a: 1, e: "Rusting is the oxidation of iron and requires both oxygen and water together; without either one, iron will not rust." },
        { q: "A student heats a metal carbonate until it breaks down into a metal oxide and a gas that turns limewater milky. Which reaction family is this, and what gas was made?", o: ["Neutralisation; oxygen", "Displacement; water vapour", "Thermal decomposition; carbon dioxide", "Oxidation; carbon monoxide"], a: 2, e: "In thermal decomposition, heat breaks a metal carbonate into a metal oxide and carbon dioxide, which turns limewater milky." }
      ]
    },
    speed: {
      title: "The speed round",
      words: [["Rate of reaction", "How fast reactants turn into products when particles collide with enough energy."], ["Concentration", "How many particles fill a space; higher concentration causes more frequent collisions."], ["Surface area", "Crushing a lump into powder exposes more surface, causing more frequent collisions."], ["Catalyst", "A substance that speeds up a reaction without being used up."], ["Enzymes", "Biological catalysts in living things, such as amylase speeding up starch breakdown."], ["Catalytic converter", "Car exhaust metal catalyst like platinum turning toxic carbon monoxide into CO₂."]],
      qs: [
        { q: "What does a catalyst do to a chemical reaction?", o: ["It makes a larger total amount of product and gets used up", "It cools the reaction down so particles collide more slowly", "It changes the products into completely different substances", "It speeds up the reaction without being used up, making the same amount of product"], a: 3, e: "A catalyst gives particles an easier route so the reaction happens faster, making the same products in the same amount while staying unchanged." },
        { q: "A student reacts a whole lump of marble with acid, then repeats the experiment using the same mass of crushed marble powder. What happens with the powder, and why?", o: ["It reacts faster because powder has a larger surface area, so particles collide more often", "It reacts faster because crushing increases the temperature of the acid", "It reacts slower because smaller pieces have less surface area to hit", "It reacts faster and makes twice as much gas because there are more pieces"], a: 0, e: "Crushing a lump into powder increases its surface area so particles collide more often, speeding up the reaction without changing the total product." }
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
