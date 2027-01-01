/*
 * RUEDOKU: MINI GAMES
 * ------------------------------------------------------------
 * Treat Time (MINIS.dinner). It draws itself into el, uses kit for faces, voices and sounds, and calls
 * done({ head, stars, line, who, facts }) at the end, or done(null) when the player leaves.
 */
(function () {
var CSS = `
.mini{font-weight:700;font-size:16px;line-height:1.4;color:#fff6fb;text-align:left;position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px 8px;user-select:none;-webkit-user-select:none;touch-action:manipulation;overflow:hidden}
.mini button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mini .mbar{display:flex;align-items:center;gap:12px;min-height:30px;font-weight:800}
.mini .mtime{flex:1;height:18px;border-radius:9px;background:#130b1c;overflow:hidden;padding:3px}
.mini .mtime i{display:block;height:100%;border-radius:6px;background:#3fc0a6;transform-origin:0 50%}
.mini .mtime.low i{background:#f28a55}
.mini .mscore{min-width:54px;text-align:right;font-size:26px;line-height:1}
.mini .mhost{display:flex;align-items:center;gap:10px;height:64px;flex:none}
.mini .mface{flex:none;width:54px}
.mini .mface svg{display:block;width:100%}
.mini .mhost p{margin:0;flex:1;background:#352546;border:3px solid #6d5191;border-radius:18px;padding:7px 13px;font-size:15.5px;line-height:1.25;font-weight:700;font-style:italic;min-height:52px;display:flex;align-items:center}
.mini .diner{position:relative;flex:1;min-height:196px;border-radius:22px;overflow:hidden;border:4px solid #130b1c}
.mini .wall{position:absolute;inset:0;width:100%;height:100%}
.mini .wall text{font-family:inherit}
.mini .seats{position:absolute;left:4px;right:4px;top:0;bottom:30px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end}
.mini .counter{position:absolute;left:0;right:0;bottom:0;height:34px;background:#d8567e;border-top:7px solid #ffe3ec;pointer-events:none}
.mini .mguest{grid-row:1;position:relative;display:flex;flex-direction:column;align-items:center;animation:mgpopin .28s cubic-bezier(.3,1.6,.6,1)}
.mini .mwho{width:min(92px,86%)}
.mini .mwho svg{display:block;width:100%;overflow:visible}
.mini .mguest.wide .mwho{width:min(150px,58%)}
.mini .want{min-height:48px;max-width:98%;margin-bottom:8px;background:#fffaf4;color:#3a1f3d;border:3px solid #3b2f4a;border-radius:15px;padding:3px 7px;display:flex;gap:6px;align-items:center;justify-content:center;font-size:13.5px;line-height:1.12;font-weight:800;text-align:center;overflow-wrap:anywhere}
.mini .want svg{width:52px;height:42px;display:block}
.mini .gname{position:absolute;bottom:-26px;z-index:2;font-size:14px;font-weight:800;color:#fff;text-shadow:0 1px 3px #0008}
.mini .tips{position:absolute;top:-13px;display:flex;gap:4px}
.mini .tips i{width:11px;height:11px;border-radius:50%;background:#130b1c99}
.mini .tips i.on{background:#f2bd4e;box-shadow:0 0 0 2px #3b2f4a}
.mini .mguest.no{animation:mgshake .3s}
.mini .mguest.fed .mwho{animation:mgmunch .22s 3 alternate}
.mini .pop{position:absolute;top:34%;z-index:3;font-size:25px;font-weight:900;color:#ffe08a;text-shadow:0 2px 0 #130b1c,0 0 8px #130b1c;white-space:nowrap;animation:mgrise .7s ease-out forwards}
.mini .tray{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;flex:none}
.mini .tray button{height:82px;border-radius:18px;background:#fbe9d2;color:#3a1f3d;box-shadow:0 5px 0 #130b1c;font-size:13.5px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;margin-bottom:5px}
.mini .tray svg{width:62px;height:49px;pointer-events:none}
.mini .tray button[aria-pressed=true]{background:#f2bd4e;transform:translateY(4px);box-shadow:0 1px 0 #130b1c,0 0 0 4px #fff}
.mini .tray.nudge{animation:mgshake .3s}
.mini .thief{position:absolute;right:16px;bottom:96px;width:118px;z-index:5;animation:mgthief 1.5s ease-in-out both;pointer-events:none}
.mini .thief b{position:absolute;left:-46px;top:6px;background:#fffaf4;color:#3a1f3d;border-radius:14px;padding:4px 11px;font-style:italic}
.mini .mquit{flex:none;align-self:center;min-height:36px;padding:0 22px;font-size:15px;font-weight:700;color:#cbb6de}
.mini .mcase{flex:1;font-size:17px;line-height:1.15}
.mini .mdots{display:flex;gap:5px}
.mini .mdots i{width:18px;height:18px;border-radius:50%;border:3px solid #6d5191}
.mini .mdots .hit{background:#3fc0a6;border-color:#3fc0a6}
.mini .mdots .miss{background:#f0629a;border-color:#f0629a}
.mini .room{position:relative;flex:1;min-height:110px;border-radius:22px;overflow:hidden;border:4px solid #130b1c}
.mini .room>svg{position:absolute;inset:0;width:100%;height:100%}
.mini .room.bang{animation:mgshake .3s}
.mini .shadow .leg.b,.mini .up .shadow .leg{opacity:0}
.mini .up .shadow .leg.b{opacity:1}
.mini .lineup{flex:none;height:218px;border-radius:18px;border:4px solid #130b1c;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:1fr 1fr;background:repeating-linear-gradient(#e9e0d2 0 22px,#b9aa98 22px 25px)}
.mini .lineup.shut{background:repeating-linear-gradient(#4b3566 0 12px,#3d2a55 12px 15px)}
.mini .sus{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;padding:0 5px 4px!important;border-radius:12px!important}
.mini .mug{width:68px}
.mini .mug svg{display:block;width:100%;overflow:visible}
.mini .plate{width:100%;background:#130b1c;color:#fff;border-radius:7px;font-size:13px;font-weight:800;padding:3px 1px;line-height:1.1;text-align:center}
.mini .sus[aria-pressed=true]{background:#f2bd4ecc!important}
.mini .sus.guilty{background:#3fc0a6!important}
.mini .sus.guilty .mug{animation:mgmunch .25s 4 alternate}
.mini .sus.framed{background:#f0629a!important}
.mini .macts{display:flex;gap:10px;flex:none}
.mini .mbtn{flex:1.5;min-height:54px;border-radius:20px;background:#d64882;color:#fff;font:inherit;font-size:17px;line-height:1.1;font-weight:800;box-shadow:0 5px 0 #130b1c;margin-bottom:5px;border:0;padding:4px 10px;cursor:pointer}
.mini .mbtn.alt{flex:1;background:#4a3560}
.mini .mbtn:disabled{opacity:.5}
@keyframes mgpopin{from{transform:translateY(70%);opacity:0}}@keyframes mgshake{25%{transform:translateX(-7px)}50%{transform:translateX(7px)}75%{transform:translateX(-4px)}}@keyframes mgmunch{to{transform:translateY(-9px) rotate(3deg)}}@keyframes mgrise{to{transform:translateY(-44px);opacity:0}}@keyframes mgthief{0%,100%{transform:translateY(150%)}30%,65%{transform:none}}
@media(max-width:345px){.mini .mhost p{font-size:13.5px}.mini .mcase{font-size:15px}.mini .lineup{height:200px}.mini .mug{width:60px}.mini .tray button{font-size:11.5px}}
.mini .tray button{touch-action:none}
.mini .tray button.out{opacity:.45}
.mini .mguest.hot .mwho{transform:scale(1.1)}
.mini .mguest.hot .want{background:#ffe08a}
.mini .carry{position:absolute;left:-46px;top:-82px;width:92px;z-index:9;pointer-events:none;filter:drop-shadow(0 7px 5px #0009)}
.mini .carry svg{width:100%;display:block}
@media (prefers-reduced-motion:reduce){.mini *{animation:none!important}}
`;
function dress() { if (!document.querySelector('#minicss')) { var s = document.createElement('style'); s.id = 'minicss'; s.textContent = CSS; document.head.appendChild(s); } }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* timers that stop while the phone is locked or another app is open, and all end together */
function clock() {
  var jobs = [], live = true, last = performance.now(), each = null;
  requestAnimationFrame(function tick(t) {
    if (!live) return;
    var d = Math.max(0, Math.min(100, t - last)); last = t;
    jobs.slice().forEach(function (j) { j.left -= d; if (j.left <= 0) { var i = jobs.indexOf(j); if (i >= 0) { jobs.splice(i, 1); j.f(); } } });
    if (live && each) each(d);
    requestAnimationFrame(tick);
  });
  return { after: function (ms, f) { var j = { left: ms, f: f }; jobs.push(j); return j; }, drop: function (j) { var i = jobs.indexOf(j); if (i >= 0) jobs.splice(i, 1); }, each: function (f) { each = f; }, stop: function () { live = false; jobs = []; } };
}
function bubble(kit, el) {
  return function (who, text) { el.innerHTML = '<span class="mface">' + kit.art(who) + '</span><p></p>'; el.lastChild.textContent = text; };
}

/* ================= DINNER RUSH ================= */
var K = '#3b2f4a', O = ' stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
function pic(s) { return '<svg viewBox="0 0 100 80" aria-hidden="true">' + s + '</svg>'; }
var FOODS = {
  fish: ['Fish', pic('<path d="M72 40 L94 22 Q90 40 94 58 Z" fill="#3a8fc4"' + O + '/><path d="M6 42 Q26 14 54 20 Q72 26 78 40 Q70 58 50 62 Q24 66 6 42 Z" fill="#62b8e6"' + O + '/><path d="M34 26 Q42 41 34 58" fill="none"' + O + '/><circle cx="22" cy="37" r="4.500" fill="#fff"/><circle cx="21" cy="37" r="2.800" fill="' + K + '"/><path d="M46 34 q5 6 0 12 M58 34 q5 6 0 12" fill="none" stroke="#2f7dad" stroke-width="3" stroke-linecap="round"/>')],
  treats: ['Treats', pic('<path d="M24 16 H76 L72 26 L80 72 H20 L28 26 Z" fill="#f28a55"' + O + '/><path d="M28 26 H72" fill="none"' + O + '/><ellipse cx="50" cy="48" rx="19" ry="13" fill="#fff3d6"' + O + '/><path d="M38 48 q10 -10 20 0 l7 -6 v12 l-7 -6 q-10 10 -20 0 Z" fill="#d1493f"/>')],
  lotion: ['Lotion', pic('<path d="M38 14 H60 V8 H72 M49 14 V26" fill="none"' + O + '/><rect x="28" y="26" width="44" height="50" rx="11" fill="#c9b6f2"' + O + '/><rect x="36" y="40" width="28" height="22" rx="5" fill="#fff"/><path d="M50 43 q8 10 0 15 q-8 -5 0 -15 Z" fill="#8f74d6"/>')],
  crust: ['Pizza crust', pic('<path d="M8 56 Q14 22 50 20 Q86 22 92 56 Q84 66 76 56 Q70 40 50 39 Q30 40 24 56 Q16 66 8 56 Z" fill="#d59a4e"' + O + '/><path d="M26 36 l5 4 M47 28 l6 1 M70 35 l5 4" stroke="#fbe0a8" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="42" r="3" fill="#cf4337"/>')]
};
var IDS = Object.keys(FOODS);
/* what each one asks for (Andy, 2026-12-27) */
var LIKES = { rue: ['fish', 'treats'], basil: ['fish', 'treats'], neil: ['fish', 'treats'], pip: ['lotion', 'treats'], ollie: ['crust', 'treats'] };
var THANKS = { rue: 'FISH! Wait, what was it? FISH!', basil: 'Obviously fish, mama.', neil: 'Fish. Oh boy.', pip: 'Lotion! Thank you, lady.', ollie: 'CRUST! BORK!' };
var TREATS = { rue: 'Shnundo! Treats!', basil: 'I allow it.', neil: 'Is this for me?', pip: 'Broseph. Treats.', ollie: 'TREAT! BORK!' };
var OLLIE_ANY = { fish: 'Fish? YES!', lotion: 'Tastes weird. LOVE IT!', treats: 'TREAT! BORK!', crust: 'CRUST! BORK!' };

function dinner(el, kit, done) {
  dress();
  var T = clock(), LEN = 45000, left = LEN, points = 0, served = 0, roll = 0, best = 0, hand = null, seats = [null, null, null], over = false, crusts = 0;
  el.innerHTML = '<div class="mini dinner"><div class="mbar"><b class="mtime"><i></i></b><span class="mscore">0</span></div><div class="mhost"></div>' +
    '<div class="diner"><svg class="wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + wall() + '</svg><div class="seats"></div><div class="counter"></div></div>' +
    '<div class="tray"></div><button class="mquit">Leave</button></div>';
  var $ = function (s) { return el.querySelector(s); }, row = $('.seats'), tray = $('.tray'), say = bubble(kit, $('.mhost'));
  var order = shuffle(IDS);
  function wall() {
    var s = '<rect width="400" height="260" fill="#3d1f4d"/><rect y="150" width="400" height="110" fill="#5a2a5c"/>', i;
    for (i = 0; i < 20; i++) s += '<rect x="' + (i * 20) + '" y="' + (i % 2 ? 150 : 160) + '" width="20" height="10" fill="#f6d9e4" opacity=".8"/>';
    return s + '<rect x="82" y="14" width="236" height="50" rx="25" fill="#23112f" stroke="#ff7fb2" stroke-width="4"/><text x="200" y="49" text-anchor="middle" font-size="29" font-weight="900" fill="#ffd1e2" textLength="196" lengthAdjust="spacingAndGlyphs">TREAT TIME</text>';
  }
  function drawTray() {
    tray.innerHTML = order.map(function (f) { return '<button data-f="' + f + '" aria-pressed="' + (hand === f) + '">' + FOODS[f][1] + '<span>' + FOODS[f][0] + '</span></button>'; }).join('');
  }
  function grab(f) { hand = hand === f ? null : f; [].forEach.call(tray.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === hand)); }); }
  function here(id) { return seats.some(function (g) { return g && g.id === id; }); }
  function sit(id, at) {
    var g = { id: id, need: pick(LIKES[id]), at: at, age: 0 };
    seats[at] = g;
    g.el = document.createElement('button'); g.el.className = 'mguest'; g.el.style.gridColumn = String(at + 1);
    g.el.setAttribute('aria-label', kit.name(id));
    g.el.innerHTML = '<span class="want"></span><span class="mwho">' + kit.art(id) + '</span><span class="gname"></span><span class="tips"><i></i><i></i><i></i></span>';
    g.el.querySelector('.gname').textContent = id.charAt(0).toUpperCase() + id.slice(1);
    g.el.querySelector('.want').innerHTML = FOODS[g.need][1];
    row.appendChild(g.el); g.el.onclick = function () { serve(g); };
  }
  function worth(g) { return g.age < 4500 ? 3 : g.age < 8500 ? 2 : 1; }
  function serve(g) {
    if (over || g.gone) return;
    if (!hand) { kit.sfx.tap(); wiggle(tray, 'nudge'); return; }
    /* Ollie asks for crusts and takes anything at all */
    if (id_ok(g.id, hand) === false) { roll = 0; g.age += 1500; kit.sfx.bad(); wiggle(g.el, 'no'); grab(null); if (points > 0) { points--; $('.mscore').textContent = points; pop(g, '-1'); } return; }
    var got = hand; grab(null); roll++; best = Math.max(best, roll); kit.sfx.good(roll - 1);
    var p = worth(g); if (roll % 5 === 0) p += 2;
    points += p; served++; $('.mscore').textContent = points; pop(g, '+' + p + (roll % 5 === 0 ? ' On a roll!' : ''));
    g.gone = true; kit.voice(g.id); if (got === 'crust' && g.id === 'ollie') crusts++;
    g.el.querySelector('.want').textContent = g.id === 'ollie' && got !== g.need ? OLLIE_ANY[got] : got === 'treats' ? TREATS[g.id] : THANKS[g.id];
    g.el.classList.add('fed');
    T.after(750, function () { g.el.remove(); seats = seats.map(function (x) { return x === g ? null : x; }); });
  }
  function id_ok(id, food) { return id === 'ollie' || food === seats.filter(function (g) { return g && g.id === id; })[0].need; }
  function wiggle(n, c) { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); }
  function pop(g, t) { var s = document.createElement('span'); s.className = 'pop'; s.textContent = t; g.el.appendChild(s); T.after(700, function () { s.remove(); }); }
  var gap = 0, last = '';
  function fill(d) {
    gap -= d; if (gap > 0) return;
    var at = seats.indexOf(null); if (at < 0) return;
    var pool = Object.keys(LIKES).filter(function (x) { return !here(x); });
    if (pool.length > 1) pool = pool.filter(function (x) { return x !== last; });
    last = pick(pool); sit(last, at); gap = 260;
  }
  function mew() {
    if (over) return; if (drag) { T.after(120, mew); return; }   /* not while a food is being carried */
    var t = document.createElement('div'); t.className = 'thief'; t.innerHTML = kit.art('ollie') + '<b>BORK!</b>'; tray.parentNode.appendChild(t); kit.voice('ollie');
    T.after(450, function swap() { if (drag) { T.after(80, swap); return; } var was = order.join(); while (order.join() === was) order = shuffle(IDS); hand = null; drawTray(); wiggle(tray, 'nudge'); say('rue', 'Ollie bumped the table! Everything moved!'); });
    T.after(1500, function () { t.remove(); });
  }
  /* two ways to serve: tap a food and tap a guest, or drag the food over. A finger that moves less than 9 pixels is a tap.
     Taps are read from the finger itself: browsers can swallow the click that follows a drag. onclick is for keyboards. */
  var drag = null;
  tray.onclick = function (e) { var b = e.target.closest('button'); if (b && !over && e.detail === 0) { kit.sfx.tap(); grab(b.dataset.f); } };
  tray.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('button'); if (!b || over || drag) return;
    drag = { id: e.pointerId, f: b.dataset.f, from: b, x: e.clientX, y: e.clientY, over: null, el: null };
  });
  tray.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });   /* a drag is not a scroll: no flick, and no tap lost after it */
  /* the guest under the finger, or under the food, which floats a little above the finger */
  function under(x, y) {
    var hit = null;
    seats.forEach(function (g) { if (!g || g.gone || hit) return; var r = g.el.getBoundingClientRect(); if (x > r.left - 4 && x < r.right + 4 && ((y > r.top - 10 && y < r.bottom + 34) || (y - 38 > r.top - 10 && y - 38 < r.bottom + 34))) hit = g; });
    return hit;
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.el) {
      if (over || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
      grab(null); kit.sfx.tap(); drag.from.classList.add('out');
      drag.el = document.createElement('div'); drag.el.className = 'carry'; drag.el.innerHTML = FOODS[drag.f][1]; el.firstChild.appendChild(drag.el);
    }
    var r = el.firstChild.getBoundingClientRect(), g = under(e.clientX, e.clientY);
    drag.el.style.transform = 'translate(' + (e.clientX - r.left) + 'px,' + (e.clientY - r.top) + 'px)';
    if (g !== drag.over) { if (drag.over) drag.over.el.classList.remove('hot'); if (g) g.el.classList.add('hot'); drag.over = g; }
  }
  function letGo(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag; drag = null;
    if (!d.el) { if (e && e.type === 'pointerup' && !over) { kit.sfx.tap(); grab(d.f); } return; }
    d.el.remove(); d.from.classList.remove('out'); if (d.over) d.over.el.classList.remove('hot');
    var g = e && e.type === 'pointerup' && !over ? under(e.clientX, e.clientY) : null;
    if (g) { hand = d.f; serve(g); }
  }
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', letGo); window.addEventListener('pointercancel', letGo);
  $('.mquit').onclick = function () { stop(); done(null); };
  drawTray(); say('rue', 'Mama. Mama! It\'s time for treats.'); kit.sfx.ring();
  T.after(22000, mew);
  T.each(function (d) {
    if (over) return;
    left -= d; $('.mtime i').style.transform = 'scaleX(' + Math.max(0, left / LEN) + ')'; $('.mtime').classList.toggle('low', left < 10000);
    seats.forEach(function (g, i) { if (!g || g.gone || seats.indexOf(g) !== i) return; g.age += d; var w = worth(g); if (w !== g.w) { g.w = w; [].forEach.call(g.el.querySelectorAll('.tips i'), function (n, k) { n.className = k < w ? 'on' : ''; }); } });
    if (left <= 0) { over = true; letGo(); kit.sfx.ring(); say('rue', 'Bowls are empty! Treat time is over!'); T.after(1100, end); return; }
    fill(d);
  });
  function end() {
    var st = points >= 70 ? 3 : points >= 40 ? 2 : 1; stop();
    done({ head: points + ' points', stars: st, facts: [served + ' plates served', 'Longest streak: ' + best, 'Pizza crusts for Ollie: ' + crusts],
      who: 'rue', line: st === 3 ? 'Everybody is full! Is it treat time again?' : st === 2 ? 'Good treats! I only forgot them a little.' : 'We all ate something! I think!' });
  }
  function stop() { T.stop(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', letGo); window.removeEventListener('pointercancel', letGo); el.innerHTML = ''; }
  return stop;
}

window.MINIS = { dinner: dinner };
})();
