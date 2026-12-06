/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Periodic table", "Chart arranging all 118 known elements in one ordered pattern."], ["Chemical symbol", "Short letter code for an element, such as Na (sodium) or K (potassium)."]],
      qs: [
        { q: "How many known elements are arranged on the periodic table represented by Block 118?", o: ["100", "112", "118", "124"], a: 2, e: "The periodic table arranges all 118 known elements, shown in the episode as 118 flats with one element in each." },
        { q: "A pupil tries to guess chemical symbols from English names and writes S for sodium and P for potassium. Which pair of real symbols corrects both mistakes?", o: ["Na for sodium and K for potassium", "So for sodium and Po for potassium", "Na for sodium and Po for potassium", "So for sodium and K for potassium"], a: 0, e: "Sodium has the chemical symbol Na and potassium has the symbol K, showing that symbols do not always match English spelling." }
      ]
    },
    block: {
      title: "Welcome to Block 118",
      words: [["Element", "Pure substance made of only one kind of atom; cannot be broken down chemically."], ["Atomic number (proton number)", "Number of protons in each atom; sets an element's order in the table."], ["Periodic table box", "Shows an element's chemical symbol, name, atomic number and mass number."], ["Group", "Vertical column of elements running down the periodic table."], ["Period", "Horizontal row of elements across the table, with Period 1 at the top."]],
      qs: [
        { q: "How are the elements arranged in order on the modern periodic table?", o: ["In order of increasing atomic mass", "In alphabetical order of chemical symbols", "In order of increasing density", "In order of increasing atomic (proton) number"], a: 3, e: "Elements are arranged in order of increasing atomic (proton) number, because ordering by mass would place some elements in the wrong family." },
        { q: "Helium has 2 protons and sits in the top horizontal row of the periodic table. What is helium's atomic number, and which row label does it belong to?", o: ["Atomic number 2, in Group 1", "Atomic number 2, in Period 1", "Atomic number 1, in Period 2", "Atomic number 2, in Period 2"], a: 1, e: "Atomic number equals the number of protons (2 for helium), and a horizontal row is a period, with Period 1 at the top." }
      ]
    },
    atom: {
      title: "The flat inspection",
      words: [["Nucleus", "Tiny centre of an atom containing positive protons and uncharged neutrons."], ["Electrons", "Tiny negative particles moving in shells; same number as protons in a neutral atom."], ["Mass number", "Total number of protons plus neutrons in an atom's nucleus."], ["Neutrons", "Uncharged particles in the nucleus; found by mass number minus atomic number."], ["Isotopes", "Atoms of the same element: same number of protons, different numbers of neutrons."], ["Electron shells", "Regions around the nucleus filling from the inside out: up to 2, 8, 8."]],
      qs: [
        { q: "What are isotopes?", o: ["Atoms of the same element with the same number of protons but different numbers of neutrons", "Atoms of different elements with the same number of protons and the same mass number", "Atoms of the same element with different numbers of protons but the same number of neutrons", "Atoms that have lost their outer-shell electrons during a chemical reaction"], a: 0, e: "Isotopes are atoms of the same element (same atomic number) with different numbers of neutrons, like carbon-12 and carbon-14." },
        { q: "A neutral atom has atomic number 13 and mass number 27. How many neutrons does it have, and what is its electron arrangement?", o: ["27 neutrons and electron arrangement 2, 8, 3", "14 neutrons and electron arrangement 2, 8, 4", "13 neutrons and electron arrangement 2, 3, 8", "14 neutrons and electron arrangement 2, 8, 3"], a: 3, e: "Neutrons = mass number − atomic number (27 − 13 = 14), and the 13 electrons fill shells from the inside out (2, 8, 8) as 2, 8, 3." }
      ]
    },
    stacks: {
      title: "Same stack, same layout",
      words: [["Group number", "Equals the number of outer electrons; group members share similar chemical properties."], ["Period number", "Equals the number of occupied electron shells in an atom."], ["Metals", "Left and centre of the table; shiny, conductive, malleable, ductile, high melting points."], ["Non-metals", "Right of the staircase; often dull, brittle, gases, and poor conductors."], ["Metalloid", "Element on the staircase with a mix of metal and non-metal properties."], ["Graphite", "Form of carbon that is a non-metal yet conducts electricity."]],
      qs: [
        { q: "Non-metals sit on the right of the periodic table and are usually poor conductors of electricity. Which non-metal is the famous exception that conducts electricity?", o: ["Hydrogen", "Chlorine", "Graphite (a form of carbon)", "Helium"], a: 2, e: "Graphite is a form of carbon that conducts electricity well even though it is a non-metal." },
        { q: "An element has the electron arrangement 2, 8, 2. Which group and period of the periodic table does it belong to?", o: ["Group 3, Period 2", "Group 2, Period 3", "Group 2, Period 2", "Group 8, Period 3"], a: 1, e: "The group number equals the number of outer electrons (2, so Group 2) and the period number equals the number of shells (3, so Period 3)." }
      ]
    },
    alkali: {
      title: "Free electron, anyone?",
      words: [["Alkali metals", "Group 1 metals (lithium, sodium, potassium); soft, low density, stored under oil, very reactive."], ["Alkali metal with water", "Produces a metal hydroxide (alkaline solution) and hydrogen gas."], ["Group 1 reactivity", "Increases going down Group 1 from lithium to sodium to potassium."], ["Shielding", "Inner electron shells partly block the nucleus's pull on the outer electron."], ["Group 2 metals", "Alkaline earth metals (magnesium, calcium); two outer electrons and less reactive than Group 1."]],
      qs: [
        { q: "When sodium reacts with water, what are the two products formed?", o: ["Sodium oxide and oxygen gas", "Sodium chloride and hydrogen gas", "Sodium hydroxide and oxygen gas", "Sodium hydroxide and hydrogen gas"], a: 3, e: "Sodium + water → sodium hydroxide + hydrogen; sodium hydroxide makes the water alkaline and hydrogen gas is released." },
        { q: "A chemist drops a small piece of an unknown Group 1 metal from below potassium into cold water. Based on the Group 1 trend, what should happen and why?", o: ["It reacts even more violently than potassium because greater distance and shielding let it lose its outer electron more easily", "It reacts more gently than lithium because extra shells pull its outer electron closer to the nucleus and prevent loss", "It reacts more slowly than potassium because reactivity decreases down Group 1 as atoms gain extra inner shells", "It sinks and does not react with cold water because larger Group 1 atoms already have a stable outer shell"], a: 0, e: "Reactivity increases down Group 1 because atoms get bigger with more shielding from inner shells, so the outer electron is lost more easily." }
      ]
    },
    halogens: {
      title: "Chloe just needs one",
      words: [["Halogens", "Reactive Group 7 non-metals with seven outer electrons (fluorine, chlorine, bromine, iodine)."], ["Diatomic molecules", "Pairs of atoms joined together, such as chlorine gas (Cl₂)."], ["Halogen states", "Change from gas to liquid to solid down Group 7 as melting points rise."], ["Group 7 reactivity", "Decreases down Group 7; bigger atoms and more shielding make gaining an electron harder."], ["Displacement reaction", "A more reactive halogen pushes a less reactive halogen out of its compound."], ["Sodium chloride", "Table salt, formed when sodium transfers one outer electron to chlorine for full shells."]],
      qs: [
        { q: "Which option correctly matches chlorine, bromine and iodine to their colour and state at room temperature?", o: ["Chlorine: red-brown liquid; Bromine: green-yellow gas; Iodine: pale yellow gas", "Chlorine: pale yellow gas; Bromine: dark grey solid; Iodine: red-brown liquid", "Chlorine: green-yellow gas; Bromine: red-brown liquid; Iodine: dark grey solid", "Chlorine: dark grey solid; Bromine: pale yellow gas; Iodine: green-yellow gas"], a: 2, e: "Melting points rise down Group 7: chlorine is a green-yellow gas, bromine is a red-brown liquid, and iodine is a dark grey solid." },
        { q: "Iodine sits below chlorine in Group 7. A student adds iodine to a solution of sodium chloride. What will happen, and why?", o: ["Iodine displaces chlorine to form sodium iodide and chlorine gas, because reactivity increases going down Group 7", "No displacement occurs, because iodine is less reactive than chlorine and cannot push chlorine out of its compound", "Iodine displaces sodium to form chlorine bromide, because solid halogens always replace gases in a compound", "No reaction occurs, because halogens already have full outer shells and never react with other elements"], a: 1, e: "Reactivity decreases down Group 7, so iodine is less reactive than chlorine and cannot displace chlorine from sodium chloride." }
      ]
    },
    penthouse: {
      title: "The penthouse and the empty flat",
      words: [["Noble gases (Group 0)", "Unreactive (inert) gases on the far right (helium, neon, argon) with full outer shells."], ["Inert", "Unreactive; a full outer shell is stable, with nothing to gain, lose or share."], ["Full outer shell", "Stable filled outer shell (2 for helium; 8 for neon and argon)."], ["Noble gas uses", "Helium lifts balloons, chills MRIs; neon lights signs; argon fills bulbs and shields welding."], ["Dmitri Mendeleev", "Russian chemist (1869) who grouped elements by properties and left gaps for undiscovered ones."], ["Germanium", "Element discovered in 1886 whose properties matched Mendeleev's gap prediction, confirming his table."]],
      qs: [
        { q: "Why are Group 0 noble gases such as helium, neon and argon unreactive (inert)?", o: ["Their outer shell is already full and very stable, so they have no tendency to gain, lose or share electrons", "Their outer electron shell is completely empty, so they have no outer electrons available to take part in reactions", "They are light gases at room temperature, and gases are too spread out to react with other elements", "Their inner shells completely block the nucleus, making them lose electrons too slowly to form any compounds"], a: 0, e: "Noble gases are inert because they have a full outer shell (2 for helium; 2, 8 for neon; 2, 8, 8 for argon), which is very stable." },
        { q: "A chemist in 1875 discovers a new element, but its properties do not match the group of the next empty space in Mendeleev's table. What would Mendeleev's approach tell the chemist to do?", o: ["Force the element into that next space anyway so the table has no empty gaps", "Move the element into Group 0 because unusual elements are always unreactive noble gases", "Discard the periodic table because one mismatch proves there is no real pattern in nature", "Leave a gap for an undiscovered element and place the new element in the group matching its properties"], a: 3, e: "Mendeleev grouped elements by similar properties and left gaps where the pattern broke, predicting undiscovered elements like germanium." }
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
