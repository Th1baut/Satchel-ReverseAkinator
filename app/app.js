import { LATER, QUIZ, SAC, accord, apparence, carte, paquets, propositions, classesProposees, etapes, ouverte, precedente, racesProposees, repondre, taille } from './moteur.js';

// Illustrations : uniquement les classes, races et traits de visage de l'éventail et des questions d'aiguillage.
const C = { // classe : couleur, emblème (viewBox 100)
 'Barbare':['#e4572e','<rect x="46" y="8" width="9" height="84" rx="4"/><path d="M50 18H46C10 8 10 68 46 58H50ZM50 18H55c36-10 36 50 0 40H50Z"/><path d="M28 25c-7 8-7 18 0 26M73 25c7 8 7 18 0 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 70l7 3M47 79l7 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'],
 'Barde':['#f08cc0','<path d="M24 10C2 40 6 82 50 82S98 40 76 10" fill="none" stroke="#141415" stroke-width="10" stroke-linecap="round"/><path d="M22 26h56" stroke="#141415" stroke-width="9" stroke-linecap="round"/><path d="M35 26v53M45 26v56M55 26v56M65 26v53" stroke="#141415" stroke-width="3.5"/><circle cx="24" cy="10" r="10"/><circle cx="76" cy="10" r="10"/><circle cx="24" cy="10" r="3.5" fill="#fff"/><circle cx="76" cy="10" r="3.5" fill="#fff"/><rect x="30" y="80" width="40" height="14" rx="7"/><path d="M42 87h16" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'],
 'Clerc':['#f2c14e','<circle cx="50" cy="50" r="25"/><circle cx="50" cy="50" r="15" fill="none" stroke="#fff" stroke-width="4"/><path d="M50 4v12M50 84v12M4 50h12M84 50h12M17 17l9 9M74 74l9 9M83 17l-9 9M26 74l-9 9" stroke="#141415" stroke-width="9" stroke-linecap="round"/><path d="m33 9 2 6M67 9l-2 6M91 33l-6 2M91 67l-6-2M67 91l-2-6M33 91l2-6M9 67l6-2M9 33l6 2" stroke="#141415" stroke-width="5.5" stroke-linecap="round"/>'],
 'Druide':['#7bb661','<path d="M50 46c14 0 34 20 34 34 0 16-18 14-34 8-16 6-34 8-34-8 0-14 20-34 34-34Z"/><ellipse cx="19" cy="37" rx="13" ry="17" transform="rotate(-28 19 37)"/><ellipse cx="50" cy="22" rx="13" ry="18"/><ellipse cx="81" cy="37" rx="13" ry="17" transform="rotate(28 81 37)"/>'],
 'Ensorceleur':['#ff7a6b','<path d="M50 4c6 24 34 34 34 62a34 30 0 0 1-68 0C16 46 30 36 32 20c10 8 12 16 12 24 8-12 10-26 6-40Z"/><path d="M52 46c3 13 18 19 18 33a20 18 0 0 1-40 0c0-10 7-16 9-25 6 5 7 10 7 15 5-7 7-15 6-23Z" fill="#fff"/><path d="M51 70c2 6 9 9 9 16a10 9 0 0 1-20 0c0-7 8-10 11-16Z"/>'],
 'Guerrier':['#a9b4c2','<path d="M50 2 62 18v48H38V18Z"/><path d="M50 19v36" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="62" width="68" height="13" rx="6"/><rect x="44" y="72" width="12" height="18"/><circle cx="50" cy="91" r="9"/><g fill="#fff"><circle cx="27" cy="68.5" r="3"/><circle cx="73" cy="68.5" r="3"/><circle cx="50" cy="91" r="3.5"/></g>'],
 'Magicien':['#6fa8f5','<path d="M52 4 80 76H20Z"/><rect x="4" y="74" width="92" height="16" rx="8"/><path d="M51 33l4.1 10.3 11.1.8-8.5 7.1 2.7 10.7L51 56l-9.4 5.9 2.7-10.7-8.5-7.1 11.1-.8Z" fill="#fff"/><path d="M27 70h48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="m17 12 3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM84 30l2.5 7.5L94 40l-7.500 2.500L84 50l-2.5-7.5L74 40l7.500-2.500Z"/>'],
 'Moine':['#4fc1b0','<rect x="18" y="14" width="16" height="40" rx="8"/><rect x="34" y="6" width="16" height="48" rx="8"/><rect x="50" y="8" width="16" height="46" rx="8"/><rect x="66" y="17" width="16" height="37" rx="8"/><path d="M18 38h64v14c0 12-6 18-14 22v20H32V74c-8-4-14-10-14-22Z"/><path d="M34 24v20M50 21v23M66 26v18M31 54h28a9 9 0 0 1 0 18H47M38 85h24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
 'Occultiste':['#b993e8','<path d="M4 50Q50-6 96 50 50 106 4 50Z"/><circle cx="50" cy="50" r="23" fill="#fff"/><ellipse cx="50" cy="50" rx="9" ry="21"/><circle cx="53" cy="39" r="4" fill="#fff"/><path d="M50 14V3M27 21l-6-9M73 21l6-9M50 86v11M27 79l-6 9M73 79l6 9" stroke="#141415" stroke-width="6" stroke-linecap="round"/>'],
 'Paladin':['#9ad7f0','<path d="M50 4 88 18v32c0 24-20 38-38 46-18-8-38-22-38-46V18Z"/><path d="M50 14l29 11v25c0 18-14 29-29 36-15-7-29-18-29-36V25Z" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 29v42M33 45h34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'],
 'Rôdeur':['#b8c94a','<path d="M26 6c58 18 58 70 0 88" fill="none" stroke="#141415" stroke-width="9" stroke-linecap="round"/><path d="M26 6v88M6 50h76" stroke="#141415" stroke-width="5"/><path d="m96 50-26-17v34Z"/><path d="m16 50-12-15h12l12 15-12 15H4ZM33 50 21 35h12l12 15-12 15H21Z"/><rect x="63" y="40" width="10" height="20" rx="4"/>'],
 'Roublard':['#e39a4c','<path d="M4 32q46-22 92 0 2 42-28 42-12 0-18-15-6 15-18 15C2 74 2 50 4 32Z"/><ellipse cx="28" cy="46" rx="13" ry="9" fill="#fff"/><ellipse cx="72" cy="46" rx="13" ry="9" fill="#fff"/><path d="M50 29v15" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'],
};
const R = { // race : peau, traits du visage, échelle x et y de la tête, échelle du corps
 'Aasimar':['#f4d9a6','halo colle'], 'Drakéide':['#5fae8b',''], 'Elfe':['#dbe8ea','point queue',.935,1], 'Gnome':['#f2a98c','lobe nose stache rideau',.86,.7,.65],
 'Goliath':['#b9c2cc','marks colle',1.1,1.1,1.1], 'Halfelin':['#eebd9b','mini curls',.75,.75,.65], 'Humain':['#d99a78','hair colle'], 'Nain':['#e8a48f','beard helm colle',.8,.8,.85],
 'Orc':['#8fae5b','point tusks'], 'Tieffelin':['#e0685f','horns point'], 'Kobold':['#d8894f|#c25b55|#86a35c|#6795b8','',.75,.75,.65], 'Centaure':['#c28a5e|#94623f|#e6b996|#aaa096','feuille carre hair',1.1,1.1,1.1],
 'Fée':['#d9b6f2|#f5b3cf|#a8dcc4|#a9cdf2','wings point',.5,.5,.5], 'Tabaxi':['#f0b24f|#d9d3c7|#9aa3b0|#cf7a43','cat snout museau'], 'Gobelin':['#a7c957|#e0a34e|#d98274|#7fb7a5','big nose',.86,.7,.65],
};
const F = { // variante féminine : coiffure et sa couleur, ou couleur de peau imposée
 'Gnome':'nattes #f0cf63', 'Aasimar':'peau #e9c88f', 'Elfe':'peau #c4cfe2', 'Fée':'cheval #f0cf63', 'Halfelin':'couettes #8f4a26', 'Nain':'tresses #c8552b',
 'Humain':'afro #241712 #9a6238', 'Orc':'crete #d7263d', 'Centaure':'viking #3d2519', 'Tieffelin':'long #7b4a8e',
 'Drakéide':'peau #6495bd', 'Kobold':'peau #e58fa0', 'Tabaxi':'peau #f1efe9', 'Gobelin':'peau #5f8a32',
};
// ailes de libellule en coordonnées de fig(), attachées dans le dos, sous la ligne des oreilles
const AILES = '<g fill="#9ad7f0" fill-opacity=".8" stroke="#5fa3bd" stroke-width="1.5">' + [1, -1].map(d => `<g transform="translate(100 0) scale(${d} 1) translate(-100 0)"><ellipse cx="54" cy="172" rx="47" ry="13" transform="rotate(22 100 172)"/><ellipse cx="64" cy="172" rx="37" ry="10" transform="rotate(-9 100 172)"/></g>`).join('') + '</g>';
function face(race, a = {f:false, v:0}, corps = false){
  let [skin, f, sx = 1, sy = 1] = R[race];
  skin = skin.split('|'); skin = skin[a.v % skin.length];
  if(a.f) f = f.replace(/beard|stache|hair/, '');
  const h = k => f.includes(k), p = [], [coiffe, poil, teint] = a.f && F[race] ? F[race].split(' ') : [];
  if(teint) skin = teint;
  if(coiffe === 'peau') skin = poil;
  if(h('halo')) p.push('<g fill="none"><ellipse cx="50" cy="10" rx="30" ry="7" stroke="#8a6508" stroke-width="8"/><ellipse cx="50" cy="10" rx="30" ry="7" stroke="#f2c14e" stroke-width="5"/></g>');
  if(race === 'Aasimar' && !a.f) p.push('<path d="M50 9C16 9 12 30 12 58V92q0 9 9 9h58q9 0 9-9V58C88 30 84 9 50 9Z" fill="#f4f4f0" stroke="#c9c9c2" stroke-width="1.5"/>');
  if(coiffe === 'long') p.push(`<path d="M50 5C16 5 12 30 12 58V90q0 9 9 9h58q9 0 9-9V58C88 30 84 5 50 5Z" fill="${poil}"/>`);
  if(coiffe === 'couettes') p.push(`<g fill="${poil}"><circle cx="12" cy="72" r="17"/><circle cx="88" cy="72" r="17"/></g><g fill="#f08cc0"><circle cx="20" cy="56" r="6"/><circle cx="80" cy="56" r="6"/></g>`);
  if(coiffe === 'nattes') p.push(`<path d="M24 38C-2 42 -6 76 8 100C16 84 12 66 32 56ZM76 38C102 42 106 76 92 100C84 84 88 66 68 56Z" fill="${poil}"/>`);
  if(coiffe === 'cheval') p.push(`<path d="M62 20C100 -4 110 50 92 96C84 66 88 40 66 36Z" fill="${poil}" stroke="#c9a238" stroke-width="2" stroke-linejoin="round"/>`);
  if(coiffe === 'afro') p.push(`<g stroke="${poil}" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 8"><path d="M27 32 16 95M22 30 7 86M32 34 26 98M73 32 84 95M78 30 93 86M68 34 74 98" fill="none"/></g><g stroke="${poil}" stroke-opacity=".85" stroke-width="5" stroke-linecap="round" fill="none"><path d="M27 32 16 95M22 30 7 86M32 34 26 98M73 32 84 95M78 30 93 86M68 34 74 98"/></g><path d="M18 46C12 -2 88 -2 82 46Z" fill="${poil}"/>`);
  if(race === 'Drakéide') p.push(['', ' transform="matrix(-1 0 0 1 100 0)"'].map(m => '<path' + m + ' d="M32 28C16 24 5 14 0 -1C13 9 25 10 40 17ZM28 50C15 50 5 44 -2 31C10 37 20 36 30 33Z" fill="#d8cfc0" stroke="#141415" stroke-opacity=".3" stroke-width="1.5" stroke-linejoin="round"/>').join(''));
  if(h('horns')) p.push('<path d="M30 30C14 20 14 6 22 0c0 12 10 16 20 20ZM70 30c16-10 16-24 8-30 0 12-10 16-20 20Z" fill="#8a8a90"/>');
  if(h('point')) p.push(`<path d="M26 46 2 26l24 34ZM74 46l24-20-24 34Z" fill="${skin}"/><path d="M22.4 45.1 9.2 34.1 22.4 52.8ZM77.6 45.1 90.8 34.1 77.6 52.8Z" fill="#141415" fill-opacity=".18"/>`);
  if(h('lobe')) p.push(`<path d="M27 46 13 35l14 21ZM73 46l14-11-14 21Z" fill="${skin}"/><path d="M24.9 45.9 17.2 39.8 24.9 51.4ZM75.1 45.9 82.8 39.8 75.1 51.4Z" fill="#141415" fill-opacity=".18"/>`);
  if(h('big')) p.push(`<path d="M28 42 0 30l28 32ZM72 42l28-12-28 32Z" fill="${skin}"/><path d="M23.8 43.2 8.4 36.6 23.8 54.2ZM76.2 43.2 91.6 36.6 76.2 54.2Z" fill="#141415" fill-opacity=".18"/>`);
  if(h('cat')) p.push(`<path d="m26 36 0-30 24 18ZM74 36V6L50 24Z" fill="${a.f && h('cat') ? '#232326' : skin}"/>`);
  const oreilles = (x, rx, ry) => p.push([x, 100 - x].map(cx => `<ellipse cx="${cx}" cy="51" rx="${rx}" ry="${ry}" fill="${skin}"/><ellipse cx="${cx}" cy="51" rx="${rx * .55}" ry="${ry * .6}" fill="#141415" fill-opacity=".14"/>`).join(''));
  if(h('feuille')) oreilles(18, 12, 15);
  if(h('mini')) oreilles(20, 10, 13);
  if(h('colle')) oreilles(22, 6, 10);
  p.push(h('carre') ? `<path d="M24 42a26 26 0 0 1 52 0V84q0 4-4 4H28q-4 0-4-4Z" fill="${skin}"/>`
    : `<rect x="24" y="16" width="52" height="72" rx="26" fill="${skin}"/>`);
  if(h('hair') && race === 'Humain') p.push('<path d="M19 47C12 -3 88 -3 81 47C60 31 40 31 19 47Z" fill="#4a3228"/>');
  else if(h('hair') || ['long', 'afro', 'cheval'].includes(coiffe)) p.push(`<path d="M24 42a26 26 0 0 1 52 0C60 30 40 30 24 42Z" fill="${poil || '#4a3228'}"/>`);
  if(a.f && h('cat')) p.push('<path d="M24 42a26 26 0 0 1 52 0C62 33 56 33 50 43 44 33 38 33 24 42Z" fill="#232326"/>');
  if(coiffe === 'crete') p.push(`<path d="M43 34 38 22 44 19 37 8 46 8 44 -4 52 3 58 -5 58 7 65 6 58 17 63 22 57 34Q50 39 43 34Z" fill="${poil}"/>`);
  if(coiffe === 'viking') p.push(`<g fill="${poil}" stroke="#141415" stroke-opacity=".4" stroke-width="1.5">${[12, 18, 24, 30, 36].map(y => [-1, 1].map(d => `<ellipse cx="${50 + d * 4.5}" cy="${y}" rx="8" ry="4.8" transform="rotate(${-d * 50} ${50 + d * 4.5} ${y})"/>`).join('')).join('')}</g>`);
  if(a.f && h('marks')) p.push('<g fill="#6f7b8a"><circle cx="31" cy="59" r="3.2"/><circle cx="37" cy="65" r="2.4"/><circle cx="30" cy="69" r="2"/><circle cx="69" cy="59" r="3.2"/><circle cx="63" cy="65" r="2.4"/><circle cx="70" cy="69" r="2"/></g>');
  if(h('curls')) p.push('<g fill="#6f3a1f"><circle cx="31" cy="25" r="13"/><circle cx="50" cy="17" r="14"/><circle cx="69" cy="25" r="13"/></g>');
  if(h('rideau')) p.push('<path d="M50 23C45 35 31 29 29 39C29 44 34 44 35 40C34 51 21 51 22 36C22 2 78 2 78 36C79 51 66 51 65 40C66 44 71 44 71 39C69 29 55 35 50 23Z" fill="' + (coiffe === 'nattes' ? poil : '#6f3a1f') + '"/>');
  if(h('queue')) p.push(`<g${a.f ? ' transform="matrix(-1 0 0 1 100 0)"' : ''}><path d="M22 46C16 2 84 2 78 46C70 30 58 30 50 24C42 30 30 30 22 46Z" fill="#f0cf63"/><path d="M75 32C96 46 95 82 76 91C60 99 38 99 24 90C10 80 16 67 27 72" fill="none" stroke="#f0cf63" stroke-width="13" stroke-linecap="round"/><path d="M81 44C90 60 89 81 72 90C57 97 40 97 27 88" fill="none" stroke="#c9a238" stroke-width="3" stroke-linecap="round"/></g>`);
  if(h('marks')) p.push('<path d="M38 18v18M50 16v14M62 18v18" stroke="#4c5663" stroke-width="5" stroke-linecap="round"/>');
  if(h('beard')) p.push('<path d="M22 56h56c0 28-12 44-28 44S22 84 22 56Z" fill="#c8552b"/>');
  if(h('helm')) p.push('<path d="M20 38a30 33 0 0 1 60 0Z" fill="#a9b4c2"/><path d="M46 6h8v32h-8Z" fill="#7d8896"/><rect x="16" y="31" width="68" height="10" rx="5" fill="#7d8896"/>');
  if(coiffe === 'tresses') p.push([22, 78].map(x => `<g fill="${poil}">${[48, 63, 78].map(y => `<ellipse cx="${x}" cy="${y}" rx="11" ry="10"/>`).join('')}<circle cx="${x}" cy="94" r="8"/></g><rect x="${x - 9}" y="84" width="18" height="6" rx="3" fill="#f2c14e"/>`).join(''));
  if(h('snout')) p.push('<ellipse cx="50" cy="70" rx="21" ry="15" fill="#fff" fill-opacity=".35"/>');
  const rx = 5.5 * Math.sqrt(sy / sx), ry = 5.5 * Math.sqrt(sx / sy); // yeux ronds malgré une tête écrasée
  p.push(`<ellipse cx="38" cy="48" rx="${rx}" ry="${ry}"/><ellipse cx="62" cy="48" rx="${rx}" ry="${ry}"/>`);
  if(a.f) p.push('<path d="m33.5 44.5-3-2.5M66.5 44.5l3-2.5" fill="none" stroke="#141415" stroke-width="2.2" stroke-linecap="round"/>');
  if(h('nose')) p.push('<path d="M50 48 61 68H39Z" fill="#141415" fill-opacity=".22"/>');
  if(h('museau')) p.push('<path d="M43 59h14l-7 8Z" fill="#e8749f" stroke="#e8749f" stroke-width="3" stroke-linejoin="round"/>');
  p.push(`<rect x="39" y="${h('beard') ? 70 : h('stache') ? 79 : 73}" width="22" height="5" rx="2.5"/>`);
  if(h('stache')) p.push('<path d="M50 66c10-4 18 0 24 12-10 1-18-1-24-6-6 5-14 7-24 6 6-12 14-16 24-12Z" fill="#6f3a1f"/>');
  if(race === 'Orc' && !a.f) p.push('<path d="M34 25 67 78" fill="none" stroke="#e8899b" stroke-width="3.5" stroke-linecap="round"/><path d="m38 36 7-4M46 49l7-4M53 60l7-4M60 71l7-4" fill="none" stroke="#e8899b" stroke-width="2.2" stroke-linecap="round"/><path d="M45.4 17.5l-0.2 1.8M49.9 17.8l0.5 1.8M54.1 17.4l0.7 1.8M57.7 17.8l0.3 1.8M35.2 21.1l-0.2 1.8M38.9 21.9l-0.7 1.8M43.2 21.1l-0.5 1.8M47.8 21.9l0.1 1.8M52.1 21.1l0.6 1.8M55.9 22.0l0.6 1.8M59.3 21.0l-0.0 1.8M62.9 22.0l-0.6 1.8M33.4 24.8l0.2 1.8M36.9 26.0l-0.5 1.8M41.0 24.8l-0.7 1.8M45.6 26.0l-0.3 1.8M50.0 24.8l0.4 1.8M54.0 26.0l0.7 1.8M57.5 24.8l0.4 1.8M61.0 26.0l-0.3 1.8M65.0 24.8l-0.7 1.8M69.5 26.0l-0.5 1.8M28.1 29.9l0.7 1.8M31.6 28.7l0.5 1.8M35.0 29.9l-0.1 1.8M38.9 28.7l-0.6 1.8M43.3 29.9l-0.6 1.8M47.9 28.7l0.0 1.8M52.1 29.9l0.6 1.8M55.7 28.7l0.6 1.8M59.1 29.9l0.1 1.8M62.9 28.8l-0.5 1.8M67.2 29.8l-0.7 1.8M25.9 57.1l0.2 1.8M29.3 56.1l0.7 1.8M32.9 57.1l0.5 1.8M65.5 57.0l-0.6 1.8M70.0 56.3l-0.7 1.8M74.0 56.9l-0.2 1.8M27.5 60.2l0.5 1.8M31.0 60.8l0.7 1.8M35.0 60.3l0.3 1.8M67.9 60.4l-0.7 1.8M72.1 60.5l-0.5 1.8M25.7 64.4l0.1 1.8M29.2 64.4l0.7 1.8M32.9 64.4l0.6 1.8M65.7 64.6l-0.5 1.8M70.1 64.1l-0.7 1.8M73.9 64.7l-0.2 1.8M27.3 68.0l0.4 1.8M30.9 68.6l0.7 1.8M35.0 68.0l0.3 1.8M44.1 67.9l-0.7 1.8M51.5 67.9l0.2 1.8M59.0 67.8l0.5 1.8M63.5 68.8l-0.1 1.8M68.0 67.8l-0.7 1.8M72.0 68.8l-0.6 1.8M29.0 72.7l0.6 1.8M32.9 71.7l0.6 1.8M37.4 72.8l0.0 1.8M65.9 71.6l-0.4 1.8M70.1 72.8l-0.7 1.8M30.9 75.5l0.7 1.8M35.2 76.7l0.4 1.8M63.7 75.5l-0.1 1.8M68.1 76.6l-0.6 1.8M37.6 79.5l0.1 1.8M42.0 80.5l-0.5 1.8M46.0 79.5l-0.7 1.8M49.5 80.4l-0.2 1.8M53.0 79.6l0.4 1.8M57.0 80.4l0.7 1.8M61.4 79.6l0.3 1.8M44.1 83.7l-0.7 1.8M47.7 84.1l-0.6 1.8M51.1 83.7l0.1 1.8M54.9 84.0l0.6 1.8M59.2 83.8l0.6 1.8" fill="none" stroke="#141415" stroke-opacity=".5" stroke-width="1.3" stroke-linecap="round"/>');
  if(h('tusks')) p.push('<path d="m38 77 5-16 5 16ZM52 77l5-16 5 16Z" fill="#fff"/>');
  if(race === 'Humain' && !a.f) p.push('<path d="M25 57C32 66 39 66 50 66S68 66 75 57V63a25 25 0 0 1-50 0Z" fill="#4a3228" fill-opacity=".22"/><rect x="39" y="73" width="22" height="5" rx="2.5"/>');
  if(race === 'Centaure' && !a.f) p.push('<g fill="none" stroke="#2f4f6f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m29 58 8 5-8 5 8 5M71 58l-8 5 8 5-8 5"/></g><path d="M37 82H63Q63 96 50 103 37 96 37 82Z" fill="#4a3228"/>');
  if(race === 'Kobold') p.push('<path d="M36 22 31 7 46 18ZM64 22 69 7 54 18Z" fill="#d8cfc0"/><path d="M31 32q3.5 4 7 0M36 39q3.5 4 7 0M62 28q3.5 4 7 0M68 60q3 3.5 6 0M25 56q3 3.5 6 0M46 29q3.5 4 7 0" fill="none" stroke="#141415" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/><g transform="translate(50 74) scale(.78) translate(-50 -74)"><path d="M35 55C40 50 60 50 65 55L73 79C79 103 21 103 27 79Z" fill="' + skin + '" stroke="#141415" stroke-opacity=".3" stroke-width="2.5" stroke-linejoin="round"/><path d="M27.5 80Q50 90 72.5 80C74 100 26 100 27.5 80Z" fill="#fff" fill-opacity=".4"/><path d="M38 56L34 75M62 56l4 19" fill="none" stroke="#141415" stroke-opacity=".15" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(0 1)"><ellipse cx="43" cy="63" rx="3" ry="4.5" transform="rotate(25 43 63)"/><ellipse cx="57" cy="63" rx="3" ry="4.5" transform="rotate(-25 57 63)"/></g><path d="M29 79Q50 89 71 79" fill="none" stroke="#141415" stroke-width="3.5" stroke-linecap="round"/><path d="m34 81 3.5 9 3.5-7.5ZM59 83l3.5 7.5 3.5-9Z" fill="#fff"/></g>');
  if(race === 'Aasimar') p.push(a.f
    ? '<path d="M17 52C12 2 88 2 83 52Q78 56 74 51V35H26V51Q22 56 17 52Z" fill="#f4f4f0" stroke="#c9c9c2" stroke-width="1.5" stroke-linejoin="round"/><path d="M38 20v14M50 17v17M62 20v14" stroke="#c9c9c2" stroke-width="1.5" stroke-linecap="round"/>'
    : '<path d="M22 50C14 2 86 2 78 50C72 30 58 30 50 20C42 30 28 30 22 50Z" fill="#f4f4f0" stroke="#c9c9c2" stroke-width="1.5" stroke-linejoin="round"/>');
  if(race === 'Drakéide') p.push('<path d="M28 34Q39 30 45 39M72 34Q61 30 55 39" fill="none" stroke="#141415" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><path d="M39 54C44 49 56 49 61 54C68 66 68 78 50 92C32 78 32 66 39 54Z" fill="' + skin + '" stroke="#141415" stroke-opacity=".35" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 72Q50 80 64 72C62 80 57 86 50 92C43 86 38 80 36 72Z" fill="#fff" fill-opacity=".35"/><ellipse cx="43.5" cy="63" rx="2.3" ry="4" transform="rotate(28 43.5 63)"/><ellipse cx="56.5" cy="63" rx="2.3" ry="4" transform="rotate(-28 56.5 63)"/>');
  if(race === 'Tieffelin' && !a.f) p.push('<path d="M24 46h4.5v16q9 10 11.5 22C27 83 21 75 20.5 64C20.5 57 24 54 24 46ZM76 46h-4.5v16q-9 10-11.5 22C73 83 79 75 79.5 64C79.5 57 76 54 76 46Z" fill="#141415"/><path d="M24 28h7v8q-3 7-3 17l-4-3ZM76 25h-7v11q3 7 3 17l4-3Z" fill="#141415" fill-opacity=".3"/><path d="M23 41C17 24 24 17 36 17C46 9 84 7 84 27C84 30 81 37 77 42C76 30 68 27 56 28C46 29 38 28 31 31C27 33 25 36 23 41Z" fill="#141415"/><path d="M33 30Q31 23 36 17" fill="none" stroke="' + skin + '" stroke-width="2.2" stroke-linecap="round"/><path d="M42 25C46 17 66 13 78 20M52 26C58 21 70 19 79 25M27 31C25 27 27 24 30 22" fill="none" stroke="#4a4a50" stroke-width="2" stroke-linecap="round"/>');
  if(race === 'Fée' && !a.f) p.push('<path d="M32 32 25 23 31 19 23 7 33 10 32 -5 39 5 45 -3 44 12 49 12 43 22 45 27Q39 33 32 32Z" fill="#2f6fe0" stroke="#1d4ea8" stroke-width="1.5" stroke-linejoin="round"/><path transform="matrix(-1 0 0 1 100 0)" d="M32 32 25 23 31 19 23 7 33 10 32 -5 39 5 45 -3 44 12 49 12 43 22 45 27Q39 33 32 32Z" fill="#2f6fe0" stroke="#1d4ea8" stroke-width="1.5" stroke-linejoin="round"/>');
  if(race === 'Tieffelin' && a.f) p.push('<path d="M74 45 99 24 74 61Z" fill="#f2c14e" stroke="#b8860b" stroke-width="2.5" stroke-linejoin="round"/><g fill="#b8860b"><circle cx="80" cy="47" r="2.3"/><circle cx="86" cy="39" r="2"/></g>');
  if(race === 'Humain' && a.f) p.push('<g fill="#f2c14e" stroke="#b8860b" stroke-width="1.8"><path d="M80 59v12" fill="none" stroke="#f2c14e" stroke-width="2.5"/><circle cx="80" cy="59" r="3"/><path d="M80 68q9 12 0 17-9-5 0-17Z"/></g>');
  if(race === 'Gobelin' && !a.f) p.push('<path d="M52 21q8 7 12 17M45 23q8 7 12 17M38 25q8 7 12 17" fill="none" stroke="#e59a98" stroke-width="3" stroke-linecap="round"/>');
  if(race === 'Gobelin' && a.f) p.push('<circle cx="86" cy="54" r="10" fill="none" stroke="#cfd5de" stroke-width="3.5"/>');
  return (h('wings') && !corps ? `<g transform="translate(50 84) scale(.56) translate(-100 -172)">${AILES}</g>` : '') + `<g transform="translate(50 88) scale(${sx} ${sy}) translate(-50 -88)">${p.join('')}</g>`;
}
const fig = (race, classe, a) => {
  const k = R[race][4] ?? 1; // le haut du corps est à 84 du bas : la tête descend d'autant
  return `<svg viewBox="0 0 200 200" fill="#141415" aria-hidden="true" overflow="visible">${R[race][1].includes('wings') ? `<g transform="translate(100 200) scale(${k * 2}) translate(-100 -200)">${AILES}</g>` : ''}<g transform="translate(100 200) scale(${k}) translate(-100 -200)"><path d="M26.4 200c0-60 27.2-84 73.6-84s73.6 24 73.6 84Z"/>
  <circle cx="100" cy="163" r="31" fill="${C[classe][0]}"/><g transform="translate(78 141) scale(.44)">${C[classe][1]}</g></g>
  <g transform="translate(40 ${6 + 84 * (1 - k)}) scale(1.2)">${face(race, a, true)}</g></svg>`;
};

const trois = o => Object.keys(o).map(k => [Math.random(), k]).sort().slice(0, 3).map(x => x[1]);
const eventail = trois(C);
document.querySelector('.fan').innerHTML = trois(R)
  .map((r, i) => `<div style="--c:${C[eventail[i]][0]};transform:rotate(${[-16, 15, 0][i]}deg)">${fig(r, eventail[i], {f:Math.random() < .5, v:Math.random() * 4 | 0})}</div>`).join('');
document.querySelector('link[rel=icon]').href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="17 21 66 69" fill="#141415">${face('Halfelin')}</svg>`);

const svg = (body, vb = '0 0 100 100') => `<svg viewBox="${vb}" fill="#141415" aria-hidden="true">${body}</svg>`;
const emb = c => svg(C[c][1]);
const look = r => apparence(s, Object.keys(R).indexOf(r));
const tete = (r, a = look(r)) => svg(face(r, a));

// Étapes qui remplissent la sacoche : nom, couleur, icône.
const NOM = {classe:'Classe',race:'Race',bs:'Backstory',hist:'Historique',trait:'Trait',defaut:'Défaut',but:'But',secret:'Secret',physique:'Physique',vetements:'Vêtements',equip:'Équipement'};
const COL = {classe:'#9ad7f0',race:'#f2a98c',bs:'#ff7a6b',hist:'#f2c14e',trait:'#7bb661',defaut:'#e4572e',but:'#6fa8f5',secret:'#b993e8',physique:'#4fc1b0',vetements:'#f08cc0',equip:'#a9b4c2'};
const ICO = {
 classe:'M12 3 20 6v6c0 5-4 8-8 9-4-1-8-4-8-9V6Z', race:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21a7 7 0 0 1 14 0',
 bs:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zv14', hist:'M4 21V10l8-7 8 7v11ZM10 21v-6h4v6',
 trait:'M12 3l2.5 6 6.5.5-5 4 1.5 6.5-5.5-3.5L6.5 20 8 13.500l-5-4L9.500 9Z', defaut:'M13 2 4 14h7l-1 8 9-12h-7Z',
 but:'M5 22V3h14l-3 5 3 5H5', secret:'M6 11h12v10H6ZM8 11V7a4 4 0 0 1 8 0v4',
 physique:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', vetements:'M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0Z',
 equip:'M14.500 17.500 3 6V3h3l11.500 11.500M13 19l6-6M16 16l5 5',
};
Object.assign(ICO, { // historiques, par id
 acolyte:'M9 10h6v11H9ZM12 10V8M12 8c-4-1-2-4 0-6 2 2 4 5 0 6ZM6 21h12',
 artisan:'M13 9 4 18l2 2 9-9M10 6l4-4 8 8-4 4Z',
 artiste:'M4 4h16v7c0 6-4 10-8 10S4 17 4 11ZM8 9h.01M16 9h.01M8 14c2 3 6 3 8 0',
 charlatan:'M10 2h4M10 2v6l-5 9c-1 2 0 4 2 4h10c2 0 3-2 2-4l-5-9V2M7.500 14h9',
 criminel:'M8 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM11.500 12.500 21 22M16 17l3-3M19 20l2-2',
 ermite:'M12 2 6 10h3l-5 7h16l-5-7h3ZM12 17v5',
 fermier:'M12 22V8M12 8c-3-1-3-4 0-6 3 2 3 5 0 6ZM12 14C7 14 5 11 5 8c4 0 7 2 7 6ZM12 14c5 0 7-3 7-6-4 0-7 2-7 6ZM12 20c-5 0-7-3-7-6 4 0 7 2 7 6ZM12 20c5 0 7-3 7-6-4 0-7 2-7 6Z',
 garde:'M5 21V3h3v3h2.500V3h3v3H16V3h3v18ZM10 21v-6a2 2 0 0 1 4 0v6',
 guide:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM16 8l-2.500 5.500L8 16l2.500-5.500Z',
 marchand:'M12 22a7 7 0 0 1-7-7c0-4 3-7 5-8h4c2 1 5 4 5 8a7 7 0 0 1-7 7ZM10 7 8 2h8l-2 5M12 11.500v6M10 14.500h4',
 marin:'M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 8v14M8 12h8M3 14a9 8 0 0 0 18 0',
 noble:'M3 7l4.500 4L12 4l4.500 7L21 7l-2 12H5ZM5 22h14',
 sage:'M9 18h6M10 22h4M9 15c-6-4-4-13 3-13s9 9 3 13Z',
 scribe:'M20 3C11 3 6 9 6 17c8 0 13-5 14-14ZM3 21 15 8',
 soldat:'M4 3h3l12 13-3 3L4 6ZM20 3h-3L5 16l3 3L20 6ZM15 20l5 2M9 20l-5 2',
 voyageur:'M6 21V10a6 6 0 0 1 12 0v11ZM9 4.500V3a3 3 0 0 1 6 0v1.500M9 21v-6h6v6M9 10h6',
});
const glyph = k => svg(`<circle cx="50" cy="50" r="48"/><g transform="translate(20 20) scale(2.5)" fill="none" stroke="#ededed" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[k]}"/></g>`);

