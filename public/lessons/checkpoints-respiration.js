/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Mitochondrion", "Tiny cell structure ('powerhouse of the cell') where most energy is released."], ["Muscle cell", "Active body cell packed with hundreds of mitochondria to supply energy."]],
      qs: [
        { q: "What is the scientific name for the tiny 'powerhouse' structure inside each cell?", o: ["Nucleus", "Mitochondrion", "Chloroplast", "Ribosome"], a: 1, e: "A mitochondrion is the tiny cell structure known as the 'powerhouse of the cell' where energy is released." },
        { q: "Before a big race, why does a single cell inside Kavya's thigh contain hundreds of mitochondria rather than just one?", o: ["Each mitochondrion stops working permanently after one race", "Mitochondria only work while a person is asleep", "Muscle cells need a large, continuous supply of energy", "Thigh muscles can only contain a single cell in total"], a: 2, e: "Muscle cells are packed with hundreds of constantly working mitochondria to supply the large amount of energy needed." }
      ]
    },
    delivery: {
      title: "The breakfast delivery",
      words: [["Glucose", "Sugar from digested food storing chemical energy; the fuel for respiration."], ["Aerobic respiration", "Chemical reaction using oxygen (O₂) inside mitochondria to release energy from glucose."], ["Aerobic word equation", "Glucose + oxygen → carbon dioxide + water (+ energy released)."], ["Symbol equation", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O; balanced with equal atoms each side."], ["Carbon dioxide", "Waste gas (CO₂) carried by blood to the lungs and breathed out."], ["Releases energy", "Transfers chemical energy stored in glucose; respiration never makes or creates energy."]],
      qs: [
        { q: "Which is the correctly balanced symbol equation for aerobic respiration?", o: ["C₆H₁₂O₆ + O₂ → CO₂ + H₂O", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "C₆H₁₂O₆ + 6CO₂ → 6O₂ + 6H₂O", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O"], a: 3, e: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O balances with 6 carbon, 12 hydrogen and 18 oxygen atoms on both sides." },
        { q: "A student writes in an exam: 'Aerobic respiration makes energy from glucose and oxygen.' Why would an examiner mark this wording wrong?", o: ["Energy cannot be created; respiration releases energy already stored in glucose", "Aerobic respiration happens without using any oxygen", "Glucose is a waste product breathed out through the lungs", "Carbon dioxide is the fuel that stores energy for respiration"], a: 0, e: "Energy cannot be made or created; aerobic respiration releases the chemical energy already stored in glucose's bonds." }
      ]
    },
    energy: {
      title: "Where does the energy go?",
      words: [["Movement", "Muscles use energy released by respiration to contract and move."], ["Growth and repair", "Using energy to build new cells and large molecules like proteins."], ["Keeping warm", "Mammals and birds use released energy to keep a steady body temperature."], ["Mitochondria number", "Cells with higher energy demands, like muscle cells, contain many more mitochondria."], ["Folded inner membrane", "Folds inside each mitochondrion giving a large surface area for respiration reactions."]],
      qs: [
        { q: "Why is the inner membrane of a mitochondrion folded?", o: ["To stop oxygen from reaching the cell", "To give a large surface area for respiration reactions", "To cool body temperature down below 37 °C", "To prevent muscle cells from contracting"], a: 1, e: "Folding the inner membrane creates a large surface area, giving more room for respiration reactions to take place." },
        { q: "A scientist examines two animal cells under a microscope. Cell X contains about 2,000 mitochondria, whereas Cell Y contains only 20. What can the scientist predict about Cell X?", o: ["Cell X cannot grow, repair itself or make proteins", "Cell X never carries out aerobic respiration", "Cell X belongs to an organism that cannot move", "Cell X has a much higher energy demand than Cell Y"], a: 3, e: "Active cells with high energy needs, such as muscle cells, are packed with many more mitochondria than less active cells." }
      ]
    },
    breathing: {
      title: "Respiration is NOT breathing",
      words: [["Breathing", "Physical process moving air in and out of lungs using muscles and ribs."], ["Respiration", "Chemical reaction inside every living cell that releases energy from glucose."], ["Plant respiration", "Plant cells respire continuously, day and night, just like all living cells."], ["Photosynthesis", "Process in plants that stores light energy in glucose, only in the light."]],
      qs: [
        { q: "What is the difference between breathing and respiration?", o: ["Breathing happens inside mitochondria; respiration happens in the lungs", "Breathing only happens in plants; respiration only happens in animals", "Breathing moves air in and out of the lungs; respiration is a chemical reaction in cells", "Breathing releases energy from glucose; respiration stores light energy in glucose"], a: 2, e: "Breathing is the physical movement of air in and out of lungs, while respiration is a chemical reaction inside every living cell." },
        { q: "Fern is a green pot plant on a windowsill. At midnight in a completely dark room, which process is taking place in Fern's cells?", o: ["Respiration only", "Photosynthesis only", "Both photosynthesis and respiration", "Neither photosynthesis nor respiration"], a: 0, e: "Plant cells respire continuously day and night, whereas photosynthesis only happens when there is light." }
      ]
    },
    race: {
      title: "The eight hundred metres",
      words: [["Anaerobic respiration", "Respiration without oxygen when muscles need energy faster than oxygen arrives."], ["Human anaerobic equation", "Glucose → lactic acid (+ a little energy); no oxygen is used."], ["Lactic acid", "Substance produced in human muscles during anaerobic respiration when oxygen runs short."], ["Less energy released", "Glucose is only partly broken down anaerobically, releasing much less energy."], ["Muscle fatigue", "Tired, aching muscles caused by lactic acid building up during hard exercise."]],
      qs: [
        { q: "What is the word equation for anaerobic respiration in human muscle cells?", o: ["Glucose + oxygen → lactic acid", "Glucose → lactic acid + carbon dioxide", "Glucose → lactic acid (+ a little energy)", "Glucose → carbon dioxide + water"], a: 2, e: "Human anaerobic respiration uses no oxygen and breaks glucose down into lactic acid, releasing a small amount of energy." },
        { q: "A sprinter runs at full speed so fast that blood cannot deliver enough oxygen to their leg muscles. What happens inside those muscle cells?", o: ["They switch to photosynthesis to make extra oxygen", "They switch to anaerobic respiration, building up lactic acid and causing muscle fatigue", "They stop releasing any energy until the race finishes", "They carry out aerobic respiration faster without using oxygen"], a: 1, e: "Without enough oxygen, muscle cells switch to anaerobic respiration, which builds up lactic acid and causes tired, aching muscles." }
      ]
    },
    debt: {
      title: "Paying the oxygen debt",
      words: [["Oxygen debt", "Extra oxygen needed after exercise to break down built-up lactic acid."], ["Post-exercise breathing", "Breathing hard after stopping exercise supplies extra oxygen to clear lactic acid."], ["Aerobic vs anaerobic", "Aerobic uses oxygen for lots of energy; anaerobic uses none for little energy."]],
      qs: [
        { q: "What is meant by an 'oxygen debt'?", o: ["The extra oxygen needed after exercise to break down lactic acid", "The carbon dioxide stored inside lungs during a race", "The oxygen produced by muscle cells during anaerobic respiration", "A shortage of glucose caused by eating too little food"], a: 0, e: "Oxygen debt is the extra oxygen the body must take in after hard exercise to break down the lactic acid built up in muscles." },
        { q: "Two minutes after finishing a hard sprint, Maya is sitting completely still on the grass yet still panting heavily. Why is she still breathing so hard?", o: ["Her leg muscles are still making new lactic acid while resting", "Her lungs are cooling her leg muscles down with cold air", "Her cells have stopped carrying out aerobic respiration permanently", "Her body is taking in extra oxygen to break down the lactic acid built up during the sprint"], a: 3, e: "Heavy breathing after exercise supplies the extra oxygen needed to repay the oxygen debt and break down lactic acid." }
      ]
    },
    bao: {
      title: "Cousin Bao from the bakery",
      words: [["Yeast", "Single-celled fungus that respires anaerobically by fermentation when oxygen is absent."], ["Fermentation", "Anaerobic respiration in yeast: glucose → ethanol + carbon dioxide (+ little energy)."], ["Bread-making", "Carbon dioxide gas bubbles from yeast fermentation make bread dough rise."], ["Ethanol", "Alcohol made by yeast fermentation; evaporates when baking and used in brewing."], ["Limewater test", "Test for carbon dioxide: clear limewater turns milky (cloudy) when CO₂ bubbles through."]],
      qs: [
        { q: "What are the products of anaerobic respiration (fermentation) in yeast?", o: ["Lactic acid only", "Carbon dioxide and water", "Glucose and oxygen", "Ethanol and carbon dioxide"], a: 3, e: "In yeast fermentation, glucose is broken down without oxygen into ethanol and carbon dioxide, releasing a little energy." },
        { q: "A student lets yeast ferment glucose without oxygen and bubbles the gas produced through clear limewater. What happens to the limewater, and why?", o: ["It stays clear because fermentation produces only lactic acid", "It turns milky because fermentation produces carbon dioxide", "It turns milky because fermentation produces oxygen gas", "It stays clear because yeast fermentation produces only ethanol"], a: 1, e: "Yeast fermentation releases carbon dioxide gas, which turns clear limewater milky (cloudy)." }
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
