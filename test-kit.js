/* stand-in for the engine, used only by the mini game test pages */
(function () {
  var ac = null, NAMES = { rue: 'Rue', pip: 'Pip', basil: 'Basil', neil: 'Neil', ollie: 'Ollie', cunty: 'Cunty', tiddies: 'Tiddies' };
  function art(id) { return window.CRITTERS.art[id](false); }
  function tone(f0, f1, dur, type, vol, delay) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      var t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol || .1, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + .02);
    } catch (e) { }
  }
  var kit = {
    art: art, name: function (id) { return NAMES[id] || id; },
    voice: function (id) { var f = { rue: 620, basil: 700, neil: 360, pip: 500 }[id] || 560; tone(f, f * 1.25, .12, 'sine', .1); tone(f * 1.25, f * .8, .18, 'sine', .08, .11); },
    sfx: {
      tap: function () { tone(520, 760, .05, 'sine', .05); }, step: function () { tone(170, 110, .06, 'triangle', .1); },
      good: function () { tone(660, 680, .1, 'triangle', .12); tone(880, 900, .18, 'triangle', .1, .1); },
      bad: function () { tone(240, 165, .22, 'triangle', .15); },
      ring: function () { tone(1320, 1320, .15, 'sine', .08); tone(1320, 1320, .15, 'sine', .06, .14); },
      crash: function () { [1800, 900, 1500, 400].forEach(function (f, i) { tone(f, f * .5, .2, 'sawtooth', .07, i * .06); }); },
      win: function () { [523, 659, 784].forEach(function (f, i) { tone(f, f, .2, 'triangle', .1, i * .12); }); }
    }
  };
  window.testPage = function (o) {
    var stage = document.getElementById('stage');
    function screen(inner) { stage.innerHTML = '<div class="screen">' + inner + '<span id="ver">' + o.ver + '</span></div>'; document.getElementById('go').onclick = play; }
    function cover() { screen('<div class="hero">' + o.hero.map(art).join('') + '</div><h1>' + o.title + '</h1><p>' + o.how + '</p><button class="go" id="go">' + o.button + '</button>'); }
    function play() {
      stage.innerHTML = '';
      window.MINIS[o.id](stage, kit, function (r) {
        if (!r) return cover();
        screen('<div class="hero">' + art(r.who) + '</div><h1>' + r.head + '</h1><div class="stars">' + '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars) + '</div><p>' + r.line + '</p><ul>' + r.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul><button class="go" id="go">Play again</button>');
      });
    }
    cover();
  };
})();
