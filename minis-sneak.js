/*
 * RUEDOKU: THE DOOR SNEAK (MINIS.sneak). Get Basil and Pip through Mama's bedroom door, three nights.
 * Hold a button to creep. The door creaks before Mama looks: let go. Pip yells for pets now and then; tap him.
 */
(function () {
var CSS = '.snk{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:#1a1028;color:#fff6fb;touch-action:none}' +
  '.snk .top{display:flex;justify-content:space-between;font-weight:900;font-size:20px}' +
  '.snk .say{display:flex;align-items:center;gap:8px;min-height:62px}.snk .say .who{width:52px;height:52px;flex:none}.snk .say svg{width:100%;height:100%;overflow:visible}' +
  '.snk .say p{flex:1;border:2px solid #7a5aa6;border-radius:14px;padding:8px 12px;font-weight:800;font-style:italic}' +
  '.snk .field{position:relative;flex:1;min-height:0;border:3px solid #130b1c;border-radius:18px;overflow:hidden;background:#3d2a57}' +
  '.snk .field>*{position:absolute}.snk .field>svg.bg{inset:0;width:100%;height:100%;pointer-events:none}' +
  '.snk .cat{width:24%;aspect-ratio:1;transform:translate(-50%,-70%)}.snk .cat svg{display:block;width:100%;height:100%;overflow:visible}' +
  '.snk .cat b{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#3b2f4a;border-radius:10px;padding:4px 10px;font-size:15px}' +
  '.snk .creak{left:0;right:0;top:46%;text-align:center;font-weight:900;font-size:30px;color:#f4d06f;text-shadow:0 3px 0 #130b1c;pointer-events:none}' +
  '.snk .pads{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
  '.snk .pad{font:inherit;font-weight:900;font-size:19px;color:#fff;background:#6d4a8f;border:0;border-radius:18px;padding:22px 6px;box-shadow:0 5px 0 #0b0612;touch-action:none;user-select:none;-webkit-user-select:none}' +
  '.snk .pad.on{background:#d64882;transform:translateY(3px);box-shadow:0 2px 0 #0b0612}' +
  '.snk .leave{font:inherit;font-weight:800;color:#fff6fb;background:none;border:0;padding:6px;opacity:.8}';
var ROOM = '<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect y="38" width="100" height="62" fill="#7a5237"/><path d="M50 38 L50 100 M28 38 L4 100 M72 38 L96 100" stroke="#5f3f2a" stroke-width=".6"/><path d="M38 40 H62 L74 100 H26 Z" fill="#8c3f66" opacity=".55"/>' +
  '<rect x="33" y="5" width="34" height="34" fill="#241433" stroke="#f4efe2" stroke-width="1.4"/><g class="open" style="display:none"><rect x="34" y="6" width="32" height="32" fill="#ffd98a"/><path d="M41 38 Q42 25 50 24 Q58 25 59 38 Z" fill="#3b2f4a"/><circle cx="50" cy="19" r="6.500" fill="#3b2f4a"/><circle cx="47.600" cy="19" r="1" fill="#fff"/><circle cx="52.400" cy="19" r="1" fill="#fff"/></g>' +
  '<g class="shut"><rect x="34" y="6" width="32" height="32" fill="#c99a6b"/><rect x="38" y="9" width="24" height="11" fill="none" stroke="#8a5f3c" stroke-width=".8"/><rect x="38" y="24" width="24" height="11" fill="none" stroke="#8a5f3c" stroke-width=".8"/><circle cx="38" cy="22" r="1.400" fill="#f4d06f"/></g>' +
  '<path class="light" d="M34 38.500 H66" stroke="#ffd98a" stroke-width="1.600" style="display:none"/></svg>';
var CAUGHT = { basil: ['Mama. I was just walking.', 'Mama, this is not what it looks like.'], pip: ['Lady! I live in there now!', 'Broseph. She saw me.'] };
var EYES = ['Mama, make him stop.', 'Every single time, Pip.', 'I am working with an amateur.'];
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function rand(a, b) { return a + Math.random() * (b - a); }
function sneak(el, kit, done) {
  if (!document.getElementById('snkCSS')) { var s = document.createElement('style'); s.id = 'snkCSS'; s.textContent = CSS; document.head.appendChild(s); }
  el.innerHTML = '<div class="snk"><div class="top"><span class="n"></span><span class="g"></span></div><div class="say"><div class="who"></div><p></p></div><div class="field">' + ROOM + '<div class="cat" data-c="basil">' + kit.art('basil') + '</div><div class="cat" data-c="pip">' + kit.art('pip') + '</div><div class="creak"></div></div><div class="pads"><button class="pad" data-c="basil">Hold: Basil</button><button class="pad" data-c="pip">Hold: Pip</button></div><button class="leave">Leave</button></div>';
  var $ = function (q) { return el.querySelector(q); };
  var NIGHTS = 3, night = 0, caught = 0, petted = 0, mom = 'quiet', T = 0, yell = 0, nextYell = 0, rest = 0, raf = 0, last = 0, dead = false;
  var cats = {}; ['basil', 'pip'].forEach(function (id) { cats[id] = { id: id, p: 0, hold: false, el: $('.cat[data-c="' + id + '"]'), pad: $('.pad[data-c="' + id + '"]'), x: id === 'basil' ? 20 : 80, v: id === 'basil' ? .15 : .18 }; });
  function say(who, line) { $('.who').innerHTML = kit.art(who); $('.say p').textContent = line; }
  function hud() { $('.n').textContent = 'Night ' + (night + 1) + ' of ' + NIGHTS; $('.g').textContent = 'Caught: ' + caught; }
  function door(state) { mom = state; $('.open').style.display = state === 'look' ? '' : 'none'; $('.shut').style.display = state === 'look' ? 'none' : ''; $('.light').style.display = state === 'creak' ? '' : 'none'; $('.creak').textContent = state === 'creak' ? 'creeeak...' : ''; }
  function calm() { door('quiet'); T = rand(1.4, 3.4 - night * .5); }
  function creak() { door('creak'); T = [.7, .55, .45][night]; kit.sfx.step(); }
  function hush() { yell = 0; var b = cats.pip.el.querySelector('b'); if (b) b.remove(); }
  function begin() { for (var k in cats) { cats[k].p = 0; cats[k].el.style.display = ''; cats[k].pad.disabled = false; } hush(); nextYell = rand(3, 6); rest = 0; calm(); hud(); }
  Object.keys(cats).forEach(function (k) {
    var c = cats[k];
    c.pad.onpointerdown = function (e) { e.preventDefault(); c.pad.setPointerCapture(e.pointerId); c.hold = true; c.pad.classList.add('on'); };
    c.pad.onpointerup = c.pad.onpointercancel = c.pad.onlostpointercapture = function () { c.hold = false; c.pad.classList.remove('on'); };
    c.pad.oncontextmenu = function (e) { e.preventDefault(); };
  });
  cats.pip.el.onpointerdown = function () { if (!yell) return; hush(); petted++; nextYell = rand(4, 8); say('pip', 'Yes. Right there, lady.'); kit.voice('pip'); };
  function frame(now) {
    if (dead) return; raf = requestAnimationFrame(frame);
    var d = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (rest > 0) { rest -= d; if (rest <= 0) { night++; if (night >= NIGHTS) return end(); begin(); say('basil', 'Again, mama. She moved us out.'); } return; }
    T -= d;
    if (T <= 0) { if (mom === 'quiet') creak(); else if (mom === 'creak') { door('look'); T = rand(1, 1.8); } else calm(); }
    if (cats.pip.p < 1) {
      if (yell > 0) { yell -= d; if (yell <= 0) { hush(); nextYell = rand(4, 8); say('basil', pick(EYES)); if (mom === 'quiet') creak(); } }
      else { nextYell -= d; if (nextYell <= 0) { yell = 1.6; var b = document.createElement('b'); b.textContent = 'LADY! PET ME!'; cats.pip.el.appendChild(b); kit.voice('pip'); } }
    }
    for (var k in cats) {
      var c = cats[k]; if (c.p >= 1) continue;
      if (c.hold) {
        /* a blink of grace as the door opens */
        if (mom === 'look') { if (!c.seen) c.seen = .12; c.seen -= d; if (c.seen <= 0) { caught++; c.p = Math.max(0, c.p - .45); c.hold = false; c.seen = 0; c.pad.classList.remove('on'); say(c.id, pick(CAUGHT[c.id])); kit.sfx.bad(); hud(); } }
        else { c.seen = 0; c.p = Math.min(1, c.p + c.v * d); }
        if (c.p >= 1) { c.el.style.display = 'none'; c.pad.disabled = true; c.hold = false; c.pad.classList.remove('on'); if (c.id === 'pip') hush(); kit.sfx.good(); say(c.id, c.id === 'basil' ? 'Finally. The armpit is mine.' : 'I am in. Where is the lotion?'); }
      } else c.seen = 0;
      var y = 94 - c.p * 58, x = c.x + (50 + (c.id === 'basil' ? -7 : 7) - c.x) * c.p, sc = 1 - c.p * .38;
      c.el.style.left = x + '%'; c.el.style.top = y + '%'; c.el.style.transform = 'translate(-50%,-70%) scale(' + sc + ') rotate(' + (c.hold ? Math.sin(now / 70) * 5 : 0) + 'deg)';
    }
    if (cats.basil.p >= 1 && cats.pip.p >= 1) { rest = 1.6; door('quiet'); }
  }
  function stop() { dead = true; cancelAnimationFrame(raf); }
  function end() {
    stop(); var st = caught <= 2 ? 3 : caught <= 5 ? 2 : 1; kit.sfx.win();
    done({ head: 'You got in!', stars: st, who: 'basil', facts: ['Caught by Mama: ' + caught, 'Times Pip got petted: ' + petted],
      line: st === 3 ? 'Obviously, mama. I planned it.' : st === 2 ? 'We got in. Mostly because of me.' : 'Mama saw everything. We do not talk about it.' });
  }
  $('.leave').onclick = function () { stop(); done(null); };
  begin(); say('basil', 'Quiet, Pip. We are getting in there.'); raf = requestAnimationFrame(frame);
}
window.MINIS = window.MINIS || {}; window.MINIS.sneak = sneak;
})();
