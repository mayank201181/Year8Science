/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Atom", "Tiny particle all matter is made of; smallest particle of an element."], ["Noble gas", "An unreactive gas that hardly reacts with anything and does not bond."], ["Argon", "A noble gas whose atoms stay single and hardly react; 'lazy' in Greek."]],
      qs: [
        { q: "Which statement best describes a noble gas like argon?", o: ["It bonds rapidly with almost every other atom it meets", "It can only exist when bonded to another gas", "It hardly reacts with anything and does not bond", "It is made of particles much larger than atoms"], a: 2, e: "Argon is a noble gas, meaning its atoms hardly react with anything and stay unbonded." },
        { q: "If argon atoms are placed in a container with other atoms that are looking to bond, what is most likely to happen to the argon atoms?", o: ["They will stay single and remain unbonded", "They will quickly bond with every nearby atom", "They will split apart into smaller particles to react", "They will immediately vanish from the container"], a: 0, e: "Because argon is a noble gas that hardly reacts with anything, its atoms stay single and do not bond." }
      ]
    },
    singles: {
      title: "The singles",
      words: [["Element", "Substance made of only one type of atom; cannot be broken down chemically."], ["Periodic table", "The organised table listing the roughly 118 known elements."], ["Chemical symbol", "One- or two-letter element shorthand: first letter capital, second letter lower case."], ["Co vs CO", "Co is the element cobalt; CO is carbon and oxygen bonded together."]],
      qs: [
        { q: "Which statement accurately defines an element?", o: ["A substance made of two or more different types of atom bonded together", "A substance made of only one type of atom that cannot be broken down chemically", "A substance that can be broken down into simpler atoms by a chemical reaction", "A substance whose chemical symbol is always written with two capital letters"], a: 1, e: "An element contains only one type of atom and cannot be broken down into anything simpler by a chemical reaction." },
        { q: "A student writes 'CO' when asked for the chemical symbol of the metal cobalt. Why is this wrong, and what should they write instead?", o: ["CO means carbon only; the symbol for cobalt should use two lower-case letters", "CO means two cobalt atoms; the symbol for cobalt should be a single capital C", "Nothing is wrong; every two-letter chemical symbol uses two capital letters", "CO means carbon monoxide (carbon and oxygen bonded); cobalt should be written Co"], a: 3, e: "Chemical symbols follow 'big then small': cobalt is Co, while two capitals (CO) means carbon monoxide—carbon and oxygen bonded together." }
      ]
    },
    match: {
      title: "The perfect match",
      words: [["Compound", "Two or more different elements chemically bonded together in a fixed ratio."], ["Chemical formula", "Shorthand showing a compound's elements and fixed atom ratio, like H₂O or NaCl."], ["Fixed ratio", "A compound's elements always bond in the exact same proportion."], ["Subscript", "Small number counting the atom before it; no number means one atom."], ["Chemical reaction", "Process needed to make a compound or split it back into elements."]],
      qs: [
        { q: "How do a compound's properties compare with the elements that make it?", o: ["It always keeps the exact properties of the most reactive element", "It has half the properties of each element joined inside it", "It keeps the same properties unless it is split up again", "It has completely different properties from the elements that make it"], a: 3, e: "A compound has different properties from its elements—explosive sodium and toxic chlorine bond to form edible sodium chloride (NaCl)." },
        { q: "What ratio of atoms does the chemical formula CO₂ show for carbon dioxide?", o: ["Two carbon atoms bonded to one oxygen atom", "One carbon atom bonded to two oxygen atoms", "One carbon atom bonded to one oxygen atom", "Two carbon atoms bonded to two oxygen atoms"], a: 1, e: "No number after C means one carbon atom, and the subscript 2 counts only the O before it: two oxygen atoms, chemically bonded." }
      ]
    },
    flat: {
      title: "Just flatmates",
      words: [["Molecule", "Two or more atoms joined together by chemical bonds (element or compound)."], ["Mixture", "Two or more substances mixed, not bonded; any ratio; separated by physical methods."], ["Particle picture", "Diagram where circles are atoms, colours show types, and joined circles are bonded."], ["Alloy", "A mixture of metals (or metal and carbon), such as brass or steel."], ["Air", "A mixture of gases not bonded together: about 78% nitrogen, 21% oxygen, 1% argon."]],
      qs: [
        { q: "Which statement is true of a mixture, such as air, sea water, or brass?", o: ["Its substances are not bonded, keep their own properties, and separate by physical methods", "Its substances are chemically bonded together in a fixed ratio that cannot change", "Its substances always need a chemical reaction before they can be separated", "Every atom inside it must be the exact same type and colour"], a: 0, e: "A mixture's substances are not chemically bonded, can be in any ratio, keep their own properties, and can be separated by physical methods." },
        { q: "A particle picture shows identical blue circles joined in pairs, with no other colours shown. What does it represent?", o: ["A compound, because the circles are joined together by chemical bonds", "A mixture, because two separate atoms are found in every pair", "An element made of molecules, because every atom is the same type", "An alloy, because identical atoms are bonded into pairs"], a: 2, e: "All circles are the same colour (one type of atom), so it is an element; joining in pairs makes them element molecules like N₂ or O₂." }
      ]
    },
    swim: {
      title: "Sal goes for a swim",
      words: [["Pure substance", "One single element or one single compound only; melts at one sharp temperature."], ["Impurity", "Mixed-in substance that lowers melting point, raises boiling point, and creates a range."], ["Solute & solvent", "Solute is what dissolves; solvent is the liquid it dissolves in, forming a solution."], ["Insoluble", "A substance, such as sand in water, that does not dissolve."], ["Saturated & solubility", "Saturated: no more dissolves; solubility is the maximum that dissolves, usually rising with temperature."], ["Concentration", "Amount of solute in a given volume: few particles is dilute, many is concentrated."]],
      qs: [
        { q: "How does adding an impurity affect a substance's melting point and boiling point?", o: ["It raises the melting point and lowers the boiling point to new sharp values", "It keeps both the melting point and boiling point sharp and completely unchanged", "It lowers the melting point, raises the boiling point, and spreads them over a range", "It raises both the melting point and the boiling point by the exact same amount"], a: 2, e: "Impurities lower the melting point, raise the boiling point, and spread melting and boiling over a range instead of one sharp temperature." },
        { q: "You dissolve 15 g of sugar completely in 100 g of water. Which statement is correct?", o: ["Sugar is the solute, water is the solvent, and the solution's mass is 115 g", "Water is the solute, sugar is the solvent, and the solution's mass is 115 g", "Sugar is the solute, water is the solvent, and the solution's mass stays 100 g", "Sugar is insoluble, water is the solute, and the solution's mass drops to 85 g"], a: 0, e: "Sugar is the solute (what dissolves) and water is the solvent; dissolved particles are not destroyed, so 15 g + 100 g = 115 g." }
      ]
    },
    evict: {
      title: "Eviction night",
      words: [["Filtration", "Separates an insoluble solid from a liquid using filter paper in a funnel."], ["Residue & filtrate", "Residue is the solid trapped on filter paper; filtrate is the liquid passing through."], ["Evaporation", "Heating a solution so the solvent evaporates, leaving the dissolved solid behind."], ["Crystallisation", "Heat until saturated, cool slowly so neat crystals grow, then filter and dry them."], ["Simple distillation", "Recovers pure liquid from a solution by boiling it and condensing the vapour."], ["Fractional distillation", "Separates liquids with different boiling points; the lowest boiling point comes off first."]],
      qs: [
        { q: "During filtration, what are the scientific names for the solid trapped on the filter paper and the liquid that passes through?", o: ["Solute on the paper; solvent passing through", "Filtrate on the paper; residue passing through", "Vapour on the paper; condenser passing through", "Residue on the paper; filtrate passing through"], a: 3, e: "The insoluble solid trapped on the filter paper is the residue, and the liquid that passes through is the filtrate." },
        { q: "You have a beaker of salt water and want to collect pure liquid water from it. Which method should you use, and why?", o: ["Filtration, because the tiny holes in filter paper trap dissolved salt", "Simple distillation, because boiling and condensing collects the pure liquid water", "Evaporation, because heating removes the salt and leaves pure water behind", "Crystallisation, because cooling slowly turns the salt water into pure water"], a: 1, e: "Dissolved salt passes through filter paper and evaporation only keeps the solid; simple distillation boils and condenses the water to keep the liquid." }
      ]
    },
    band: {
      title: "The band breaks up",
      words: [["Chromatography", "Separates coloured substances, like ink dyes, by how far each travels up paper."], ["Matching spots", "Spots ending up level on chromatography paper are very likely the same substance."], ["Immiscible", "Liquids, such as oil and water, that do not mix and form layers."], ["Separating funnel", "Glass funnel with a tap that drains the lower layer of immiscible liquids."], ["Magnetic separation", "Uses a magnet to remove magnetic metals (iron, steel, nickel, cobalt) from mixtures."]],
      qs: [
        { q: "Why do the different dyes in black ink separate during chromatography?", o: ["Each dye travels a different distance depending on its solubility and how much it sticks to paper", "Each dye has a different boiling point and evaporates at a different height up the paper", "Some dyes are magnetic and are pulled further up the chromatography paper than others", "The ink reacts chemically with the pencil line at the bottom to make new colours"], a: 0, e: "As the solvent soaks up the paper, each dye travels a different distance depending on how soluble it is and how strongly it sticks to the paper." },
        { q: "Oil and water are immiscible liquids, with the less dense oil floating on top. How should you separate them?", o: ["Use a magnet to attract and lift the less dense oil layer off the top", "Pour both liquids through filter paper so the oil stays trapped as the residue", "Spot the mixture on chromatography paper so the two liquids separate into bands", "Use a separating funnel and open the tap to drain the lower water layer first"], a: 3, e: "Oil and water do not mix and form layers; in a separating funnel, opening the tap drains the lower water layer first, then you close it at the boundary." }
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
