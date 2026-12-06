/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [['Air particles', 'air is mostly nitrogen (78%); sound is passed on by particles'], ['Pass it on', 'particles pass the sound along; they do not carry it across the room'], ['Echo', 'a reflected sound']],
      qs: [
        { q: 'How does sound get from the triangle to your ear?', o: ['Air particles run across the room carrying it', 'Particles pass the vibration on to their neighbours', 'It travels as light', 'The triangle throws it'], a: 1, e: 'Each particle vibrates and passes the energy on; it does not travel across the room.' },
        { q: 'What is an echo?', o: ['A louder sound', 'A reflected sound', 'A very high sound', 'Sound in a vacuum'], a: 1, e: 'An echo is sound that has reflected off a hard surface.' }
      ]
    },
    vibrate: {
      title: 'Something is always vibrating',
      words: [['Vibration', 'moving quickly back and forth about a fixed position'], ['Source', 'every sound starts with something vibrating (drum skin, string, speaker cone, vocal cords)'], ['Energy', 'sound is a form of energy'], ['Stop the vibration', 'stop the sound']],
      qs: [
        { q: 'What causes every sound?', o: ['Light', 'Something vibrating', 'Electricity', 'Heat'], a: 1, e: 'Vibration is the source of all sound.' },
        { q: 'Kavya grips the triangle after striking it. Why does the sound stop?', o: ['Her hand absorbs light', 'The vibrations stop', 'The air disappears', 'The triangle gets heavier'], a: 1, e: 'Stop the vibration and you stop the sound.' }
      ]
    },
    relay: {
      title: 'Pass it on',
      words: [['Sound wave', 'a travelling disturbance: the energy travels, the particles stay put'], ['Longitudinal', 'particles vibrate in the SAME direction the wave travels (sound)'], ['Compression / rarefaction', 'particles bunched up / spread out'], ['Transverse', 'vibrations ACROSS the direction of travel (light, water ripples)'], ['Medium', 'the material sound travels through: solid, liquid or gas']],
      qs: [
        { q: 'In a sound wave, a region where the particles are squashed close together is a…', o: ['rarefaction', 'compression', 'wavelength', 'vacuum'], a: 1, e: 'Bunched up = compression; spread out = rarefaction.' },
        { q: 'Sound is a longitudinal wave. This means the particles vibrate…', o: ['across the direction of travel', 'in the same direction the wave travels', 'not at all', 'in circles'], a: 1, e: 'Longitudinal: vibrations along the direction of travel. Light is transverse.' }
      ]
    },
    jar: {
      title: 'Belle in a jar',
      words: [['Bell-jar experiment', 'pump the air out and the ringing gets quieter, though you still see the hammer'], ['Vacuum', 'a space with no particles: sound cannot travel through it'], ['Light needs no medium', 'that is why you can still see the bell'], ['Space is silent', 'astronauts talk by radio (radio waves cross a vacuum)']],
      qs: [
        { q: 'Air is pumped out of the bell jar. What happens to the sound of the bell?', o: ['It gets louder', 'It gets quieter and quieter', 'It gets higher pitched', 'Nothing changes'], a: 1, e: 'With fewer particles there is nothing to pass the sound on.' },
        { q: 'Why can you still SEE the bell in the vacuum?', o: ['Light needs no medium to travel', 'The glass makes light', 'Sound turns into light', 'The vacuum is luminous'], a: 0, e: 'Light can travel through a vacuum; sound cannot.' }
      ]
    },
    storm: {
      title: 'Lightning alert',
      words: [['Light vs sound', 'light ~300,000,000 m/s; sound in air ~340 m/s: light is about a million times faster'], ['Storm distance', 'count seconds from flash to bang, divide by 3 → distance in km'], ['Speed in materials', 'air ~340 m/s, water ~1,500 m/s, steel ~5,000 m/s'], ['Solids speed, gases go slow', 'closer-packed particles pass sound on faster']],
      qs: [
        { q: 'In which material does sound travel fastest?', o: ['Air', 'Water', 'Steel', 'A vacuum'], a: 2, e: 'Solids (about 5,000 m/s in steel); particles are closest together.' },
        { q: 'You count 6 seconds between the lightning and the thunder. Roughly how far away is the storm?', o: ['6 km', '2 km', '18 km', '0.5 km'], a: 1, e: '6 ÷ 3 = 2 km.' }
      ]
    },
    scope: {
      title: 'Freq and Amp',
      words: [['Frequency', 'vibrations per second, in hertz (Hz); decides the PITCH'], ['Amplitude', 'how far particles move from their rest position; decides the LOUDNESS'], ['Oscilloscope trace', 'taller waves = louder; closer waves = higher pitch'], ['Higher note on a string', 'tighten it, shorten it, or use a thinner string'], ['Wavelength / period', 'length of one wave (m); T = 1 ÷ f'], ['Wave equation', 'speed = frequency × wavelength']],
      qs: [
        { q: 'What decides the PITCH of a sound?', o: ['Amplitude', 'Frequency', 'Speed', 'The medium'], a: 1, e: 'High frequency = high pitch. Amplitude decides loudness.' },
        { q: 'On an oscilloscope, trace A has taller waves than trace B, with the same spacing. Sound A is…', o: ['higher pitched', 'louder', 'quieter', 'lower pitched'], a: 1, e: 'Taller waves = bigger amplitude = louder; same spacing = same pitch.' }
      ]
    },
    ear: {
      title: 'Out of range',
      words: [['Path through the ear', 'pinna → ear canal → ear drum vibrates → three tiny bones → cochlea → nerve signals to the brain'], ['Hearing range', 'about 20 Hz to 20,000 Hz; the top end drops with age'], ['Ultrasound / infrasound', 'above 20,000 Hz / below 20 Hz'], ['Echo & absorption', 'hard, flat surfaces reflect sound; soft materials absorb it'], ['Uses of ultrasound', 'medical scans, cleaning, sonar'], ['Echo sums', 'sound goes there and back: halve the distance']],
      qs: [
        { q: 'Which part of the ear turns vibrations into nerve signals?', o: ['Pinna', 'Ear drum', 'Cochlea', 'Ear canal'], a: 2, e: 'The cochlea’s cells make nerve signals for the brain.' },
        { q: 'A ship’s sonar echo returns after 2 s. Sound travels at 1,500 m/s in water. How deep is the sea?', o: ['3,000 m', '1,500 m', '750 m', '6,000 m'], a: 1, e: '1,500 × 2 = 3,000 m there and back, so the depth is 1,500 m.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.94);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.8;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:6px;margin:0 0 12px;padding:0;list-style:none}#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:10px;padding:7px 10px;font-size:15px}' +
      '#cp-ov .cp-words b{color:#fde68a}#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Quick check: ' + esc(c.title) + '</h3><p class="cp-sub">New words from this scene</p><ul class="cp-words">' +
        c.words.map(function (w) { return '<li><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      ov.addEventListener('click', function (e) {
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
      var first = ov.querySelector('.cp-o'); if (first) try { first.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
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
