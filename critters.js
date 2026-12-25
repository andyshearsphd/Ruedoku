/*
 * RUEDOKU: CRITTER ART
 * ------------------------------------------------------------
 * One drawing function per critter. Each takes anim (true = animated) and returns an SVG string.
 * config.js refers to these by id (art: "rue"). doku-engine draws them on the board, in speech
 * bubbles, in the background and on the milestone screens.
 */
(function () {
/* Rue: white, one cloudy eye, crossed eyes, a pink bone tag. anim = true makes her move. */
function rueSvg(anim) {
  var ink = '#3b2f4a', fur = '#fffdfa', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var star = function (x, y, s) { return '<path class="r-star" d="M' + x + ' ' + (y - 6 * s) + ' l' + 1.8 * s + ' ' + 4.2 * s + ' ' + 4.2 * s + ' ' + 1.8 * s + ' -' + 4.2 * s + ' ' + 1.8 * s + ' -' + 1.8 * s + ' ' + 4.2 * s + ' -' + 1.8 * s + ' -' + 4.2 * s + ' -' + 4.2 * s + ' -' + 1.8 * s + ' ' + 4.2 * s + ' -' + 1.8 * s + 'z" fill="#ffd84d" stroke="' + ink + '" stroke-width="1.2" stroke-linejoin="round"/>'; };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true">' +
    '<g class="r-head">' +
    '<g class="r-earL"><polygon points="22,40 18,5 47,26" fill="' + fur + '" ' + st + '/><polygon points="27,33 24,16 38,26" fill="#ffbfd0"/></g>' +
    '<g class="r-earR"><polygon points="78,40 82,5 53,26" fill="' + fur + '" ' + st + '/><polygon points="73,33 76,16 62,26" fill="#ffbfd0"/></g>' +
    '<path d="M14 52 Q14 24 50 22 Q86 24 86 52 Q86 65 70 77 Q60 88 50 88 Q40 88 30 77 Q14 65 14 52 Z" fill="' + fur + '" ' + st + '/>' +
    '<ellipse cx="24" cy="64" rx="6" ry="4" fill="#ff8fb0" opacity=".55"/><ellipse cx="76" cy="64" rx="6" ry="4" fill="#ff8fb0" opacity=".55"/>' +
    '<g class="r-eye"><ellipse cx="35" cy="52" rx="8.8" ry="9.8" fill="#cfd8e6" ' + sw + '/><g class="r-pupil"><ellipse cx="38" cy="53" rx="4.4" ry="5.2" fill="#6e7488"/></g><ellipse cx="32.5" cy="48.5" rx="3.4" ry="2.1" fill="#fff" opacity=".8"/></g>' +
    '<g class="r-eye"><ellipse cx="65" cy="52" rx="8.8" ry="9.8" fill="#e3e88e" ' + sw + '/><g class="r-pupil"><ellipse cx="59.6" cy="54" rx="3.2" ry="6.4" fill="#1d1d22"/></g><circle cx="59.2" cy="50.6" r="1.7" fill="#fff"/></g>' +
    '<polygon points="45.5,65 54.5,65 50,70.5" fill="#ff9db3" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 70.5 Q45 77 38 73 M50 70.5 Q55 77 62 73" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M24 65 L6 61 M24 70 L7 73 M76 65 L94 61 M76 70 L93 73" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '<rect x="40" y="87" width="20" height="8" rx="3" fill="#f6b8cc" ' + sw + '/>' +
    '<circle cx="40" cy="88" r="3.4" fill="#f6b8cc" ' + sw + '/><circle cx="40" cy="94" r="3.4" fill="#f6b8cc" ' + sw + '/>' +
    '<circle cx="60" cy="88" r="3.4" fill="#f6b8cc" ' + sw + '/><circle cx="60" cy="94" r="3.4" fill="#f6b8cc" ' + sw + '/>' +
    '</g>' + (anim ? star(90, 14, 1.2) + star(8, 24, .9) : '') + '</svg>';
}
/* Pip: gray tabby, forehead stripes, tan muzzle, smug half lidded eyes. A broseph. */
function pipSvg(anim) {
  var ink = '#3b2f4a', fur = '#a39a85', dark = '#52493c', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="54" rx="8.6" ry="8.6" fill="#e8d36a" ' + sw + '/><ellipse cx="' + cx + '" cy="55" rx="3" ry="6.2" fill="#1d1d22"/>' +
      '<circle cx="' + (cx - 2) + '" cy="52" r="1.6" fill="#fff"/>' +
      '<path d="M' + (cx - 9.6) + ' 54 A9.6 9.6 0 0 1 ' + (cx + 9.6) + ' 54 Z" fill="' + fur + '" ' + sw + '/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="23,42 19,7 46,27" fill="' + fur + '" ' + st + '/><polygon points="28,35 25,18 38,27" fill="#e9a3b1"/></g>' +
    '<g class="r-earR"><polygon points="77,42 81,7 54,27" fill="' + fur + '" ' + st + '/><polygon points="72,35 75,18 62,27" fill="#e9a3b1"/></g>' +
    '<path d="M17 54 Q17 23 50 22 Q83 23 83 54 Q82 68 67 80 Q58 91 50 91 Q42 91 33 80 Q18 68 17 54 Z" fill="' + fur + '" ' + st + '/>' +
    '<path d="M50 24 L50 40 M41 26 L43 40 M59 26 L57 40" stroke="' + dark + '" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<path d="M18 57 L27 59 M19 66 L28 65 M82 57 L73 59 M81 66 L72 65" stroke="' + dark + '" stroke-width="3.4" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="70" rx="16" ry="11" fill="#e3c99b"/>' +
    eye(35) + eye(65) +
    '<path d="M27 45 L44 48 M73 45 L56 48" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<polygon points="45.5,64 54.5,64 50,69" fill="#d98a8a" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 69 Q47 75 41 72 M50 69 Q55 74 62 70" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M24 66 L6 62 M24 71 L7 74 M76 66 L94 62 M76 71 L93 74" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '</g></svg>';
}
/* Basil: sweet black cat, big gold green eyes, yellow collar with a heart tag. The smart one. */
function basilSvg(anim) {
  var ink = '#241f2e', fur = '#3a3547', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="52" rx="9.4" ry="10.4" fill="#d9e36a" ' + sw + '/><ellipse cx="' + cx + '" cy="53" rx="4.2" ry="7.4" fill="#14121a"/>' +
      '<circle cx="' + (cx - 2.6) + '" cy="48.6" r="2.4" fill="#fff"/><circle cx="' + (cx + 2.6) + '" cy="57" r="1.2" fill="#fff"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="12,48 16,6 44,28" fill="' + fur + '" ' + st + '/><polygon points="20,38 22,18 35,29" fill="#c77a93"/></g>' +
    '<g class="r-earR"><polygon points="88,48 84,6 56,28" fill="' + fur + '" ' + st + '/><polygon points="80,38 78,18 65,29" fill="#c77a93"/></g>' +
    '<ellipse cx="50" cy="55" rx="39" ry="33" fill="' + fur + '" ' + st + '/>' +
    '<path d="M30 32 Q50 24 70 32" fill="none" stroke="#5a5470" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
    '<ellipse cx="21" cy="66" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".45"/><ellipse cx="79" cy="66" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".45"/>' +
    eye(34) + eye(66) +
    '<polygon points="45.5,65 54.5,65 50,70" fill="#e08aa5" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 70 Q46 76 40 72 M50 70 Q54 76 60 72" fill="none" stroke="#8a84a0" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M24 66 L6 62 M24 71 L7 74 M76 66 L94 62 M76 71 L93 74" stroke="#8a84a0" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M20 83 Q50 98 80 83 L78 91 Q50 105 22 91 Z" fill="#ffd84d" ' + sw + '/>' +
    '<path d="M50 95 l-6 -6 a4 4 0 0 1 6 -4 a4 4 0 0 1 6 4 z" fill="#ff7eb6" ' + sw + ' transform="translate(0,3)"/>' +
    '</g></svg>';
}
/* Neil: huge, gentle, goofy orange tabby with a green collar and a house shaped tag. */
function neilSvg(anim) {
  var ink = '#3b2f4a', fur = '#f2a14e', dark = '#c9702a', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="52" rx="8.6" ry="8.8" fill="#e3e58a" ' + sw + '/><ellipse cx="' + cx + '" cy="54" rx="3.4" ry="6" fill="#1d1d22"/>' +
      '<circle cx="' + (cx - 2) + '" cy="50.6" r="1.9" fill="#fff"/>' +
      '<path d="M' + (cx - 9.4) + ' 52 A9.4 9.4 0 0 1 ' + (cx + 9.4) + ' 52 Z" fill="' + fur + '" ' + sw + ' transform="translate(0,-3.5)"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="10,50 14,10 42,29" fill="' + fur + '" ' + st + '/><polygon points="18,40 20,21 33,30" fill="#f4a9a0"/></g>' +
    '<g class="r-earR"><polygon points="90,50 86,10 58,29" fill="' + fur + '" ' + st + '/><polygon points="82,40 80,21 67,30" fill="#f4a9a0"/></g>' +
    '<ellipse cx="50" cy="57" rx="45" ry="34" fill="' + fur + '" ' + st + '/>' +
    '<path d="M50 24 L50 38 M40 26 L42 38 M60 26 L58 38" stroke="' + dark + '" stroke-width="3.6" stroke-linecap="round" fill="none"/>' +
    '<path d="M7 56 L19 58 M8 65 L20 64 M93 56 L81 58 M92 65 L80 64" stroke="' + dark + '" stroke-width="3.2" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="71" rx="17" ry="11" fill="#fbd9a6"/>' +
    '<ellipse cx="19" cy="68" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/><ellipse cx="81" cy="68" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/>' +
    eye(34) + eye(66) +
    '<polygon points="45.5,65 54.5,65 50,70" fill="#f08e8e" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 70 Q46 76 40 73 M50 70 Q54 76 60 73" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M22 68 L5 64 M22 73 L6 76 M78 68 L95 64 M78 73 L94 76" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M16 86 Q50 99 84 86 L82 93 Q50 106 18 93 Z" fill="#35b864" ' + sw + '/>' +
    '<path d="M42 96 L42 90 L50 85 L58 90 L58 96 Z" fill="#ffd84d" ' + sw + ' transform="translate(0,3)"/>' +
    '</g></svg>';
}
/* Shelly: Neil's wide faced cousin. Paler fur, big cheek fluff, white muzzle, little heart collar. */
function shellySvg(anim) {
  var ink = '#3b2f4a', fur = '#f6b567', dark = '#d98a3c', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="52" rx="8.8" ry="9" fill="#d9e07a" ' + sw + '/><ellipse cx="' + cx + '" cy="54" rx="3.8" ry="6.2" fill="#1d1d22"/>' +
      '<circle cx="' + (cx - 2) + '" cy="50.4" r="2" fill="#fff"/>' +
      '<path d="M' + (cx - 9.6) + ' 52 A9.6 9.6 0 0 1 ' + (cx + 9.6) + ' 52 Z" fill="' + fur + '" ' + sw + ' transform="translate(0,-2)"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" style="overflow:visible" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="12,48 14,12 40,29" fill="' + fur + '" ' + st + '/><polygon points="19,40 20,22 32,30" fill="#f4a9a0"/></g>' +
    '<g class="r-earR"><polygon points="88,48 86,12 60,29" fill="' + fur + '" ' + st + '/><polygon points="81,40 80,22 68,30" fill="#f4a9a0"/></g>' +
    '<path d="M3 62 L10 54 L8 66 L2 74 L14 72 L10 82 Q50 100 90 82 L86 72 L98 74 L92 66 L90 54 L97 62 Q99 40 80 28 Q50 20 20 28 Q1 40 3 62 Z" fill="' + fur + '" ' + st + '/>' +
    '<path d="M50 24 L50 38 M39 26 L41 38 M61 26 L59 38 M30 30 L33 39 M70 30 L67 39" stroke="' + dark + '" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
    '<path d="M9 60 L20 61 M10 69 L21 67 M91 60 L80 61 M90 69 L79 67" stroke="' + dark + '" stroke-width="3" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="71" rx="19" ry="12" fill="#fffaf0"/>' +
    '<ellipse cx="18" cy="69" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/><ellipse cx="82" cy="69" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/>' +
    eye(31) + eye(69) +
    '<polygon points="45.5,64 54.5,64 50,69" fill="#f08e8e" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 69 Q46 76 40 73 M50 69 Q54 76 60 73" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M20 68 L3 63 M20 74 L4 77 M80 68 L97 63 M80 74 L96 77" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M16 88 Q50 101 84 88 L82 95 Q50 108 18 95 Z" fill="#ff6f9f" ' + sw + '/>' +
    '<path d="M50 104 C44 98 42 94 46 92 C48 91 50 93 50 94 C50 93 52 91 54 92 C58 94 56 98 50 104 Z" fill="#ffd84d" ' + sw + '/>' +
    '</g></svg>';
}
/* Cunty: black and white tuxedo with a white blaze and a permanent scowl. Board icon only. */
function cuntySvg(anim) {
  var ink = '#241f2e', blk = '#2c2836', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx, s) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="55" rx="8.6" ry="8.2" fill="#cfe070" ' + sw + '/><ellipse cx="' + cx + '" cy="56.5" rx="4.4" ry="5.6" fill="#14121a"/>' +
      '<circle cx="' + (cx - 1.8) + '" cy="54" r="1.7" fill="#fff"/>' +
      '<path d="M' + (cx - 10.5) + ' ' + (s > 0 ? 45 : 52) + ' L' + (cx + 10.5) + ' ' + (s > 0 ? 52 : 45) + ' L' + (cx + 10.5) + ' ' + (s > 0 ? 47 : 40) + ' L' + (cx - 10.5) + ' ' + (s > 0 ? 40 : 47) + ' Z" fill="' + blk + '"/>' +
      '<path d="M' + (cx - 10.5) + ' ' + (s > 0 ? 45 : 52) + ' L' + (cx + 10.5) + ' ' + (s > 0 ? 52 : 45) + '" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="12,48 16,8 44,28" fill="' + blk + '" ' + st + '/><polygon points="20,38 22,19 35,29" fill="#c77a93"/></g>' +
    '<g class="r-earR"><polygon points="88,48 84,8 56,28" fill="' + blk + '" ' + st + '/><polygon points="80,38 78,19 65,29" fill="#c77a93"/></g>' +
    '<ellipse cx="50" cy="56" rx="39" ry="33" fill="#fffdfa" ' + st + '/>' +
    '<path d="M11 54 Q9 24 32 23 L42 22 Q50 30 58 22 L68 23 Q91 24 89 54 Q86 42 74 38 Q64 36 58 40 L50 46 L42 40 Q36 36 26 38 Q14 42 11 54 Z" fill="' + blk + '"/>' +
    '<path d="M41 23 Q50 34 59 23 Q56 40 52 54 L48 54 Q44 40 41 23 Z" fill="#fffdfa"/>' +
    '<ellipse cx="50" cy="56" rx="39" ry="33" fill="none" ' + st + '/>' +
    eye(34, 1) + eye(66, -1) +
    '<polygon points="45.5,66 54.5,66 50,71" fill="#f29bb0" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M42 79 Q50 71 58 79" fill="none" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M24 68 L6 64 M24 73 L7 76 M76 68 L94 64 M76 73 L93 76" stroke="#8d88a0" stroke-width="2" stroke-linecap="round"/>' +
    '</g></svg>';
}
/* Tiddies: a black cat with a sculpted face, slim chin and very big eyes. Board icon only. */
function tiddiesSvg(anim) {
  var ink = '#241f2e', fur = '#33303f', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><circle cx="' + cx + '" cy="52" r="11.6" fill="#e6c25a" ' + sw + '/><circle cx="' + cx + '" cy="52.5" r="7.2" fill="#14121a"/>' +
      '<circle cx="' + (cx - 3.4) + '" cy="48.2" r="3.2" fill="#fff"/><circle cx="' + (cx + 3.4) + '" cy="56.6" r="1.6" fill="#fff"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" style="overflow:visible" aria-hidden="true"><g class="r-head"><g transform="translate(50 50) scale(1.15) translate(-50 -48.5)">' +
    '<g class="r-earL"><polygon points="20,52 15,17 44,29" fill="' + fur + '" ' + st + '/><polygon points="25,44 22,25 37,32" fill="#c77a93"/></g>' +
    '<g class="r-earR"><polygon points="80,52 85,17 56,29" fill="' + fur + '" ' + st + '/><polygon points="75,44 78,25 63,32" fill="#c77a93"/></g>' +
    '<path d="M20 54 Q20 27 50 26 Q80 27 80 54 Q79 70 65 83 Q58 93 50 94 Q42 93 35 83 Q21 70 20 54 Z" fill="' + fur + '" ' + st + '/>' +
    '<path d="M31 37 Q38 32 46 32 M69 37 Q62 32 54 32" fill="none" stroke="#5c5772" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
    eye(37) + eye(63) +
    '<polygon points="46.5,68 53.5,68 50,72 " fill="#e08aa5" stroke="' + ink + '" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<path d="M50 72 Q47 77 42.5 75 M50 72 Q53 77 57.5 75" fill="none" stroke="#8a84a0" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M28 68 L9 64 M29 73 L10 77 M72 68 L91 64 M71 73 L90 77" stroke="#8a84a0" stroke-width="2" stroke-linecap="round"/>' +
    '</g></g></svg>';
}
function ollieSvg(anim) {
  var ink = '#2a2030', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" style="overflow:visible" aria-hidden="true"><g transform="translate(0 -2)">' +
    '<path transform="rotate(-55 32 38)" d="M36 30 Q26 8 18 8 Q12 10 8 22 Q16 20 20 30 Q22 38 28 44 Z" fill="#a8693a" ' + st + '/>' +
    '<path transform="rotate(55 68 38)" d="M64 30 Q74 8 82 8 Q88 10 92 22 Q84 20 80 30 Q78 38 72 44 Z" fill="#a8693a" ' + st + '/>' +
    '<path d="M50 20 Q80 20 81 50 Q81 79 50 85 Q19 79 19 50 Q20 20 50 20 Z" fill="#d9a066" ' + st + '/>' +
    '<path d="M50 22 Q57 32 56 52 L44 52 Q43 32 50 22 Z" fill="#e8bd8a"/>' +
    '<ellipse cx="50" cy="68" rx="19" ry="14.5" fill="#f4e4cc" ' + sw + '/>' +
    '<ellipse cx="50" cy="73" rx="10" ry="6.5" fill="#fffaf2"/>' +
    '<g class="r-eye"><circle cx="37" cy="48" r="5.6" fill="#14121a"/><circle cx="35.2" cy="46" r="1.9" fill="#fff"/></g>' +
    '<g class="r-eye"><circle cx="63" cy="48" r="5.6" fill="#14121a"/><circle cx="61.2" cy="46" r="1.9" fill="#fff"/></g>' +
    '<ellipse cx="50" cy="60" rx="7" ry="5" fill="#1c1822"/><ellipse cx="48" cy="58.4" rx="2" ry="1.2" fill="#fff" opacity=".6"/>' +
    '<path d="M50 65 Q50 72 43 73 M50 65 Q50 72 57 73" fill="none" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M27 84 Q50 96 73 84 L74 91 Q50 104 26 91 Z" fill="#ff7eb6" ' + st + '/>' +
    '<circle cx="50" cy="99" r="6" fill="#ffd84d" ' + sw + '/></g></svg>';
}

/* Gene, visiting from Boobadoku: he closes the parade */
var ink = '#3b2f4a', ST = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', SW = 'stroke="' + ink + '" stroke-width="1.8"';
function svg(anim, s) { return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' + s + '</g></svg>'; }
function geneFace(yell) {
  var tan = '#c58f55', ear = '#33241f', mask = '#4a352c', muz = '#5a5156', white = '#f7f2ea';
  var head = 'M13 48 Q13 16 50 15 Q87 16 87 48 Q89 66 86 74 Q82 92 62 95 Q50 98 38 95 Q18 92 14 74 Q11 66 13 48 Z';
  var s = '';
  var e = '<path d="M27 21 Q10 12 3 25 Q-4 40 3 56 Q8 62 13 52 Q15 38 30 31 Z" fill="' + ear + '" ' + ST + '/><path d="M20 22 Q8 24 6 40" stroke="#6a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>';
  var eL = '<g class="r-earL">' + e + '</g>', eR = '<g transform="translate(100 0) scale(-1 1)">' + e + '</g>';
  s += '<path d="' + head + '" fill="' + tan + '"/><clipPath id="hc-gene' + (yell ? 'y' : '') + '"><path d="' + head + '"/></clipPath><g clip-path="url(#hc-gene' + (yell ? 'y' : '') + ')">';
  /* dark mask around the eyes */
  s += '<path d="M19 46 Q23 30 38 34 Q46 40 44 54 Q40 66 28 64 Q17 60 19 46 Z M81 46 Q77 30 62 34 Q54 40 56 54 Q60 66 72 64 Q83 60 81 46 Z" fill="' + mask + '"/>';
  /* blaze */
  s += '<path d="M49 15 Q51 30 47 42 Q45 52 39 62 L61 62 Q55 52 53 42 Q49 30 52 15 Z" fill="' + white + '"/>';
  s += '</g><path d="' + head + '" fill="none" ' + ST + '/>' + eL + eR;
  /* furrowed forehead */
  s += '<path d="M42 24 Q45 29 43 34 M58 24 Q55 29 57 34" stroke="#8a5c34" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  /* muzzle: white rim, grizzled centre */
  s += '<path d="M50 54 Q64 53 71 64 Q82 76 75 87 Q64 93 50 86 Q36 93 25 87 Q18 76 29 64 Q36 53 50 54 Z" fill="' + white + '"/>';
  s += '<path d="M50 60 Q62 58 69 68 Q79 80 72 86 Q62 90 50 83 Q38 90 28 86 Q21 80 31 68 Q38 58 50 60 Z" fill="' + muz + '"/>';
  /* big round eyes, looking up */
  [31, 69].forEach(function (x) {
    s += '<g class="r-eye"><ellipse cx="' + x + '" cy="47" rx="7.4" ry="7" fill="#fff"/><circle cx="' + x + '" cy="45.8" r="6" fill="#2b1710"/><circle cx="' + (x - 2) + '" cy="43.6" r="2.1" fill="#fff"/></g>';
  });
  s += '<path d="M22 37 Q30 31 41 38 M78 37 Q70 31 59 38" stroke="#2c1d18" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if (yell) {
    s += '<path d="M33 79 Q50 75 67 79 Q65 99 50 99 Q35 99 33 79 Z" fill="#4a1520" ' + ST + '/><g class="r-tongue"><path d="M41 93 Q50 83 59 93 Q50 100 41 93 Z" fill="#ef8196"/></g><path d="M38 79 l3.4 6.5 l3.4 -6.5 M55 79 l3.4 6.5 l3.4 -6.5" fill="#fff6d8"/>';
  } else {
    s += '<path d="M32 86 Q50 80 68 86 Q66 96 50 97 Q34 96 32 86 Z" fill="#3a2a30" ' + ST + '/>';
    /* the underbite: two little teeth */
    s += '<path d="M43 87 h6 v-5 q-3 -2 -6 0 Z M51 87 h6 v-5 q-3 -2 -6 0 Z" fill="#fff6d8" stroke="' + ink + '" stroke-width="1"/>';
    s += '<path d="M33 87 Q50 83 67 87" stroke="#b86a7c" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  }
  /* very large nose */
  s += '<path d="M33 61 Q37 53 50 54 Q63 53 67 61 Q68 73 58 76 Q53 77 50 73 Q47 77 42 76 Q32 73 33 61 Z" fill="#17131a"/><ellipse cx="41" cy="67" rx="3.6" ry="4.4" fill="#000"/><ellipse cx="59" cy="67" rx="3.6" ry="4.4" fill="#000"/><ellipse cx="44" cy="58" rx="6" ry="2" fill="#fff" opacity=".35"/><path d="M50 73 V81" stroke="#17131a" stroke-width="2"/>';
  s += '<path d="M29 74 L9 70 M29 79 L10 83 M71 74 L91 70 M71 79 L90 83" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
  return function (anim) { return svg(anim, s); };
}
/* Rue in a Santa hat, for Christmas Day */
function rueSantaSvg(anim) {
  var s = rueSvg(anim), at = s.lastIndexOf('</g>');
  return s.slice(0, at) + '<g transform="translate(50 25) rotate(-6)"><path d="M-21 2 Q-17 -24 6 -27 Q26 -28 31 -8 Q22 -17 14 -14 Q20 -6 21 2 Z" fill="#d6304a" ' + ST + '/><circle cx="31" cy="-5" r="6.4" fill="#fffdfa" ' + SW + '/>' +
    '<rect x="-26" y="-2" width="52" height="11" rx="5.5" fill="#fffdfa" ' + ST + '/></g>' + s.slice(at);
}

/* ---------- fetch with Ollie: the hallway, his bunny, and the bunny in his mouth ---------- */
var FETCH = (function () {
  /* Ollie's real bunny: a shaggy tan plush in mid leap, facing left */
  var K = 'stroke="#4a3428" stroke-width="2" stroke-linejoin="round"';
  /* a furry outline: little tufts around an oval */
  function fluff(cx, cy, rx, ry, n, fill, rot) {
    var d = '', i, a, m;
    for (i = 0; i <= n; i++) {
      a = i / n * Math.PI * 2; m = (i - .5) / n * Math.PI * 2;
      var p = (cx + rx * Math.cos(a)).toFixed(1) + ' ' + (cy + ry * Math.sin(a)).toFixed(1);
      d += i ? ' Q' + (cx + (rx + 3.2) * Math.cos(m)).toFixed(1) + ' ' + (cy + (ry + 3.2) * Math.sin(m)).toFixed(1) + ' ' + p : 'M' + p;
    }
    return '<path d="' + d + 'Z" fill="' + fill + '" ' + K + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
  }
  function paw(x, y, rot, rx) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="5.6" fill="#4a3024" ' + K + ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"/>'; }
  var BUNNY_IN = paw(10, 66, -12, 8) + paw(88, 68, 42, 13) +
    fluff(91, 37, 8, 8, 9, '#f6efdf') +
    fluff(61, 53, 28, 17, 22, '#cbb298', 6) +
    paw(30, 80, -48, 11) +
    fluff(38, 61, 15, 13, 14, '#d9c6ad') +
    fluff(44, 22, 7, 13, 10, '#bda288', 48) +
    fluff(31, 46, 21, 19, 18, '#d6c2a8') +
    fluff(58, 31, 15, 7.5, 12, '#c6ac92', -12) +
    '<path d="M55 32 Q63 26 71 29 Q66 36 56 35 Z" fill="#8a5a3c"/>' +
    '<ellipse cx="27" cy="55" rx="13" ry="8" fill="#e9dcc8"/>' +
    '<path d="M11 47 Q8 55 14 59 Q20 58 19 52 Z" fill="#4a3024"/>' +
    '<ellipse cx="29" cy="42" rx="4.6" ry="3.8" fill="#14121a" stroke="#efe4d2" stroke-width="1.2"/><circle cx="27.8" cy="40.8" r="1.1" fill="#fff"/>' +
    '<path d="M48 50 l5 4 M62 46 l6 3 M72 54 l5 5 M55 62 l4 5 M38 33 l5 3 M22 34 l4 4" fill="none" stroke="#9c7f66" stroke-width="2" stroke-linecap="round"/>';
    /* the bunny held in Ollie's mouth: open mouth, the bunny across it, then nose and jaw on top */
  var O = 'stroke="#2a2030" stroke-linejoin="round" stroke-linecap="round"';
  var MOUTH = '<g transform="translate(0 -2)">' +
    '<ellipse cx="50" cy="75" rx="15" ry="10" fill="#4a1f2b" ' + O + ' stroke-width="2"/>' +
    '<g transform="translate(7 39) scale(.86)">' + BUNNY_IN + '</g>' +
    '<path d="M32 67 Q32 54 50 54 Q68 54 68 67 Q67 74 58 73 Q52 72 50 68 Q48 72 42 73 Q33 74 32 67 Z" fill="#f4e4cc" ' + O + ' stroke-width="1.8"/>' +
    '<ellipse cx="50" cy="60" rx="7" ry="5" fill="#1c1822"/><ellipse cx="48" cy="58.4" rx="2" ry="1.2" fill="#fff" opacity=".6"/>' +
    '<path d="M50 65 L50 68" fill="none" ' + O + ' stroke-width="2.2"/>' +
    '<path d="M38 83 Q50 82 62 83 Q58 92 50 92 Q42 92 38 83 Z" fill="#f4e4cc" ' + O + ' stroke-width="2"/></g>';
  return { hall: "<rect width=\"100\" height=\"100\" fill=\"#f3e2c9\"/><polygon points=\"0,0 30,18 30,48 0,100\" fill=\"#e8cfae\"/><polygon points=\"100,0 70,18 70,48 100,100\" fill=\"#e8cfae\"/><polygon points=\"0,0 100,0 70,18 30,18\" fill=\"#fbf3e6\"/><rect x=\"30\" y=\"18\" width=\"40\" height=\"30\" fill=\"#efdabb\"/><polygon points=\"0,100 30,48 70,48 100,100\" fill=\"#b98a5d\"/><polygon points=\"30,100 43,48 57,48 70,100\" fill=\"#c7586f\" opacity=\".75\"/><polygon points=\"43.0,24.0 57.0,24.0 57.0,48.0 43.0,48.0\" fill=\"#a97d55\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><circle cx=\"46\" cy=\"37\" r=\"1\" fill=\"#f4d06f\"/><polygon points=\"36.0,24.0 41.5,24.0 41.5,48.0 36.0,48.0\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><line x1=\"36.0\" y1=\"30.0\" x2=\"41.5\" y2=\"30.0\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"36.0\" y1=\"36.0\" x2=\"41.5\" y2=\"36.0\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"36.0\" y1=\"42.0\" x2=\"41.5\" y2=\"42.0\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><polygon points=\"58.5,24.0 64.0,24.0 64.0,48.0 58.5,48.0\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><line x1=\"58.5\" y1=\"30.0\" x2=\"64.0\" y2=\"30.0\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"58.5\" y1=\"36.0\" x2=\"64.0\" y2=\"36.0\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"58.5\" y1=\"42.0\" x2=\"64.0\" y2=\"42.0\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><polygon points=\"36.0,19.5 64.0,19.5 64.0,22.8 36.0,22.8\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><line x1=\"41.6\" y1=\"19.5\" x2=\"41.6\" y2=\"22.8\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"47.2\" y1=\"19.5\" x2=\"47.2\" y2=\"22.8\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"52.8\" y1=\"19.5\" x2=\"52.8\" y2=\"22.8\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><line x1=\"58.4\" y1=\"19.5\" x2=\"58.4\" y2=\"22.8\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><polygon points=\"18.0,25.9 27.5,25.8 27.5,52.3 18.0,68.8\" fill=\"#fbf3e6\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"19.3,28.6 26.4,27.7 26.4,54.2 19.3,66.5\" fill=\"#8c6a55\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"1.5,24.1 14.5,24.6 14.5,74.9 1.5,97.4\" fill=\"#fffaf2\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"3.0,72.5 7.6,67.1 7.6,77.0 3.0,83.6\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"3.0,58.5 7.6,54.7 7.6,64.6 3.0,69.7\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"3.0,44.6 7.6,42.4 7.6,52.3 3.0,55.7\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"3.0,30.6 7.6,30.1 7.6,39.9 3.0,41.8\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"8.5,66.0 13.1,60.6 13.1,69.0 8.5,75.6\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"8.5,54.0 13.1,50.2 13.1,58.5 8.5,63.6\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"8.5,42.0 13.1,39.8 13.1,48.1 8.5,51.6\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"8.5,30.0 13.1,29.4 13.1,37.7 8.5,39.6\" fill=\"#bfe0ee\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><circle cx=\"13.4\" cy=\"52.0\" r=\"1\" fill=\"#f4d06f\" stroke=\"#3b2f4a\" stroke-width=\"1\" vector-effect=\"non-scaling-stroke\"/><polygon points=\"100.0,22.0 89.5,22.9 89.5,81.8 100.0,100.0\" fill=\"#fbf3e6\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"100.0,27.0 91.0,26.7 91.0,84.4 100.0,100.0\" fill=\"#8c6a55\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><line x1=\"85.0\" y1=\"56.5\" x2=\"85.0\" y2=\"74.0\" stroke=\"#5d3f2c\" stroke-width=\"4\" vector-effect=\"non-scaling-stroke\"/><line x1=\"74.5\" y1=\"44.9\" x2=\"74.5\" y2=\"55.8\" stroke=\"#5d3f2c\" stroke-width=\"4\" vector-effect=\"non-scaling-stroke\"/><line x1=\"78.0\" y1=\"56.5\" x2=\"78.0\" y2=\"74.0\" stroke=\"#5d3f2c\" stroke-width=\"4\" vector-effect=\"non-scaling-stroke\"/><line x1=\"69.2\" y1=\"44.9\" x2=\"69.2\" y2=\"55.8\" stroke=\"#5d3f2c\" stroke-width=\"4\" vector-effect=\"non-scaling-stroke\"/><polygon points=\"78.0,56.5 69.2,44.9 69.2,47.5 78.0,59.9\" fill=\"#7d5539\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"85.0,56.5 78.0,56.5 78.0,59.9 85.0,59.9\" fill=\"#6b4630\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\" /><polygon points=\"85.0,56.5 74.5,44.9 69.2,44.9 78.0,56.5\" fill=\"#a97d55\" stroke=\"#3b2f4a\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\" /><path d=\"M81.9 55.2 q-3 -3 -1 -6 h2 q2 3 -1 6 z\" fill=\"#7fb3a6\" stroke=\"#3b2f4a\" stroke-width=\"1.5\" vector-effect=\"non-scaling-stroke\"/><circle cx=\"80.2\" cy=\"47.2\" r=\"1.5\" fill=\"#ff8fb0\"/><circle cx=\"83.0\" cy=\"47.9\" r=\"1.4\" fill=\"#ffd84d\"/>", toy: BUNNY_IN, mouth: MOUTH };
})();
/* Ollie asking to play: his face with the bunny already in his mouth */
function ollieFetchSvg(anim) { return ollieSvg(anim).replace('</g></svg>', '</g>' + FETCH.mouth + '</svg>'); }

window.CRITTERS = {
  fetch: FETCH,
  art: { rue: rueSvg, pip: pipSvg, basil: basilSvg, neil: neilSvg, shelly: shellySvg, cunty: cuntySvg, tiddies: tiddiesSvg, ollie: ollieSvg, olliefetch: ollieFetchSvg, gene: geneFace(true), ruesanta: rueSantaSvg },
  /* the faces that drift around in the background, in order */
  background: ['rue', 'pip', 'basil', 'neil', 'cunty', 'tiddies']
};
})();