const g = t => accord(t, s.genre);
let DATA, s = {}, cur = 'home', last = 'home', options = [], tout = false;
const classe = () => DATA.classes.find(c => c.id === s.classe);
const pack = p => [...p.objets, `${p.po} po`].join(', ');
const proposees = () => classesProposees(s, DATA.races, DATA.classes);
function indiceClasses(){
  if(s.door === 'B' && s.style === 'classique') return `Habituelles pour ta race : ${montre('race')}`;
  if(s.door === 'B' && s.style === 'exotique') return `Inattendues pour ta race : ${montre('race')}`;
  if(s.door === 'B' && s.faire !== 'aucune') return 'Celles qui font ça bien';
  return `Celles qui collent à « ${g(s.bs.titre)} »`;
}
// Étape narrative : 3 propositions, plus le choix actuel s'il n'en fait pas partie. mine : libellé du champ libre.
const narratif = (titre, mine) => ({titre, mine, kind:'list', plusTard:true, options:() => {
  const l = [0,1,2].map(i => carte(P, p + i)), v = s[cur];
  if(v !== undefined && v !== LATER && !l.includes(v)) l.push(v);
  return l.map(v => ({v, l:esc(v.own ?? g(v)), p:glyph(cur)}));
}});
const quiz = n => ({titre:QUIZ[n-1].titre, sous:`Question ${n} sur 3`, kind:'list',
  options:() => QUIZ[n-1].reponses.map(([l, p], i) => ({v:String(i), l:g(l), ...(C[p] ? {c:C[p][0], p:emb(p)} : {c:COL[p], p:glyph(p)})}))});

