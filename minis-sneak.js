/*
 * RUEDOKU: KEEP OUT! (MINIS.sneak). Guard Mama's bedroom door from Basil and Pip for 45 seconds.
 * Tap Basil to shoo her (she sometimes dodges). Pet Pip twice and he is happy. Treats work on both. Whoever is shooed, happy or
 * treated walks back to the start and tries again.
 */
(function () {
var CSS = '.snk{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:#1a1028;color:#fff6fb;touch-action:none;user-select:none;-webkit-user-select:none}' +
  '.snk .top{display:flex;justify-content:space-between;font-weight:900;font-size:20px}' +
  '.snk .say{display:flex;align-items:center;gap:8px;min-height:62px}.snk .say .sface{width:52px;height:52px;flex:none}.snk .say svg{width:100%;height:100%;overflow:visible}' +
  '.snk .say p{flex:1;border:2px solid #7a5aa6;border-radius:14px;padding:8px 12px;font-weight:800;font-style:italic}' +
  '.snk .field{position:relative;flex:1;min-height:0;border:3px solid #130b1c;border-radius:18px;overflow:hidden;background:#3d2a57;touch-action:none}' +
  '.snk .field>*{position:absolute}.snk .field>svg.bg{inset:0;width:100%;height:100%;pointer-events:none}' +
  '.snk .cat{width:28%;aspect-ratio:1;transform:translate(-50%,-70%);touch-action:none}.snk .cat svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none}' +
  '.snk .cat em{position:absolute;bottom:-12%;width:20%;height:13%;border-radius:50%;border:2px solid #3b2f4a;pointer-events:none}.snk .cat em.l{left:26%}.snk .cat em.r{right:26%}' +
  '.snk .cat.walk em{animation:snkstep .24s infinite alternate}.snk .cat.walk em.r{animation-delay:-.24s}@keyframes snkstep{to{transform:translateY(-80%)}}' +
  '.snk .cat[data-c="basil"] em{background:#3a3547}.snk .cat[data-c="pip"] em{background:#a39a85}' +
  '.snk .heart{position:absolute;z-index:200;font-size:30px;color:#f06ea9;transform:translate(-50%,-50%);pointer-events:none;animation:snkheart .6s ease-out forwards}@keyframes snkheart{to{transform:translate(-50%,-190%);opacity:0}}' +
  '.snk .cat b{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#3b2f4a;border-radius:10px;padding:3px 9px;font-size:14px;pointer-events:none}' +
  '.snk .cat i{position:absolute;left:10%;right:10%;top:115%;height:9px;border-radius:9px;background:#130b1c;overflow:hidden;display:none;pointer-events:none}.snk .cat i u{display:block;height:100%;background:#f06ea9;width:0}' +
  '.snk .treat{font:inherit;font-weight:900;font-size:19px;color:#3b2f4a;background:#f4d06f;border:0;border-radius:18px;padding:16px;box-shadow:0 5px 0 #0b0612}.snk .treat:disabled{opacity:.4}' +
  '.snk .leave{font:inherit;font-weight:800;color:#fff6fb;background:none;border:0;padding:6px;opacity:.8}';
var ROOM = '<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect y="30" width="100" height="70" fill="#7a5237"/><path d="M50 30 L50 100 M30 30 L6 100 M70 30 L94 100" stroke="#5f3f2a" stroke-width=".6"/>' +
  '<rect x="35" y="3" width="30" height="28" fill="#f4efe2"/><rect x="36.500" y="4.500" width="27" height="26.500" fill="#ffd98a"/><rect x="36.500" y="24" width="27" height="7" fill="#b98a5e"/>' +
  '<rect x="48" y="16" width="14" height="6" rx="1" fill="#fffaf0"/><rect x="47" y="20" width="16" height="8" rx="1" fill="#d8567e"/><path d="M36.500 4.500 L44 8.500 V27 L36.500 31 Z" fill="#c99a6b" stroke="#8a5f3c" stroke-width=".6"/><circle cx="42.500" cy="18" r=".8" fill="#5f3f2a"/></svg>';
var DODGE = ['Obviously not, mama.', 'Too slow, mama.', 'I saw that coming.'];
var SHOO = ['Rude, mama.', 'I was only looking.', 'Fine. For now.'];
var PET = ['Yes. Right there, lady.', 'Good lady. I will go.', 'Broseph. Perfect.'];
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function sneak(el, kit, done) {
  if (!document.getElementById('snkCSS')) { var s = document.createElement('style'); s.id = 'snkCSS'; s.textContent = CSS; document.head.appendChild(s); }
  el.innerHTML = '<div class="snk"><div class="top"><span class="n"></span><span class="g"></span></div><div class="say"><div class="sface"></div><p></p></div><div class="field">' + ROOM + '<div class="cat" data-c="basil">' + kit.art('basil') + '<em class="l"></em><em class="r"></em></div><div class="cat" data-c="pip">' + kit.art('pip') + '<em class="l"></em><em class="r"></em><i><u></u></i></div></div><button class="treat"></button><button class="leave">Leave</button></div>';
  var $ = function (q) { return el.querySelector(q); }, treat = $('.treat');
  var LEN = 45, time = 0, ins = 0, shoos = 0, pets = 0, treats = 3, raf = 0, last = 0, dead = false, LANES = [22, 50, 78];
  var basil = { id: 'basil', el: $('.cat[data-c="basil"]'), p: 0, x: 22, sx: 22, wait: .5, dodged: false, away: false }, pip = { id: 'pip', el: $('.cat[data-c="pip"]'), p: 0, x: 78, sx: 78, wait: 3, love: 0, held: null, pause: 0, away: false };
  function say(who, line) { $('.sface').innerHTML = kit.art(who); $('.say p').textContent = line; }
  function hud() { $('.n').textContent = Math.max(0, Math.ceil(LEN - time)) + ' seconds'; $('.g').textContent = 'Got in: ' + ins; treat.textContent = 'Toss treats (' + treats + ')'; treat.disabled = !treats; }
  /* turn around and walk back to the start, sit there `rest` seconds, then try again */
  function back(c, rest) { c.away = true; c.rest = rest; c.wait = 0; if (c === pip) { c.held = null; c.pause = 0; } }
  function home(c) { c.away = false; c.p = 0; c.wait = c.rest; c.dodged = false; if (c === pip) c.love = 0; c.x = pick(LANES); }
  basil.el.onpointerdown = function (e) {
    e.preventDefault(); if (basil.wait > 0 || basil.away) return;
    if (!basil.dodged && basil.p > .15 && Math.random() < .35) { basil.dodged = true; basil.x = pick(LANES.filter(function (x) { return x !== basil.x; })); say('basil', pick(DODGE)); kit.sfx.step(); return; }
    shoos++; back(basil, .5 + Math.random() * .8); say('basil', pick(SHOO)); kit.voice('basil');
  };
  function happy() { pets++; back(pip, 1.5 + Math.random() * 1.5); say('pip', pick(PET)); kit.sfx.good(); }
  function heart(c) { var h = document.createElement('span'); h.className = 'heart'; h.textContent = '\u2665'; h.style.left = c.el.style.left; h.style.top = c.el.style.top; $('.field').appendChild(h); setTimeout(function () { h.remove(); }, 650); }
  /* two pets make him happy; holding a finger on him does the same */
  pip.el.onpointerdown = function (e) {
    e.preventDefault(); if (pip.wait > 0 || pip.away) return; pip.el.setPointerCapture(e.pointerId); pip.held = e.pointerId; pip.pause = .6; pip.love += .5; heart(pip); kit.sfx.tap();
    if (pip.love >= 1) happy();
  };
  pip.el.onpointerup = pip.el.onpointercancel = pip.el.onlostpointercapture = function () { pip.held = null; };
  pip.el.oncontextmenu = basil.el.oncontextmenu = function (e) { e.preventDefault(); };
  treat.onpointerdown = function (e) { e.preventDefault(); if (!treats) return; treats--; back(basil, 1.5); back(pip, 2); say('pip', 'TREATS! Broseph!'); kit.sfx.ring(); hud(); };
  function frame(now) {
    if (dead) return; raf = requestAnimationFrame(frame);
    var d = Math.min(.05, (now - last) / 1000 || 0); last = now; time += d; if (time >= LEN) return end();
    var k = time / LEN;
    [basil, pip].forEach(function (c) {
      var walking = false;
      if (c.away) { c.p -= d * .8; walking = true; if (c.p <= 0) home(c); }
      else if (c.wait > 0) { c.wait -= d; if (c.wait <= 0 && c === pip) { say('pip', 'LADY! PET ME!'); kit.voice('pip'); } }
      else if (c === pip && (c.held !== null || c.pause > 0)) { c.pause -= d; if (c.held !== null) { c.love += d / 1.2; if (c.love >= 1) happy(); } }
      else { c.p += d * (c === basil ? .28 + .3 * k : .18 + .16 * k); walking = true; }
      if (c.p >= 1) { ins++; say(c.id, c === basil ? 'In. The armpit is mine.' : 'I live in here now.'); kit.sfx.bad(); home(c); c.wait = 1.2; return; }
      c.sx += (c.x - c.sx) * Math.min(1, d * 6);
      var y = 88 - c.p * 58, x = c.sx + (50 - c.sx) * c.p * c.p, sc = 1 - c.p * .35, wig = walking ? Math.sin(now / 110) * 5 : 0;
      c.el.classList.toggle('walk', walking);
      c.el.style.left = x + '%'; c.el.style.top = y + '%'; c.el.style.zIndex = Math.round(y); c.el.style.transform = 'translate(-50%,-70%) scale(' + sc + ') rotate(' + wig + 'deg)';
    });
    var bar = pip.el.querySelector('i'); bar.style.display = pip.love > 0 ? 'block' : 'none'; bar.firstChild.style.width = Math.min(100, pip.love * 100) + '%';
    hud();
  }
  function stop() { dead = true; cancelAnimationFrame(raf); }
  function end() {
    stop(); var st = ins <= 1 ? 3 : ins <= 4 ? 2 : 1; kit.sfx.win();
    done({ head: ins === 0 ? 'Nobody got in!' : ins + (ins === 1 ? ' break in' : ' break ins'), stars: st, who: 'basil', facts: ['Times Basil got shooed: ' + shoos, 'Times Pip got petted: ' + pets, 'Treats left: ' + treats],
      line: st === 3 ? 'Mama is very strict tonight.' : st === 2 ? 'I got in a little, mama.' : 'The bedroom is ours now, mama.' });
  }
  $('.leave').onclick = function () { stop(); done(null); };
  hud(); say('basil', 'We are getting in there, mama.'); raf = requestAnimationFrame(frame);
}
window.MINIS = window.MINIS || {}; window.MINIS.sneak = sneak;
})();
