/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Neutralise", "React an acid with an alkali to cancel it out."], ["Universal indicator", "Changes colour with pH: red when very acidic, green when neutral."], ["pH", "A measure of how acidic or alkaline a solution is."]],
      qs: [
        { q: "What does universal indicator do when added to a solution?", o: ["It turns every acid into pure water", "It changes colour depending on the pH of the solution", "It stops an alkali from reacting with an acid", "It measures how hot the beaker becomes"], a: 1, e: "Universal indicator changes colour with pH, showing whether a solution is acidic, neutral or alkaline." },
        { q: "A beaker of acid contains universal indicator and looks red. How should Kavya neutralise it?", o: ["Add alkali drop by drop until the indicator turns green", "Add more acid drop by drop until the indicator turns bright red", "Leave the beaker untouched until the red colour fades away", "Pour out half of the acid until the indicator turns colourless"], a: 0, e: "Adding alkali drop by drop neutralises the acid, changing universal indicator from red (very acidic) to green." }
      ]
    },
    couple: {
      title: "Meet the happy couple",
      words: [["Acid", "Releases hydrogen ions (H⁺) in water and tastes sour."], ["Base", "A substance that neutralises an acid; many are metal oxides or hydroxides."], ["Alkali", "A soluble base (dissolves in water); releases hydroxide ions and feels soapy."], ["pH scale", "Scale from 0 to 14: below 7 acidic, 7 neutral, above 7 alkaline."], ["Neutral", "Neither acidic nor alkaline; has pH 7, such as pure water."]],
      qs: [
        { q: "What makes an alkali different from other bases?", o: ["An alkali is a base that tastes sour", "An alkali is a base with a pH below 7", "An alkali is a base that dissolves in water", "An alkali is a base that cannot neutralise acids"], a: 2, e: "An alkali is a soluble base that dissolves in water, so all alkalis are bases, but not all bases are alkalis." },
        { q: "Four solutions have pH values of 2, 5, 7 and 13. Which solution is the most acidic?", o: ["The solution with pH 13", "The solution with pH 7", "The solution with pH 5", "The solution with pH 2"], a: 3, e: "Values below 7 are acidic and the lower the pH number, the more acidic the solution, so pH 2 is the most acidic." }
      ]
    },
    colours: {
      title: "Colour coordination",
      words: [["Litmus", "Indicator turning red in acid and blue in alkali; gives no pH number."], ["Universal indicator", "Mixture of dyes showing pH: red–yellow acidic, green neutral, blue–purple alkaline."], ["Acid strength", "How fully an acid ionises in water: strong ionises fully, weak only partly."], ["Concentration", "How much acid is in water: lots is concentrated, a little is dilute."], ["Corrosive", "Hazard that attacks and destroys living tissue such as skin and eyes."], ["Irritant", "Milder hazard common in dilute acids and alkalis, causing redness or itching."]],
      qs: [
        { q: "What does the strength of an acid describe?", o: ["How much acid is dissolved in a given volume of water", "How fully the acid ionises (splits into ions) in water", "How quickly the acid changes colour when litmus is added", "How much water has evaporated from the beaker"], a: 1, e: "Strength is how fully an acid ionises in water (strong ionises fully, weak partly), unlike concentration." },
        { q: "A cleaning liquid turns universal indicator purple. What does this show, and what colour would it turn litmus?", o: ["Very acidic (about pH 0–2); turns litmus red", "Neutral (pH 7); turns litmus green", "Alkaline (about pH 12–14); turns litmus blue", "Slightly acidic (about pH 5–6); turns litmus blue"], a: 2, e: "Purple universal indicator indicates an alkaline solution (about pH 12–14), and alkalis turn litmus blue." }
      ]
    },
    ceremony: {
      title: "The ceremony",
      words: [["Neutralisation", "Chemical reaction where an acid and base cancel out, moving pH towards 7."], ["Neutralisation equation", "Acid + base → salt + water, forming new substances rather than diluting."], ["Water formation", "H⁺ ions from acid join OH⁻ ions from alkali to form water (H₂O)."], ["Amounts matter", "Too little alkali leaves excess acid (acidic); too much makes the solution alkaline."], ["Everyday neutralisation", "Indigestion tablets neutralise excess stomach acid; farmers spread lime on acidic soil."]],
      qs: [
        { q: "In neutralisation, what products are formed when an acid reacts with a base such as a metal hydroxide?", o: ["A salt and water", "Only a more dilute acid", "A salt and an alkali", "Only pure water"], a: 0, e: "Neutralisation follows acid + base → salt + water, as H⁺ ions from the acid join OH⁻ ions to form water." },
        { q: "Kavya adds alkali drop by drop to hydrochloric acid containing universal indicator, and accidentally squeezes in too much alkali. What is the mixture now?", o: ["Exactly pH 7, because mixing any acid and alkali always gives pH 7", "Still acidic, because extra alkali only dilutes the acid", "Pure water only, because extra alkali disappears after neutralisation", "Alkaline (pH above 7), because excess alkali is left over"], a: 3, e: "Amounts matter in neutralisation: adding too much alkali leaves unreacted alkali, making the mixture alkaline." }
      ]
    },
    crasher: {
      title: "The wedding crasher",
      words: [["Acid + metal", "Acid + metal → salt + hydrogen; the metal replaces hydrogen, causing fizzing."], ["Hydrogen gas", "Gas released as bubbles when a metal like magnesium reacts with dilute acid."], ["Hydrogen test", "Hold a lit splint at the tube mouth; hydrogen gives a squeaky pop."], ["Naming salts", "A salt's first name comes from the metal; its second from the acid."], ["Salt endings", "Hydrochloric acid makes chlorides, sulfuric acid makes sulfates, nitric acid makes nitrates."]],
      qs: [
        { q: "How do you test for the hydrogen gas released when magnesium reacts with dilute acid?", o: ["Add universal indicator to the gas; it turns bright green immediately", "Hold red litmus paper at the tube mouth; it turns dark blue", "Hold a lit splint at the tube mouth; it gives a squeaky pop", "Cool the test tube in water; the gas turns into solid salt"], a: 2, e: "Holding a lit splint at the mouth of the tube gives a squeaky pop as hydrogen burns explosively." },
        { q: "What are the products when magnesium reacts with dilute sulfuric acid?", o: ["Magnesium sulfide and water", "Magnesium sulfate and hydrogen", "Magnesium sulfate and water", "Magnesium chloride and hydrogen"], a: 1, e: "Acid + metal → salt + hydrogen, and sulfuric acid forms a sulfate (not sulfide), giving magnesium sulfate and hydrogen." }
      ]
    },
    seating: {
      title: "The seating plan",
      words: [["Reactivity series", "Metals ordered from most reactive (potassium) to least reactive (gold)."], ["Position of hydrogen", "Metals above hydrogen react with dilute acids; copper, silver and gold below do not."], ["Acid reaction speed", "Higher metals fizz faster in dilute acid: magnesium vigorous, zinc steady, iron slow."], ["Unreactive metals", "Least reactive metals like gold are found naturally as pure metals."], ["Metal + water", "Metal + water → metal hydroxide + hydrogen, making the leftover solution alkaline."]],
      qs: [
        { q: "When sodium reacts with cold water, what products form and is the leftover solution acidic, neutral or alkaline?", o: ["Sodium oxide and oxygen; the solution stays neutral", "Sodium chloride and hydrogen; the solution becomes acidic", "Sodium hydroxide and water; the solution becomes acidic", "Sodium hydroxide and hydrogen; the solution becomes alkaline"], a: 3, e: "Metal + water → metal hydroxide + hydrogen, and dissolved sodium hydroxide is an alkali, making the water alkaline." },
        { q: "A student places pieces of magnesium, zinc, iron and silver into identical tubes of dilute hydrochloric acid. Which result matches the reactivity series?", o: ["Magnesium fizzes vigorously, zinc steadily, iron slowly, and silver does not react", "Silver fizzes vigorously, iron steadily, zinc slowly, and magnesium does not react", "All four metals fizz at the same speed because the acid is identical", "Magnesium and silver both fizz vigorously, while zinc and iron do not react"], a: 0, e: "Magnesium > zinc > iron > (hydrogen) > silver: higher metals fizz faster, and silver is below hydrogen so it does not react." }
      ]
    },
    party: {
      title: "Drama at the after-party",
      words: [["Displacement", "A more reactive metal pushes a less reactive metal out of its compound."], ["Acid + metal carbonate", "Acid + metal carbonate → salt + water + carbon dioxide."], ["Carbon dioxide test", "Bubble the gas through limewater; carbon dioxide turns limewater milky."], ["Metal + oxygen", "Metal + oxygen → metal oxide; magnesium burns with a bright white flame."], ["Oxygen test", "Push a glowing splint into the gas; oxygen makes it relight."], ["Making salt crystals", "React acid with excess base, filter off excess, evaporate some water, cool slowly."]],
      qs: [
        { q: "Which pair correctly matches the gas tests for carbon dioxide and oxygen?", o: ["Carbon dioxide relights a glowing splint; oxygen turns limewater milky", "Carbon dioxide turns limewater milky; oxygen relights a glowing splint", "Carbon dioxide gives a squeaky pop; oxygen turns limewater milky", "Carbon dioxide turns limewater milky; oxygen gives a squeaky pop"], a: 1, e: "Carbon dioxide turns limewater milky (cloudy), whereas oxygen relights a glowing splint." },
        { q: "Zinc is above copper in the reactivity series. What happens when zinc is placed in blue copper sulfate solution?", o: ["Nothing happens, because zinc cannot react with a copper salt", "Copper displaces zinc, making the blue solution even darker", "Zinc displaces copper, forming zinc sulfate and copper as the blue fades", "Zinc neutralises copper sulfate, forming copper oxide and water"], a: 2, e: "Zinc is more reactive than copper, so it displaces copper: zinc + copper sulfate → zinc sulfate + copper." }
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
