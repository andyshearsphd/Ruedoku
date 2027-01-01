/*
 * RUEDOKU: SHNUNDO SOCCER (MINIS.soccer). Ten flicks of Rue's plastic ball past Neil.
 * Neil watches the finger while it holds the ball, so dragging one way and flicking the other fakes him out.
 */
(function () {
var CSS = '.soc{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:#241433;color:#fff6fb;touch-action:none}' +
  '.soc .top{display:flex;justify-content:space-between;font-weight:900;font-size:20px}' +
  '.soc .say{display:flex;align-items:center;gap:8px;min-height:62px}.soc .say .who{width:52px;height:52px;flex:none}.soc .say svg{width:100%;height:100%;overflow:visible}' +
  '.soc .say p{flex:1;border:2px solid #7a5aa6;border-radius:14px;padding:8px 12px;font-weight:800;font-style:italic}' +
  '.soc .field{position:relative;flex:1;min-height:0;border:3px solid #130b1c;border-radius:18px;overflow:hidden;background:#b98a5e;touch-action:none}' +
  '.soc .field>*{position:absolute;pointer-events:none}.soc .field>svg.bg{inset:0;width:100%;height:100%}' +
  '.soc .keep svg,.soc .ball svg,.soc .rue svg{display:block;width:100%;height:100%;overflow:visible}' +
  '.soc .call{left:0;right:0;top:46%;text-align:center;font-weight:900;font-size:40px;color:#fff;text-shadow:0 3px 0 #130b1c}' +
  '.soc button{font:inherit;font-weight:800;color:#fff6fb;background:none;border:0;padding:6px;opacity:.8}';
var BALL = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#f06ea9" stroke="#3b2f4a" stroke-width="3"/><g fill="#7c2d55"><circle cx="20" cy="10" r="3.5"/><circle cx="10" cy="19" r="3.5"/><circle cx="30" cy="19" r="3.5"/><circle cx="14" cy="30" r="3.5"/><circle cx="26" cy="30" r="3.5"/></g><circle cx="20" cy="20" r="4" fill="#f4d06f"/></svg>';
var HALL = '<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="22" fill="#6d4a8f"/><path d="M0 40 H100 M0 58 H100 M0 78 H100" stroke="#a77a50" stroke-width=".6"/>' +
  '<g stroke="#f4efe2" stroke-width=".5" opacity=".55" fill="none"><path d="M10 6 V22 M22 6 V22 M34 6 V22 M46 6 V22 M58 6 V22 M70 6 V22 M82 6 V22 M10 11 H90 M10 17 H90"/></g><path d="M10 22 V5 H90 V22" fill="none" stroke="#fff" stroke-width="1.6"/></svg>';
var GOAL = ['GOOOAL! Did you see that, Mama?', 'It went in! I helped!', 'Shnundo! Again!'];
var SAVE = ['I stopped it? Oh boy.', 'It hit me, Mama.', 'Oh. I got one.'];
var FAKE = ['Wait. Where did it go?', 'I was looking over there.', 'That was a trick?'];
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function soccer(el, kit, done) {
  if (!document.getElementById('socCSS')) { var s = document.createElement('style'); s.id = 'socCSS'; s.textContent = CSS; document.head.appendChild(s); }
  el.innerHTML = '<div class="soc"><div class="top"><span class="n"></span><span class="g"></span></div><div class="say"><div class="who"></div><p></p></div><div class="field">' + HALL + '<div class="keep">' + kit.art('neil') + '</div><div class="rue">' + kit.art('rue') + '</div><div class="ball">' + BALL + '</div><div class="call"></div></div><button class="leave">Leave</button></div>';
  var $ = function (q) { return el.querySelector(q); }, field = $('.field'), keep = $('.keep'), ball = $('.ball'), rue = $('.rue'), call = $('.call');
  var SHOTS = 10, shot = 0, goals = 0, fakes = 0, streak = 0, best = 0, silly = 3 + Math.floor(Math.random() * 6), state = 'aim', held = null, T = 0, last = 0, raf = 0, dead = false, W = 0, H = 0, F = null;
  var nx = 0, nt = 0, idle = 0, bx = 0, by = 0, br = 0;
  function say(who, line) { $('.who').innerHTML = kit.art(who); $('.say p').textContent = line; }
  function hud() { $('.n').textContent = 'Shot ' + Math.min(shot + 1, SHOTS) + ' of ' + SHOTS; $('.g').textContent = 'Goals: ' + goals; }
  function size() { W = field.clientWidth; H = field.clientHeight; keep.style.width = keep.style.height = W * .27 + 'px'; ball.style.width = ball.style.height = W * .15 + 'px'; rue.style.width = rue.style.height = W * .24 + 'px'; }
  function home() { bx = W / 2; by = H * .84; br = 0; state = 'aim'; call.textContent = ''; held = null; rue.style.display = 'none'; hud(); }
  function at(node, x, y, extra) { node.style.left = (x - node.offsetWidth / 2) + 'px'; node.style.top = (y - node.offsetHeight / 2) + 'px'; node.style.transform = extra || ''; }
  function pos(e) { var r = field.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }; }
  field.onpointerdown = function (e) {
    if (state !== 'aim') return; var p = pos(e); if (Math.hypot(p.x - bx, p.y - by) > W * .2) return;
    e.preventDefault(); field.setPointerCapture(e.pointerId); held = [p]; state = 'held'; kit.sfx.tap();
  };
  field.onpointermove = function (e) {
    if (state !== 'held') return; var p = pos(e); held.push(p); if (held.length > 40) held.shift();
    bx = clamp(p.x, W * .1, W * .9); by = clamp(p.y, H * .62, H * .93);
  };
  field.onpointercancel = function () { if (state === 'held') home(); };
  field.onpointerup = function (e) {
    if (state !== 'held') return; var p = pos(e), from = p;
    /* only the last tenth of a second counts, so a pause before the flick does not weaken it */
    for (var i = held.length - 1; i >= 0 && p.t - held[i].t <= 100; i--) from = held[i];
    if (from === p && held.length) from = held[held.length - 1];
    var dt = Math.max(16, p.t - from.t), vx = (p.x - from.x) / dt, vy = (p.y - from.y) / dt;
    if (vy > -.35) { home(); say('rue', 'Kick it harder, Mama!'); return; }
    var gy = H * .2, tx = clamp(bx + vx / vy * (gy - by), -W * .2, W * 1.2);
    /* Neil commits to where the finger was just before the flick, so a late change of direction fools him */
    var was = held[0]; for (var j = held.length - 1; j >= 0; j--) { was = held[j]; if (p.t - was.t > 140) break; }
    var lean = clamp(W / 2 + (was.x - W / 2) * 1.5, W * .17, W * .83);
    F = { x0: bx, y0: by, x1: tx, y1: gy, t: 0, dur: clamp(.75 + vy * .18, .38, .65), lean: lean, dim: Math.random() < .2, silly: shot === silly };
    state = 'fly'; kit.sfx.step();
    if (F.silly) { silly = -1; F.x1 = bx < W / 2 ? W * 1.15 : -W * .15; F.y1 = H * .55; F.dur = .9; rue.style.display = ''; say('rue', 'BALL! Mine!'); kit.voice('rue'); }
  };
  function settle() {
    var off = F.x1 - W / 2, reach = W * .15, saved, line;
    if (Math.abs(off) > W * .41) { call.textContent = 'WIDE'; streak = 0; say('rue', 'The wall is not the goal. I think.'); kit.sfx.bad(); }
    else {
      saved = Math.abs(nx - F.x1) < reach;
      if (saved) { call.textContent = 'SAVE'; streak = 0; say('neil', pick(SAVE)); kit.voice('neil'); kit.sfx.bad(); }
      else {
        goals++; streak++; best = Math.max(best, streak); call.textContent = 'GOAL!'; kit.sfx.good();
        var faked = (F.lean - W / 2) * off < 0 && Math.abs(F.lean - W / 2) > W * .12;
        if (faked) { fakes++; say('neil', pick(FAKE)); } else say('rue', pick(GOAL));
      }
    }
    shot++; hud(); state = 'rest'; T = 1.2;
  }
  function frame(now) {
    if (dead) return; raf = requestAnimationFrame(frame);
    var d = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (field.clientWidth !== W || field.clientHeight !== H) { size(); if (state === 'aim') home(); }
    var speed = W * .85, goal = null;
    if (state === 'fly' && F.t >= .24) speed = W * .45;   /* slow to change his mind */
    if (state === 'aim') { idle += d; nt = W / 2 + Math.sin(idle * 1.4) * W * .16; goal = nt; }
    else if (state === 'held') { nt = clamp(W / 2 + (bx - W / 2) * 1.5, W * .17, W * .83); goal = nt; }
    else if (state === 'fly') {
      F.t += d; var k = Math.min(1, F.t / F.dur);
      bx = F.x0 + (F.x1 - F.x0) * k; by = F.y0 + (F.y1 - F.y0) * k; br += d * 720;
      if (!F.silly) goal = F.t < .24 ? F.lean : F.dim ? null : clamp(F.x1, W * .17, W * .83);
      else { at(rue, clamp(bx - (F.x1 > W / 2 ? 1 : -1) * W * .24, -W * .2, W * 1.2), by, 'rotate(' + (Math.sin(F.t * 30) * 8) + 'deg)'); }
      if (k >= 1) { if (F.silly) { state = 'rest'; T = .8; say('neil', 'Where is Rue going?'); } else settle(); }
    } else if (state === 'rest') { T -= d; if (T <= 0) { if (shot >= SHOTS) return end(); home(); } }
    if (goal !== null) nx += clamp(goal - nx, -speed * d, speed * d);
    at(keep, nx, H * .2, 'rotate(' + clamp((goal === null ? 0 : goal - nx) * .12, -18, 18) + 'deg)');
    var sc = 1 - .45 * clamp((H * .84 - by) / (H * .64), 0, 1);
    at(ball, bx, by, 'scale(' + sc + ') rotate(' + br + 'deg)');
  }
  function stop() { dead = true; cancelAnimationFrame(raf); }
  function end() {
    stop(); var st = goals >= 7 ? 3 : goals >= 4 ? 2 : 1; kit.sfx.win();
    done({ head: goals + ' of ' + SHOTS + ' goals', stars: st, who: 'rue', facts: ['Neil faked out: ' + fakes, 'Longest streak: ' + best],
      line: st === 3 ? 'We are the best at balls!' : st === 2 ? 'Good kicking, Mama!' : 'Neil is very big, Mama.' });
  }
  $('.leave').onclick = function () { stop(); done(null); };
  size(); nx = W / 2; home(); say('rue', 'Mama! Kick my ball!'); raf = requestAnimationFrame(frame);
}
window.MINIS = window.MINIS || {}; window.MINIS.soccer = soccer;
})();
