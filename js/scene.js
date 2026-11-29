/* =====================================================================
   글로벌 언어유치원 · 동화 삽화 엔진 (scene.js)
   외부 이미지 없이 100% 인라인 SVG로 그림책 장면을 그린다.
   - 배경 12종 · 동물/사람 28종(표정 9종) · 소품 45종
   - scene({ bg, sky, a:[[who,x,y,s,face,o]], p:[[kind,x,y,s,front,o]] })
   좌표계: 320 × 200, 땅(발) 기준선 y = 152
   ===================================================================== */
window.SCN = (function () {
  'use strict';

  const GY = 152;
  let SEQ = 0;

  const C = {
    ink: '#4A3A2C', ink2: '#6B5544',
    sky1: '#CFEAFF', sky2: '#EDF9FF',
    sun: '#FFD166', sunR: '#FFE9A8',
    cloud: '#FFFFFF',
    hillA: '#BFE3A6', hillB: '#A6D98C', grass: '#96D178', grassD: '#7DBE5F',
    soil: '#E3C79E', soilD: '#CBAE83',
    sand: '#F6E5C4', sea: '#93D8E9', seaD: '#5FBBD6',
    wood: '#CD9E68', woodD: '#A97A48',
    wall: '#FDEFD9', wall2: '#F6E2C6', roof: '#E07A5F', roofD: '#C4634A',
    n1: '#2E3E72', n2: '#6376AE', star: '#FFF3C4',
    rain1: '#B8CEDA', rain2: '#E4EFF5', snow1: '#DDEBF6', snow2: '#FAFDFF',
    fur: '#F2B77C', furD: '#CE8F51', cream: '#FFF4E2', white: '#FFFFFF',
    pink: '#F6A9B9', pinkD: '#D97F94', pinkL: '#FBD3DC',
    red: '#E2624E', redD: '#C24A3A', orange: '#F08A4B', orangeD: '#D06C31',
    green: '#6FBF73', greenD: '#4C9A55', greenL: '#A9DC9B',
    brown: '#B07C4F', brownD: '#8A5E39', brownL: '#D6AE84',
    grey: '#C9CCD4', greyD: '#9BA0AC', blue: '#7FB2E5', blueD: '#4E86C6',
    yellow: '#FFD35C', yellowD: '#E8B53C', blush: '#F6A9A0',
    skin: '#F8D6BF', skinD: '#E9BCA1'
  };

  /* ------------------------------------------------------------- 공통 */
  const g = (x, y, s) => 'translate(' + x + ',' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '');

  function eyes(lx, rx, y, face, ink) {
    const c = ink || '#43301F';
    if (face === 'joy' || face === 'sleepy' || face === 'shy')
      return '<g fill="none" stroke="' + c + '" stroke-width="2.1" stroke-linecap="round">' +
        '<path d="M' + (lx - 2.7) + ' ' + (y + 1) + ' q2.7 -3.1 5.4 0"/>' +
        '<path d="M' + (rx - 2.7) + ' ' + (y + 1) + ' q2.7 -3.1 5.4 0"/></g>';
    if (face === 'surprised' || face === 'scared')
      return '<g><circle cx="' + lx + '" cy="' + y + '" r="3.5" fill="#fff" stroke="' + c + '" stroke-width="1.2"/>' +
        '<circle cx="' + rx + '" cy="' + y + '" r="3.5" fill="#fff" stroke="' + c + '" stroke-width="1.2"/>' +
        '<circle cx="' + lx + '" cy="' + y + '" r="1.6" fill="' + c + '"/><circle cx="' + rx + '" cy="' + y + '" r="1.6" fill="' + c + '"/></g>';
    if (face === 'sad')
      return '<g><ellipse cx="' + lx + '" cy="' + y + '" rx="2.3" ry="2.7" fill="' + c + '"/>' +
        '<ellipse cx="' + rx + '" cy="' + y + '" rx="2.3" ry="2.7" fill="' + c + '"/>' +
        '<path d="M' + (lx - 3.4) + ' ' + (y - 4.6) + ' l5.4 1.6" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M' + (rx + 3.4) + ' ' + (y - 4.6) + ' l-5.4 1.6" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/></g>';
    if (face === 'wink')
      return '<g><path d="M' + (lx - 2.7) + ' ' + y + ' q2.7 -3 5.4 0" fill="none" stroke="' + c + '" stroke-width="2.1" stroke-linecap="round"/>' +
        '<ellipse cx="' + rx + '" cy="' + y + '" rx="2.4" ry="2.9" fill="' + c + '"/>' +
        '<circle cx="' + (rx - 0.8) + '" cy="' + (y - 1) + '" r="0.9" fill="#fff"/></g>';
    return '<g><ellipse cx="' + lx + '" cy="' + y + '" rx="2.4" ry="2.9" fill="' + c + '"/>' +
      '<ellipse cx="' + rx + '" cy="' + y + '" rx="2.4" ry="2.9" fill="' + c + '"/>' +
      '<circle cx="' + (lx - 0.9) + '" cy="' + (y - 1.1) + '" r="0.95" fill="#fff"/>' +
      '<circle cx="' + (rx - 0.9) + '" cy="' + (y - 1.1) + '" r="0.95" fill="#fff"/></g>';
  }

  function mouth(cx, y, face, ink, w) {
    const c = ink || '#8C4A3F';
    const k = w || 1;
    if (face === 'joy' || face === 'laugh')
      return '<path d="M' + (cx - 6 * k) + ' ' + y + ' q' + (6 * k) + ' ' + (8 * k) + ' ' + (12 * k) + ' 0 q-' + (6 * k) + ' ' + (3 * k) + ' -' + (12 * k) + ' 0z" fill="' + c + '"/>';
    if (face === 'sad') return '<path d="M' + (cx - 5 * k) + ' ' + (y + 2) + ' q' + (5 * k) + ' -' + (5 * k) + ' ' + (10 * k) + ' 0" fill="none" stroke="' + c + '" stroke-width="1.9" stroke-linecap="round"/>';
    if (face === 'surprised' || face === 'scared')
      return '<ellipse cx="' + cx + '" cy="' + (y + 1.5) + '" rx="' + (3.2 * k) + '" ry="' + (4 * k) + '" fill="' + c + '"/>';
    if (face === 'sleepy')
      return '<path d="M' + (cx - 4 * k) + ' ' + y + ' q' + (4 * k) + ' 2.6 ' + (8 * k) + ' 0" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round"/>';
    if (face === 'shy')
      return '<path d="M' + (cx - 3.4 * k) + ' ' + y + ' q' + (3.4 * k) + ' 3 ' + (6.8 * k) + ' 0" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round"/>';
    return '<path d="M' + (cx - 5 * k) + ' ' + y + ' q' + (5 * k) + ' ' + (5.4 * k) + ' ' + (10 * k) + ' 0" fill="none" stroke="' + c + '" stroke-width="1.9" stroke-linecap="round"/>';
  }

  function blush(lx, rx, y) {
    return '<g opacity=".5"><ellipse cx="' + lx + '" cy="' + y + '" rx="3.6" ry="2.1" fill="' + C.blush + '"/>' +
      '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.6" ry="2.1" fill="' + C.blush + '"/></g>';
  }

  function shadow(rx) {
    return '<ellipse cx="0" cy="0" rx="' + (rx || 11) + '" ry="3" fill="rgba(80,60,40,.15)"/>';
  }

  /* ============================================================= 배경 */
  function defsSky(uid, c1, c2, glow) {
    return '<defs><linearGradient id="' + uid + 'sk" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      (glow ? '<radialGradient id="' + uid + 'gl"><stop offset="0" stop-color="' + glow + '" stop-opacity=".9"/>' +
        '<stop offset="1" stop-color="' + glow + '" stop-opacity="0"/></radialGradient>' : '') +
      '</defs>';
  }

  function sun(x, y, r, uid) {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const x1 = x + Math.cos(a) * (r + 5), y1 = y + Math.sin(a) * (r + 5);
      const x2 = x + Math.cos(a) * (r + 12), y2 = y + Math.sin(a) * (r + 12);
      rays += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + C.sun + '" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>';
    }
    return (uid ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 22) + '" fill="url(#' + uid + 'gl)"/>' : '') +
      rays + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C.sun + '"/>' +
      '<circle cx="' + (x - r * 0.3) + '" cy="' + (y - r * 0.3) + '" r="' + (r * 0.35) + '" fill="' + C.sunR + '" opacity=".85"/>';
  }

  function cloud(x, y, s, op) {
    return '<g transform="' + g(x, y, s || 1) + '" opacity="' + (op || 0.92) + '">' +
      '<ellipse cx="0" cy="0" rx="20" ry="10" fill="' + C.cloud + '"/>' +
      '<ellipse cx="-13" cy="3" rx="12" ry="7.5" fill="' + C.cloud + '"/>' +
      '<ellipse cx="14" cy="3" rx="13" ry="8" fill="' + C.cloud + '"/>' +
      '<ellipse cx="2" cy="-6" rx="11" ry="8" fill="' + C.cloud + '"/></g>';
  }

  function hills(y, c1, c2) {
    return '<path d="M0 ' + y + ' q40 -26 92 -6 q40 16 84 -6 q46 -22 96 4 q24 12 48 4 L320 200 L0 200z" fill="' + c1 + '"/>' +
      '<path d="M0 ' + (y + 12) + ' q52 -18 100 2 q46 18 96 -2 q50 -18 124 6 L320 200 L0 200z" fill="' + c2 + '"/>';
  }

  function grassBand(y, c) {
    return '<rect x="0" y="' + y + '" width="320" height="' + (200 - y) + '" fill="' + (c || C.grass) + '"/>';
  }

  function tufts(y, n, c) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = 10 + (i * 313) / n + ((i * 37) % 11);
      const h = 5 + ((i * 13) % 6);
      s += '<path d="M' + x + ' ' + y + ' q2 -' + h + ' 4 0 M' + (x + 5) + ' ' + y + ' q3 -' + (h + 3) + ' 5 0 M' + (x + 11) + ' ' + y + ' q2 -' + h + ' 4 0" stroke="' + (c || C.grassD) + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    }
    return s;
  }

  function flowers(y, list) {
    return list.map(f => '<g transform="' + g(f[0], y + f[1], f[2] || 1) + '">' +
      '<path d="M0 0 v-9" stroke="' + C.greenD + '" stroke-width="1.6"/>' +
      '<circle cx="0" cy="-12" r="3.4" fill="' + (f[3] || C.pink) + '"/>' +
      '<circle cx="-3.4" cy="-10" r="2.4" fill="' + (f[3] || C.pink) + '"/>' +
      '<circle cx="3.4" cy="-10" r="2.4" fill="' + (f[3] || C.pink) + '"/>' +
      '<circle cx="0" cy="-14.5" r="2.4" fill="' + (f[3] || C.pink) + '"/>' +
      '<circle cx="0" cy="-11.5" r="1.5" fill="' + C.yellow + '"/></g>').join('');
  }

  function tree(x, y, s, kind) {
    if (kind === 'pine') {
      return '<g transform="' + g(x, y, s || 1) + '">' + shadow(16) +
        '<rect x="-3" y="-24" width="6" height="24" fill="' + C.woodD + '"/>' +
        '<path d="M0 -78 L20 -36 L-20 -36z" fill="' + C.greenD + '"/>' +
        '<path d="M0 -62 L24 -22 L-24 -22z" fill="' + C.green + '"/>' +
        '<path d="M0 -46 L27 -10 L-27 -10z" fill="' + C.greenD + '"/></g>';
    }
    return '<g transform="' + g(x, y, s || 1) + '">' + shadow(17) +
      '<rect x="-4" y="-34" width="8" height="34" rx="2" fill="' + C.woodD + '"/>' +
      '<circle cx="0" cy="-52" r="21" fill="' + C.green + '"/>' +
      '<circle cx="-15" cy="-42" r="14" fill="' + C.greenD + '"/>' +
      '<circle cx="15" cy="-43" r="13" fill="' + C.green + '"/>' +
      '<circle cx="-3" cy="-64" r="13" fill="' + C.greenL + '"/>' +
      (kind === 'apple' ? '<circle cx="-8" cy="-50" r="3.6" fill="' + C.red + '"/><circle cx="9" cy="-58" r="3.4" fill="' + C.red + '"/><circle cx="2" cy="-40" r="3" fill="' + C.red + '"/>' : '') +
      '</g>';
  }

  function houseShape(x, y, s, opt) {
    const o = opt || {};
    const wall = o.wall || C.wall, roof = o.roof || C.roof;
    return '<g transform="' + g(x, y, s || 1) + '">' + shadow(45) +
      '<rect x="-40" y="-52" width="80" height="52" rx="3" fill="' + wall + '"/>' +
      '<path d="M-48 -50 L0 -86 L48 -50z" fill="' + roof + '"/>' +
      '<path d="M-48 -50 L0 -86 L0 -80 L-42 -48z" fill="rgba(255,255,255,.22)"/>' +
      '<rect x="-9" y="-30" width="18" height="30" rx="2" fill="' + (o.door || C.woodD) + '"/>' +
      '<circle cx="5.5" cy="-15" r="1.6" fill="' + C.yellow + '"/>' +
      '<rect x="-33" y="-42" width="16" height="14" rx="2" fill="' + C.sky1 + '" stroke="' + C.white + '" stroke-width="2"/>' +
      '<rect x="17" y="-42" width="16" height="14" rx="2" fill="' + C.sky1 + '" stroke="' + C.white + '" stroke-width="2"/>' +
      '<line x1="25" y1="-42" x2="25" y2="-28" stroke="' + C.white + '" stroke-width="1.6"/>' +
      '<rect x="20" y="-72" width="9" height="16" fill="' + C.brown + '"/>' +
      '<g opacity=".5"><circle cx="24" cy="-80" r="4" fill="#fff"/><circle cx="30" cy="-88" r="3" fill="#fff"/></g>' +
      '</g>';
  }

  const BG = {
    meadow(uid, sky) {
      if (sky === 'night') return BG.night(uid);
      if (sky === 'dusk') {
        return defsSky(uid, '#FFCF9E', '#FFE9D2', '#FFE0A8') +
          '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
          sun(258, 96, 20, uid) + cloud(60, 40, 0.8, 0.55) + cloud(220, 30, 0.65, 0.5) +
          '<path d="M0 128 q60 -22 120 -4 q60 18 120 -6 q40 -12 80 2 L320 200 L0 200z" fill="#9FCB92"/>' +
          '<path d="M0 142 q80 -14 150 2 q70 14 170 -2 L320 200 L0 200z" fill="#86BE74"/>' +
          grassBand(152, '#7FB56C') + tufts(160, 9) + flowers(158, [[40, 14, 0.9, '#F7B2C4'], [150, 20, 1, '#FFE7A0'], [250, 12, 0.85, '#D7C1F0']]);
      }
      return defsSky(uid, C.sky1, C.sky2, C.sunR) +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        sun(262, 38, 19, uid) + cloud(56, 44, 0.9) + cloud(196, 28, 0.62, 0.8) +
        hills(126, C.hillA, C.hillB) + grassBand(150) + tufts(158, 10) +
        flowers(156, [[38, 12, 0.9], [120, 18, 1, '#FFE7A0'], [208, 10, 0.85, '#D7C1F0'], [284, 16, 0.9]]);
    },
    house(uid) {
      return defsSky(uid, C.sky1, C.sky2, C.sunR) +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        sun(272, 34, 17, uid) + cloud(62, 38, 0.8) + cloud(206, 24, 0.55, 0.82) +
        hills(124, C.hillA, C.hillB) + grassBand(148) +
        '<path d="M132 200 q18 -50 30 -56 q12 6 30 56z" fill="' + C.soil + '"/>' +
        tufts(156, 8) + flowers(154, [[26, 14, 1], [286, 20, 1, '#FFE7A0']]);
    },
    garden(uid) {
      return defsSky(uid, C.sky1, C.sky2, C.sunR) +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        sun(268, 36, 18, uid) + cloud(58, 40, 0.85) + cloud(212, 26, 0.5, 0.8) +
        hills(122, C.hillA, C.hillB) +
        '<rect x="0" y="140" width="320" height="60" fill="#C7A87B"/>' +
        '<rect x="0" y="140" width="320" height="12" rx="6" fill="#B08F62"/>' +
        [0, 1, 2, 3].map(i => '<g opacity=".8"><rect x="' + (18 + i * 78) + '" y="156" width="60" height="8" rx="4" fill="#B4926A"/>' +
          '<rect x="' + (18 + i * 78) + '" y="172" width="60" height="8" rx="4" fill="#B4926A"/>' +
          '<rect x="' + (18 + i * 78) + '" y="188" width="60" height="8" rx="4" fill="#B4926A"/></g>').join('') +
        '<path d="M0 136 q80 -10 160 0 q80 10 160 0 L320 148 L0 148z" fill="#9DCB7A"/>';
    },
    forest(uid) {
      return defsSky(uid, '#D8F0E4', '#F3FBF0', '#FFF3C0') +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        '<g opacity=".55">' + sun(272, 30, 14, '') + '</g>' +
        tree(28, 158, 1.25, 'pine') + tree(78, 150, 0.9, 'pine') +
        tree(246, 156, 1.15, 'pine') + tree(296, 148, 0.95, 'pine') +
        grassBand(148, '#8ACB74') +
        '<path d="M0 168 q60 -10 120 0 q60 10 120 -4 q40 -8 80 2 L320 200 L0 200z" fill="#79BC64"/>' +
        tufts(162, 8) + flowers(164, [[120, 12, 0.8, '#FFF0B8'], [200, 16, 0.75, '#F7B2C4']]);
    },
    sea(uid) {
      return defsSky(uid, '#CBE9FB', '#F2FBFE', C.sunR) +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        sun(264, 36, 18, uid) + cloud(60, 32, 0.75) + cloud(180, 24, 0.5, 0.8) +
        '<rect x="0" y="118" width="320" height="52" fill="' + C.sea + '"/>' +
        '<path d="M0 124 q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity=".8"/>' +
        '<path d="M0 140 q24 -5 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t32 0" fill="none" stroke="#BEEAF3" stroke-width="2.6"/>' +
        '<path d="M0 170 q40 -8 80 0 q40 8 80 0 q40 -8 80 0 q40 8 80 0 L320 200 L0 200z" fill="' + C.sand + '"/>' +
        '<ellipse cx="52" cy="186" rx="7" ry="3.4" fill="#F7D9C4"/><ellipse cx="250" cy="190" rx="6" ry="3" fill="#EFC9B4"/>';
    },
    night(uid) {
      let stars = '';
      const pts = [[24, 22], [58, 40], [96, 18], [132, 44], [170, 24], [206, 46], [238, 20], [276, 44], [300, 70], [44, 70], [150, 70], [212, 74]];
      pts.forEach((p, i) => {
        const r = i % 3 === 0 ? 2.1 : 1.4;
        stars += '<path d="M' + p[0] + ' ' + (p[1] - r * 2) + ' l' + (r * 0.6) + ' ' + (r * 1.2) + ' ' + (r * 1.3) + ' 0 l-' + (r) + ' ' + (r * 0.8) + ' ' + (r * 0.5) + ' ' + (r * 1.3) + ' l-' + (r * 1.1) + ' -' + (r * 0.8) + ' l-' + (r * 1.1) + ' ' + (r * 0.8) + ' ' + (r * 0.5) + ' -' + (r * 1.3) + ' l-' + (r) + ' -' + (r * 0.8) + ' ' + (r * 1.3) + ' 0z" fill="' + C.star + '" opacity="' + (0.55 + (i % 4) * 0.12) + '"/>';
      });
      return defsSky(uid, C.n1, C.n2, '#FFF7CE') +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' + stars +
        '<circle cx="256" cy="42" r="30" fill="url(#' + uid + 'gl)"/>' +
        '<circle cx="256" cy="42" r="17" fill="#FFF6D6"/><circle cx="262" cy="37" r="14" fill="' + C.n2 + '" opacity=".0"/>' +
        '<path d="M0 138 q40 -18 84 -4 q44 14 92 -8 q48 -20 144 6 L320 200 L0 200z" fill="#31456F"/>' +
        '<path d="M0 154 q60 -12 120 0 q60 12 120 -6 q40 -8 80 4 L320 200 L0 200z" fill="#273A5E"/>' +
        '<g opacity=".85"><rect x="120" y="130" width="34" height="24" rx="2" fill="#3C4E78"/>' +
        '<path d="M116 130 L137 116 L158 130z" fill="#4A5D8C"/>' +
        '<rect x="128" y="140" width="9" height="14" fill="#FFE0A0"/>' +
        '<rect x="141" y="140" width="7" height="7" fill="#FFE0A0"/></g>';
    },
    room(uid) {
      return '<defs><linearGradient id="' + uid + 'wl" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#FDF1E0"/><stop offset="1" stop-color="#F8E3C9"/></linearGradient></defs>' +
        '<rect width="320" height="200" fill="url(#' + uid + 'wl)"/>' +
        '<rect x="0" y="0" width="320" height="200" fill="none"/>' +
        '<g opacity=".5"><circle cx="40" cy="30" r="3" fill="#F2D3B4"/><circle cx="90" cy="30" r="3" fill="#F2D3B4"/><circle cx="140" cy="30" r="3" fill="#F2D3B4"/><circle cx="190" cy="30" r="3" fill="#F2D3B4"/><circle cx="240" cy="30" r="3" fill="#F2D3B4"/><circle cx="290" cy="30" r="3" fill="#F2D3B4"/></g>' +
        '<rect x="0" y="150" width="320" height="50" fill="#E4C49B"/>' +
        '<g stroke="#D4B187" stroke-width="1.6" opacity=".8"><line x1="0" y1="164" x2="320" y2="164"/><line x1="0" y1="180" x2="320" y2="180"/><line x1="60" y1="150" x2="60" y2="164"/><line x1="160" y1="164" x2="160" y2="180"/><line x1="250" y1="150" x2="250" y2="164"/></g>' +
        '<rect x="0" y="146" width="320" height="6" fill="#EFDCBF"/>' +
        '<g><rect x="196" y="34" width="96" height="72" rx="4" fill="#BFE4F5" stroke="#FFFFFF" stroke-width="5"/>' +
        '<path d="M196 82 h96" stroke="#FFFFFF" stroke-width="3"/>' +
        '<circle cx="264" cy="54" r="10" fill="' + C.sun + '"/>' +
        '<ellipse cx="222" cy="70" rx="13" ry="6" fill="#fff" opacity=".9"/>' +
        '<circle cx="238" cy="94" r="9" fill="#A9DC9B"/>' +
        '<circle cx="272" cy="98" r="10" fill="#A9DC9B"/></g>' +
        '<g><rect x="18" y="96" width="112" height="54" rx="3" fill="#D9A86E"/><rect x="18" y="96" width="112" height="6" fill="#C08F55"/>' +
        '<rect x="26" y="108" width="12" height="34" fill="#E2624E"/><rect x="41" y="108" width="10" height="34" fill="#7FB2E5"/>' +
        '<rect x="54" y="108" width="13" height="34" fill="#FFD35C"/><rect x="70" y="108" width="9" height="34" fill="#6FBF73"/>' +
        '<rect x="82" y="108" width="11" height="34" fill="#F6A9B9"/><rect x="96" y="108" width="12" height="34" fill="#B07C4F"/></g>';
    },
    kitchen(uid) {
      return '<defs><linearGradient id="' + uid + 'kw" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#FFF3E3"/><stop offset="1" stop-color="#F9E6CB"/></linearGradient></defs>' +
        '<rect width="320" height="200" fill="url(#' + uid + 'kw)"/>' +
        '<g opacity=".45">' + [0, 1, 2, 3, 4].map(i => '<rect x="' + (i * 64) + '" y="0" width="30" height="200" fill="#F3DFC4"/>').join('') + '</g>' +
        '<rect x="0" y="146" width="320" height="54" fill="#E7CBA3"/>' +
        '<g stroke="#D8B98D" stroke-width="1.4" opacity=".7"><line x1="0" y1="162" x2="320" y2="162"/><line x1="0" y1="178" x2="320" y2="178"/><line x1="80" y1="146" x2="80" y2="162"/><line x1="200" y1="162" x2="200" y2="178"/></g>' +
        '<g><rect x="14" y="86" width="150" height="62" rx="4" fill="#E9C79A"/><rect x="14" y="80" width="150" height="10" rx="3" fill="#F6E3C6"/>' +
        '<circle cx="52" cy="118" r="15" fill="#F0A15B"/><circle cx="52" cy="118" r="9" fill="#E38A44"/>' +
        '<rect x="96" y="104" width="50" height="36" rx="3" fill="#D9A86E"/><circle cx="112" cy="112" r="2" fill="#B5813F"/><circle cx="130" cy="112" r="2" fill="#B5813F"/></g>' +
        '<g><rect x="238" y="40" width="70" height="52" rx="3" fill="#C6E7F4" stroke="#fff" stroke-width="4"/>' +
        '<path d="M238 66 h70" stroke="#fff" stroke-width="2.6"/><circle cx="288" cy="52" r="7" fill="' + C.sun + '"/></g>' +
        '<g opacity=".7"><path d="M52 92 q-6 -12 2 -18 q8 -6 2 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M66 92 q-6 -12 2 -18 q8 -6 2 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
    },
    classroom(uid) {
      return '<defs><linearGradient id="' + uid + 'cw" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#FEF4E6"/><stop offset="1" stop-color="#F7E4CA"/></linearGradient></defs>' +
        '<rect width="320" height="200" fill="url(#' + uid + 'cw)"/>' +
        '<rect x="0" y="148" width="320" height="52" fill="#E2C398"/>' +
        '<g stroke="#D0AF84" stroke-width="1.5" opacity=".75"><line x1="0" y1="166" x2="320" y2="166"/><line x1="0" y1="184" x2="320" y2="184"/></g>' +
        '<rect x="24" y="26" width="128" height="74" rx="4" fill="#3E4E5A" stroke="#C69A63" stroke-width="6"/>' +
        '<g stroke="#FFF8EA" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M42 48 h56"/><path d="M42 62 h84"/><path d="M42 76 h40"/></g>' +
        '<circle cx="126" cy="70" r="9" fill="#FFD35C" opacity=".9"/>' +
        '<g><rect x="196" y="30" width="100" height="66" rx="4" fill="#C6E7F4" stroke="#FFFFFF" stroke-width="5"/>' +
        '<circle cx="272" cy="50" r="9" fill="' + C.sun + '"/><ellipse cx="222" cy="62" rx="12" ry="6" fill="#fff"/>' +
        '<circle cx="248" cy="80" r="8" fill="#A9DC9B"/></g>' +
        '<g><rect x="252" y="104" width="54" height="44" rx="3" fill="#D9A86E"/><rect x="252" y="104" width="54" height="8" fill="#C08F55"/>' +
        '<rect x="260" y="116" width="14" height="32" fill="#E2624E"/><rect x="277" y="116" width="12" height="32" fill="#7FB2E5"/></g>' +
        '<g opacity=".8"><rect x="10" y="112" width="60" height="36" rx="3" fill="#F6E3C6" stroke="#E0C39B" stroke-width="2"/>' +
        '<rect x="16" y="120" width="48" height="4" rx="2" fill="#D9B98C"/><rect x="16" y="130" width="38" height="4" rx="2" fill="#D9B98C"/></g>';
    },
    park(uid) {
      return defsSky(uid, C.sky1, C.sky2, C.sunR) +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        sun(268, 32, 17, uid) + cloud(64, 34, 0.8) + cloud(198, 22, 0.5, 0.8) +
        hills(120, C.hillA, C.hillB) + grassBand(146) +
        '<path d="M0 178 q80 -14 160 0 q80 14 160 0 L320 200 L0 200z" fill="#E9D7B6"/>' +
        tree(38, 158, 1.05) +
        '<g><path d="M212 150 l-14 -34 q-2 -6 4 -6 l4 0" stroke="#C08F55" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M268 150 l14 -34 q2 -6 -4 -6 l-4 0" stroke="#C08F55" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<rect x="204" y="128" width="72" height="6" rx="3" fill="#C08F55"/>' +
        '<rect x="208" y="134" width="64" height="5" rx="2" fill="#D9A86E"/></g>' +
        flowers(150, [[110, 8, 0.9], [150, 14, 0.8, '#FFE7A0'], [300, 10, 0.85]]);
    },
    snow(uid) {
      let flakes = '';
      const pts = [[24, 30], [60, 52], [96, 26], [128, 60], [160, 34], [196, 64], [228, 28], [262, 58], [296, 34], [46, 76], [142, 84], [214, 88], [286, 92], [76, 100], [176, 110]];
      pts.forEach((p, i) => {
        const r = 1.6 + (i % 3) * 0.7;
        flakes += '<g opacity="' + (0.55 + (i % 4) * 0.12) + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#fff"/></g>';
      });
      return defsSky(uid, C.snow1, C.snow2, '#FFFDF2') +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        '<g opacity=".7"><circle cx="256" cy="40" r="16" fill="#FFF4CF"/></g>' +
        '<path d="M0 132 q54 -26 108 -4 q54 22 108 -8 q54 -28 104 6 L320 200 L0 200z" fill="#F1F8FD"/>' +
        '<path d="M0 152 q70 -14 140 2 q70 16 180 -4 L320 200 L0 200z" fill="#FFFFFF"/>' +
        tree(40, 150, 0.85, 'pine') + tree(280, 156, 0.8, 'pine') +
        flakes;
    },
    rain(uid) {
      let drops = '';
      for (let i = 0; i < 26; i++) {
        const x = 8 + (i * 12.3) % 312, y = 40 + (i * 27) % 120;
        drops += '<line x1="' + x.toFixed(0) + '" y1="' + y.toFixed(0) + '" x2="' + (x - 3).toFixed(0) + '" y2="' + (y + 9) + '" stroke="#8FB6CB" stroke-width="1.7" opacity=".55" stroke-linecap="round"/>';
      }
      return defsSky(uid, '#B6CDDA', '#E6EFF4', '') +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        '<g opacity=".9"><ellipse cx="70" cy="34" rx="40" ry="16" fill="#E9F1F6"/><ellipse cx="130" cy="26" rx="30" ry="13" fill="#F4F9FC"/>' +
        '<ellipse cx="250" cy="32" rx="46" ry="17" fill="#E9F1F6"/></g>' +
        drops +
        '<path d="M0 136 q60 -12 120 0 q60 12 120 -4 q40 -6 80 2 L320 200 L0 200z" fill="#8FBE8E"/>' +
        '<rect x="0" y="150" width="320" height="50" fill="#7FB279"/>' +
        '<ellipse cx="88" cy="180" rx="34" ry="9" fill="#A9CFE0"/><ellipse cx="212" cy="188" rx="26" ry="7" fill="#A9CFE0"/>';
    },
    stage(uid) {
      return defsSky(uid, '#F6DCC8', '#FDEFE2', '') +
        '<rect width="320" height="200" fill="url(#' + uid + 'sk)"/>' +
        '<g opacity=".5"><path d="M0 0 q80 22 160 0 q80 -22 160 0 L320 0 L0 0z" fill="#E9A78F"/></g>' +
        '<rect x="0" y="140" width="320" height="60" fill="#C08F55"/>' +
        '<rect x="0" y="134" width="320" height="8" fill="#9C6E3E"/>' +
        '<g opacity=".8"><path d="M14 0 q16 60 0 134" stroke="#E9A78F" stroke-width="10" fill="none"/>' +
        '<path d="M306 0 q-16 60 0 134" stroke="#E9A78F" stroke-width="10" fill="none"/></g>';
    }
  };

  /* ============================================================= 동물 */
  const ACT = {};

  ACT.cat = function (face) {
    return shadow(20) +
      '<path d="M19 -10 C40 -8 40 -36 26 -40" stroke="' + C.furD + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-18" rx="19" ry="15.5" fill="' + C.fur + '"/>' +
      '<ellipse cx="0" cy="-14" rx="11" ry="10" fill="#FFE8CC" opacity=".85"/>' +
      '<path d="M-15 -52 L-12.5 -66 L-2 -57z" fill="' + C.fur + '"/><path d="M15 -52 L12.5 -66 L2 -57z" fill="' + C.fur + '"/>' +
      '<path d="M-13 -54 L-11.6 -62 L-6 -57z" fill="' + C.pinkD + '"/><path d="M13 -54 L11.6 -62 L6 -57z" fill="' + C.pinkD + '"/>' +
      '<circle cx="0" cy="-45" r="16.5" fill="' + C.fur + '"/>' +
      '<path d="M-3 -61 q4 -3 8 0" stroke="' + C.furD + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M-10 -58 q3 -2 6 1" stroke="' + C.furD + '" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>' +
      eyes(-6.2, 6.2, -47, face) + blush(-11, 11, -40) +
      '<path d="M0 -42.5 l2.8 2.2 -2.8 2.2 -2.8 -2.2z" fill="' + C.pinkD + '"/>' +
      mouth(0, -37, face, '#8C4A3F', 0.85) +
      '<g stroke="#C9A27E" stroke-width="1.1" opacity=".85"><line x1="-11" y1="-40" x2="-20" y2="-42"/><line x1="-11" y1="-37" x2="-20" y2="-35"/>' +
      '<line x1="11" y1="-40" x2="20" y2="-42"/><line x1="11" y1="-37" x2="20" y2="-35"/></g>' +
      '<ellipse cx="-9" cy="-3" rx="5.6" ry="3.4" fill="' + C.fur + '"/><ellipse cx="9" cy="-3" rx="5.6" ry="3.4" fill="' + C.fur + '"/>';
  };

  ACT.dog = function (face) {
    return shadow(21) +
      '<path d="M20 -16 q16 -4 14 -20" stroke="' + C.brownD + '" stroke-width="5.5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-18" rx="20" ry="14.5" fill="#DFA96B"/>' +
      '<ellipse cx="0" cy="-15" rx="12" ry="10" fill="' + C.cream + '" opacity=".9"/>' +
      '<circle cx="0" cy="-43" r="16" fill="#E5B076"/>' +
      '<ellipse cx="-15" cy="-44" rx="6" ry="11" fill="' + C.brownD + '" transform="rotate(-16 -15 -44)"/>' +
      '<ellipse cx="15" cy="-44" rx="6" ry="11" fill="' + C.brownD + '" transform="rotate(16 15 -44)"/>' +
      '<ellipse cx="0" cy="-36" rx="8.6" ry="6.6" fill="' + C.cream + '"/>' +
      eyes(-6, 6, -47, face) +
      '<ellipse cx="0" cy="-39" rx="3.4" ry="2.6" fill="#4A3A2C"/>' +
      mouth(0, -32.5, face, '#8C4A3F', 0.8) +
      (face === 'joy' || face === 'laugh' ? '<path d="M-2 -30 q2 5 4 0z" fill="' + C.pinkD + '"/>' : '') +
      '<path d="M-13 -30 q-2 6 2 8" stroke="' + C.brownD + '" stroke-width="2" fill="none" opacity=".5"/>' +
      '<ellipse cx="-9" cy="-3" rx="5.6" ry="3.2" fill="#DFA96B"/><ellipse cx="9" cy="-3" rx="5.6" ry="3.2" fill="#DFA96B"/>';
  };

  ACT.wolf = function (face) {
    return shadow(22) +
      '<path d="M20 -14 q20 -2 18 -22" stroke="#8F939C" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-18" rx="21" ry="15" fill="#A9ADB6"/>' +
      '<ellipse cx="0" cy="-15" rx="12" ry="10" fill="#D6D9DE"/>' +
      '<circle cx="0" cy="-44" r="16.5" fill="#B3B7C0"/>' +
      '<path d="M-14 -54 L-12 -70 L-2 -57z" fill="#A9ADB6"/><path d="M14 -54 L12 -70 L2 -57z" fill="#A9ADB6"/>' +
      '<path d="M-12 -56 L-11 -65 L-5 -57z" fill="#E9BFC4"/><path d="M12 -56 L11 -65 L5 -57z" fill="#E9BFC4"/>' +
      '<ellipse cx="0" cy="-35" rx="8" ry="6.4" fill="#D9DCE1"/>' +
      eyes(-6, 6, -47, face) +
      '<ellipse cx="0" cy="-38" rx="3.2" ry="2.4" fill="#3B3B44"/>' +
      mouth(0, -31, face, '#6B5C5C', 0.8) +
      '<path d="M-4 -33 l1.5 3 M4 -33 l-1.5 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
  };

  ACT.hen = function (face) {
    return shadow(17) +
      '<path d="M-16 -26 q-10 -6 -12 -16 q8 2 12 8" fill="#F3E1C4"/>' +
      '<ellipse cx="0" cy="-20" rx="18" ry="15" fill="' + C.cream + '"/>' +
      '<ellipse cx="-4" cy="-19" rx="10" ry="7.5" fill="#F6E7CE"/>' +
      '<circle cx="9" cy="-40" r="10.5" fill="' + C.cream + '"/>' +
      '<path d="M3 -49 q3 -6 6 -1 q2 -6 5 0 q2 -5 4 2 q-6 3 -13 -1z" fill="' + C.red + '"/>' +
      '<path d="M10 -37 l8 2 -8 3z" fill="' + C.orange + '"/>' +
      '<ellipse cx="9" cy="-42" rx="2.2" ry="2.5" fill="#43301F"/>' +
      '<path d="M9 -34 q3 3 0 5" stroke="#C24A3A" stroke-width="1.6" fill="none"/>' +
      '<circle cx="13" cy="-36" r="2.6" fill="' + C.blush + '" opacity=".45"/>' +
      '<g stroke="' + C.orange + '" stroke-width="2.4" stroke-linecap="round"><path d="M-5 -6 v6 M1 -6 v6"/></g>' +
      '<g stroke="' + C.orange + '" stroke-width="2.2" stroke-linecap="round"><path d="M-5 0 l-4 3 M-5 0 l4 3 M1 0 l-4 3 M1 0 l4 3"/></g>';
  };

  ACT.chick = function (face) {
    return shadow(13) +
      '<ellipse cx="0" cy="-12" rx="14" ry="13" fill="' + C.yellow + '"/>' +
      '<circle cx="1" cy="-26" r="10" fill="' + C.yellow + '"/>' +
      '<path d="M2 -27 q3 -6 5 -1 q3 -5 4 1 q-4 3 -9 0z" fill="' + C.yellowD + '"/>' +
      '<path d="M9 -24 l7 2 -7 3z" fill="' + C.orange + '"/>' +
      eyes(-3, 5, -28, face) +
      '<path d="M-6 -18 q3 3 6 0" stroke="#B98A2B" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '<g stroke="' + C.orange + '" stroke-width="2.2" stroke-linecap="round"><path d="M-4 -2 v4 M3 -2 v4"/><path d="M-4 2 l-3 2 M-4 2 l3 2 M3 2 l-3 2 M3 2 l3 2"/></g>';
  };

  ACT.duck = function (face) {
    return shadow(19) +
      '<ellipse cx="0" cy="-16" rx="19" ry="13.5" fill="' + C.white + '"/>' +
      '<path d="M-14 -22 q-8 -6 -3 -12 q7 2 6 10" fill="#F1F4F8"/>' +
      '<path d="M10 -26 q0 -12 4 -14 q8 -2 8 8 q0 8 -12 8z" fill="' + C.white + '"/>' +
      '<circle cx="20" cy="-34" r="9" fill="' + C.white + '"/>' +
      '<path d="M27 -32 l9 3 -9 4z" fill="' + C.orange + '"/>' +
      eyes(18, 22, -36, face) +
      '<ellipse cx="0" cy="-16" rx="10" ry="7" fill="#EFF2F7"/>' +
      '<g stroke="' + C.orange + '" stroke-width="2.2" stroke-linecap="round"><path d="M-4 -4 v5 M4 -4 v5"/></g>';
  };

  ACT.bug = function (face) {
    return shadow(13) +
      '<g stroke="#6B7180" stroke-width="1.5" stroke-linecap="round"><path d="M-10 -12 l-6 -6 M10 -12 l6 -6 M-9 -6 l-7 2 M9 -6 l7 2"/></g>' +
      '<path d="M-6 -22 q-4 -8 1 -10 M6 -22 q4 -8 -1 -10" stroke="#6B7180" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-7" cy="-33" r="1.8" fill="#6B7180"/><circle cx="7" cy="-33" r="1.8" fill="#6B7180"/>' +
      '<circle cx="0" cy="-20" r="6.5" fill="#4A3A2C"/>' +
      '<ellipse cx="0" cy="-9" rx="13" ry="10.5" fill="' + C.red + '"/>' +
      '<path d="M0 -19 v18" stroke="#B33F2F" stroke-width="2"/>' +
      '<g fill="#4A3A2C"><circle cx="-6" cy="-12" r="2"/><circle cx="6" cy="-12" r="2"/><circle cx="-7" cy="-5" r="1.7"/><circle cx="7" cy="-5" r="1.7"/></g>' +
      '<g fill="#fff"><circle cx="-2.4" cy="-21" r="1.7"/><circle cx="2.4" cy="-21" r="1.7"/></g>' +
      '<g fill="#4A3A2C"><circle cx="-2.4" cy="-21" r="0.9"/><circle cx="2.4" cy="-21" r="0.9"/></g>';
  };

  ACT.rabbit = function (face) {
    return shadow(15) +
      '<circle cx="16" cy="-12" r="5.5" fill="#FDFBF7"/>' +
      '<ellipse cx="0" cy="-16" rx="14" ry="12.5" fill="#FDFBF7"/>' +
      '<ellipse cx="-5.4" cy="-48" rx="4.6" ry="14" fill="#FDFBF7" transform="rotate(-8 -5.4 -48)"/>' +
      '<ellipse cx="5.4" cy="-48" rx="4.6" ry="14" fill="#FDFBF7" transform="rotate(8 5.4 -48)"/>' +
      '<ellipse cx="-5.4" cy="-48" rx="2.2" ry="9.5" fill="' + C.pink + '" transform="rotate(-8 -5.4 -48)"/>' +
      '<ellipse cx="5.4" cy="-48" rx="2.2" ry="9.5" fill="' + C.pink + '" transform="rotate(8 5.4 -48)"/>' +
      '<circle cx="0" cy="-35" r="13" fill="#FDFBF7"/>' +
      eyes(-4.8, 4.8, -36, face) +
      '<path d="M0 -31.5 l2.2 1.8 -2.2 1.8 -2.2 -1.8z" fill="' + C.pinkD + '"/>' +
      mouth(0, -28, face, '#C58A93', 0.7) + blush(-9, 9, -30) +
      '<ellipse cx="-8" cy="-3" rx="5.4" ry="3.2" fill="#FDFBF7"/><ellipse cx="8" cy="-3" rx="5.4" ry="3.2" fill="#FDFBF7"/>';
  };

  ACT.bear = function (face) {
    return shadow(20) +
      '<ellipse cx="0" cy="-18" rx="19" ry="15" fill="' + C.brown + '"/>' +
      '<ellipse cx="0" cy="-15" rx="11" ry="9" fill="' + C.brownL + '" opacity=".8"/>' +
      '<circle cx="-11" cy="-54" r="6.5" fill="' + C.brown + '"/><circle cx="11" cy="-54" r="6.5" fill="' + C.brown + '"/>' +
      '<circle cx="-11" cy="-54" r="3.4" fill="' + C.brownL + '"/><circle cx="11" cy="-54" r="3.4" fill="' + C.brownL + '"/>' +
      '<circle cx="0" cy="-42" r="15.5" fill="' + C.brown + '"/>' +
      '<ellipse cx="0" cy="-36" rx="8" ry="6" fill="' + C.brownL + '"/>' +
      eyes(-5.6, 5.6, -45, face) +
      '<ellipse cx="0" cy="-38.5" rx="3.2" ry="2.4" fill="#4A3A2C"/>' +
      mouth(0, -32, face, '#6B4432', 0.75) +
      '<ellipse cx="-9" cy="-3" rx="5.6" ry="3.2" fill="' + C.brown + '"/><ellipse cx="9" cy="-3" rx="5.6" ry="3.2" fill="' + C.brown + '"/>';
  };

  ACT.fox = function (face) {
    return shadow(19) +
      '<path d="M16 -12 q22 4 22 -16 q-10 10 -22 6" fill="' + C.orange + '"/>' +
      '<path d="M38 -28 q4 6 0 10 q-2 -6 0 -10" fill="#FFF6E8"/>' +
      '<ellipse cx="0" cy="-17" rx="18" ry="13.5" fill="' + C.orange + '"/>' +
      '<ellipse cx="0" cy="-14" rx="10" ry="8.5" fill="#FFF6E8" opacity=".9"/>' +
      '<path d="M-14 -50 L-16 -68 L-3 -56z" fill="' + C.orange + '"/><path d="M14 -50 L16 -68 L3 -56z" fill="' + C.orange + '"/>' +
      '<path d="M-12.6 -53 L-13.6 -62 L-6 -56z" fill="#6B4432"/><path d="M12.6 -53 L13.6 -62 L6 -56z" fill="#6B4432"/>' +
      '<circle cx="0" cy="-43" r="15" fill="' + C.orange + '"/>' +
      '<path d="M-9 -37 q9 12 18 0 q-9 4 -18 0z" fill="#FFF6E8"/>' +
      eyes(-5.8, 5.8, -45, face) +
      '<ellipse cx="0" cy="-38" rx="3" ry="2.3" fill="#3E2C22"/>' +
      mouth(0, -33, face, '#7A4A32', 0.7) +
      '<ellipse cx="-8.6" cy="-3" rx="5.2" ry="3" fill="#D06C31"/><ellipse cx="8.6" cy="-3" rx="5.2" ry="3" fill="#D06C31"/>';
  };

  ACT.pig = function (face) {
    return shadow(19) +
      '<path d="M17 -14 q10 -6 6 -14 q-2 6 -8 8" stroke="' + C.pinkD + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-17" rx="19" ry="14" fill="' + C.pink + '"/>' +
      '<ellipse cx="0" cy="-14" rx="11" ry="9" fill="' + C.pinkL + '"/>' +
      '<circle cx="0" cy="-42" r="15.5" fill="' + C.pink + '"/>' +
      '<path d="M-14 -50 q-6 -8 2 -9 q6 0 6 8z" fill="' + C.pinkD + '"/><path d="M14 -50 q6 -8 -2 -9 q-6 0 -6 8z" fill="' + C.pinkD + '"/>' +
      eyes(-5.6, 5.6, -46, face) +
      '<ellipse cx="0" cy="-36.5" rx="6.6" ry="5" fill="' + C.pinkD + '"/>' +
      '<g fill="#B4657C"><ellipse cx="-2.2" cy="-36.5" rx="1.3" ry="1.8"/><ellipse cx="2.2" cy="-36.5" rx="1.3" ry="1.8"/></g>' +
      mouth(0, -31, face, '#A8576B', 0.7) + blush(-10, 10, -40) +
      '<ellipse cx="-9" cy="-3" rx="5.4" ry="3.2" fill="' + C.pink + '"/><ellipse cx="9" cy="-3" rx="5.4" ry="3.2" fill="' + C.pink + '"/>';
  };

  ACT.cow = function (face) {
    return shadow(22) +
      '<path d="M19 -14 q14 -2 12 -14" stroke="' + C.brownD + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-18" rx="21" ry="15" fill="' + C.white + '"/>' +
      '<path d="M-14 -24 q8 -6 14 2 q-8 6 -14 -2z" fill="#4A3A2C" opacity=".9"/>' +
      '<path d="M6 -10 q8 2 12 -4 q-2 8 -12 6z" fill="#4A3A2C" opacity=".9"/>' +
      '<circle cx="0" cy="-44" r="16" fill="' + C.white + '"/>' +
      '<path d="M-12 -56 q-6 -8 2 -6 q4 2 2 8z" fill="' + C.brownL + '"/><path d="M12 -56 q6 -8 -2 -6 q-4 2 -2 8z" fill="' + C.brownL + '"/>' +
      '<ellipse cx="-16" cy="-46" rx="6" ry="3.6" fill="' + C.white + '" transform="rotate(-18 -16 -46)"/>' +
      '<ellipse cx="16" cy="-46" rx="6" ry="3.6" fill="' + C.white + '" transform="rotate(18 16 -46)"/>' +
      eyes(-6, 6, -47, face) +
      '<ellipse cx="0" cy="-36" rx="8.4" ry="5.6" fill="' + C.pinkL + '"/>' +
      '<g fill="#C98A93"><ellipse cx="-2.6" cy="-36" rx="1.4" ry="1.8"/><ellipse cx="2.6" cy="-36" rx="1.4" ry="1.8"/></g>' +
      mouth(0, -31.5, face, '#B06B74', 0.7) +
      '<ellipse cx="-10" cy="-3" rx="6" ry="3.2" fill="#4A3A2C"/><ellipse cx="10" cy="-3" rx="6" ry="3.2" fill="#4A3A2C"/>';
  };

  ACT.frog = function (face) {
    return shadow(18) +
      '<ellipse cx="0" cy="-16" rx="19" ry="13.5" fill="' + C.green + '"/>' +
      '<ellipse cx="0" cy="-13" rx="12" ry="9" fill="' + C.greenL + '"/>' +
      '<ellipse cx="0" cy="-34" rx="16" ry="12" fill="' + C.green + '"/>' +
      '<circle cx="-8" cy="-45" r="7" fill="' + C.green + '"/><circle cx="8" cy="-45" r="7" fill="' + C.green + '"/>' +
      '<circle cx="-8" cy="-45" r="5" fill="#fff"/><circle cx="8" cy="-45" r="5" fill="#fff"/>' +
      eyes(-8, 8, -44, face) +
      '<path d="M-11 -31 q11 10 22 0" fill="none" stroke="#3E7B45" stroke-width="2.2" stroke-linecap="round"/>' +
      blush(-14, 14, -33) +
      '<ellipse cx="-14" cy="-8" rx="7" ry="4.5" fill="' + C.green + '"/><ellipse cx="14" cy="-8" rx="7" ry="4.5" fill="' + C.green + '"/>' +
      '<ellipse cx="-11" cy="-2.4" rx="6" ry="2.6" fill="' + C.greenL + '"/><ellipse cx="11" cy="-2.4" rx="6" ry="2.6" fill="' + C.greenL + '"/>';
  };

  ACT.bird = function (face) {
    return shadow(11) +
      '<path d="M-9 -8 q-10 2 -12 -4 q8 -2 12 1" fill="' + C.blueD + '"/>' +
      '<ellipse cx="0" cy="-10" rx="11" ry="8.5" fill="' + C.blue + '"/>' +
      '<circle cx="7" cy="-19" r="7" fill="' + C.blue + '"/>' +
      '<path d="M13 -18 l7 2 -7 3z" fill="' + C.orange + '"/>' +
      '<circle cx="8" cy="-21" r="1.7" fill="#2E3A52"/>' +
      '<path d="M-4 -12 q4 -5 8 -1 q-4 4 -8 1z" fill="' + C.blueD + '" opacity=".8"/>' +
      '<g stroke="' + C.orange + '" stroke-width="1.8" stroke-linecap="round"><path d="M-2 -2 v3 M3 -2 v3"/></g>';
  };

  ACT.mouse = function (face) {
    return shadow(12) +
      '<path d="M12 -8 q12 2 14 -8" stroke="#B7BAC4" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-13" rx="13" ry="11" fill="' + C.grey + '"/>' +
      '<circle cx="-9" cy="-30" r="7" fill="' + C.grey + '"/><circle cx="9" cy="-30" r="7" fill="' + C.grey + '"/>' +
      '<circle cx="-9" cy="-30" r="4" fill="#F3D5DA"/><circle cx="9" cy="-30" r="4" fill="#F3D5DA"/>' +
      '<circle cx="0" cy="-26" r="11.5" fill="' + C.grey + '"/>' +
      eyes(-4.4, 4.4, -28, face) +
      '<ellipse cx="0" cy="-22" rx="2.8" ry="2.2" fill="' + C.pinkD + '"/>' +
      mouth(0, -19.5, face, '#8C7A86', 0.6) +
      '<g stroke="#B7BAC4" stroke-width="0.9"><line x1="-4" y1="-22" x2="-12" y2="-24"/><line x1="-4" y1="-20" x2="-12" y2="-18"/></g>';
  };

  ACT.owl = function (face) {
    return shadow(14) +
      '<path d="M-13 -34 q-2 -10 4 -12 q2 6 0 12z" fill="' + C.brownD + '"/><path d="M13 -34 q2 -10 -4 -12 q-2 6 0 12z" fill="' + C.brownD + '"/>' +
      '<ellipse cx="0" cy="-17" rx="14" ry="15" fill="' + C.brown + '"/>' +
      '<ellipse cx="0" cy="-13" rx="9" ry="11" fill="' + C.brownL + '" opacity=".85"/>' +
      '<circle cx="-5.5" cy="-30" r="7" fill="#FFF8E8"/><circle cx="5.5" cy="-30" r="7" fill="#FFF8E8"/>' +
      eyes(-5.5, 5.5, -30, face) +
      '<path d="M0 -25 l3.6 3.4 -3.6 2.6 -3.6 -2.6z" fill="' + C.orange + '"/>' +
      '<g stroke="' + C.orange + '" stroke-width="2.2" stroke-linecap="round"><path d="M-5 -1 v3 M5 -1 v3"/></g>';
  };

  ACT.tortoise = function (face) {
    return shadow(24) +
      '<path d="M-8 -24 q8 -10 18 -4" stroke="#8FC47A" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-14" rx="24" ry="14" fill="#8FC47A"/>' +
      '<path d="M-22 -14 q3 -23 22 -23 q19 0 22 23z" fill="#6F9E67"/>' +
      '<path d="M-15 -15 q2 -15 15 -15 q13 0 15 15z" fill="#8CBB79"/>' +
      '<g stroke="#5C8B57" stroke-width="1.5" opacity=".85"><path d="M0 -29 v14 M-11 -18 l4 -12 M11 -18 l-4 -12 M-16 -25 l7 6 M16 -25 l-7 6"/></g>' +
      '<circle cx="24" cy="-27" r="9.5" fill="#A5D18C"/>' +
      '<circle cx="28" cy="-29" r="2.4" fill="#3E4A33"/><circle cx="28.8" cy="-30" r="0.9" fill="#fff"/>' +
      '<path d="M27 -22 q4 2.5 0 4.5" stroke="#5C8B57" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="31" cy="-24" r="2.6" fill="' + C.blush + '" opacity=".45"/>' +
      '<g fill="#7FB56C"><ellipse cx="-15" cy="-3" rx="7" ry="4"/><ellipse cx="-3" cy="-2.6" rx="7" ry="4"/><ellipse cx="10" cy="-3" rx="7" ry="4"/><ellipse cx="20" cy="-4" rx="5.4" ry="3.4"/></g>' +
      '<path d="M-24 -8 l-6 2 6 3z" fill="#7FB56C"/>';
  };

  ACT.horse = function (face) {
    return shadow(24) +
      '<path d="M-18 -20 q-10 6 -8 16" stroke="#8A5E39" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-22" rx="21" ry="13" fill="#B07C4F"/>' +
      '<path d="M8 -26 q6 -18 12 -18 q7 0 6 9 q0 7 -8 12z" fill="#B07C4F"/>' +
      '<circle cx="24" cy="-44" r="8" fill="#B07C4F"/>' +
      '<path d="M18 -50 q-3 -8 2 -9 q4 0 4 8z" fill="#8A5E39"/>' +
      '<path d="M28 -50 q2 -8 6 -6 q3 3 -2 9z" fill="#8A5E39"/>' +
      '<path d="M14 -50 q4 -8 9 -4" stroke="#6B4426" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="30" cy="-41" rx="5.4" ry="4" fill="#D6AE84"/>' +
      '<circle cx="32" cy="-42" r="1.2" fill="#4A3A2C"/>' +
      '<circle cx="23" cy="-46" r="1.8" fill="#3E2C22"/>' +
      '<path d="M28 -37 q3 2 0 4" stroke="#6B4426" stroke-width="1.4" fill="none"/>' +
      '<g stroke="#8A5E39" stroke-width="3.4" stroke-linecap="round">' +
      '<path d="M-12 -12 v10 M-4 -12 v10 M6 -12 v10 M14 -12 v10"/></g>' +
      '<g fill="#6B4426"><rect x="-15" y="-3" width="6" height="4" rx="2"/><rect x="-7" y="-3" width="6" height="4" rx="2"/><rect x="3" y="-3" width="6" height="4" rx="2"/><rect x="11" y="-3" width="6" height="4" rx="2"/></g>';
  };

  ACT.fish = function (face) {
    return '<ellipse cx="0" cy="-14" rx="16" ry="9.5" fill="' + C.orange + '"/>' +
      '<path d="M14 -14 l11 -7 v14z" fill="' + C.orangeD + '"/>' +
      '<path d="M-2 -23 q4 -8 10 -2z" fill="' + C.orangeD + '"/>' +
      '<circle cx="-8" cy="-16" r="2.4" fill="#3E2C22"/><circle cx="-8.8" cy="-17" r="0.9" fill="#fff"/>' +
      '<path d="M-14 -12 q3 3 6 0" stroke="#B95B22" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '<g opacity=".7"><circle cx="-20" cy="-26" r="2.6" fill="#fff"/><circle cx="-26" cy="-34" r="1.8" fill="#fff"/></g>';
  };

  ACT.whale = function (face) {
    return '<ellipse cx="0" cy="-10" rx="34" ry="14" fill="' + C.blueD + '"/>' +
      '<path d="M30 -10 q12 -10 18 0 q-8 6 -18 4z" fill="' + C.blueD + '"/>' +
      '<path d="M-14 -18 q4 -14 -2 -18 q-4 8 -6 18z" fill="#9FD9F0" opacity=".9"/>' +
      '<circle cx="-16" cy="-12" r="2.6" fill="#2E3A52"/>' +
      '<path d="M-26 -6 q5 4 10 0" stroke="#2E3A52" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<g fill="#9FD9F0" opacity=".8"><circle cx="-6" cy="-24" r="2"/><circle cx="2" cy="-29" r="1.6"/></g>';
  };

  /* ------------------------------------------------------------- 사람 */
  function person(face, o) {
    o = o || {};
    const skin = o.skin || C.skin, hair = o.hair || '#4A3428', shirt = o.shirt || '#7FB2E5';
    const style = o.style || 'short';
    const tall = o.tall || 0;
    const hy = -60 - tall, by = -24 - tall;
    const leg = o.pants || skin;
    let h = '<ellipse cx="0" cy="-1" rx="11" ry="3.2" fill="rgba(80,60,40,.16)"/>';
    h += '<rect x="-7.6" y="' + (by + 4) + '" width="6.2" height="' + (18 + tall) + '" rx="3" fill="' + leg + '"/>';
    h += '<rect x="1.4" y="' + (by + 4) + '" width="6.2" height="' + (18 + tall) + '" rx="3" fill="' + leg + '"/>';
    h += '<ellipse cx="-4.8" cy="-2" rx="6.2" ry="3.4" fill="' + (o.shoes || C.red) + '"/>';
    h += '<ellipse cx="4.8" cy="-2" rx="6.2" ry="3.4" fill="' + (o.shoes || C.red) + '"/>';
    if (o.dress) {
      h += '<path d="M-10.5 ' + (by + 6) + ' L-16 ' + (by + 30) + ' q16 4 32 0 L10.5 ' + (by + 6) + 'z" fill="' + shirt + '"/>';
      h += '<path d="M-10.5 ' + (by + 6) + ' q10.5 4 21 0 l0 3 q-10.5 4 -21 0z" fill="rgba(255,255,255,.32)"/>';
    } else {
      h += '<path d="M-12.5 ' + (by + 4) + ' q0 -' + (18 + tall) + ' 12.5 -' + (18 + tall) + ' q12.5 0 12.5 ' + (18 + tall) + ' q-12.5 4 -25 0z" fill="' + shirt + '"/>';
    }
    h += '<path d="M-12 ' + (by - 8) + ' q-8 6 -9 15" stroke="' + shirt + '" stroke-width="5.4" fill="none" stroke-linecap="round"/>';
    h += '<path d="M12 ' + (by - 8) + ' q8 6 9 15" stroke="' + shirt + '" stroke-width="5.4" fill="none" stroke-linecap="round"/>';
    h += '<circle cx="-21.6" cy="' + (by + 7) + '" r="3.2" fill="' + skin + '"/><circle cx="21.6" cy="' + (by + 7) + '" r="3.2" fill="' + skin + '"/>';
    h += '<rect x="-3" y="' + (hy + 12) + '" width="6" height="7" fill="' + skin + '"/>';
    h += '<circle cx="0" cy="' + hy + '" r="' + (o.big ? 14 : 13.4) + '" fill="' + skin + '"/>';
    if (style === 'bob') {
      h += '<path d="M-14 ' + (hy - 1) + ' q0 -15 14 -15 q14 0 14 15 l0 7 q-3 -9 -6 -6 q-4 4 -8 4 q-5 0 -8 -4 q-3 -3 -6 6z" fill="' + hair + '"/>';
    } else if (style === 'pigtail') {
      h += '<path d="M-14 ' + (hy - 2) + ' q1 -14 14 -14 q13 0 14 14 q-6 -7 -14 -7 q-8 0 -14 7z" fill="' + hair + '"/>';
      h += '<circle cx="-15" cy="' + (hy + 4) + '" r="5.4" fill="' + hair + '"/><circle cx="15" cy="' + (hy + 4) + '" r="5.4" fill="' + hair + '"/>';
      h += '<circle cx="-14" cy="' + (hy - 1) + '" r="1.8" fill="' + (o.tie || C.pink) + '"/><circle cx="14" cy="' + (hy - 1) + '" r="1.8" fill="' + (o.tie || C.pink) + '"/>';
    } else if (style === 'bun') {
      h += '<circle cx="0" cy="' + (hy - 15) + '" r="6" fill="' + hair + '"/>';
      h += '<path d="M-14 ' + (hy - 2) + ' q1 -14 14 -14 q13 0 14 14 q-6 -7 -14 -7 q-8 0 -14 7z" fill="' + hair + '"/>';
    } else if (style === 'long') {
      h += '<path d="M-14 ' + (hy - 2) + ' q1 -15 14 -15 q13 0 14 15 q-6 -7 -14 -7 q-8 0 -14 7z" fill="' + hair + '"/>';
      h += '<path d="M-14 ' + (hy - 3) + ' q-5 16 -3 28 q3 4 6.5 0 q-1.5 -13 1.5 -23z" fill="' + hair + '"/>';
      h += '<path d="M14 ' + (hy - 3) + ' q5 16 3 28 q-3 4 -6.5 0 q1.5 -13 -1.5 -23z" fill="' + hair + '"/>';
    } else {
      h += '<path d="M-13.6 ' + (hy - 3) + ' q2 -12 13.6 -12 q11.6 0 13.6 12 q-6 -6 -13.6 -6 q-7.6 0 -13.6 6z" fill="' + hair + '"/>';
    }
    h += eyes(-4.8, 4.8, hy + 1, face);
    h += mouth(0, hy + 8.5, face, '#A5543F', 0.62);
    h += blush(-8.6, 8.6, hy + 6);
    if (o.glasses) {
      h += '<g fill="none" stroke="#5A4A3A" stroke-width="1.2" opacity=".8"><circle cx="-4.8" cy="' + (hy + 1) + '" r="5"/><circle cx="4.8" cy="' + (hy + 1) + '" r="5"/><line x1="0.2" y1="' + (hy + 1) + '" x2="-0.2" y2="' + (hy + 1) + '"/></g>';
    }
    if (o.apron) {
      h += '<path d="M-9 ' + (by + 3) + ' q0 -14 9 -14 q9 0 9 14 q-9 3 -18 0z" fill="' + o.apron + '"/>';
    }
    return h;
  }

  ACT.kid = function (face, o) { return person(face, o || {}); };
  ACT.boy = function (face, o) { return person(face, Object.assign({ shirt: '#7FB2E5', hair: '#4A3428', style: 'short' }, o || {})); };
  ACT.girl = function (face, o) { return person(face, Object.assign({ shirt: '#F6A9B9', hair: '#4A3428', style: 'pigtail' }, o || {})); };
  ACT.mom = function (face, o) { return person(face, Object.assign({ shirt: '#E98BA8', hair: '#4A3428', style: 'long', dress: true, tall: 12 }, o || {})); };
  ACT.dad = function (face, o) { return person(face, Object.assign({ shirt: '#6FA8D6', hair: '#3A2A22', style: 'short', tall: 16, pants: '#4E6B8C' }, o || {})); };
  ACT.grandma = function (face, o) { return person(face, Object.assign({ shirt: '#C9A7D8', hair: '#B9B4AE', style: 'bun', tall: 4, glasses: true, dress: true, apron: '#F4EAD6' }, o || {})); };
  ACT.grandpa = function (face, o) { return person(face, Object.assign({ shirt: '#A9B7C6', hair: '#C9C4BC', style: 'short', tall: 8, glasses: true, pants: '#6B6F78' }, o || {})); };
  ACT.teacher = function (face, o) { return person(face, Object.assign({ shirt: '#F1B36B', hair: '#4A3428', style: 'bun', tall: 10, glasses: true, dress: true }, o || {})); };

  /* ============================================================= 소품 */
  const PR = {};

  PR.tree = function (x, y, s, kind) { return tree(0, 0, 1, kind); };
  PR.pine = function () { return tree(0, 0, 1, 'pine'); };
  PR.appletree = function () { return tree(0, 0, 1, 'apple'); };
  PR.bush = function () {
    return shadow(15) +
      '<circle cx="-8" cy="-10" r="11" fill="' + C.green + '"/><circle cx="8" cy="-9" r="10" fill="' + C.greenD + '"/>' +
      '<circle cx="0" cy="-16" r="10" fill="' + C.greenL + '"/>' +
      '<circle cx="-5" cy="-12" r="1.8" fill="' + C.red + '"/><circle cx="6" cy="-14" r="1.6" fill="' + C.red + '"/>';
  };
  PR.flower = function () {
    return '<path d="M0 0 v-12" stroke="' + C.greenD + '" stroke-width="2"/>' +
      '<g><circle cx="0" cy="-16" r="4.4" fill="' + C.pink + '"/><circle cx="-5" cy="-13" r="3" fill="' + C.pink + '"/>' +
      '<circle cx="5" cy="-13" r="3" fill="' + C.pink + '"/><circle cx="0" cy="-19.5" r="3" fill="' + C.pink + '"/>' +
      '<circle cx="0" cy="-15" r="2" fill="' + C.yellow + '"/></g>' +
      '<path d="M0 -8 q6 -3 8 2" stroke="' + C.greenD + '" stroke-width="2" fill="none"/>';
  };
  PR.sunflower = function () {
    let petals = '';
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      petals += '<ellipse cx="' + (Math.cos(a) * 8).toFixed(1) + '" cy="' + (-20 + Math.sin(a) * 8).toFixed(1) + '" rx="4" ry="2.6" fill="' + C.yellow + '" transform="rotate(' + ((i * 36) | 0) + ' ' + (Math.cos(a) * 8).toFixed(1) + ' ' + (-20 + Math.sin(a) * 8).toFixed(1) + ')"/>';
    }
    return '<path d="M0 0 v-13" stroke="' + C.greenD + '" stroke-width="2.4"/>' +
      petals + '<circle cx="0" cy="-20" r="6" fill="' + C.brown + '"/>' + '<circle cx="0" cy="-21" r="3" fill="#8A5E39"/>';
  };
  PR.house = function () { return houseShape(0, 0, 1, {}); };
  PR.houseStraw = function () { return houseShape(0, 0, 1, { wall: '#F0DC9E', roof: '#D9A94E' }) +
    '<g stroke="#C9A45E" stroke-width="1.4" opacity=".5"><path d="M-38 -6 h10 M-30 -6 h10 M6 -6 h10 M14 -6 h10 M22 -6 h10 M-38 -20 h10 M-26 -20 h10 M22 -20 h10 M-38 -34 h10 M14 -34 h10 M24 -34 h10 M-38 -46 h10 M-26 -46 h10 M14 -46 h10 M24 -46 h10 M-38 -20 h0" /></g>'; };
  PR.houseStick = function () { return houseShape(0, 0, 1, { wall: '#D9B27C', roof: '#A9713F' }) +
    '<g stroke="#B1834F" stroke-width="1.6" opacity=".5"><path d="M-36 -8 h72 M-36 -22 h72 M-36 -36 h72" /><path d="M-24 -52 v52 M0 -52 v52 M24 -52 v52" /></g>'; };
  PR.houseBrick = function () { return houseShape(0, 0, 1, { wall: '#E5A08C', roof: '#B4573F' }) +
    '<g stroke="#C97F6B" stroke-width="1.2" opacity=".7"><path d="M-40 -14 h80 M-40 -26 h80 M-40 -38 h80" /><path d="M-20 -14 v12 M12 -14 v12 M-32 -26 v12 M0 -26 v12 M-20 -38 v12 M12 -38 v12" /></g>'; };
  PR.broom = function () {
    return '<g transform="rotate(14)"><rect x="-2" y="-40" width="4" height="30" rx="2" fill="' + C.woodD + '"/>' +
      '<path d="M-8 -12 h16 l-3 12 h-10z" fill="' + C.yellow + '"/>' +
      '<g stroke="' + C.yellowD + '" stroke-width="1.2"><path d="M-6 -10 v10 M-2 -10 v10 M2 -10 v10 M6 -10 v10"/></g></g>';
  };
  PR.fence = function () {
    let s = '';
    for (let i = 0; i < 4; i++) s += '<rect x="' + (-24 + i * 16) + '" y="-24" width="6" height="24" rx="2" fill="' + C.wood + '"/><path d="M' + (-24 + i * 16) + ' -24 l3 -5 3 5z" fill="' + C.wood + '"/>';
    return s + '<rect x="-26" y="-18" width="66" height="4" rx="2" fill="' + C.woodD + '"/><rect x="-26" y="-8" width="66" height="4" rx="2" fill="' + C.woodD + '"/>';
  };
  PR.ball = function () {
    return shadow(10) + '<circle cx="0" cy="-10" r="10" fill="' + C.red + '"/>' +
      '<path d="M-10 -10 q10 -6 20 0 q-10 4 -20 0z" fill="#FFF1E0"/>' +
      '<path d="M0 -20 q-3 10 0 20" stroke="#FFF1E0" stroke-width="2" fill="none"/>';
  };
  PR.cup = function () {
    return shadow(9) + '<path d="M-8 -20 h16 l-2 18 q-6 3 -12 0z" fill="' + C.blue + '"/>' +
      '<path d="M8 -16 q6 0 6 5 q0 5 -6 5" stroke="' + C.blueD + '" stroke-width="2.4" fill="none"/>' +
      '<ellipse cx="0" cy="-20" rx="8" ry="2.6" fill="#EAF4FC"/>' +
      '<path d="M-3 -26 q-2 -6 1 -9 M3 -26 q-2 -6 1 -9" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>';
  };
  PR.mug = function () {
    return shadow(9) + '<rect x="-8" y="-18" width="16" height="18" rx="3" fill="' + C.orange + '"/>' +
      '<path d="M8 -14 q6 0 6 5 q0 5 -6 5" stroke="' + C.orangeD + '" stroke-width="2.4" fill="none"/>' +
      '<ellipse cx="0" cy="-18" rx="8" ry="2.4" fill="#FFE0C2"/>';
  };
  PR.hat = function () {
    return '<ellipse cx="0" cy="-8" rx="17" ry="5" fill="' + C.red + '"/>' +
      '<path d="M-10 -8 q0 -14 10 -14 q10 0 10 14z" fill="' + C.red + '" />' +
      '<path d="M-10 -10 q10 4 20 0 l0 -3 q-10 4 -20 0z" fill="#C24A3A"/>' +
      '<circle cx="0" cy="-21" r="3" fill="' + C.yellow + '"/>';
  };
  PR.book = function () {
    return shadow(12) + '<path d="M-14 -4 l10 -3 v-14 l-10 3z" fill="#F1E2C8"/>' +
      '<path d="M-4 -7 l12 3 v-14 l-12 -3z" fill="' + C.cream + '"/>' +
      '<path d="M-10 -21 l-4 1 v14 l4 -1z" fill="' + C.red + '"/>' +
      '<path d="M-8 -17 h6 M-8 -14 h6" stroke="#C9B79A" stroke-width="1"/>';
  };
  PR.cake = function () {
    return shadow(13) + '<rect x="-15" y="-14" width="30" height="13" rx="3" fill="#F7DCC0"/>' +
      '<rect x="-15" y="-20" width="30" height="7" rx="3" fill="' + C.pink + '"/>' +
      '<path d="M-15 -14 q4 5 8 0 q4 5 7 0 q4 5 7 0 q4 5 8 0" fill="#FFF0DC"/>' +
      '<rect x="-1.4" y="-29" width="3" height="9" fill="' + C.blue + '"/>' +
      '<path d="M0 -34 q3 3 0 5 q-3 -2 0 -5z" fill="' + C.orange + '"/>' +
      '<g fill="' + C.red + '"><circle cx="-7" cy="-23" r="2"/><circle cx="0" cy="-22" r="1.7"/><circle cx="7" cy="-23" r="2"/></g>';
  };
  PR.apple = function () {
    return shadow(8) + '<path d="M0 -18 q-9 -3 -9 6 q0 10 9 12 q9 -2 9 -12 q0 -9 -9 -6z" fill="' + C.red + '"/>' +
      '<path d="M0 -18 q0 -5 3 -7" stroke="' + C.brownD + '" stroke-width="2" fill="none"/>' +
      '<path d="M3 -22 q6 -4 8 1 q-5 3 -8 -1z" fill="' + C.greenD + '"/>' +
      '<ellipse cx="-4" cy="-12" rx="2" ry="3" fill="#fff" opacity=".35"/>';
  };
  PR.star = function () {
    return '<path d="M0 -20 L6 -6 21 -6 9 3 13 18 0 9 -13 18 -9 3 -21 -6 -6 -6z" fill="' + C.yellow + '" stroke="' + C.yellowD + '" stroke-width="1"/>';
  };
  PR.moon = function () {
    return '<circle cx="0" cy="-16" r="13" fill="#FFF3C4"/><circle cx="5" cy="-19" r="11" fill="' + C.n1 + '" opacity=".0"/>' +
      '<path d="M4 -28 a14 14 0 1 0 0 26 a11 11 0 1 1 0 -26z" fill="#FFF3C4"/>';
  };
  PR.box = function () {
    return shadow(12) + '<rect x="-13" y="-18" width="26" height="18" rx="2" fill="' + C.brownL + '"/>' +
      '<path d="M-13 -18 l6 -5 h26 l-6 5z" fill="' + C.brown + '"/>' +
      '<path d="M13 -18 l6 -5 v18 l-6 5z" fill="' + C.brownD + '"/>' +
      '<path d="M-4 -18 h8 v18 h-8z" fill="#E9CFA8" opacity=".7"/>';
  };
  PR.bed = function () {
    return '<rect x="-34" y="-26" width="8" height="26" rx="3" fill="' + C.woodD + '"/>' +
      '<rect x="26" y="-18" width="8" height="18" rx="3" fill="' + C.woodD + '"/>' +
      '<rect x="-30" y="-18" width="60" height="9" rx="4" fill="' + C.wood + '"/>' +
      '<rect x="-30" y="-26" width="60" height="9" rx="4" fill="#F6E3C6"/>' +
      '<path d="M-2 -26 h32 q4 0 4 4 v6 h-40 v-6 q0 -4 4 -4z" fill="' + C.pink + '"/>' +
      '<ellipse cx="-20" cy="-22" rx="10" ry="5" fill="#FFFFFF"/>';
  };
  PR.chair = function () {
    return '<g><rect x="-10" y="-30" width="4" height="20" rx="2" fill="' + C.wood + '"/>' +
      '<rect x="-12" y="-32" width="18" height="5" rx="2" fill="' + C.wood + '"/>' +
      '<rect x="-14" y="-12" width="26" height="4" rx="2" fill="' + C.woodD + '"/>' +
      '<rect x="-12" y="-8" width="3" height="8" fill="' + C.woodD + '"/><rect x="8" y="-8" width="3" height="8" fill="' + C.woodD + '"/></g>';
  };
  PR.table = function () {
    return '<rect x="-32" y="-24" width="64" height="5" rx="2" fill="' + C.wood + '"/>' +
      '<rect x="-28" y="-19" width="4" height="19" fill="' + C.woodD + '"/>' +
      '<rect x="24" y="-19" width="4" height="19" fill="' + C.woodD + '"/>';
  };
  PR.basket = function () {
    return shadow(13) + '<path d="M-14 -12 l3 -8 h22 l3 8z" fill="#E2C08E"/>' +
      '<path d="M-14 -12 h28 l-3 12 h-22z" fill="' + C.brownL + '"/>' +
      '<g stroke="' + C.brown + '" stroke-width="1.2" opacity=".8"><path d="M-12 -9 h24 M-11 -5 h22 M-10 -1 h20"/></g>' +
      '<path d="M-9 -20 q9 -10 18 0" stroke="' + C.brown + '" stroke-width="2.4" fill="none"/>' +
      '<circle cx="-4" cy="-16" r="3.4" fill="' + C.red + '"/><circle cx="4" cy="-17" r="3" fill="' + C.orange + '"/>';
  };
  PR.kite = function () {
    return '<path d="M0 -34 L14 -18 L0 -2 L-14 -18z" fill="' + C.blue + '"/>' +
      '<path d="M0 -34 L0 -2 M-14 -18 L14 -18" stroke="#FFFFFF" stroke-width="1.6" opacity=".8"/>' +
      '<path d="M0 -2 q6 10 -4 16 q10 8 2 16" stroke="' + C.ink2 + '" stroke-width="1.4" fill="none"/>' +
      '<path d="M-2 14 l-6 -3 6 -3z" fill="' + C.red + '"/><path d="M0 26 l-6 -3 6 -3z" fill="' + C.red + '"/>';
  };
  PR.umbrella = function () {
    return '<path d="M0 -34 v12" stroke="' + C.brownD + '" stroke-width="2.6"/>' +
      '<circle cx="0" cy="-35" r="2.8" fill="' + C.yellow + '"/>' +
      '<path d="M-25 -21 Q0 -52 25 -21 q-6.2 5.4 -12.5 0 q-6.2 5.4 -12.5 0 q-6.2 5.4 -12.5 0 q-6.2 5.4 -12.5 0z" fill="' + C.red + '"/>' +
      '<path d="M-25 -21 Q0 -52 25 -21 q-6.2 -2 -12.5 0 q-6.2 -2 -12.5 0 q-6.2 -2 -12.5 0" fill="#F0796A" opacity=".5"/>' +
      '<g stroke="#C24A3A" stroke-width="1.2" opacity=".7"><path d="M0 -46 v25"/><path d="M-13 -42 L-13 -21"/><path d="M13 -42 L13 -21"/></g>' +
      '<path d="M0 -21 v21 q0 6 6 6 q5 0 5 -5" stroke="' + C.brownD + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  };
  PR.boat = function () {
    return '<path d="M-24 0 q24 12 48 0z" fill="' + C.brownD + '"/>' +
      '<path d="M0 -2 v-30" stroke="' + C.brownD + '" stroke-width="2.4"/>' +
      '<path d="M2 -30 l18 22 h-18z" fill="#FFF6E8"/>' +
      '<path d="M-2 -26 l-16 18 h16z" fill="#F6D9C4"/>';
  };
  PR.swing = function () {
    return '<g stroke="' + C.brownD + '" stroke-width="3.4" fill="none" stroke-linecap="round">' +
      '<path d="M-26 0 l10 -44 M18 0 l-10 -44"/><path d="M-18 -44 h24"/>' +
      '<path d="M-10 -40 v34 M8 -40 v34"/></g>' +
      '<rect x="-14" y="-8" width="26" height="5" rx="2" fill="' + C.wood + '"/>';
  };
  PR.pencil = function () {
    return '<g transform="rotate(-24)"><rect x="-2.6" y="-30" width="5.2" height="24" fill="' + C.yellow + '"/>' +
      '<path d="M-2.6 -6 h5.2 l-2.6 7z" fill="#F6D6B4"/><path d="M-1.2 -1.4 h2.4 l-1.2 2.8z" fill="#4A3A2C"/>' +
      '<rect x="-2.6" y="-30" width="5.2" height="3" fill="' + C.pink + '"/></g>';
  };
  PR.sprout = function () {
    return '<ellipse cx="0" cy="-2" rx="11" ry="3.6" fill="' + C.soilD + '"/>' +
      '<path d="M0 -2 v-13" stroke="' + C.greenD + '" stroke-width="2.4"/>' +
      '<path d="M0 -10 q-9 -2 -8 -9 q8 0 8 9z" fill="' + C.green + '"/>' +
      '<path d="M0 -13 q9 -3 9 -10 q-9 1 -9 10z" fill="' + C.greenL + '"/>';
  };
  PR.seed = function () {
    return '<ellipse cx="0" cy="-4" rx="5" ry="3.4" fill="#C99B62" transform="rotate(-18 0 -4)"/>' +
      '<ellipse cx="-1.6" cy="-5" rx="1.6" ry="1" fill="#E8C79A"/>';
  };
  PR.pot = function () {
    return '<path d="M-16 -18 h32 l-4 18 h-24z" fill="#C9CDD6"/>' +
      '<ellipse cx="0" cy="-18" rx="16" ry="4" fill="#DDE0E7"/>' +
      '<path d="M-9 -24 q-4 -8 2 -10 M2 -24 q-4 -10 2 -12" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M-24 -14 h8" stroke="#9BA0AC" stroke-width="3.4" stroke-linecap="round"/>';
  };
  PR.bread = function () {
    return shadow(11) + '<path d="M-14 -4 q0 -16 14 -16 q14 0 14 16z" fill="#E8B877"/>' +
      '<path d="M-10 -12 q4 -4 8 0 q4 -4 8 0" stroke="#C9924C" stroke-width="1.8" fill="none"/>';
  };
  PR.cookie = function () {
    return shadow(8) + '<circle cx="0" cy="-9" r="9" fill="#E7BB7E"/>' +
      '<g fill="#7A4A2A"><circle cx="-3" cy="-11" r="1.5"/><circle cx="3" cy="-7" r="1.4"/><circle cx="2" cy="-13" r="1.2"/></g>';
  };
  PR.milk = function () {
    return shadow(8) + '<path d="M-6 -20 h12 v14 q0 2 -2 2 h-8 q-2 0 -2 -2z" fill="#FFFFFF" stroke="#DCE4EE" stroke-width="1.4"/>' +
      '<rect x="-6" y="-20" width="12" height="4" fill="#E7EEF6"/>' +
      '<path d="M-6 -8 h12 v2 h-12z" fill="#DCE4EE"/>';
  };
  PR.bowl = function () {
    return shadow(10) + '<path d="M-14 -12 h28 q-2 12 -14 12 q-12 0 -14 -12z" fill="#F1E2C8"/>' +
      '<ellipse cx="0" cy="-12" rx="14" ry="4" fill="#FFF8EA"/>' +
      '<path d="M-9 -14 q4 -5 9 0 q5 -5 9 0z" fill="#FFFFFF"/>';
  };
  PR.carrot = function () {
    return '<path d="M-6 -2 l6 -18 6 18 q-6 4 -12 0z" fill="' + C.orange + '"/>' +
      '<path d="M0 -20 q-6 -6 -2 -10 q4 4 2 10 q6 -6 8 -2 q-4 4 -8 2z" fill="' + C.greenD + '"/>';
  };
  PR.coin = function () {
    return '<circle cx="0" cy="-8" r="8" fill="' + C.yellow + '" stroke="' + C.yellowD + '" stroke-width="1.6"/>' +
      '<path d="M0 -12 v8 M-3 -10 h6" stroke="' + C.yellowD + '" stroke-width="1.6"/>';
  };
  PR.gift = function () {
    return shadow(11) + '<rect x="-12" y="-16" width="24" height="16" rx="2" fill="' + C.pink + '"/>' +
      '<rect x="-12" y="-20" width="24" height="5" rx="2" fill="' + C.pinkD + '"/>' +
      '<rect x="-3" y="-20" width="6" height="20" fill="' + C.yellow + '"/>' +
      '<path d="M0 -20 q-9 -8 -2 -8 q4 0 2 8 q8 -8 8 -2 q-2 4 -8 2z" fill="' + C.yellow + '"/>';
  };
  PR.bag = function () {
    return shadow(11) + '<rect x="-11" y="-24" width="22" height="24" rx="6" fill="' + C.blue + '"/>' +
      '<rect x="-8" y="-10" width="16" height="8" rx="3" fill="' + C.blueD + '"/>' +
      '<path d="M-6 -24 q0 -8 6 -8 q6 0 6 8" stroke="' + C.blueD + '" stroke-width="2.6" fill="none"/>' +
      '<circle cx="0" cy="-14" r="2" fill="' + C.yellow + '"/>';
  };
  PR.blackboard = function () {
    return '<rect x="-38" y="-56" width="76" height="46" rx="3" fill="#3E4E5A" stroke="#C69A63" stroke-width="5"/>' +
      '<g stroke="#FFF8EA" stroke-width="2.6" stroke-linecap="round" opacity=".85"><path d="M-26 -42 h20"/><path d="M-26 -33 h34"/><path d="M-26 -24 h14"/></g>';
  };
  PR.rug = function () {
    return '<ellipse cx="0" cy="-6" rx="52" ry="14" fill="' + C.pink + '" opacity=".55"/>' +
      '<ellipse cx="0" cy="-6" rx="40" ry="10" fill="#FFF3E2" opacity=".6"/>';
  };
  PR.pond = function () {
    return '<ellipse cx="0" cy="-4" rx="48" ry="14" fill="' + C.sea + '"/>' +
      '<ellipse cx="0" cy="-6" rx="34" ry="8" fill="#B8E8F3" opacity=".7"/>' +
      '<g stroke="#fff" stroke-width="1.4" opacity=".7"><path d="M-20 -8 q6 -3 12 0"/><path d="M8 -2 q6 -3 12 0"/></g>' +
      '<ellipse cx="-30" cy="-8" rx="6" ry="3" fill="' + C.greenD + '"/>';
  };
  PR.rock = function () {
    return '<path d="M-14 0 q-4 -10 4 -13 q6 -3 11 1 q6 4 4 12z" fill="#B9BEC8"/><path d="M-6 -12 q4 -4 8 -1" stroke="#D8DCE4" stroke-width="2" fill="none"/>';
  };
  PR.mushroom = function () {
    return '<rect x="-3" y="-12" width="6" height="12" rx="2" fill="#F4E6D0"/>' +
      '<path d="M-12 -12 q12 -14 24 0z" fill="' + C.red + '"/>' +
      '<g fill="#FFF6EA"><circle cx="-5" cy="-15" r="2"/><circle cx="4" cy="-17" r="1.6"/><circle cx="0" cy="-12" r="1.4"/></g>';
  };
  PR.turnip = function () {
    return '<path d="M-12 -4 q0 -16 12 -16 q12 0 12 16 q-12 8 -24 0z" fill="#F3E3EC"/>' +
      '<path d="M0 -20 q-8 -10 -3 -14 q5 5 3 14 q8 -10 11 -5 q-4 6 -11 5z" fill="' + C.greenD + '"/>' +
      '<path d="M-6 -2 q6 4 12 0" stroke="#D9C3D2" stroke-width="1.4" fill="none"/>';
  };
  PR.rainbow = function () {
    return '<g fill="none" stroke-width="5" opacity=".65">' +
      '<path d="M-50 0 a50 50 0 0 1 100 0" stroke="#F49A9A"/>' +
      '<path d="M-42 0 a42 42 0 0 1 84 0" stroke="#F8C98A"/>' +
      '<path d="M-34 0 a34 34 0 0 1 68 0" stroke="#A9D6A0"/>' +
      '<path d="M-26 0 a26 26 0 0 1 52 0" stroke="#9FC4E8"/></g>';
  };
  PR.snowman = function () {
    return shadow(15) + '<circle cx="0" cy="-12" r="12" fill="#FFFFFF"/><circle cx="0" cy="-30" r="9" fill="#FFFFFF"/>' +
      '<circle cx="0" cy="-44" r="7" fill="#FFFFFF"/>' +
      '<path d="M-8 -48 h16 l-2 -6 h-12z" fill="' + C.red + '"/>' +
      '<circle cx="-2.6" cy="-45" r="1" fill="#4A3A2C"/><circle cx="2.6" cy="-45" r="1" fill="#4A3A2C"/>' +
      '<path d="M0 -43 l5 2 -5 2z" fill="' + C.orange + '"/>' +
      '<path d="M-9 -32 q9 -5 18 0" stroke="' + C.greenD + '" stroke-width="2" fill="none"/>' +
      '<g fill="#4A3A2C"><circle cx="0" cy="-20" r="1.3"/><circle cx="0" cy="-26" r="1.3"/></g>';
  };
  PR.bus = function () {
    return '<rect x="-52" y="-40" width="104" height="30" rx="7" fill="' + C.yellow + '"/>' +
      '<rect x="-48" y="-36" width="96" height="14" rx="4" fill="#BFE4F5"/>' +
      '<g fill="' + C.yellowD + '"><rect x="-46" y="-8" width="92" height="4"/></g>' +
      '<circle cx="-32" cy="-6" r="7" fill="#4A3A2C"/><circle cx="32" cy="-6" r="7" fill="#4A3A2C"/>' +
      '<circle cx="-32" cy="-6" r="3" fill="#B9BEC8"/><circle cx="32" cy="-6" r="3" fill="#B9BEC8"/>' +
      '<rect x="34" y="-26" width="14" height="10" rx="2" fill="#BFE4F5"/>';
  };
  PR.puddle = function () {
    return '<ellipse cx="0" cy="-4" rx="22" ry="6" fill="#A9CFE0" opacity=".9"/><ellipse cx="-4" cy="-5" rx="10" ry="2.6" fill="#CFEAF4"/>';
  };
  PR.balloon = function () {
    return '<path d="M0 -30 q0 -2 0 0" />' +
      '<ellipse cx="0" cy="-30" rx="9" ry="11" fill="' + C.pink + '"/>' +
      '<path d="M0 -19 l2 3 -4 0z" fill="' + C.pinkD + '"/>' +
      '<path d="M0 -16 q4 10 -2 18" stroke="' + C.ink2 + '" stroke-width="1.2" fill="none"/>' +
      '<ellipse cx="-3" cy="-34" rx="2.4" ry="3.4" fill="#fff" opacity=".5"/>';
  };
  PR.swingSet = PR.swing;
  PR.desk = function () {
    return '<rect x="-26" y="-22" width="52" height="4" rx="2" fill="' + C.wood + '"/>' +
      '<rect x="-22" y="-18" width="3.4" height="18" fill="' + C.woodD + '"/><rect x="18" y="-18" width="3.4" height="18" fill="' + C.woodD + '"/>';
  };
  PR.egg = function () {
    return '<path d="M0 -22 q-8 0 -8 12 q0 10 8 10 q8 0 8 -10 q0 -12 -8 -12z" fill="#FFF8EA" stroke="#EBDCC4" stroke-width="1.2"/>' +
      '<g fill="#E9CDB0"><circle cx="-3" cy="-10" r="1.2"/><circle cx="3" cy="-6" r="1"/><circle cx="-1" cy="-2" r="0.9"/></g>';
  };
  PR.ladder = function () {
    return '<g stroke="' + C.woodD + '" stroke-width="2.6" stroke-linecap="round">' +
      '<path d="M-12 0 L-6 -52 M12 0 L6 -52"/>' +
      '<path d="M-10 -10 h20 M-9 -20 h18 M-8 -30 h16 M-7 -40 h14"/></g>';
  };
  PR.sign = function () {
    return '<rect x="-2" y="-26" width="4" height="26" fill="' + C.woodD + '"/>' +
      '<rect x="-20" y="-38" width="40" height="14" rx="3" fill="' + C.wood + '"/>' +
      '<path d="M-12 -31 h24 M-12 -27 h16" stroke="#FFF8EA" stroke-width="2" stroke-linecap="round"/>';
  };

  /* ============================================================= 조립 */
  function place(kind, item) {
    const fn = ACT[kind] || PR[kind];
    if (!fn) return '';
    return fn.apply(null, item);
  }

  function scene(spec, opt) {
    spec = spec || {};
    const cover = !!(opt && opt.cover);
    const uid = 's' + (++SEQ);
    const bg = BG[spec.bg] ? spec.bg : 'meadow';
    let out = '<svg class="scene-svg' + (cover ? ' cover-svg' : '') + '" viewBox="' + (cover ? '66 34 190 140' : '0 0 320 200') + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="' + (cover ? 'xMidYMid slice' : 'xMidYMid meet') + '"' +
      (spec.alt ? ' role="img" aria-label="' + String(spec.alt).replace(/"/g, '') + '"' : ' aria-hidden="true"') + '>';
    /* 표지 크롭: 장면 밖으로 나가도 잘리지 않도록 배경을 크게 깔아 둔다 */
    out += cover ? '<rect x="0" y="0" width="320" height="200" fill="#EDF9FF"/>' : '';
    out += BG[bg](uid, spec.sky || '');
    out += BG[bg](uid, spec.sky || '');
    const props = spec.p || [];
    props.filter(p => !p[4]).forEach(p => {
      const fn = PR[p[0]];
      if (fn) out += '<g transform="' + g(p[1] || 0, p[2] == null ? GY : p[2], p[3] || 1) + '">' + fn(p[5]) + '</g>';
    });
    (spec.a || []).forEach(a => {
      const fn = ACT[a[0]];
      if (!fn) return;
      out += '<g transform="' + g(a[1] || 0, a[2] == null ? GY : a[2], a[3] || 1) + '">' + fn(a[4] || 'happy', a[5] || {}) + '</g>';
    });
    props.filter(p => p[4]).forEach(p => {
      const fn = PR[p[0]];
      if (fn) out += '<g transform="' + g(p[1] || 0, p[2] == null ? GY : p[2], p[3] || 1) + '">' + fn(p[5]) + '</g>';
    });
    out += '</svg>';
    return out;
  }

  /* 낱말 그림책(단원 자동 책)용 — 이모지/낱말에서 장면을 추정 */
  const WORD_SCENE = {
    '🐱': ['cat', 'meadow'], '🐶': ['dog', 'meadow'], '🐷': ['pig', 'garden'], '🐰': ['rabbit', 'meadow'],
    '🦁': ['cat', 'meadow'], '🐯': ['cat', 'forest'], '🐻': ['bear', 'forest'], '🦊': ['fox', 'forest'],
    '🐔': ['hen', 'garden'], '🐓': ['hen', 'garden'], '🦆': ['duck', 'sea'], '🐸': ['frog', 'pond'],
    '🐮': ['cow', 'garden'], '🐄': ['cow', 'garden'], '🐘': ['bear', 'forest'], '🐋': ['whale', 'sea'],
    '🐟': ['fish', 'sea'], '🐛': ['bug', 'garden'], '🐜': ['bug', 'garden'], '🐝': ['bug', 'garden'],
    '🦉': ['owl', 'night'], '🐭': ['mouse', 'room'], '🦓': ['cow', 'meadow'], '🐐': ['cow', 'meadow'],
    '🐑': ['cow', 'meadow'], '🐴': ['cow', 'meadow'], '🦢': ['duck', 'sea'], '🐧': ['duck', 'snow'],
    '🍎': ['apple', 'meadow'], '🍌': ['apple', 'kitchen'], '🍰': ['cake', 'kitchen'], '🥛': ['milk', 'kitchen'],
    '🍞': ['bread', 'kitchen'], '🍪': ['cookie', 'kitchen'], '🍚': ['bowl', 'kitchen'], '🍜': ['bowl', 'kitchen'],
    '🍙': ['bowl', 'kitchen'], '🍣': ['bowl', 'kitchen'], '🥕': ['carrot', 'garden'], '🍊': ['apple', 'meadow'],
    '🍋': ['apple', 'meadow'], '🥭': ['apple', 'meadow'], '🥜': ['seed', 'garden'], '🧀': ['bread', 'kitchen'],
    '🌸': ['flower', 'garden'], '🌳': ['tree', 'meadow'], '🌲': ['pine', 'forest'], '🍃': ['flower', 'garden'],
    '🌱': ['sprout', 'garden'], '🌹': ['flower', 'garden'], '🌻': ['sunflower', 'garden'],
    '☀️': ['star', 'meadow'], '🌙': ['moon', 'night'], '⭐': ['star', 'night'], '☁️': ['star', 'meadow'],
    '🌧️': ['umbrella', 'rain'], '☂️': ['umbrella', 'rain'], '❄️': ['snowman', 'snow'], '🌈': ['rainbow', 'meadow'],
    '🏠': ['house', 'house'], '🏫': ['house', 'house'], '🚗': ['bus', 'house'], '🚌': ['bus', 'house'],
    '🚐': ['bus', 'house'], '🚲': ['ball', 'park'], '✈️': ['balloon', 'meadow'], '🚢': ['boat', 'sea'],
    '⛵': ['boat', 'sea'], '🛏️': ['bed', 'room'], '🪑': ['chair', 'room'], '📚': ['book', 'room'],
    '📖': ['book', 'room'], '📦': ['box', 'room'], '🧢': ['hat', 'meadow'], '👟': ['bag', 'room'],
    '🎒': ['bag', 'room'], '🧸': ['bear', 'room'], '🤖': ['box', 'room'], '⚽': ['ball', 'park'],
    '🪁': ['kite', 'park'], '🎁': ['gift', 'room'], '🧦': ['bag', 'room'], '🍯': ['cookie', 'kitchen'],
    '🧃': ['mug', 'kitchen'], '🥤': ['cup', 'kitchen'], '🍲': ['pot', 'kitchen'], '🪣': ['basket', 'garden'],
    '🗺️': ['sign', 'park'], '🔑': ['coin', 'room'], '👑': ['star', 'stage'], '💍': ['coin', 'room'],
    '🪀': ['ball', 'park'], '🪄': ['star', 'stage'], '🎈': ['balloon', 'park'], '🌍': ['star', 'meadow'],
    '🏞️': ['tree', 'park'], '⛰️': ['pine', 'meadow'], '🌊': ['boat', 'sea'], '🏊': ['fish', 'sea'],
    '💧': ['cup', 'kitchen'], '🔥': ['pot', 'kitchen'], '🍽️': ['bowl', 'kitchen'], '🥬': ['carrot', 'garden'],
    '🍖': ['bread', 'kitchen'], '🧵': ['bag', 'room'], '📄': ['book', 'room'], '📷': ['box', 'room'],
    '🛒': ['basket', 'house'], '🚜': ['bus', 'garden'], '🛁': ['cup', 'room'], '🧹': ['broom', 'room'],
    '🪥': ['cup', 'room'], '🌡️': ['sign', 'room'], '⏰': ['book', 'room'], '📅': ['book', 'room'],
    '🎨': ['book', 'classroom'], '🎵': ['owl', 'stage'], '🎤': ['kid', 'classroom'], '🎮': ['box', 'room'],
    '🏆': ['star', 'stage'], '🏅': ['star', 'stage'], '💪': ['kid', 'park'], '🙏': ['kid', 'room'],
    '🙋': ['girl', 'classroom'], '👦': ['boy', 'meadow'], '👧': ['girl', 'meadow'], '👨': ['dad', 'house'],
    '👩': ['mom', 'house'], '👨‍👩‍👧‍👦': ['mom', 'house'], '🧑': ['kid', 'park'], '👶': ['kid', 'room'],
    '🐾': ['dog', 'meadow'], '🦴': ['dog', 'meadow'], '🐑': ['cow', 'meadow']
  };

  function forWord(opts) {
    const o = opts || {};
    const em = o.em || '';
    const hit = WORD_SCENE[em];
    const kidFace = ['happy', 'joy', 'wink'][(o.i || 0) % 3];
    if (hit) {
      const kind = hit[0], bg = hit[1];
      const isAnimal = !!ACT[kind];
      const props = [];
      let actors = [];
      if (isAnimal) {
        actors = [[kind, o.i % 2 ? 118 : 196, GY + (o.i % 3) * 4, 1.05, kidFace]];
        if (bg === 'meadow') props.push(['tree', 44, GY, 1.1], ['bush', 268, GY + 2, 1], ['flower', 88, GY + 6, 1]);
        if (bg === 'garden') props.push(['fence', 40, GY, 1], ['sprout', 260, GY, 1], ['sunflower', 300, GY, 0.9]);
        if (bg === 'sea') props.push(['boat', 60, 120, 0.9]);
        if (bg === 'night') props.push(['tree', 48, GY, 1]);
        if (bg === 'snow') props.push(['pine', 58, GY, 0.85]);
      } else {
        actors = [['girl', 210, GY, 1, 'joy']];
        props.push([kind, 108, GY - 2, 1.15]);
        if (bg === 'kitchen') props.push(['table', 108, GY - 2, 1, false]);
        if (bg === 'room') props.push(['rug', 150, GY, 1], ['chair', 60, GY, 1]);
        if (bg === 'meadow') props.push(['tree', 46, GY, 1]);
      }
      return { bg: bg, a: actors, p: props, alt: o.ko || '' };
    }
    return {
      bg: (o.i || 0) % 2 ? 'room' : 'meadow',
      a: [['girl', 218, GY, 1, kidFace]],
      p: [['book', 108, GY, 1.2], ['flower', 62, GY + 4, 1]],
      alt: o.ko || ''
    };
  }

  function cover(spec) {
    return scene(spec, { cover: true });
  }

  return { scene: scene, forWord: forWord, cover: cover, C: C, GY: GY, props: Object.keys(PR), actors: Object.keys(ACT) };
})();
