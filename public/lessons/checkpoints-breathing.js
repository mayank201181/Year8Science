/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Diaphragm", "Dome-shaped muscle under the lungs that contracts and relaxes for every breath."], ["Lungs", "Two breathing organs in the chest handling about 20,000 breaths every day."]],
      qs: [
        { q: "What and where is the diaphragm?", o: ["A flat bone protecting the front of the chest", "A dome-shaped sheet of muscle under the lungs", "A thin layer of muscle wrapping around the heart", "A vertical wall dividing the left and right lungs"], a: 1, e: "The diaphragm is the dome-shaped sheet of muscle under the lungs that contracts and relaxes for every breath." },
        { q: "Even when Kavya sits completely still on a Saturday, she takes roughly 20,000 breaths a day. What must her diaphragm be doing while she rests?", o: ["Staying completely relaxed until she starts moving around", "Staying tightly contracted so her lungs do not move", "Repeatedly contracting and relaxing for every breath", "Stopping completely whenever she rests or sleeps"], a: 2, e: "Even at rest, breathing never stops, so the diaphragm must repeatedly contract and relax for every breath." }
      ]
    },
    arrivals: {
      title: "Arrivals: the long way down",
      words: [["Nose", "Best airway entrance; it warms, moistens, and filters incoming air."], ["Trachea (windpipe)", "Main airway held open by C-shaped cartilage rings so it cannot collapse."], ["Goblet cells", "Airway lining cells that produce sticky mucus to trap dust and germs."], ["Ciliated cells", "Lining cells with tiny hairs (cilia) that sweep mucus up to the throat."], ["Bronchi & bronchioles", "Two bronchi split from the trachea and branch into smaller tubes called bronchioles."], ["Alveoli (singular: alveolus)", "Tiny air sacs at the very ends of the smallest bronchioles."]],
      qs: [
        { q: "In what order does inhaled air travel after entering through the nose?", o: ["Trachea → bronchi → bronchioles → alveoli", "Trachea → bronchioles → bronchi → alveoli", "Bronchi → trachea → bronchioles → alveoli", "Trachea → alveoli → bronchioles → bronchi"], a: 0, e: "Air travels from the nose to the trachea, then bronchi, then smaller bronchioles, ending at the alveoli." },
        { q: "A student breathes in dust and bacteria on a windy walk. How does the lining of the trachea protect the lungs?", o: ["Cartilage rings trap the dust so it stays stuck in the neck", "Ciliated cells produce sticky mucus, and goblet cells sweep it down into the lungs", "Goblet cells dry out the air so germs cannot survive in the bronchi", "Goblet cells produce sticky mucus to trap them, and ciliated cells sweep it up to the throat"], a: 3, e: "Goblet cells make sticky mucus to trap dust and germs, while cilia on ciliated cells sweep it up to the throat to be swallowed." }
      ]
    },
    ground: {
      title: "Ground operations",
      words: [["Breathing (ventilation)", "Physical movement of air in and out of the lungs using muscles."], ["Intercostal muscles", "Muscles between the ribs that pull the ribcage up and out when contracting."], ["Inhalation (breathing in)", "Diaphragm and intercostals contract; volume rises, pressure falls, and air is pushed in."], ["Exhalation (breathing out)", "Diaphragm and intercostals relax; volume falls, pressure rises, and air is pushed out."], ["Pressure–volume rule", "Bigger chest volume lowers air pressure; gas moves from high to low pressure."]],
      qs: [
        { q: "What happens to the diaphragm and intercostal muscles when you breathe in?", o: ["Both relax, so the diaphragm domes up and the ribs drop down and in", "The diaphragm contracts and domes up, while the intercostal muscles relax", "Both contract, so the diaphragm flattens and the ribs move up and out", "The lung muscles contract directly to pull the ribs upward"], a: 2, e: "During inhalation, both the diaphragm and intercostal muscles contract, flattening the diaphragm and pulling the ribs up and out." },
        { q: "A student says, 'My lungs suck air in using their own muscles.' Using the pressure–volume rule, why does air actually enter the lungs?", o: ["Lung muscles contract to pull air directly from outside into the chest", "Chest volume increases, lowering pressure inside below outside air pressure so air is pushed in", "Chest volume decreases, raising pressure inside so outside air rushes in to match it", "Chest volume increases, raising pressure inside above outside air pressure so air enters"], a: 1, e: "Lungs have no muscles; increasing chest volume drops internal pressure below outside pressure, so outside air pushes in." }
      ]
    },
    gates: {
      title: "Gate 271,000,004",
      words: [["Gas exchange", "Swapping O₂ and CO₂ between alveolar air and blood by diffusion."], ["Diffusion", "Passive spreading of gases from high concentration to low concentration."], ["Capillaries", "Tiniest blood vessels wrapped around each alveolus for fast gas exchange."], ["Haemoglobin", "Substance inside red blood cells that picks up and carries oxygen."], ["Alveoli adaptations (TIMS)", "Thin one-cell walls, rich blood supply, moist lining, and huge surface area."], ["Respiration", "Chemical reaction in cells that releases energy from glucose using oxygen."]],
      qs: [
        { q: "During gas exchange in an alveolus, how do oxygen and carbon dioxide move?", o: ["Oxygen is actively pumped into the blood, while CO₂ diffuses into the air", "Oxygen diffuses from blood into the alveolus, and CO₂ diffuses from air into blood", "Both oxygen and CO₂ diffuse from the alveolus into the blood together", "Oxygen diffuses from the alveolus into blood, and CO₂ diffuses from blood into the alveolus"], a: 3, e: "Gas exchange is passive diffusion down concentration gradients: O₂ diffuses from alveolar air into blood, and CO₂ diffuses from blood into air." },
        { q: "Suppose blood stopped flowing through the capillaries around an alveolus for several seconds. What would happen to oxygen diffusion across that alveolus wall?", o: ["It would slow down and stop as O₂ levels equalise and the concentration gradient disappears", "It would speed up because oxygen stays near the capillary wall longer", "It would continue at the same rate because the alveolus actively pumps oxygen in", "It would immediately reverse and send oxygen from the blood back into the alveolus"], a: 0, e: "A rich, flowing blood supply carries O₂ away to keep the concentration gradient steep; without flow, concentrations equalise and diffusion stops." }
      ]
    },
    departures: {
      title: "Departures",
      words: [["Oxygen (inhaled vs exhaled)", "Drops from about 21% in inhaled air to about 16% in exhaled air."], ["Carbon dioxide (inhaled vs exhaled)", "Rises roughly 100 times, from about 0.04% inhaled to about 4% exhaled."], ["Nitrogen", "About 78% of air; stays unchanged because your body does not use it."], ["Water vapour & warmth", "Exhaled air is warmer and holds more water vapour than inhaled air."], ["Limewater", "Clear liquid that turns cloudy or milky when carbon dioxide passes through it."]],
      qs: [
        { q: "Which statement accurately describes the gases in exhaled air?", o: ["Exhaled air has 0% oxygen, 100% carbon dioxide, and no nitrogen", "Exhaled air has about 16% oxygen, 4% carbon dioxide, and 78% nitrogen", "Exhaled air has about 21% oxygen, 0.04% carbon dioxide, and 50% nitrogen", "Exhaled air has about 4% oxygen, 16% carbon dioxide, and 78% nitrogen"], a: 1, e: "Exhaled air still holds about 16% O₂ (down from 21%), about 4% CO₂ (up from 0.04%), and about 78% nitrogen (unchanged)." },
        { q: "A student bubbles room air through tube A of clear limewater and exhaled air through tube B of clear limewater. What will they observe?", o: ["Tube A turns clear while tube B stays cloudy because room air has less nitrogen", "Both tubes stay completely clear because exhaled air only has 4% CO₂", "Tube B turns cloudy much faster than tube A because exhaled air has far more CO₂", "Tube A turns cloudy much faster than tube B because room air contains more oxygen"], a: 2, e: "Clear limewater turns cloudy with CO₂; exhaled air has about 100 times more CO₂ than room air, so tube B clouds much faster." }
      ]
    },
    run: {
      title: "The fitness test",
      words: [["Breathing rate", "Number of breaths taken per minute; increases during exercise."], ["Breathing depth", "How big each breath is; increases during exercise to move more air."], ["Rising blood CO₂", "Detected by the brain during exercise, triggering faster and deeper breathing."], ["Heart rate", "Rises during exercise to pump oxygen-rich blood to working muscles faster."], ["Oxygen debt", "Extra oxygen needed after exercise to break down lactic acid."], ["Recovery rate", "How quickly breathing returns to normal after exercise; faster when fitter."]],
      qs: [
        { q: "During exercise, what blood change does the brain detect to trigger faster, deeper breathing?", o: ["A rising level of oxygen in the blood", "A falling level of carbon dioxide in the blood", "A rising level of nitrogen in the blood", "A rising level of carbon dioxide in the blood"], a: 3, e: "Fast muscle respiration produces more CO₂; the brain detects rising blood CO₂ and triggers faster, deeper breathing." },
        { q: "Kavya finishes her 2.4 km run and lies completely still, yet she keeps panting heavily for a few minutes. Why?", o: ["She is repaying her oxygen debt by taking in extra oxygen to break down lactic acid", "Her body needs to replace the nitrogen used up by her leg muscles during the run", "Her brain is trying to increase the carbon dioxide level in her blood back to normal", "Her lungs have stopped gas exchange and must breathe faster to push blood around"], a: 0, e: "Continued fast breathing repays the oxygen debt, supplying extra oxygen to break down the lactic acid formed during hard exercise." }
      ]
    },
    smoke: {
      title: "Security training video",
      words: [["Tar", "Sticky brown carcinogen coating airways and paralysing cilia, causing coughs and infections."], ["Carcinogen", "A chemical or substance that causes cancer, such as those in tar."], ["Carbon monoxide", "Poisonous gas that binds to haemoglobin instead of O₂, reducing oxygen carried."], ["Nicotine", "The addictive drug in tobacco smoke that makes smoking very hard to stop."], ["Emphysema", "Disease where alveolar walls break down into fewer, larger sacs, cutting surface area."]],
      qs: [
        { q: "Which component of tobacco smoke binds to haemoglobin more strongly than oxygen, reducing the oxygen carried by the blood?", o: ["Tar", "Nicotine", "Carbon monoxide", "Carbon dioxide"], a: 2, e: "Carbon monoxide is a poisonous gas that binds to haemoglobin more strongly than oxygen, leaving less room for oxygen." },
        { q: "A long-term smoker develops emphysema, where walls between alveoli break down into fewer, larger sacs. Why does this leave them breathless even at rest?", o: ["Larger sacs stiffen the diaphragm so the chest volume can no longer increase", "Fewer alveolar walls mean a much smaller surface area, so less oxygen diffuses into the blood", "Fewer alveolar walls stop the goblet cells from producing protective mucus", "Larger sacs trap carbon dioxide permanently so no air can leave the lungs"], a: 1, e: "Emphysema destroys alveolar walls, creating fewer, larger sacs with a smaller surface area, so less O₂ diffuses into the blood." }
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