// Un écran par étape de l'arbre (l'ordre et les branches sont dans moteur.js).
// options() : {v: valeur enregistrée, l: libellé, c: couleur, p: illustration}.
const ECRANS = {
 genre:{titre:'Ton perso, c’est plutôt ?', kind:'list', options:() => [
   {v:'h', l:'Un homme', c:'#6fa8f5', p:tete('Humain', {f:false, v:0})},
   {v:'f', l:'Une femme', c:'#f08cc0', p:tete('Humain', {f:true, v:0})},
   {v:'p', l:'Peu importe', c:'#f2c14e', p:glyph('secret')},
 ]},
 door:{titre:'Tu pars de quoi ?', kind:'duo', options:() => [
   {v:'A', l:'Une classe', c:'#6fa8f5', p:emb('Magicien')},
   {v:'B', l:'Une race', c:'#7bb661', p:tete('Gobelin')},
   {v:'C', l:'Une histoire', c:'#f2c14e', p:glyph('bs')},
   {v:'D', l:'Aucune idée', c:'#f08cc0', p:svg('<circle cx="50" cy="50" r="48"/><path d="M34 38c0-22 34-22 32 0-1 12-16 12-16 27" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><circle cx="50" cy="81" r="7" fill="#fff"/>')},
 ]},
 a2:{titre:'Tu as une idée de race ?', kind:'list', options:() => [
   {v:'oui', l:'Oui', c:'#7bb661', p:tete('Tabaxi')},
   {v:'histoire', l:'Non, mais une idée d’histoire', c:'#f2c14e', p:glyph('bs')},
   {v:'sais', l:'Je sais pas', c:'#a9b4c2', p:glyph('secret')},
 ]},
 amb:{titre:() => s.door === 'C' ? 'Quel genre d’histoire ?' : 'Plutôt quoi ?', kind:'list', options:() => [
   {v:'bagarre', l:'Bagarre', c:'#e4572e', p:emb('Barbare')},
   {v:'magie', l:'Magie', c:'#b993e8', p:emb('Occultiste')},
   s.door === 'C' ? {v:'hasard', l:'Fais-moi des suggestions', c:'#f2c14e', p:glyph('trait')} : {v:'autre', l:'Autre', c:'#e39a4c', p:emb('Roublard')},
 ]},
 style:{titre:'Tu la joues comment ?', kind:'list', options:() => [
   {v:'classique', l:'Classique<small>Les classes qu’on attend</small>', c:'#a9b4c2', p:emb('Guerrier')},
   {v:'exotique', l:'Exotique<small>Les classes qu’on n’attend pas</small>', c:'#f08cc0', p:emb('Barde')},
   {v:'sais', l:'Je sais pas', c:'#f2c14e', p:glyph('secret')},
 ]},
 faire:{titre:'Tu veux faire quoi ?', kind:'list', options:() => [
   {v:'bagarre', l:'Cogner', c:'#e4572e', p:emb('Barbare')},
   {v:'magie', l:'Lancer des sorts', c:'#b993e8', p:emb('Occultiste')},
   {v:'autre', l:'Autre chose<small>Ruse, parole, nature</small>', c:'#7bb661', p:emb('Druide')},
   {v:'aucune', l:'Aucune idée', c:'#a9b4c2', p:glyph('secret')},
 ]},
 classe:{titre:'Quelle classe ?', kind:() => options.length < 6 ? 'illus few' : 'illus',
   sous:() => !tout && proposees() ? indiceClasses() : '',
   voirTout:() => !tout && proposees() && `Voir les ${DATA.classes.length}`,
   options:() => { const p = !tout && proposees();
     return DATA.classes.filter(c => !p || p.includes(c.id) || c.id === s.classe)
       .map(c => ({v:c.id, l:c.nom, c:C[c.nom][0], p:emb(c.nom), pre:p && p.length === 1 && !s.classe})); }},
 race:{titre:'Quelle race ?', kind:() => options.length < 6 ? 'illus few' : 'illus races',
   sous:() => !tout && racesProposees(s) ? `Celles qui collent à « ${g(s.bs.titre)} »` : '',
   voirTout:() => !tout && racesProposees(s) && `Voir les ${DATA.races.length}`,
   options:() => { const p = !tout && racesProposees(s);
     return DATA.races.filter(r => !p || p.includes(r.id) || r.id === s.race)
       .map(r => ({v:r.id, l:r.nom + (r.mj ? '<i class="badge">demande à ton MJ</i>' : ''), cls:r.mj ? 'race mj' : 'race',
         p:svg(face(r.nom, look(r.nom)), '-4 -6 108 110'), pre:p && p.length === 1 && !s.race})); }},
 q1:quiz(1), q2:quiz(2), q3:quiz(3),
 hist:{titre:'D’où tu sors ?', sous:'Ton historique officiel', kind:'list', plusTard:true,
   voirTout:() => !tout && `Voir les ${DATA.historiques.length}`,
   options:() => { const p = DATA.historiques.filter(h => h.classes.includes(s.classe)).slice(0, 3);
     return DATA.historiques.filter(h => tout || p.includes(h) || h.id === s.hist)
       .map(h => ({v:h.id, l:`${h.nom}<small>${g(h.description)}</small>`, p:glyph(h.id)})); }},
 trait:narratif('Un trait qui te ressemble', 'Écris le tien'),
 defaut:narratif('Ton plus beau défaut', 'Écris le tien'),
 but:narratif('Tu cours après quoi', 'Écris le tien'),
 secret:narratif('Personne ne doit savoir', 'Écris le tien'),
 physique:narratif('On remarque quoi en premier', 'Écris le tien'),
 vetements:narratif('Tu portes quoi', 'Écris les tiens'),
 equip:{titre:'Tu emportes quoi ?', kind:'list packs', auHasard:true,
   options:() => classe().packs.map(p => ({v:p.option, l:`Pack ${p.option}${p.objets.length ? `<small>${p.objets.join(' · ')}</small>` : ''}<b>${p.po} po</b>`}))},
};

