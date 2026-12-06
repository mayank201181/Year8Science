/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Resultant force", "The single overall force left after adding up all pushes and pulls."], ["Pushes and pulls", "Invisible forces that make objects move, stop, speed up, slow down or turn."]],
      qs: [
        { q: "What is the resultant force acting on an object?", o: ["The single largest push or pull acting on the object", "The single overall force left after adding up all the pushes and pulls", "A force created by an object itself to make itself move", "The total distance an object travels when pushed"], a: 1, e: "The resultant force is the single overall force left over after adding up all the pushes and pulls acting on an object." },
        { q: "A moving box on the floor suddenly slows down and turns to the left. Based on the cold open, what caused this change in motion?", o: ["A resultant force acting on the box", "The box changing its own motion without any forces acting on it", "All forces disappearing as soon as the box began to slow down", "Only a single push, because resultant forces only make objects speed up"], a: 0, e: "A resultant force is what changes an object's motion, making it speed up, slow down or turn." }
      ]
    },
    crew: {
      title: "The morning briefing",
      words: [["Force", "A push or a pull that can change speed, direction or shape."], ["Newton (N)", "The unit used to measure force; a small apple weighs about 1 N."], ["Force arrow", "An arrow showing a force's direction; a longer arrow means a bigger force."], ["Contact force", "A force needing touch, such as friction, tension, upthrust or normal force."], ["Non-contact force", "A force acting at a distance without touching: gravity, magnetic or electrostatic."], ["Normal force", "The support push from a surface, acting at right angles to it."]],
      qs: [
        { q: "Which list contains ONLY non-contact forces?", o: ["Friction, tension and normal force", "Gravity, upthrust and friction", "Gravity, magnetic force and electrostatic force", "Magnetic force, tension and gravity"], a: 2, e: "Gravity, magnetic force and electrostatic force all act at a distance without touching, while friction, tension, upthrust and normal force are contact forces." },
        { q: "Pushpa pushes a door to the right with 20 N, while Frieda resists to the left with 5 N. How should Pushpa's force arrow be drawn compared with Frieda's?", o: ["Pointing left and longer than Frieda's arrow", "Pointing right and shorter than Frieda's arrow", "Pointing right and the same length as Frieda's arrow", "Pointing right and longer than Frieda's arrow"], a: 3, e: "A force arrow points in the direction the force acts, and a longer arrow represents a bigger force (20 N is larger than 5 N)." }
      ]
    },
    sofa: {
      title: "The sofa will not move",
      words: [["Balanced forces", "Equal forces in opposite directions that cancel out, giving zero resultant force."], ["Unbalanced forces", "Forces that do not cancel, leaving a resultant force that changes motion."], ["Steady speed", "Constant speed in a straight line when forces on a moving object balance."], ["Finding resultant force", "Add forces pointing the same way; subtract forces pointing in opposite directions."]],
      qs: [
        { q: "What happens to a moving object when the forces acting on it are balanced?", o: ["It keeps moving at a steady speed in a straight line", "It immediately slows down and stops", "It speeds up at a steady rate", "It reverses direction back to where it started"], a: 0, e: "Balanced forces give a resultant force of zero, so a moving object continues at a constant speed in a straight line." },
        { q: "A moving trolley is pushed forwards with 250 N while friction pulls backwards with 180 N. What is the resultant force and what happens to the trolley?", o: ["430 N forwards, so it speeds up", "70 N forwards, so it speeds up", "70 N backwards, so it slows down", "0 N, so it moves at a steady speed"], a: 1, e: "Opposite forces subtract (250 N − 180 N = 70 N forwards), and an unbalanced forward resultant force makes the trolley speed up." }
      ]
    },
    weigh: {
      title: "The heaviest box",
      words: [["Mass", "The amount of matter in an object, measured in kilograms (kg); never changes."], ["Weight", "Force of gravity on a mass, in newtons (N): W = m × g."], ["Gravitational field strength (g)", "Strength of gravity (N/kg): about 10 N/kg on Earth, 1.6 N/kg on the Moon."], ["Extension", "How much a spring stretches: stretched length minus original length."], ["Hooke's law", "A spring's extension is proportional to the force, up to the elastic limit."], ["Elastic limit", "The point past which a spring is permanently stretched and will not return."]],
      qs: [
        { q: "Which statement correctly describes the difference between mass and weight?", o: ["Mass is a force in newtons; weight is the amount of matter in kilograms", "Mass changes from planet to planet; weight stays the same everywhere", "Mass is the amount of matter in kilograms; weight is the force of gravity in newtons", "Mass and weight are both measured in kilograms, but weight is larger"], a: 2, e: "Mass is the amount of matter in kilograms (kg) and never changes, whereas weight is the force of gravity in newtons (N)." },
        { q: "A spring has an original length of 10 cm and stretches to 13 cm with a 4 N force. Below its elastic limit, what is its extension with an 8 N force?", o: ["3 cm", "6 cm", "16 cm", "26 cm"], a: 1, e: "At 4 N the extension is 13 − 10 = 3 cm; by Hooke's law, doubling the force to 8 N doubles the extension to 6 cm." }
      ]
    },
    slide: {
      title: "Frieda is not the villain",
      words: [["Friction", "A contact force between surfaces that always acts opposite to motion."], ["Lubricant", "A substance like oil used to reduce friction, wasted heat and wear."], ["Drag (air resistance)", "Friction from air or water opposing motion; it increases as speed increases."], ["Streamlining", "Giving an object a smooth, pointed shape to reduce drag in air or water."]],
      qs: [
        { q: "In which direction does drag (air resistance) act, and how does it change as an object moves faster?", o: ["In the same direction as motion, and it decreases as speed increases", "Opposite to the direction of motion, and it stays the same at all speeds", "Opposite to the direction of motion, and it decreases as speed increases", "Opposite to the direction of motion, and it increases as speed increases"], a: 3, e: "Drag is friction from air or water; it always opposes motion and increases the faster an object moves." },
        { q: "A moving wheel axle is getting hot and wearing out from friction, while a delivery lorry is slowed down by air resistance. Which pair of changes helps with both?", o: ["Add a lubricant such as oil to the axle and make the lorry streamlined", "Make the axle surfaces rougher and make the lorry box-shaped", "Add a lubricant to the lorry's tyres and make the axle surfaces rougher", "Make the axle streamlined and increase the roughness of the lorry's front"], a: 0, e: "A lubricant like oil reduces friction, wasted heat and wear in moving parts, while a smooth, streamlined shape reduces air resistance (drag)." }
      ]
    },
    lorry: {
      title: "The longest half hour",
      words: [["Speed", "Distance travelled divided by time taken (speed = distance ÷ time), in m/s."], ["Average speed", "Total distance travelled divided by total time taken for a whole journey."], ["Distance-time graph", "A graph with time on the bottom and distance on the vertical axis."], ["Straight sloping line", "Shows a steady speed on a distance-time graph; steeper means faster."], ["Flat (horizontal) line", "Shows an object is stationary on a distance-time graph; distance is not changing."], ["Gradient", "The steepness of a distance-time graph, which equals the object's speed."]],
      qs: [
        { q: "On a distance-time graph, what does a flat (horizontal) line show?", o: ["The object is moving backwards towards the start", "The object is moving at a steady speed", "The object is stationary (not moving)", "The object is speeding up steadily"], a: 2, e: "A flat horizontal line means the distance is not changing as time passes, so the object is stationary." },
        { q: "A cyclist travels 240 m along a road in 30 s, including a short stop at traffic lights. What is the cyclist's average speed?", o: ["8 m/s", "0.125 m/s", "210 m/s", "7200 m/s"], a: 0, e: "Average speed = total distance ÷ total time = 240 m ÷ 30 s = 8 m/s." }
      ]
    },
    newflat: {
      title: "Turning and pressing",
      words: [["Moment", "The turning effect of a force: moment = force × distance from pivot."], ["Pivot", "The fixed point around which an object, such as a door or seesaw, turns."], ["Balanced moments", "A seesaw balances when force × distance is equal on both sides."], ["Pressure", "How concentrated a force is on a surface: pressure = force ÷ area."], ["Pascal (Pa)", "The unit of pressure, equal to one newton per square metre (N/m²)."]],
      qs: [
        { q: "What is the formula for pressure, and what unit is it measured in?", o: ["Pressure = force × area, measured in N m", "Pressure = area ÷ force, measured in newtons (N)", "Pressure = force ÷ distance, measured in N/kg", "Pressure = force ÷ area, measured in N/m² (pascals, Pa)"], a: 3, e: "Pressure = force ÷ area, measured in newtons per square metre (N/m²), also called pascals (Pa)." },
        { q: "A child weighing 300 N sits 2 m from the pivot of a seesaw. How far from the pivot must a 600 N adult sit on the other side to balance it?", o: ["0.5 m", "1 m", "2 m", "4 m"], a: 1, e: "For balance, moments are equal: 300 N × 2 m = 600 N m, so the 600 N adult must sit 1 m from the pivot (600 N × 1 m = 600 N m)." }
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
