/*
 * RUEDOKU: SHNUNDO SOCCER (MINIS.soccer). Ten flicks of Rue's plastic ball past Neil.
 * Neil watches the finger while it holds the ball, so dragging one way and flicking the other fakes him out.
 * The ball bounces off the posts, Neil and the walls. Rue sometimes calls for it: pass to her and she scores.
 * Once a game she steals it off a kick, and that shot is taken again.
 */
(function () {
var CSS = '.soc{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:#241433;color:#fff6fb;touch-action:none}' +
  '.soc .top{display:flex;justify-content:space-between;font-weight:900;font-size:20px}' +
  '.soc .say{display:flex;align-items:center;gap:8px;min-height:62px}.soc .say .sface{width:52px;height:52px;flex:none}.soc .say svg{width:100%;height:100%;overflow:visible}' +
  '.soc .say p{flex:1;border:2px solid #7a5aa6;border-radius:14px;padding:8px 12px;font-weight:800;font-style:italic}' +
  '.soc .field{position:relative;flex:1;min-height:0;border:3px solid #130b1c;border-radius:18px;overflow:hidden;background:#b98a5e;touch-action:none}' +
  '.soc .field>*{position:absolute;pointer-events:none}.soc .field>svg.bg{inset:0;width:100%;height:100%}' +
  '.soc .keep svg,.soc .ball svg,.soc .rue svg{display:block;width:100%;height:100%;overflow:visible}' +
  '.soc .call{left:0;right:0;top:46%;text-align:center;font-weight:900;font-size:40px;color:#fff;text-shadow:0 3px 0 #130b1c}' +
  '.soc button{font:inherit;font-weight:800;color:#fff6fb;background:none;border:0;padding:6px;opacity:.8}';
var BALL = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#f06ea9" stroke="#3b2f4a" stroke-width="3"/><g fill="#7c2d55"><circle cx="20" cy="10" r="3.5"/><circle cx="10" cy="19" r="3.5"/><circle cx="30" cy="19" r="3.5"/><circle cx="14" cy="30" r="3.5"/><circle cx="26" cy="30" r="3.5"/></g><circle cx="20" cy="20" r="4" fill="#f4d06f"/></svg>';
var HALL = '<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="22" fill="#6d4a8f"/><path d="M0 40 H100 M0 58 H100 M0 78 H100" stroke="#a77a50" stroke-width=".6"/>' +
  '<g stroke="#f4efe2" stroke-width=".5" opacity=".55" fill="none"><path d="M24 6 V22 M34 6 V22 M44 6 V22 M54 6 V22 M64 6 V22 M74 6 V22 M16 11 H84 M16 17 H84"/></g><path d="M16 22 V5 H84 V22" fill="none" stroke="#fff" stroke-width="1.6"/><ellipse cx="16" cy="22" rx="2.400" ry="1.500" fill="#fff" stroke="#3b2f4a" stroke-width=".5"/><ellipse cx="84" cy="22" rx="2.400" ry="1.500" fill="#fff" stroke="#3b2f4a" stroke-width=".5"/></svg>';
var GOAL = ['GOOOAL! Did you see that, Mama?', 'It went in! I helped!', 'Shnundo! Again!'];
var SAVE = ['I stopped it? Oh boy.', 'It hit me, Mama.', 'Oh. I got one.'];
var FAKE = ['Wait. Where did it go?', 'I was looking over there.', 'That was a trick?'];
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function soccer(el, kit, done) {
  if (!document.getElementById('socCSS')) { var s = document.createElement('style'); s.id = 'socCSS'; s.textContent = CSS; document.head.appendChild(s); }
  el.innerHTML = '<div class="soc"><div class="top"><span class="n"></span><span class="g"></span></div><div class="say"><div class="sface"></div><p></p></div><div class="field">' + HALL + '<div class="keep">' + kit.art('neil') + '</div><div class="rue">' + kit.art('rue') + '</div><div class="ball">' + BALL + '</div><div class="call"></div></div><button class="leave">Leave</button></div>';
  var $ = function (q) { return el.querySelector(q); }, field = $('.field'), keep = $('.keep'), ball = $('.ball'), rue = $('.rue'), call = $('.call');
  var SHOTS = 10, shot = 0, goals = 0, fakes = 0, assists = 0, streak = 0, best = 0, calls = [], at_ = null, state = 'aim', held = null, T = 0, last = 0, raf = 0, dead = false, W = 0, H = 0, F = null;
  var nx = 0, nt = 0, idle = 0, bx = 0, by = 0, br = 0;
  function say(who, line) { $('.sface').innerHTML = kit.art(who); $('.say p').textContent = line; }
  while (calls.length < 3) { var c = 1 + Math.floor(Math.random() * 9); if (calls.indexOf(c) < 0) calls.push(c); }
  var steal; do steal = 1 + Math.floor(Math.random() * 8); while (calls.indexOf(steal) >= 0);   /* never on a shot where she asks for a pass */
  function hud() { $('.n').textContent = 'Shot ' + Math.min(shot + 1, SHOTS) + ' of ' + SHOTS; $('.g').textContent = 'Goals: ' + goals; }
  function size() { W = field.clientWidth; H = field.clientHeight; keep.style.width = keep.style.height = W * .27 + 'px'; ball.style.width = ball.style.height = W * .15 + 'px'; rue.style.width = rue.style.height = W * .24 + 'px'; }
  function home() { bx = W / 2; by = H * .84; br = 0; state = 'aim'; call.textContent = ''; held = null; at_ = null; rue.style.display = 'none'; hud();
    if (calls.indexOf(shot) >= 0) { var left = Math.random() < .5; at_ = { x: W * (left ? .14 : .86), y: H * (.44 + Math.random() * .14) }; rue.style.display = ''; say('rue', 'Mama! Pass! PASS!'); kit.voice('rue'); } }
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
    var dt = Math.max(16, p.t - from.t), vx = (p.x - from.x) / dt, vy = (p.y - from.y) / dt, v = Math.hypot(vx, vy);
    if (v < .35 || vy > .2) { home(); say('rue', 'Kick it harder, Mama!'); return; }
    var speed = clamp(v * 1000, W * 1.7, W * 3.2);
    /* Neil commits to where the finger was just before the flick, so a late change of direction fools him */
    var was = held[0]; for (var j = held.length - 1; j >= 0; j--) { was = held[j]; if (p.t - was.t > 140) break; }
    var lean = clamp(W / 2 + (was.x - W / 2) * 1.5, W * .22, W * .78);
    F = { vx: vx / v * speed, vy: vy / v * speed, t: 0, lean: lean, dim: Math.random() < .15, neil: false, post: false, wall: false, rue: 0 };
    state = 'fly'; kit.sfx.step();
    if (shot === steal) { steal = -1; F.steal = true; at_ = { x: bx < W / 2 ? W * 1.15 : -W * .15, y: clamp(by - H * .15, H * .4, H * .8), side: bx < W / 2 ? 1 : -1 }; rue.style.display = ''; }
  };
  /* Rue runs in, takes the ball and runs off with it; the shot does not count */
  function stolen(d) {
    var tx = at_.got ? (at_.side > 0 ? W * 1.3 : -W * .3) : bx, ty = at_.got ? at_.y : by, dx = tx - at_.x, dy = ty - at_.y, len = Math.hypot(dx, dy), step = W * (at_.got ? 1.1 : 2.4) * d;
    if (len > step) { at_.x += dx / len * step; at_.y += dy / len * step; } else { at_.x = tx; at_.y = ty; }
    if (!at_.got) {
      bx = clamp(bx + F.vx * d * .25, W * .1, W * .9); by = Math.max(H * .4, by + F.vy * d * .25);
      if (Math.hypot(bx - at_.x, by - at_.y) < W * .1) { at_.got = true; say('rue', 'You were hogging the ball, Mama!'); kit.voice('rue'); }
    } else {
      bx = at_.x; by = at_.y + W * .09; br += d * 300;
      if (at_.x === tx) { state = 'rest'; T = 1.4; call.textContent = 'STOLEN'; }
    }
  }
  function finish(line, who, word) {
    call.textContent = word; shot++; hud(); state = 'rest'; T = 1.3; say(who, line); if (word !== 'GOAL!') { streak = 0; kit.sfx.bad(); }
  }
  function goal() {
    goals++; streak++; best = Math.max(best, streak); kit.sfx.good();
    var off = bx - W / 2, faked = (F.lean - W / 2) * off < 0 && Math.abs(F.lean - W / 2) > W * .12;
    if (F.rue) { assists++; finish('I SCORED! You helped!', 'rue', 'GOAL!'); }
    else if (faked) { fakes++; finish(pick(FAKE), 'neil', 'GOAL!'); }
    else finish(F.neil ? 'It bounced off me and went in?' : F.post || F.wall ? 'Trick shot! Did you mean that?' : pick(GOAL), F.neil ? 'neil' : 'rue', 'GOAL!');
  }
  /* bounce off a round thing: push out, then reflect */
  function knock(cx, cy, rad, keepSpeed) {
    var dx = bx - cx, dy = by - cy, d = Math.hypot(dx, dy); if (d >= rad || !d) return false;
    var ux = dx / d, uy = dy / d, into = F.vx * ux + F.vy * uy; bx = cx + ux * rad; by = cy + uy * rad;
    if (into < 0) { F.vx -= (1 + keepSpeed) * into * ux; F.vy -= (1 + keepSpeed) * into * uy; }
    return true;
  }
  function fly(d) {
    if (F.steal) return stolen(d);
    var r = W * .055, gy = H * .22, L = W * .16, R = W * .84;
    F.t += d;
    if (F.rue === 1) { /* Rue has it at her paws */
      F.wait -= d; bx = at_.x; by = at_.y + W * .09; if (F.wait > 0) return;
      var tx = nx < W / 2 ? W * .72 : W * .28, ax = tx - bx, ay = gy - 2 - by, al = Math.hypot(ax, ay); F.vx = ax / al * W * 3; F.vy = ay / al * W * 3; F.rue = 2; kit.sfx.step();
    }
    var steps = Math.max(1, Math.ceil(Math.hypot(F.vx, F.vy) * d / (r * .5))), h = d / steps;
    for (var i = 0; i < steps; i++) {
      bx += F.vx * h; by += F.vy * h; br += F.vx * h * 2;
      if (F.rue === 2) { if (by <= gy) return goal(); continue; }
      if (bx < r) { bx = r; F.vx = Math.abs(F.vx) * .82; F.wall = true; kit.sfx.tap(); }
      if (bx > W - r) { bx = W - r; F.vx = -Math.abs(F.vx) * .82; F.wall = true; kit.sfx.tap(); }
      if (by > H - r) { by = H - r; F.vy = -Math.abs(F.vy) * .82; F.wall = true; kit.sfx.tap(); }
      if (knock(L, gy, r + W * .025, .8) || knock(R, gy, r + W * .025, .8)) { if (!F.post) { F.post = true; kit.sfx.ring(); say('rue', 'CLANG!'); } }
      if (knock(nx, H * .24, r + W * .11, .7)) { if (!F.neil) { F.neil = true; kit.voice('neil'); say('neil', 'Oof. It hit me.'); } }
      if (at_ && Math.hypot(bx - at_.x, by - at_.y) < W * .15) { F.rue = 1; F.wait = .5; say('rue', 'Mine! Watch this!'); kit.voice('rue'); return; }
      if (bx > L && bx < R && by <= gy) return goal();
      if (by < gy) { by = gy; F.vy = Math.abs(F.vy) * .82; F.wall = true; kit.sfx.tap(); }
    }
    var slow = Math.exp(-.9 * d); F.vx *= slow; F.vy *= slow;
    if (F.t > 4 || Math.hypot(F.vx, F.vy) < W * .25) {
      if (F.neil) finish(pick(SAVE), 'neil', 'SAVE'); else finish('So close, Mama.', 'rue', F.post ? 'POST' : 'MISS');
    }
  }
  function frame(now) {
    if (dead) return; raf = requestAnimationFrame(frame);
    var d = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (field.clientWidth !== W || field.clientHeight !== H) { size(); if (state === 'aim') home(); }
    var speed = W * .85, aim = null;
    if (state === 'aim') { idle += d; nt = W / 2 + Math.sin(idle * 1.4) * W * .14; aim = nt; }
    else if (state === 'held') { nt = clamp(W / 2 + (bx - W / 2) * 1.5, W * .22, W * .78); aim = nt; }
    else if (state === 'fly') {
      if (F.t >= .24) speed = W * .45;   /* slow to change his mind */
      aim = F.steal ? null : F.t < .24 ? F.lean : F.dim ? null : clamp(bx, W * .22, W * .78);
    } else if (state === 'rest') { T -= d; if (T <= 0) { if (shot >= SHOTS) return end(); home(); } }
    if (aim !== null) nx += clamp(aim - nx, -speed * d, speed * d);
    if (state === 'fly') fly(d);
    at(keep, nx, H * .2, 'rotate(' + clamp((aim === null ? 0 : aim - nx) * .12, -18, 18) + 'deg)');
    if (at_) at(rue, at_.x, at_.y, 'translateY(' + (state === 'aim' || state === 'held' ? -Math.abs(Math.sin(now / 160)) * 12 : 0) + 'px)');
    var sc = 1 - .45 * clamp((H * .84 - by) / (H * .64), 0, 1);
    at(ball, bx, by, 'scale(' + sc + ') rotate(' + br + 'deg)');
  }
  function stop() { dead = true; cancelAnimationFrame(raf); }
  function end() {
    stop(); var st = goals >= 7 ? 3 : goals >= 4 ? 2 : 1; kit.sfx.win();
    done({ head: goals + ' of ' + SHOTS + ' goals', stars: st, who: 'rue', facts: ['Passes Rue scored: ' + assists, 'Neil faked out: ' + fakes, 'Longest streak: ' + best],
      line: st === 3 ? 'We are the best at balls!' : st === 2 ? 'Good kicking, Mama!' : 'Neil is very big, Mama.' });
  }
  $('.leave').onclick = function () { stop(); done(null); };
  size(); nx = W / 2; home(); say('rue', 'Mama! Kick my ball!'); raf = requestAnimationFrame(frame);
}
window.MINIS = window.MINIS || {}; window.MINIS.soccer = soccer;
})();
