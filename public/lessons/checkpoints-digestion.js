/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Alimentary canal", "The long muscular tube food travels through in one direction."], ["Peristalsis", "Waves of muscle contraction squeezing behind food to push it along the gut."]],
      qs: [
        { q: "What is the alimentary canal?", o: ["A single bag where all digestion happens", "A vessel that carries blood from the gut to the muscles", "The long muscular tube that food travels through in one direction", "A nerve that signals when you need to eat"], a: 2, e: "The alimentary canal is the long muscular tube food travels through in one direction." },
        { q: "A model of the gut uses a flexible rubber tube with a marble inside. How should you move the marble to model peristalsis accurately?", o: ["Squeeze the tube right behind the marble to push it forward", "Tilt the tube downwards and let the marble roll on its own", "Shake the tube rapidly from side to side", "Squeeze the tube in front of the marble to block it"], a: 0, e: "Peristalsis works like squeezing toothpaste: muscles contract behind the food to push it forward along the gut." }
      ]
    },
    tray: {
      title: "The passenger check",
      words: [["Balanced diet", "All seven nutrient groups eaten in the right amounts and proportions."], ["Carbohydrates", "The body's main source of energy, found in rice and bread."], ["Proteins", "Needed for the growth and repair of cells and tissues."], ["Fats", "Store energy, insulate the body to keep warm, and protect organs."], ["Dietary fibre", "Cannot be digested and gives no energy, but prevents constipation."], ["Deficiency disease", "Non-infectious illness from lacking a nutrient, such as scurvy, rickets, or anaemia."]],
      qs: [
        { q: "A long-term lack of iron in the diet causes which deficiency disease?", o: ["Scurvy", "Rickets", "Constipation", "Anaemia"], a: 3, e: "A lack of iron causes anaemia, resulting in too few red blood cells and leaving a person tired and pale." },
        { q: "A teenage athlete is training hard every day while recovering from a muscle injury. Which pair of nutrients best provides main energy for training and materials for muscle repair?", o: ["Water for energy and dietary fibre for muscle repair", "Carbohydrates for energy and proteins for growth and repair", "Dietary fibre for energy and carbohydrates for muscle repair", "Vitamins for energy and water for muscle repair"], a: 1, e: "Carbohydrates are the body's main energy source, while proteins are needed for growth and repair of cells and tissues." }
      ]
    },
    mouth: {
      title: "Station one: the mouth",
      words: [["Mechanical digestion", "Physically breaking food into smaller pieces with teeth, without chemical change."], ["Types of teeth", "Incisors cut, canines grip and tear, and premolars and molars crush and grind."], ["Chemical digestion", "Enzymes breaking chemical bonds inside large food molecules into smaller ones."], ["Amylase", "Digestive enzyme in saliva that breaks starch down into sugars."], ["Digestion", "Breaking large, insoluble food molecules into small, soluble ones for absorption."], ["Bolus", "Soft, slippery ball of chewed food and saliva ready to swallow."]],
      qs: [
        { q: "Why must large food molecules such as starch be digested before they can be absorbed?", o: ["They are large and insoluble, so they cannot pass through the gut wall", "They are too dry to move down the oesophagus until broken apart", "They are small and soluble, so enzymes must join them into longer chains", "They must stay insoluble so they do not dissolve in saliva"], a: 0, e: "Starch, protein and fat are large, insoluble molecules that must be broken into small, soluble molecules to be absorbed." },
        { q: "A student chews a mouthful of plain boiled white rice for a minute and notices it starts to taste sweet. Why does this happen?", o: ["Chewing with molars breaks the chemical bonds inside starch to make sugar", "Water in saliva breaks starch molecules into sugar without any enzyme", "Amylase in saliva chemically breaks starch in the rice into sugars", "Rolling the rice into a bolus turns protein into sugar"], a: 2, e: "Amylase in saliva carries out chemical digestion, breaking starch into sugars, while teeth only break food mechanically." }
      ]
    },
    stomach: {
      title: "The squeeze and the acid spa",
      words: [["Oesophagus", "Muscular tube carrying food from the mouth to the stomach by peristalsis."], ["Stomach", "Muscular bag that churns food and adds hydrochloric acid and protease."], ["Protease", "Digestive enzyme that breaks protein molecules down into amino acids."], ["Stomach acid", "Kills harmful microbes in food and gives acidic conditions for protease."], ["Enzyme", "Biological catalyst that speeds up reactions without being used up."], ["Active site", "Part of an enzyme that fits only one specific substrate, like lock and key."]],
      qs: [
        { q: "What are the two main roles of hydrochloric acid in the stomach?", o: ["To digest protein directly and absorb amino acids", "To lubricate food and push it down the oesophagus", "To break starch into sugars and make mucus", "To kill harmful microbes and provide acidic conditions for protease"], a: 3, e: "Stomach acid does not digest food itself; it kills harmful microbes and gives protease the acidic conditions it needs." },
        { q: "Amylase is mixed with chicken protein at body temperature, but no amino acids are formed. Why does amylase fail to digest the protein?", o: ["Amylase is used up as soon as it touches any food", "Enzymes are specific, so protein does not fit into amylase's active site", "Amylase is a living cell that only works inside the stomach", "Protein is already small and soluble, so it does not need digesting"], a: 1, e: "Each enzyme is specific like a key in a lock: protein fits protease's active site, not amylase's." }
      ]
    },
    bile: {
      title: "Bill is not an enzyme",
      words: [["Small intestine", "Part of the alimentary canal where digestion of starch, protein and fat finishes."], ["Bile", "Alkaline liquid made by the liver, stored in the gall bladder; neutralises stomach acid."], ["Emulsification", "Bile physically breaking large fat blobs into tiny droplets to increase surface area."], ["Lipase", "Digestive enzyme that chemically breaks fats into fatty acids and glycerol."], ["Pancreas", "Organ that makes amylase, protease and lipase and releases them into the small intestine."], ["Accessory organs", "Liver, gall bladder and pancreas; help digestion, though food never passes through them."]],
      qs: [
        { q: "Where is bile made, and where is it stored before being released into the small intestine?", o: ["Made in the liver and stored in the gall bladder", "Made in the gall bladder and stored in the liver", "Made in the pancreas and stored in the stomach", "Made in the small intestine and stored in the pancreas"], a: 0, e: "Bile is made by the liver, stored in the gall bladder, and squirted into the small intestine." },
        { q: "A patient has a blocked duct so bile cannot reach their small intestine, even though the pancreas still releases lipase. How will this affect fat digestion?", o: ["Fat digestion stops completely because bile is the enzyme that breaks fat bonds", "Fat digestion speeds up because lipase works best in strong stomach acid", "Fat digestion is much slower because fats are not emulsified and stomach acid is not neutralised", "Fat digestion is unaffected because food passes through the liver to be digested"], a: 2, e: "Without bile to emulsify fat into tiny droplets and neutralise stomach acid, lipase breaks fat into fatty acids and glycerol much more slowly." }
      ]
    },
    lab: {
      title: "Meanwhile, in the school lab",
      words: [["Iodine test", "Orange-brown iodine turns blue-black with starch; stays orange-brown without it."], ["Benedict's test", "Blue Benedict's solution heated in a water bath turns brick-red with reducing sugar."], ["Biuret test", "Blue biuret solution turns purple or lilac when protein is present."], ["Ethanol emulsion test", "Shake food with ethanol and pour into water; fat forms a cloudy white emulsion."], ["Control", "Tube with water and no food, showing what a negative result looks like."]],
      qs: [
        { q: "Which reagent and colour change show a positive food test for protein?", o: ["Iodine solution turning from blue-black to orange-brown", "Biuret solution turning from blue to purple", "Benedict's solution turning from blue to brick-red", "Ethanol forming a cloudy white emulsion in water"], a: 1, e: "Biuret solution changes from blue to purple (or lilac) when protein is present in a food sample." },
        { q: "A student tests a mystery snack: iodine turns blue-black, biuret stays blue, and heated Benedict's solution turns brick-red. Which conclusion is correct?", o: ["It contains protein and starch, but no reducing sugar", "It contains reducing sugar and protein, but no starch", "It contains starch only, because Benedict's solution should not be heated", "It contains starch and reducing sugar, but no protein"], a: 3, e: "Blue-black iodine confirms starch, brick-red heated Benedict's confirms reducing sugar, and blue biuret shows no protein." }
      ]
    },
    villi: {
      title: "Vinny and the end of the line",
      words: [["Villi (villus)", "Finger-like projections lining the small intestine that absorb digested food molecules."], ["Villus adaptations", "Large surface area, wall one cell thick, capillary blood supply, and a lacteal."], ["Lacteal", "Central vessel inside a villus that absorbs the products of fat digestion."], ["Large intestine", "Part of the gut that absorbs most of the remaining water from waste."], ["Egestion", "Removing undigested food (faeces) through the anus; it was never absorbed."], ["Excretion", "Removing metabolic waste made by body cells, like CO₂ (lungs) and urea (kidneys)."]],
      qs: [
        { q: "Inside a villus of the small intestine, what is the function of the central lacteal?", o: ["To absorb most of the remaining water from undigested waste", "To carry glucose and amino acids directly into red blood cells", "To absorb the products of fat digestion", "To store solid waste before egestion"], a: 2, e: "Capillaries in a villus absorb glucose and amino acids, while the central lacteal absorbs the products of fat digestion." },
        { q: "Breathing out CO₂ from the lungs and passing faeces from the anus both remove waste from the body. Which statement correctly classifies them?", o: ["Breathing out CO₂ is excretion, while passing faeces is egestion", "Breathing out CO₂ is egestion, while passing faeces is excretion", "Both are excretion, because both remove waste from the body", "Both are egestion, because both come from food that was eaten"], a: 0, e: "CO₂ is waste made by cells' own reactions (excretion), whereas faeces is undigested food that was never absorbed (egestion)." }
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