const home = document.getElementById('app'), etape = document.getElementById('etape');
const esc = t => t.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn = (act, label, cls = '') => `<button class="btn ${cls}" data-do="${act}">${label}</button>`;

function montre(k){
  const v = s[k];
  if(v === undefined || v === LATER) return null;
  if(v.own !== undefined) return v.own;
  if(k === 'bs') return g(v.titre);
  const liste = {classe:DATA.classes, race:DATA.races, hist:DATA.historiques}[k];
  if(liste) return liste.find(e => e.id === v)?.nom ?? v;
  if(k === 'equip') return classe() ? `Pack ${v} : ${pack(classe().packs.find(p => p.option === v))}` : `Pack ${v}`;
  return g(v);
}
// Backstory : cartes à garder ou à jeter, par mains de taille(P). p = position dans le tirage, -1 = le choix actuel s'il n'en fait pas partie.
const NIVEAUX = ['Délire','Loufoque','Décalé','Aventure','Grave'];
const TYPES = [['petrin','Drôle de pétrin'],['mix','Un peu des deux'],['quete','Quête d’une vie']];
const CFG0 = {serieux:3, type:'quete'};
let cfg = {...CFG0}, P = [], p = 0, ecrire = false;
const virgule = n => String(n).replace('.', ',');
const nomType = v => TYPES.find(t => t[0] === v)[1];
const nomSerieux = v => Number.isInteger(v) ? NIVEAUX[v-1] : `Entre ${NIVEAUX[Math.floor(v)-1].toLowerCase()} et ${NIVEAUX[Math.ceil(v)-1].toLowerCase()}`;
function tirer(){
  P = paquets(DATA.backstories, s, cfg);
  p = 0;
  if(!s.bs || s.bs.own !== undefined) return;
  const n = P.length * Math.max(0, ...P.map(l => l.length));
  p = [...Array(n).keys()].find(i => carte(P, i) === s.bs) ?? -1;
}
const REGLETTES = 'M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6';
const icone = d => `<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const crayon = icone('M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4Z');
function formulaire(k, label, retour){
  const texte = s[k]?.own ?? '';
  return `<form class="write" style="--c:${COL[k]}"><label for="own">${label}</label>
      <textarea id="own" maxlength="500">${esc(texte)}</textarea>
      <button class="btn" ${texte.trim() ? '' : 'disabled'}>Valider</button>
      <button class="btn quiet" type="button" data-do="cards">${retour}</button></form>`;
}
function ecranBs(){
  const titre = '<h1 tabindex="-1">Quelle est ton histoire ?</h1>';
  if(ecrire) return titre + formulaire('bs', 'Écris la tienne', 'Revenir aux cartes');
  const reglages = btn('cfg', `Sérieux ${virgule(cfg.serieux)} · ${nomType(cfg.type)}${icone(REGLETTES)}`, 'chip');
  const ecris = btn('write', crayon + 'Écris la tienne');
  if(!P.length && p >= 0) return `${titre}${reglages}<p class="sub">Aucune histoire avec ces réglages</p><div class="row">${ecris}</div>`;
  const b = p < 0 ? s.bs : carte(P, p), nom = (liste, id) => liste.find(e => e.id === id).nom;
  const cl = nom(DATA.classes, s.classe || b.classes[0]), ra = nom(DATA.races, s.race || b.races[0]);
  return `${titre}${reglages}
    <div class="deck"><div class="under"></div><div class="under"></div>
      <div class="swipe${b === s.bs ? ' choisie' : ''}" style="--c:${C[cl][0]}" aria-live="polite">${fig(ra, cl, look(ra))}
        <b>${g(b.titre)}</b><p>${g(b.texte)}</p><div class="links">${b.classes.map(id => nom(DATA.classes, id)).join(', ')}</div>
        <span class="stamp yes">Je la prends</span><span class="stamp no">Pas celle-là</span>
      </div></div>
    <div class="count">${[p < 0 ? '' : `${p % taille(P) + 1} sur ${taille(P)}`, b === s.bs ? 'Ta backstory actuelle' : ''].filter(Boolean).join(' · ')}</div>
    <div class="pair">
      ${btn('no', icone('m12 19-7-7 7-7M19 12H5') + 'Pas celle-là')}
      ${btn('yes', 'Je la prends' + icone('m12 5 7 7-7 7M5 12h14'), 'primary')}
    </div>
    <div class="row">${ecris}${btn('more', '10 autres', 'quiet')}</div>`;
}
function decide(oui){
  const carteDom = etape.querySelector('.swipe');
  if(!carteDom || carteDom.dataset.busy) return;
  if(oui) return reponse(p < 0 ? s.bs : carte(P, p));
  carteDom.dataset.busy = 1;
  const suite = () => {
    if(P.length && p >= 0 && p % taille(P) === taille(P) - 1){
      const d = document.getElementById('fin');
      d.returnValue = '';
      d.onclose = () => { p += d.returnValue === 'new' ? 1 : 1 - taille(P); redessine('no'); };
      return d.showModal();
    }
    p = P.length ? p + 1 : -1; redessine('no');
  };
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return suite();
  carteDom.classList.add('back');
  carteDom.style.transform = 'translateX(-130%) rotate(-18deg)'; carteDom.style.opacity = 0;
  setTimeout(() => { if(carteDom.isConnected) suite(); }, 240);
}
// Le rendu remplace les boutons : on rend le focus à celui qui vient de servir.
function redessine(a){
  render();
  etape.querySelector(`[data-do=${a}]`)?.focus({preventScroll:true});
}

function ecranRecap(){
  const rows = SAC.filter(k => k !== 'classe' && k !== 'race').map(k => {
    const t = k === 'bs' && s.bs?.titre ? g(`${s.bs.titre}. ${s.bs.texte}`) : montre(k);
    return `<div class="f"><div><dt>${NOM[k]}</dt>${t ? `<dd>${esc(t)}</dd>` : '<dd class="blank"><span class="sr">À remplir plus tard</span></dd>'}</div>
      <button data-edit="${k}" aria-label="Modifier : ${NOM[k]}">${crayon}</button></div>`;
  }).join('');
  const cl = montre('classe'), ra = montre('race');
  return `<h1 tabindex="-1">Ta carte de perso</h1>
    <div class="sheet"><div class="hero" style="--c:${C[cl][0]}">${fig(ra, cl, look(ra))}<b>${cl}</b><span>${ra}, niveau 1</span><button class="name" data-do="nom">Nom<i>${esc(s.nom ?? '')}</i><span class="sr">${s.nom ? 'Changer' : 'Choisir'}</span>${crayon}</button></div>
      <dl class="fields">${rows}</dl></div>
    <div class="row acts">${btn('print', icone('M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6Z') + 'Imprimer', 'primary')}
      <button class="btn" data-edit="classe">Changer de classe</button><button class="btn" data-edit="race">Changer de race</button>
      ${btn('reset', 'Recommencer au début', 'danger')}</div>`;
}

// Noms proposés : la liste mélangée est parcourue par 3, sans répétition avant d'avoir bouclé.
const dNom = document.getElementById('nom');
let noms = [], iNom = 0;
function montreNoms(){
  dNom.querySelector('.noms').innerHTML = [0,1,2].map(k => esc(noms[(iNom + k) % noms.length]))
    .map(n => `<button class="btn" type="button" data-nom="${n}">${n}</button>`).join('');
}
function choisirNom(nom){
  s.nom = nom;
  dNom.close(); redessine('nom');
}
dNom.addEventListener('submit', e => {
  e.preventDefault();
  const texte = e.target.libre.value.trim();
  if(texte) choisirNom(texte); else e.target.libre.focus();
});

function ecran(k){
  if(k === 'bs') return ecranBs();
  if(k === 'recap') return ecranRecap();
  const e = ECRANS[k], val = x => typeof x === 'function' ? x() : x, plusTard = btn('later', 'Je verrai plus tard', 'quiet');
  if(e.mine && ecrire) return `<h1 tabindex="-1">${e.titre}</h1>${formulaire(k, e.mine, 'Revenir aux propositions')}<div class="row">${plusTard}</div>`;
  options = e.options();
  const titre = val(e.titre), sous = val(e.sous), voirTout = val(e.voirTout);
  return `<h1 tabindex="-1">${titre}</h1>${sous ? `<p class="sub">${sous}</p>` : ''}${e.mine ? btn('cfg', `Sérieux ${virgule(cfg.serieux)}${icone(REGLETTES)}`, 'chip') : ''}
    <div class="grid ${val(e.kind)}">${options.map((o, i) => `<button class="tile ${o.cls || ''}" style="--c:${o.c || COL[k]}" data-i="${i}" aria-pressed="${o.pre || s[k] === o.v}">${o.p || ''}<span>${o.l}</span></button>`).join('')}</div>
    ${voirTout ? `<div class="row">${btn('all', voirTout)}</div>` : ''}
    ${e.plusTard ? `<div class="row">${e.mine ? btn('write', crayon + e.mine) + btn('more', '3 autres', 'quiet') : ''}${plusTard}</div>` : ''}
    ${e.auHasard ? `<div class="row">${btn('random', 'Je sais pas, choisis pour moi')}</div>` : ''}`;
}

const slots = document.querySelector('.slots');
slots.innerHTML = SAC.map(k => `<button class="slot" style="--c:${COL[k]}" data-edit="${k}"><svg class="i" viewBox="0 0 24 24"><path d="${ICO[k]}"/></svg></button>`).join('');

function render(){
  if(cur !== 'home'){ const L = etapes(s), o = ouverte(s); if(!L.includes(cur) || L.indexOf(cur) > L.indexOf(o)) cur = o; }
  if(cur !== last){
    tout = false; ecrire = s[cur]?.own !== undefined;
    if(cur === 'bs') tirer();
    else if(ECRANS[cur]?.mine){ P = propositions(DATA.narratif, cur, s, DATA.classes, cfg.serieux); p = 0; }
  }
  etape.classList.toggle('fixe', cur === last);
  const accueil = cur === 'home';
  home.hidden = !accueil; etape.hidden = accueil;
  document.querySelector('header .nav').hidden = accueil;
  document.querySelector('.bag').hidden = accueil;
  etape.innerHTML = accueil ? '' : ecran(cur);
  if(cur !== last){
    scrollTo(0, 0);
    (accueil ? home : etape).querySelector('h1')?.focus({preventScroll:true});
    last = cur;
  }
  document.querySelector('.pouch .r').textContent = `${SAC.filter(k => s[k] !== undefined).length} sur ${SAC.length}`;
  [...slots.children].forEach(b => {
    const k = b.dataset.edit, v = s[k];
    b.className = 'slot' + (v === LATER ? ' later' : v !== undefined ? ' on' : '') + (k === cur ? ' cur' : '');
    b.disabled = v === undefined;
    b.title = v === undefined ? `${NOM[k]}, pas encore choisi` : `Modifier ${NOM[k]} : ${montre(k) || 'plus tard'}`;
    b.setAttribute('aria-label', b.title);
  });
}
function reponse(v){
  repondre(s, cur, v, DATA);
  cur = ouverte(s); render();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.nom) return choisirNom(b.dataset.nom);
  if(b.dataset.i) return reponse(options[b.dataset.i].v);
  if(b.dataset.edit){ cur = b.dataset.edit; return render(); }
  const a = b.dataset.do;
  if(a === 'start'){ s.graine ??= Math.floor(Math.random() * 8); cur = ouverte(s); render(); }
  else if(a === 'back'){
    if((cur === 'bs' || ECRANS[cur]?.mine) && ecrire && s[cur]?.own === undefined){ ecrire = false; return redessine('write'); }
    cur = precedente(s, cur); render();
  }
  else if(a === 'yes' || a === 'no') decide(a === 'yes');
  else if(a === 'more'){ p = cur !== 'bs' ? p + 3 : p < 0 ? 0 : p - p % taille(P) + taille(P); redessine('more'); }
  else if(a === 'write'){ ecrire = true; render(); etape.querySelector('textarea').focus(); }
  else if(a === 'cards'){ ecrire = false; redessine('write'); }
  else if(a === 'cfg'){
    rS.value = cfg.serieux; rT.value = TYPES.findIndex(t => t[0] === cfg.type);
    // le type ne sert qu'aux backstories
    rT.parentElement.hidden = cur !== 'bs';
    document.getElementById('cfg-t').textContent = cur === 'bs' ? 'Quel genre d’histoire ?' : 'Quel genre de propositions ?';
    dlg.querySelector('.btn').textContent = cur === 'bs' ? 'Voir les histoires' : 'Voir les propositions';
    montreCfg(); dlg.showModal();
  }
  else if(a === 'all'){ tout = true; render(); etape.querySelector('h1').focus({preventScroll:true}); }
  else if(a === 'later') reponse(LATER);
  else if(a === 'print') print();
  else if(a === 'nom'){
    const l = DATA.noms[s.race];
    noms = (s.genre === 'h' || s.genre === 'f' ? l[s.genre] : [...l.h, ...l.f]).map(n => [Math.random(), n]).sort().map(x => x[1]);
    iNom = 0; montreNoms();
    dNom.querySelector('input').value = s.nom ?? '';
    dNom.querySelector('[data-do=sans]').hidden = !s.nom;
    dNom.showModal();
  }
  else if(a === 'autres'){ iNom += 3; montreNoms(); }
  else if(a === 'sans') choisirNom(undefined);
  else if(a === 'fermer') dNom.close();
  else if(a === 'random'){ const p = classe().packs; reponse(p[Math.floor(Math.random() * p.length)].option); }
  else if(a === 'reset'){
    const d = document.getElementById('ask');
    d.returnValue = '';
    d.onclose = () => { if(d.returnValue === 'ok'){ s = {}; cfg = {...CFG0}; cur = 'home'; render(); } };
    d.showModal();
  }
});

const dlg = document.getElementById('cfg'), rS = document.getElementById('r-serieux'), rT = document.getElementById('r-type');
let cfgAvant;
function montreCfg(){
  cfgAvant ??= {...cfg};
  document.getElementById('o-serieux').textContent = `${virgule(cfg.serieux)} · ${nomSerieux(cfg.serieux)}`;
  document.getElementById('o-type').textContent = nomType(cfg.type);
}
dlg.addEventListener('input', () => { cfg = {serieux:+rS.value, type:TYPES[rT.value][0]}; montreCfg(); });
dlg.addEventListener('close', () => {
  if(cfg.serieux !== cfgAvant.serieux || cfg.type !== cfgAvant.type){ P = cur === 'bs' ? paquets(DATA.backstories, s, cfg) : propositions(DATA.narratif, cur, s, DATA.classes, cfg.serieux); p = 0; }
  cfgAvant = undefined;
  redessine('cfg');
});

etape.addEventListener('input', e => {
  if(e.target.id === 'own') e.target.form.querySelector('.btn').disabled = !e.target.value.trim();
});
etape.addEventListener('submit', e => {
  e.preventDefault();
  const texte = e.target.own.value.trim();
  if(texte) reponse(s[cur]?.own === texte ? s[cur] : {own:texte});
});
etape.addEventListener('pointerdown', e => {
  const el = e.target.closest('.swipe');
  if(!el || el.dataset.busy || e.button) return;
  const x0 = e.clientX, lim = Math.min(110, el.offsetWidth * .3), calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dx = 0;
  el.setPointerCapture(e.pointerId);
  el.classList.remove('back'); el.classList.add('drag');
  const [oui, non] = el.querySelectorAll('.stamp');
  const move = ev => {
    dx = ev.clientX - x0;
    el.style.transform = `translateX(${dx}px)` + (calme ? '' : ` rotate(${dx / 16}deg)`);
    oui.style.opacity = Math.max(0, Math.min(1, dx / lim));
    non.style.opacity = Math.max(0, Math.min(1, -dx / lim));
  };
  const end = ev => {
    el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', end); el.removeEventListener('pointercancel', end);
    el.classList.remove('drag');
    if(ev.type === 'pointerup' && Math.abs(dx) >= lim) return decide(dx > 0);
    el.classList.add('back'); el.style.transform = ''; oui.style.opacity = non.style.opacity = 0;
  };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
});
document.addEventListener('keydown', e => {
  if(cur !== 'bs' || ecrire || document.querySelector('dialog[open]') || e.target.closest?.('textarea,input') || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); decide(e.key === 'ArrowRight'); }
});

// Chemins relatifs : l'app est servie sous /charactergenerator/.
const json = async f => {
  const r = await fetch(`data/${f}.json`);
  if(!r.ok) throw new Error(`${f}.json : HTTP ${r.status}`);
  return r.json();
};
const parNiveau = d => Promise.all([1,2,3,4,5].map(n => json(`${d}/${n}`)));
Promise.all([json('classes'), json('races'), json('historiques'), json('noms'), parNiveau('backstories'), parNiveau('narratif')])
  .then(([classes, races, historiques, noms, backstories, narratif]) => {
    DATA = {classes, races, historiques, noms, backstories, narratif};
    document.querySelector('[data-do=start]').disabled = false;
  })
  .catch(e => { console.error(e); document.querySelector('.error').hidden = false; });
