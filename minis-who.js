/*
 * RUEDOKU: WHO DID IT? (MINIS.who). Adapted from Boobadoku: five cases, a shadow in the dark, a flashlight on one bit of
 * a face, and a lineup of six. One extra peek per game. CLUES comes from tools/make-clues.js.
 */
(function () {
var CSS = `
.mini.whodid{font-weight:700;font-size:16px;line-height:1.4;color:#fff6fb;text-align:left;position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px 8px;user-select:none;-webkit-user-select:none;touch-action:manipulation;overflow:hidden}
.mini.whodid button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mini.whodid .mbar{display:flex;align-items:center;gap:12px;min-height:30px;font-weight:800}
.mini.whodid .mtime{flex:1;height:18px;border-radius:9px;background:#130b1c;overflow:hidden;padding:3px}
.mini.whodid .mtime i{display:block;height:100%;border-radius:6px;background:#3fc0a6;transform-origin:0 50%}
.mini.whodid .mtime.low i{background:#f28a55}
.mini.whodid .mscore{min-width:54px;text-align:right;font-size:26px;line-height:1}
.mini.whodid .mhost{display:flex;align-items:center;gap:10px;height:64px;flex:none}
.mini.whodid .mface{flex:none;width:54px}
.mini.whodid .mface svg{display:block;width:100%}
.mini.whodid .mhost p{margin:0;flex:1;background:#352546;border:3px solid #6d5191;border-radius:18px;padding:7px 13px;font-size:15.5px;line-height:1.25;font-weight:700;font-style:italic;min-height:52px;display:flex;align-items:center}
.mini.whodid .diner{position:relative;flex:1;min-height:196px;border-radius:22px;overflow:hidden;border:4px solid #130b1c}
.mini.whodid .wall{position:absolute;inset:0;width:100%;height:100%}
.mini.whodid .wall text{font-family:inherit}
.mini.whodid .seats{position:absolute;left:4px;right:4px;top:0;bottom:30px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end}
.mini.whodid .counter{position:absolute;left:0;right:0;bottom:0;height:34px;background:#d8567e;border-top:7px solid #ffe3ec;pointer-events:none}
.mini.whodid .mguest{grid-row:1;position:relative;display:flex;flex-direction:column;align-items:center;animation:mgpopin .28s cubic-bezier(.3,1.6,.6,1)}
.mini.whodid .mwho{width:min(92px,86%)}
.mini.whodid .mwho svg{display:block;width:100%;overflow:visible}
.mini.whodid .mguest.wide .mwho{width:min(150px,58%)}
.mini.whodid .want{min-height:48px;max-width:98%;margin-bottom:8px;background:#fffaf4;color:#3a1f3d;border:3px solid #3b2f4a;border-radius:15px;padding:3px 7px;display:flex;gap:6px;align-items:center;justify-content:center;font-size:13.5px;line-height:1.12;font-weight:800;text-align:center;overflow-wrap:anywhere}
.mini.whodid .want svg{width:52px;height:42px;display:block}
.mini.whodid .gname{position:absolute;bottom:-26px;z-index:2;font-size:14px;font-weight:800;color:#fff;text-shadow:0 1px 3px #0008}
.mini.whodid .tips{position:absolute;top:-13px;display:flex;gap:4px}
.mini.whodid .tips i{width:11px;height:11px;border-radius:50%;background:#130b1c99}
.mini.whodid .tips i.on{background:#f2bd4e;box-shadow:0 0 0 2px #3b2f4a}
.mini.whodid .mguest.no{animation:mgshake .3s}
.mini.whodid .mguest.fed .mwho{animation:mgmunch .22s 3 alternate}
.mini.whodid .pop{position:absolute;top:34%;z-index:3;font-size:25px;font-weight:900;color:#ffe08a;text-shadow:0 2px 0 #130b1c,0 0 8px #130b1c;white-space:nowrap;animation:mgrise .7s ease-out forwards}
.mini.whodid .tray{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:none}
.mini.whodid .tray button{height:82px;border-radius:18px;background:#fbe9d2;color:#3a1f3d;box-shadow:0 5px 0 #130b1c;font-size:13.5px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;margin-bottom:5px}
.mini.whodid .tray svg{width:62px;height:49px;pointer-events:none}
.mini.whodid .tray button[aria-pressed=true]{background:#f2bd4e;transform:translateY(4px);box-shadow:0 1px 0 #130b1c,0 0 0 4px #fff}
.mini.whodid .tray.nudge{animation:mgshake .3s}
.mini.whodid .thief{position:absolute;right:16px;bottom:96px;width:118px;z-index:5;animation:mgthief 1.5s ease-in-out both;pointer-events:none}
.mini.whodid .thief b{position:absolute;left:-46px;top:6px;background:#fffaf4;color:#3a1f3d;border-radius:14px;padding:4px 11px;font-style:italic}
.mini.whodid .mquit{flex:none;align-self:center;min-height:36px;padding:0 22px;font-size:15px;font-weight:700;color:#cbb6de}
.mini.whodid .mcase{flex:1;font-size:17px;line-height:1.15}
.mini.whodid .mdots{display:flex;gap:5px}
.mini.whodid .mdots i{width:18px;height:18px;border-radius:50%;border:3px solid #6d5191}
.mini.whodid .mdots .hit{background:#3fc0a6;border-color:#3fc0a6}
.mini.whodid .mdots .miss{background:#f0629a;border-color:#f0629a}
.mini.whodid .room{position:relative;flex:1;min-height:110px;border-radius:22px;overflow:hidden;border:4px solid #130b1c}
.mini.whodid .room>svg{position:absolute;inset:0;width:100%;height:100%}
.mini.whodid .room.bang{animation:mgshake .3s}
.mini.whodid .shadow .leg.b,.mini.whodid .up .shadow .leg{opacity:0}
.mini.whodid .up .shadow .leg.b{opacity:1}
.mini.whodid .lineup{flex:none;height:218px;border-radius:18px;border:4px solid #130b1c;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:1fr 1fr;background:repeating-linear-gradient(#e9e0d2 0 22px,#b9aa98 22px 25px)}
.mini.whodid .lineup.shut{background:repeating-linear-gradient(#4b3566 0 12px,#3d2a55 12px 15px)}
.mini.whodid .sus{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;padding:0 5px 4px!important;border-radius:12px!important}
.mini.whodid .mug{width:68px}
.mini.whodid .mug svg{display:block;width:100%;overflow:visible}
.mini.whodid .plate{width:100%;background:#130b1c;color:#fff;border-radius:7px;font-size:13px;font-weight:800;padding:3px 1px;line-height:1.1;text-align:center}
.mini.whodid .sus[aria-pressed=true]{background:#f2bd4ecc!important}
.mini.whodid .sus.guilty{background:#3fc0a6!important}
.mini.whodid .sus.guilty .mug{animation:mgmunch .25s 4 alternate}
.mini.whodid .sus.framed{background:#f0629a!important}
.mini.whodid .macts{display:flex;gap:10px;flex:none}
.mini.whodid .mbtn{flex:1.5;min-height:54px;border-radius:20px;background:#d64882;color:#fff;font:inherit;font-size:17px;line-height:1.1;font-weight:800;box-shadow:0 5px 0 #130b1c;margin-bottom:5px;border:0;padding:4px 10px;cursor:pointer}
.mini.whodid .mbtn.alt{flex:1;background:#4a3560}
.mini.whodid .mbtn:disabled{opacity:.5}
@keyframes mgpopin{from{transform:translateY(70%);opacity:0}}@keyframes mgshake{25%{transform:translateX(-7px)}50%{transform:translateX(7px)}75%{transform:translateX(-4px)}}@keyframes mgmunch{to{transform:translateY(-9px) rotate(3deg)}}@keyframes mgrise{to{transform:translateY(-44px);opacity:0}}@keyframes mgthief{0%,100%{transform:translateY(150%)}30%,65%{transform:none}}
@media(max-width:345px){.mini.whodid .mhost p{font-size:13.5px}.mini.whodid .mcase{font-size:15px}.mini.whodid .lineup{height:200px}.mini.whodid .mug{width:60px}.mini.whodid .tray button{font-size:11.5px}}
.mini.whodid .tray button{touch-action:none}
.mini.whodid .tray button.out{opacity:.45}
.mini.whodid .mguest.hot .mwho{transform:scale(1.1)}
.mini.whodid .mguest.hot .want{background:#ffe08a}
.mini.whodid .carry{position:absolute;left:-46px;top:-82px;width:92px;z-index:9;pointer-events:none;filter:drop-shadow(0 7px 5px #0009)}
.mini.whodid .carry svg{width:100%;display:block}
@media (prefers-reduced-motion:reduce){.mini.whodid *{animation:none!important}}
`;
function nameOf(kit, id) { var n = kit.name(id); return n.charAt(0).toUpperCase() + n.slice(1); }
function dress() { if (!document.querySelector('#whocss')) { var s = document.createElement('style'); s.id = 'whocss'; s.textContent = CSS; document.head.appendChild(s); } }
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
  return function (who, text) { el.innerHTML = '<span class="mface">' + kit.art(who === 'gene' ? 'geneyell' : who) + '</span><p></p>'; el.lastChild.textContent = text; };
}

/* ================= WHO DID IT? ================= */
var CLUES = {
  rue: [[64, 76, 'cunty ollie pip tiddies'], [36, 76, 'cunty ollie pip tiddies'], [80, 48, 'cunty pip basil tiddies']],
  pip: [[36, 24, 'basil tiddies cunty rue'], [64, 24, 'basil tiddies cunty ollie'], [72, 68, 'ollie basil tiddies rue']],
  basil: [[68, 44, 'tiddies cunty pip neil'], [16, 52, 'tiddies pip cunty rue'], [84, 56, 'tiddies pip cunty rue']],
  neil: [[72, 24, 'ollie rue cunty pip'], [24, 24, 'ollie rue cunty pip'], [84, 36, 'ollie tiddies cunty basil']],
  ollie: [[36, 72, 'cunty rue pip neil'], [64, 72, 'cunty rue pip neil'], [60, 24, 'neil tiddies cunty basil']],
  cunty: [[68, 24, 'basil tiddies pip rue'], [32, 24, 'basil tiddies pip rue'], [80, 36, 'basil tiddies rue pip']],
  tiddies: [[80, 48, 'basil cunty ollie pip'], [20, 48, 'basil cunty ollie pip'], [56, 28, 'cunty pip neil rue']]
};
var ALIBI = {
  rue: 'Not me! I was being shnundo.', neil: 'I was by the fireplace. I think.', basil: 'Please, mama. I would never get caught.',
  pip: 'I was licking lotion, lady.', ollie: 'BORK! I was eating something!', cunty: '(Stares at you.)', tiddies: '(Licks a paw.)'
};
var CRIMES = [
  ['The lamp', 'Somebody knocked over the lamp.', '<path d="M54 122 h44 l-7 -6 h-30 z" fill="#8a5a3c"/><path d="M73 116 V70 h6 V116 z" fill="#c98f4a"/><path d="M52 74 L62 40 H90 L100 74 Z" fill="#ffcf7a"/>', '<g transform="rotate(84 76 120)"><path d="M54 122 h44 l-7 -6 h-30 z" fill="#8a5a3c"/><path d="M73 116 V70 h6 V116 z" fill="#c98f4a"/><path d="M52 74 L62 40 H90 L88 60 L100 74 L80 70 Z" fill="#ffcf7a"/></g>'],
  ['The houseplant', 'Somebody dug up the plant.', '<path d="M60 92 h36 l-6 30 h-24 z" fill="#c4623f"/><path d="M78 92 Q56 78 50 52 Q74 58 78 92 Q80 52 98 42 Q104 72 78 92 Q76 60 74 36 Q90 56 78 92" fill="#5fae5a"/>', '<g transform="rotate(-78 78 118) translate(0 6)"><path d="M60 92 h36 l-6 30 h-24 z" fill="#c4623f"/><path d="M78 92 Q56 78 50 52 Q74 58 78 92 Q80 52 98 42 Q104 72 78 92" fill="#5fae5a"/></g><path d="M26 124 q14 -12 30 0 z M74 124 q8 -7 18 0 z" fill="#4a2c20"/>'],
  ['The trash', 'Somebody went through the trash.', '<path d="M56 70 h42 l-5 52 h-32 z" fill="#8f9bb0"/><path d="M52 62 h50 v9 h-50 z" fill="#b6c0d2"/><path d="M68 80 l2 34 M86 80 l-2 34" stroke="#6c7890" stroke-width="4"/>', '<g transform="rotate(88 76 118) translate(0 4)"><path d="M56 70 h42 l-5 52 h-32 z" fill="#8f9bb0"/><path d="M68 80 l2 34 M86 80 l-2 34" stroke="#6c7890" stroke-width="4"/></g><path d="M126 122 q4 -12 16 -8 q10 -2 10 8 z" fill="#f3ead8"/><path d="M152 122 l12 -12 l8 12 z" fill="#ffca4b"/><circle cx="184" cy="117" r="5" fill="#d1493f"/>'],
  ['The good pillow', 'Somebody exploded a pillow.', '<path d="M48 118 Q42 84 52 82 Q76 90 102 82 Q112 88 104 120 Q76 112 48 118 Z" fill="#e88fb0"/><circle cx="77" cy="101" r="4" fill="#b85d84"/>', '<path d="M52 122 Q48 104 58 102 Q72 112 82 104 L78 122 Z" fill="#e88fb0"/><g fill="#fffaf0">' + [[40, 118], [64, 92], [88, 116], [104, 98], [120, 118], [96, 76], [136, 104], [52, 74], [114, 60], [150, 118]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="8" ry="3.500" transform="rotate(' + (q[0] * 7 % 90 - 45) + ' ' + q[0] + ' ' + q[1] + ')"/>'; }).join('') + '</g>'],
  ['The cake', 'Somebody tasted the cake. With their whole face.', '<path d="M44 122 V96 h66 v26 z" fill="#f3c6d6"/><path d="M44 96 q8 12 16 0 t17 0 t17 0 t16 0 v-8 h-66 z" fill="#fffaf0"/><path d="M58 88 V74 M77 88 V72 M96 88 V74" stroke="#6fb7ea" stroke-width="5"/>', '<path d="M44 122 V96 h20 q-2 14 12 14 q2 12 34 6 v6 z" fill="#f3c6d6"/><path d="M44 96 q8 12 16 0 l4 0 v-8 h-20 z" fill="#fffaf0"/><path d="M122 122 q10 -9 20 0 z M156 122 q5 -5 11 0 z" fill="#fffaf0"/><path d="M116 118 l14 -4" stroke="#6fb7ea" stroke-width="5"/>'],
  ['The toilet paper', 'Somebody unrolled the entire toilet paper.', '<circle cx="76" cy="102" r="20" fill="#fffaf0"/><circle cx="76" cy="102" r="7" fill="#b99b78"/>', '<path d="M30 124 Q60 92 96 118 T164 112 T236 122 T330 116" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round"/><circle cx="26" cy="112" r="10" fill="#b99b78"/>']
];
var RIGHT = [['rue', 'You got them! I knew it was not me!'], ['basil', 'Correct, mama. Obviously.'], ['rue', 'Mama is a detective! What is a detective?']];
function who(el, kit, done) {
  dress();
  var T = clock(), n = 0, got = 0, again = 1, chosen = null, open = false, plan = [];
  var crimes = shuffle(CRIMES), all = Object.keys(CLUES), cast = shuffle(all);
  for (var i = 0; i < 5; i++) {
    var did = cast[i], c = pick(CLUES[did]);
    /* six in the lineup: the culprit and the look-alikes first */
    var near = c[2].split(' '), others = shuffle(all.filter(function (id) { return id !== did && near.indexOf(id) < 0; }));
    plan.push({ did: did, x: c[0], y: c[1], r: [19, 16, 14, 13, 12][i], ms: [1800, 1600, 1400, 1200, 1000][i], crime: crimes[i], line: shuffle([did].concat(near.concat(others).slice(0, 5))) });
  }
  el.innerHTML = '<div class="mini whodid"><div class="mbar"><span class="mcase"></span><span class="mdots">' + '<i></i>'.repeat(5) + '</span></div><div class="room"></div><div class="mhost"></div><div class="lineup"></div>' +
    '<div class="macts"><button class="mbtn alt" id="mAgain"></button><button class="mbtn" id="mAccuse"></button></div><button class="mquit">Leave</button></div>';
  var $ = function (s) { return el.querySelector(s); }, say = bubble(kit, $('.mhost')), go = $('#mAccuse'), re = $('#mAgain'), room = $('.room'), row = $('.lineup');
  function body(kind) {
    return kind === 'bird' ? '<path d="M30 78 Q-30 60 -62 84 Q-30 92 -20 96 Q-2 122 40 112 Z"/><path class="leg" d="M-4 74 Q-30 30 -52 34 Q-40 60 -20 84 Z"/>' :
      '<path d="M40 70 Q-10 58 -46 72 Q-72 60 -78 30 Q-68 26 -64 34 Q-58 54 -40 58 Q0 50 40 60 Z"/><path d="M50 62 Q-20 54 -52 74 Q-60 100 -40 104 L44 104 Z"/><path class="leg" d="M-46 92 l-16 34 h12 l18 -30 z M20 96 l14 30 h12 l-10 -34 z"/><path class="leg b" d="M-34 96 l12 30 h12 l-8 -34 z M28 96 l-14 30 h-12 l12 -34 z"/>';
  }
  function scene(state) {
    var q = plan[n], w = '<rect width="400" height="150" fill="#6a4a78"/><path d="M0 124 H400 V150 H0 Z" fill="#8a5b44"/><path d="M0 120 h400 v5 H0 z" fill="#f0dcc8"/>' +
      '<rect x="296" y="16" width="74" height="62" rx="4" fill="#f0dcc8"/><rect x="302" y="22" width="62" height="50" fill="#1a2450"/><circle cx="346" cy="38" r="8" fill="#fff3c4"/><path d="M333 22 v50 M302 47 h62" stroke="#f0dcc8" stroke-width="4"/>' +
      '<g transform="translate(52 0)"><path d="M172 122 V84 Q172 70 186 70 H266 Q280 70 280 84 V122 Z" fill="#3f8f8c"/><path d="M160 96 Q160 86 170 86 Q180 86 180 96 V122 H160 Z M272 96 Q272 86 282 86 Q292 86 292 96 V122 H272 Z" fill="#4aa8a3"/><path d="M180 100 h92 v14 h-92 z" fill="#4aa8a3"/>' +
      '<rect x="196" y="18" width="52" height="38" rx="3" fill="#c98f4a"/><rect x="201" y="23" width="42" height="28" fill="#fbe9d2"/><path d="M212 45 q-6 -8 0 -12 q5 -3 9 2 q4 -5 9 -2 q6 4 0 12 l-9 6 z" fill="#d1493f"/></g><g transform="translate(84 0)">' + q.crime[state ? 3 : 2] + '</g>';
    return w;
  }
  function paint(state, dark) { room.innerHTML = '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + scene(state) + (dark ? '<rect class="night" width="400" height="150" fill="#0d0818" opacity=".93"/>' : '') + '</svg>'; }
  function buttons(on) { re.disabled = !on || !again; re.textContent = again ? 'Peek again (1)' : 'No peeks left'; go.disabled = !on || !chosen; go.textContent = chosen ? 'Accuse ' + nameOf(kit, chosen) : 'Pick a suspect'; }
  function start() {
    var q = plan[n]; chosen = null; open = false;
    $('.mcase').textContent = 'Case ' + (n + 1) + ' of 5: ' + q.crime[0]; row.className = 'lineup shut'; row.innerHTML = '';
    buttons(false); paint(0); say('rue', ['Nice quiet night! I love it!', 'Something is going to happen! I can feel it!', 'It is so quiet. Is it snack time?', 'Watch real close, Mama!', 'Last one! I will not blink!'][n]);
    T.after(1500, function () { paint(0, true); kit.sfx.step(); T.after(500, function () { kit.sfx.crash(); room.classList.add('bang'); T.after(350, function () { room.classList.remove('bang'); peek(lineup); }); }); });
  }
  /* two seconds at most, a little less each case: a shadow runs through the dark and a flashlight follows one bit of its face */
  function peek(then) {
    var q = plan[n], kind = 'pet';
    paint(1, true);
    var svg = room.firstChild, g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), s = 1.12;
    g.innerHTML = '<g class="shadow" fill="#04020a">' + body(kind) + '</g><clipPath id="beam"><circle cx="' + q.x + '" cy="' + q.y + '" r="' + q.r + '"/></clipPath><circle cx="' + q.x + '" cy="' + q.y + '" r="' + (q.r + 5) + '" fill="#ffe9ad" opacity=".28"/><g clip-path="url(#beam)"><rect x="-20" y="-20" width="140" height="140" fill="#e9c98f"/>' + kit.art(q.did).replace('<svg', '<svg width="100" height="100"') + '</g>';
    svg.appendChild(g);
    var box = room.getBoundingClientRect(), wide = Math.min(400, 150 * box.width / box.height), x0 = 200 - wide / 2, t = 0, step = 0, MS = q.ms;
    /* the lit spot stays on the screen the whole time */
    var a = x0 + q.r * s - q.x * s + 4, b = x0 + wide - q.r * s - q.x * s - 4;
    (function run() {
      var last = performance.now();
      requestAnimationFrame(function f(now) {
        if (!g.isConnected) return;
        t += Math.max(0, Math.min(60, now - last)); last = now; var k = Math.min(1, t / MS), hop = Math.abs(Math.sin(k * Math.PI * 5));
        g.setAttribute('transform', 'translate(' + (a + (b - a) * k) + ' ' + (22 - hop * 9) + ') scale(' + s + ')'); g.setAttribute('class', hop > .5 ? 'up' : '');
        if (Math.floor(k * 10) !== step) { step = Math.floor(k * 10); kit.sfx.step(); }
        if (k < 1) requestAnimationFrame(f); else { g.remove(); then(); }
      });
    })();
  }
  function lineup() {
    var q = plan[n]; row.className = 'lineup';
    row.innerHTML = q.line.map(function (id) { return '<button class="sus" data-id="' + id + '" aria-pressed="false"><span class="mug">' + kit.art(id) + '</span><span class="plate"></span></button>'; }).join('');
    [].forEach.call(row.children, function (b, i) { b.lastChild.textContent = nameOf(kit, q.line[i]); });
    open = true; say('rue', q.crime[1] + ' Tap someone and ask them!'); buttons(true);
  }
  row.onclick = function (e) {
    var b = e.target.closest('.sus'); if (!b || !open) return;
    chosen = b.dataset.id; [].forEach.call(row.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    kit.voice(chosen); say(chosen, ALIBI[chosen]); buttons(true);
  };
  re.onclick = function () { if (!open || !again) return; again--; open = false; buttons(false); say('rue', 'One more look! Only one!'); peek(function () { open = true; paint(1, true); buttons(true); }); };
  go.onclick = function () {
    if (go.dataset.next) { delete go.dataset.next; n++; if (n < 5) start(); else end(); return; }
    if (!open || !chosen) return;
    var q = plan[n], hit = chosen === q.did; open = false; paint(1);
    [].forEach.call(row.children, function (b) { b.disabled = true; if (b.dataset.id === q.did) b.classList.add('guilty'); else if (b.dataset.id === chosen) b.classList.add('framed'); });
    $('.mdots').children[n].className = hit ? 'hit' : 'miss';
    if (hit) { got++; kit.sfx.good(3 + n); var r = pick(RIGHT); say(r[0], r[1]); }
    else { kit.sfx.bad(); if (q.did === 'rue') say('rue', 'It was me! I forgot!'); else say(chosen === 'basil' ? 'rue' : 'basil', 'Wrong. It was ' + nameOf(kit, q.did) + '. Punish ' + nameOf(kit, chosen) + ' anyway.'); }
    kit.voice(q.did); re.disabled = true; go.dataset.next = 1; go.disabled = false; go.textContent = n < 4 ? 'Next case' : 'See how you did';
  };
  $('.mquit').onclick = function () { stop(); done(null); };
  function end() {
    var st = got === 5 ? 3 : got >= 3 ? 2 : 1; stop();
    done({ head: got + ' of 5 solved', stars: st, facts: [again ? 'Extra peek saved' : 'Extra peek used'],
      who: st === 3 ? 'basil' : 'rue', line: st === 3 ? 'All five. You may be as smart as me, mama.' : st === 2 ? 'Good detecting, Mama! I helped by sitting!' : 'Everybody got away! Even me?' });
  }
  function stop() { T.stop(); el.innerHTML = ''; }
  start();
  return stop;
}
window.MINIS = window.MINIS || {}; window.MINIS.who = who;
})();
