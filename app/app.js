import { LATER, QUIZ, SAC, sac, accord, apparence, carte, paquets, propositions, scene, sousClasse, classesProposees, completer, decoder, encoder, depuisMinmaxor, etapes, ouverte, precedente, racesProposees, repondre, retoucher, surprendre, taille, tirage, verrouiller } from './moteur.js';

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
 'Aasimar':['#f4d9a6','halo colle'], 'Drakéide':['#5fae8b',''], 'Elfe':['#dbe8ea','queue',.935,1], 'Gnome':['#f2a98c','nose stache rideau',.86,.7,.65],
 'Goliath':['#b9c2cc','marks colle',1.1,1.1,1.1], 'Halfelin':['#eebd9b','mini curls',.75,.75,.65], 'Humain':['#d99a78','hair colle'], 'Nain':['#e8a48f','beard helm colle',.8,.8,.85],
 'Orc':['#8fae5b','tusks'], 'Tieffelin':['#e0685f','horns'], 'Kobold':['#d8894f|#c25b55|#86a35c|#6795b8','',.75,.75,.65], 'Centaure':['#c28a5e|#94623f|#e6b996|#aaa096','feuille carre hair',1.1,1.1,1.1],
 'Fée':['#d9b6f2|#f5b3cf|#a8dcc4|#a9cdf2','wings',.5,.5,.5], 'Tabaxi':['#f0b24f|#d9d3c7|#9aa3b0|#cf7a43','cat snout museau'], 'Gobelin':['#a7c957|#e0a34e|#d98274|#7fb7a5','nose',.86,.7,.65],
};
const F = { // variante féminine : coiffure et sa couleur, ou couleur de peau imposée
 'Gnome':'nattes #f0cf63', 'Aasimar':'peau #e9c88f', 'Elfe':'peau #c4cfe2', 'Fée':'cheval #f0cf63', 'Halfelin':'couettes #8f4a26', 'Nain':'tresses #c8552b',
 'Humain':'afro #241712 #9a6238', 'Orc':'crete #d7263d', 'Centaure':'viking #3d2519', 'Tieffelin':'long #7b4a8e',
 'Drakéide':'peau #6495bd', 'Kobold':'peau #e58fa0', 'Tabaxi':'peau #f1efe9', 'Gobelin':'peau #5f8a32',
};
// ailes de libellule en coordonnées de fig(), attachées dans le dos, sous la ligne des oreilles
const AILES = '<g fill="#9ad7f0" fill-opacity=".8" stroke="#5fa3bd" stroke-width="1.5">' + [1, -1].map(d => `<g transform="translate(100 0) scale(${d} 1) translate(-100 0)"><ellipse cx="54" cy="172" rx="47" ry="13" transform="rotate(22 100 172)"/><ellipse cx="64" cy="172" rx="37" ry="10" transform="rotate(-9 100 172)"/></g>`).join('') + '</g>';
// oreilles dessinées à gauche puis mises en miroir : [contour, creux]
const INTACTE = ['M28 42C20 40 10 36 0 30C4 46 14 62 28 63Z', 'M24 45C18 43 12 40 6 35C10 45 17 55 24 57Z']; // gobelin
const OREILLES = {
  Gnome:['M28 43C23 37 18 34 14 35q-3 1-1 5c0 9 5 17 15 17Z', 'M24 45C21 41 18 39 16 39c0 7 3 13 8 14Z'], // chou-fleur
  Gobelin:['M28 42 19 37 18 43 12 34 0 30Q2 37 6 39L11 44 6 46C10 56 19 62 28 63Z', 'M24 45C18 42 12 39 6 35C11 46 17 54 24 57Z'], // ouvertes, abîmées
  Tieffelin:['M28 44C23 42 19 39 14 33C15 39 16 43 16 49C16 57 21 62 28 60Z', 'M24 47C22 45 20 44 18 41C18 46 18 55 24 56Z'], // humaines, pointues
  Orc:['M28 43C23 42 19 40 15 37C16 41 16 45 16 49C16 56 21 62 28 60Z', 'M24 46C22 45 20 44 18 43C18 47 18 55 24 56Z'], // presque humaines, à peine pointues
  Elfe:['M28 45C21 38 13 25 8 6C8 24 12 43 17 52C20 57 24 59 28 58Z', 'M24 46C19 39 14 30 11 19C12 33 17 48 24 55Z'], // longues et hautes
  'Fée':['M28 45C23 45 18 44 12 41C13 49 19 57 28 57Z', 'M24 48C21 48 18 47 15 45C17 50 20 53 24 54Z'], // petites, sur les côtés
};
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
  if(race === 'Tieffelin' && a.f) p.push('<path d="M72 45C79 42 85 36 93 27C91 37 90 45 89 51C87 61 80 66 72 61Z" fill="#f2c14e" stroke="#b8860b" stroke-width="2.5" stroke-linejoin="round"/><g fill="#b8860b"><circle cx="86.5" cy="49" r="2"/><circle cx="88" cy="39" r="1.8"/></g>');
  // gobelin : une seule oreille abîmée, à gauche pour l’homme, à droite pour la femme
  if(OREILLES[race]) p.push(['', ' transform="matrix(-1 0 0 1 100 0)"'].map((m, i) => { const [d, creux] = race === 'Gobelin' && i === +!a.f ? INTACTE : OREILLES[race]; return `<g${m}><path d="${d}" fill="${skin}"/><path d="${creux}" fill="#141415" fill-opacity=".18"/></g>`; }).join(''));
  if(h('cat')) p.push(`<path d="m26 36 0-30 24 18ZM74 36V6L50 24Z" fill="${a.f && h('cat') ? '#232326' : skin}"/><path d="M29.6 29.7V13.2L42.8 23.1ZM70.4 29.7V13.2L57.2 23.1Z" fill="#e8749f" fill-opacity=".75"/>`);
  const oreilles = (x, rx, ry) => p.push([x, 100 - x].map(cx => `<ellipse cx="${cx}" cy="51" rx="${rx}" ry="${ry}" fill="${skin}"/><ellipse cx="${cx}" cy="51" rx="${rx * .55}" ry="${ry * .6}" fill="#141415" fill-opacity=".14"/>`).join(''));
  if(h('feuille')) oreilles(18, 12, 15);
  if(h('mini')) oreilles(20, 10, 13);
  if(h('colle')) oreilles(22, 6, 10);
  p.push(race === 'Gobelin' ? `<path d="M24 42a26 26 0 0 1 52 0V57C76 70 63 82 50 98C37 82 24 70 24 57Z" fill="${skin}"/>`
    : h('carre') ? `<path d="M24 42a26 26 0 0 1 52 0V84q0 4-4 4H28q-4 0-4-4Z" fill="${skin}"/>`
    : `<rect x="24" y="16" width="52" height="72" rx="26" fill="${skin}"/>`);
  if(h('hair') && race === 'Humain') p.push('<path d="M19 47C12 -3 88 -3 81 47C77 31 62 29 50 19C38 29 23 31 19 47Z" fill="#4a3228"/>');
  else if(h('hair') && race === 'Centaure') p.push('<path d="M24 42a26 26 0 0 1 52 0C60 30 40 30 24 42Z" fill="#4a3228" fill-opacity=".22"/><path d="M43 33 39 23 44 20 38 10 46 11 45 -2 52 5 58 -3 57 10 64 9 57 19 61 23 57 33Q50 37 43 33Z" fill="#4a3228"/>');
  else if(coiffe === 'afro') p.push(`<path d="M19 47C12 -3 88 -3 81 47C77 31 62 29 50 19C38 29 23 31 19 47Z" fill="${poil}"/>`);
  else if(h('hair') || ['long', 'cheval'].includes(coiffe)) p.push(`<path d="M24 42a26 26 0 0 1 52 0C60 30 40 30 24 42Z" fill="${poil || '#4a3228'}"/>`);
  if(a.f && h('cat')) p.push('<path d="M24 42a26 26 0 0 1 52 0C62 33 56 33 50 43 44 33 38 33 24 42Z" fill="#232326"/>');
  if(coiffe === 'crete') p.push(`<path d="M43 34 38 22 44 19 37 8 46 8 44 -4 52 3 58 -5 58 7 65 6 58 17 63 22 57 34Q50 39 43 34Z" fill="${poil}"/>`);
  if(race === 'Centaure' && a.f) p.push(['', '<g transform="matrix(-1 0 0 1 100 0)">'].map((m, i) => m + '<path d="M35 31c1-2 4-1 4 1 0 3-5 4-7 1-2-4 2-8 6-7" fill="none" stroke="#2f4f6f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' + (i ? '</g>' : '')).join(''));
  if(coiffe === 'viking') p.push(`<g fill="${poil}" stroke="#141415" stroke-opacity=".4" stroke-width="1.5">${[12, 18, 24, 30, 36].map(y => [-1, 1].map(d => `<ellipse cx="${50 + d * 4.5}" cy="${y}" rx="8" ry="4.8" transform="rotate(${-d * 50} ${50 + d * 4.5} ${y})"/>`).join('')).join('')}</g>`);
  if(a.f && h('marks')) p.push('<g fill="#6f7b8a"><circle cx="31" cy="59" r="3.2"/><circle cx="37" cy="65" r="2.4"/><circle cx="30" cy="69" r="2"/><circle cx="69" cy="59" r="3.2"/><circle cx="63" cy="65" r="2.4"/><circle cx="70" cy="69" r="2"/></g>');
  if(h('curls')) p.push('<g fill="#6f3a1f"><circle cx="31" cy="25" r="13"/><circle cx="50" cy="17" r="14"/><circle cx="69" cy="25" r="13"/></g>');
  if(h('rideau')) p.push('<path d="M50 23C45 35 31 29 29 39C29 44 34 44 35 40C34 51 21 51 22 36C22 2 78 2 78 36C79 51 66 51 65 40C66 44 71 44 71 39C69 29 55 35 50 23Z" fill="' + (coiffe === 'nattes' ? poil : '#6f3a1f') + '"/>');
  if(h('queue')) p.push(`<g${a.f ? ' transform="matrix(-1 0 0 1 100 0)"' : ''}><path d="M22 46C16 2 84 2 78 46C70 30 58 30 50 24C42 30 30 30 22 46Z" fill="#f0cf63"/><path d="M75 32C96 46 95 82 76 91C60 99 38 99 24 90C10 80 16 67 27 72" fill="none" stroke="#f0cf63" stroke-width="13" stroke-linecap="round"/><path d="M81 44C90 60 89 81 72 90C57 97 40 97 27 88" fill="none" stroke="#c9a238" stroke-width="3" stroke-linecap="round"/></g>`);
  if(h('marks')) p.push('<path d="M38 18v18M50 16v14M62 18v18" stroke="#4c5663" stroke-width="5" stroke-linecap="round"/>');
  if(h('beard')){
    p.push('<path d="M22 56h56c0 28-12 44-28 44S22 84 22 56Z" fill="#c8552b"/><g fill="none" stroke-width="2" stroke-linecap="round"><path d="M28 61q-1 12 5 22M35 62q-2 8 1 17M41 80q0 9 4 16M50 80v17M59 80q0 9-4 16M65 62q2 8-1 17M72 61q1 12-5 22" stroke="#8f3a1c"/><path d="M31 66q0 10 6 21M46 82l1 10M54 82l-1 10M69 66q0 10-6 21M38 59h6M56 59h6" stroke="#e8845a"/></g>');
    p.push([27, 73].map(x => `<g fill="#c8552b" stroke="#8f3a1c" stroke-width="2">${[82, 94, 106].map(y => `<ellipse cx="${x}" cy="${y}" rx="9" ry="8.500"/><path d="M${x - 5} ${y - 3}q5 7 10 0" fill="none"/>`).join('')}<circle cx="${x}" cy="120" r="6.500"/></g><rect x="${x - 8}" y="111" width="16" height="6" rx="3" fill="#f2c14e" stroke="#8a6508" stroke-width="1.500"/>`).join(''));
  }
  if(h('helm')){
    const miroir = x => x + '<g transform="matrix(-1 0 0 1 100 0)">' + x + '</g>';
    p.push(miroir(a.f
      ? '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M33 14C27 4 25 -4 27 -14M27.500 1C20 0 15 -4 13 -11M26 -5C31 -8 35 -12 36 -18" stroke="#141415" stroke-opacity=".35" stroke-width="5.500"/><path d="M33 14C27 4 25 -4 27 -14M27.500 1C20 0 15 -4 13 -11M26 -5C31 -8 35 -12 36 -18" stroke="#a9774a" stroke-width="3.500"/></g>'
      : '<path d="M27 25C9 26 -1 15 2 -4C9 8 17 11 33 11Z" fill="#f1e9d8" stroke="#141415" stroke-opacity=".35" stroke-width="1.800" stroke-linejoin="round"/>')
      + '<g stroke="#141415" stroke-opacity=".35" stroke-width="1.800" stroke-linejoin="round"><path d="M20 38a30 33 0 0 1 60 0Z" fill="#a9b4c2"/><path d="M46 6h8v32h-8Z" fill="#7d8896"/><rect x="16" y="31" width="68" height="10" rx="5" fill="#7d8896"/></g>');
  }
  if(coiffe === 'tresses') p.push([22, 78].map(x => `<g fill="${poil}">${[48, 63, 78].map(y => `<ellipse cx="${x}" cy="${y}" rx="11" ry="10"/>`).join('')}<circle cx="${x}" cy="94" r="8"/></g><g fill="none" stroke-width="2" stroke-linecap="round"><path d="${[48, 63, 78].map(y => `M${x - 7} ${y - 3}q7 9 14 0`).join('')}M${x - 3} 93v6M${x + 3} 93v6" stroke="#8f3a1c"/><path d="${[48, 63, 78].map(y => `M${x - 5} ${y + 3}q5 5 10 0`).join('')}" stroke="#e8845a"/></g><rect x="${x - 9}" y="84" width="18" height="6" rx="3" fill="#f2c14e"/>`).join(''));
  if(h('snout')) p.push('<ellipse cx="50" cy="70" rx="21" ry="15" fill="#fff" fill-opacity=".35"/>');
  const rx = 5.5 * Math.sqrt(sy / sx), ry = 5.5 * Math.sqrt(sx / sy); // yeux ronds malgré une tête écrasée
  const [ew, eh, deg] = race === 'Elfe' ? [1.15, .75, 10] : [1, 1, 0]; // elfes : yeux bridés
  p.push([[38, 1], [62, -1]].map(([x, s]) => `<g transform="rotate(${s * deg} ${x} 48)"><ellipse cx="${x}" cy="48" rx="${rx * ew}" ry="${ry * eh}"/><ellipse cx="${x + rx * ew * .35}" cy="${48 - ry * eh * .38}" rx="${rx * ew * .36}" ry="${ry * eh * .36}" fill="#fff"/></g>`).join(''));
  if(a.f) p.push('<path d="m33.5 44.5-3-2.5M66.5 44.5l3-2.5" fill="none" stroke="#141415" stroke-width="2.2" stroke-linecap="round"/>');
  if(race === 'Gobelin') p.push('<path d="M47 47C47 56 41 63 39 68C43 68 47 70 50 77C53 70 57 68 61 68C59 63 53 56 53 47Z" fill="#141415" fill-opacity=".24" stroke="#141415" stroke-opacity=".12" stroke-width="1.500" stroke-linejoin="round"/>');
  else if(h('nose') && a.f) p.push('<path d="M48.500 50C48.500 56 43 57 43 61.500C43 65.500 47 66 50 66C53 66 57 65.500 57 61.500C57 57 51.500 56 51.500 50Z" fill="#141415" fill-opacity=".09"/><path d="M46 63.800q1.300 .900 2.400 .400M54 63.800q-1.300 .900-2.400 .400" fill="none" stroke="#141415" stroke-opacity=".28" stroke-width="1.500" stroke-linecap="round"/>');
  else if(h('nose')) p.push('<path d="M42.400 62.400C42.400 50.800 57.600 50.800 57.600 62.400C57.600 66.400 55.600 66.800 50 66.800S42.400 66.400 42.400 62.400Z" fill="#141415" fill-opacity=".09"/>');
  if(h('museau')) p.push('<path d="M43 59h14l-7 8Z" fill="#e8749f" stroke="#e8749f" stroke-width="3" stroke-linejoin="round"/>');
  p.push(`<rect x="39" y="${h('beard') ? 70 : h('stache') || race === 'Gobelin' ? 79 : 73}" width="22" height="5" rx="2.5"/>`);
  if(h('stache')) p.push('<path d="M50 66c10-4 18 0 24 12-10 1-18-1-24-6-6 5-14 7-24 6 6-12 14-16 24-12Z" fill="#6f3a1f"/>');
  if(race === 'Orc' && !a.f) p.push('<path d="M34 25 67 78" fill="none" stroke="#e8899b" stroke-width="3.5" stroke-linecap="round"/><path d="m38 36 7-4M46 49l7-4M53 60l7-4M60 71l7-4" fill="none" stroke="#e8899b" stroke-width="2.2" stroke-linecap="round"/><path d="M45.4 17.5l-0.2 1.8M49.9 17.8l0.5 1.8M54.1 17.4l0.7 1.8M57.7 17.8l0.3 1.8M35.2 21.1l-0.2 1.8M38.9 21.9l-0.7 1.8M43.2 21.1l-0.5 1.8M47.8 21.9l0.1 1.8M52.1 21.1l0.6 1.8M55.9 22.0l0.6 1.8M59.3 21.0l-0.0 1.8M62.9 22.0l-0.6 1.8M33.4 24.8l0.2 1.8M36.9 26.0l-0.5 1.8M41.0 24.8l-0.7 1.8M45.6 26.0l-0.3 1.8M50.0 24.8l0.4 1.8M54.0 26.0l0.7 1.8M57.5 24.8l0.4 1.8M61.0 26.0l-0.3 1.8M65.0 24.8l-0.7 1.8M69.5 26.0l-0.5 1.8M28.1 29.9l0.7 1.8M31.6 28.7l0.5 1.8M35.0 29.9l-0.1 1.8M38.9 28.7l-0.6 1.8M43.3 29.9l-0.6 1.8M47.9 28.7l0.0 1.8M52.1 29.9l0.6 1.8M55.7 28.7l0.6 1.8M59.1 29.9l0.1 1.8M62.9 28.8l-0.5 1.8M67.2 29.8l-0.7 1.8M25.9 57.1l0.2 1.8M29.3 56.1l0.7 1.8M32.9 57.1l0.5 1.8M65.5 57.0l-0.6 1.8M70.0 56.3l-0.7 1.8M74.0 56.9l-0.2 1.8M27.5 60.2l0.5 1.8M31.0 60.8l0.7 1.8M35.0 60.3l0.3 1.8M67.9 60.4l-0.7 1.8M72.1 60.5l-0.5 1.8M25.7 64.4l0.1 1.8M29.2 64.4l0.7 1.8M32.9 64.4l0.6 1.8M65.7 64.6l-0.5 1.8M70.1 64.1l-0.7 1.8M73.9 64.7l-0.2 1.8M27.3 68.0l0.4 1.8M30.9 68.6l0.7 1.8M35.0 68.0l0.3 1.8M44.1 67.9l-0.7 1.8M51.5 67.9l0.2 1.8M59.0 67.8l0.5 1.8M63.5 68.8l-0.1 1.8M68.0 67.8l-0.7 1.8M72.0 68.8l-0.6 1.8M29.0 72.7l0.6 1.8M32.9 71.7l0.6 1.8M37.4 72.8l0.0 1.8M65.9 71.6l-0.4 1.8M70.1 72.8l-0.7 1.8M30.9 75.5l0.7 1.8M35.2 76.7l0.4 1.8M63.7 75.5l-0.1 1.8M68.1 76.6l-0.6 1.8M37.6 79.5l0.1 1.8M42.0 80.5l-0.5 1.8M46.0 79.5l-0.7 1.8M49.5 80.4l-0.2 1.8M53.0 79.6l0.4 1.8M57.0 80.4l0.7 1.8M61.4 79.6l0.3 1.8M44.1 83.7l-0.7 1.8M47.7 84.1l-0.6 1.8M51.1 83.7l0.1 1.8M54.9 84.0l0.6 1.8M59.2 83.8l0.6 1.8" fill="none" stroke="#141415" stroke-opacity=".5" stroke-width="1.3" stroke-linecap="round"/>');
  if(race === 'Orc' && a.f) p.push('<g fill="#4e3b1f" fill-opacity=".2"><ellipse cx="33" cy="63" rx="6.500" ry="3.500" transform="rotate(-25 33 63)"/><ellipse cx="38" cy="68" rx="3.500" ry="2"/><ellipse cx="68" cy="58" rx="5" ry="2.500" transform="rotate(30 68 58)"/><ellipse cx="62" cy="28" rx="6" ry="3" transform="rotate(15 62 28)"/><ellipse cx="56" cy="83" rx="5" ry="2.500"/></g>');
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
  if(race === 'Tabaxi') p.push('<path d="M35 66 9 57M34 69 6 69M35 72 10 81M65 66l26-9M66 69h28M65 72l25 9" fill="none" stroke="#141415" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>');
  const reflets = {
    Humain: 'M47 16Q37 17 30 27M42 12Q28 14 24 31M53 16Q63 17 70 27M58 12Q72 14 76 31',
    Halfelin: 'M23 22q5-8 13-4M42 12q7-6 15-1M63 19q7-5 13 3M31 31q4 3 8 0M49 24q4 3 8 0M65 31q4 3 7 0' + (a.f ? 'M2 68q7-9 17-4M6 79q6 5 13 0M81 64q10-5 17 4M81 79q7 5 13 0' : ''),
    Gnome: 'M31 23q5-6 13-7M56 16q9 1 13 7M27 34q0-6 4-10M73 34q0-6-4-10' + (a.f ? 'M7 62q-3 14 1 26M16 56q-6 12-4 25M93 62q3 14-1 26M84 56q6 12 4 25' : ''),
    Centaure: a.f ? '' : 'M46 28q-2-10 1-19M50 30V8M54 28q2-10-1-19',
  }[race];
  if(reflets) p.push('<path d="' + reflets + '" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>');
  if(race === 'Centaure' && !a.f) p.push('<path d="M42 86q0 6 4 11M50 86v13M58 86q0 6-4 11" fill="none" stroke="#8a6a58" stroke-width="1.8" stroke-linecap="round"/>');
  if(race === 'Humain' && !a.f) p.push('<circle cx="21" cy="63" r="3.2" fill="#c9ced6" stroke="#7d8896" stroke-width=".8"/><circle cx="20" cy="62" r="1" fill="#fff"/>');
  if(race === 'Humain' && a.f) p.push([80, 20].map(x => `<g fill="#f2c14e" stroke="#b8860b" stroke-width="1.8"><path d="M${x} 59v12" fill="none" stroke="#f2c14e" stroke-width="2.5"/><circle cx="${x}" cy="59" r="3"/><path d="M${x} 68q9 12 0 17-9-5 0-17Z"/></g>`).join(''));
  if(race === 'Gobelin' && !a.f) p.push('<path d="M52 21q8 7 12 17M45 23q8 7 12 17M38 25q8 7 12 17" fill="none" stroke="#e59a98" stroke-width="3" stroke-linecap="round"/>');
  if(race === 'Gobelin' && a.f) p.push('<circle cx="13" cy="62" r="9" fill="none" stroke="#cfd5de" stroke-width="3.5"/>');
  if(race === 'Gobelin' && a.f) p.push('<path d="M24 42a26 26 0 0 1 52 0C64 29 36 29 24 42Z" fill="#141415"/><g fill="none" stroke-linecap="round"><path d="M31 27C16 32 14 58 16 84M37 22C23 25 22 55 25 96M44 19C30 18 23 27 21 46M69 27C84 32 86 58 84 84M63 22C77 25 78 55 75 96M56 19C70 18 77 27 79 46" stroke="#141415" stroke-width="7.500"/><path d="M31 27C16 32 14 58 16 84M37 22C23 25 22 55 25 96M44 19C30 18 23 27 21 46M69 27C84 32 86 58 84 84M63 22C77 25 78 55 75 96M56 19C70 18 77 27 79 46" stroke="#45454c" stroke-width="7.500" stroke-linecap="butt" stroke-dasharray="1.500 6.500"/></g>');
  return (h('wings') && !corps ? `<g transform="translate(50 84) scale(.56) translate(-100 -172)">${AILES}</g>` : '') + `<g transform="translate(50 88) scale(${sx} ${sy}) translate(-50 -88)">${p.join('')}</g>`;
}
// Corps : cou, torse et bras, habillés par classe et par sexe ([homme, femme] : t torse, b bras, dt/db détails découpés, o par-dessus).
const fig = (() => {
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dash=(d,c,w=1.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="4 4"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fonce=c=>'#'+c.slice(1).match(/../g).map(x=>(parseInt(x,16)*.55|0).toString(16).padStart(2,'0')).join('');
const both=x=>x+`<g transform="matrix(-1 0 0 1 200 0)">${x}</g>`;
const fur=(l,c,e)=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${e}" stroke-width="1.5"/>`+line(`M${x-r*.45} ${y}q${r*.45} ${r*.55} ${r*.9} 0`,e,1.5)).join('');
const star=(x,y,r,c)=>fill(`M${x} ${y-r}l${r*.3} ${r*.7} ${r*.7} ${r*.3}-${r*.7} ${r*.3}-${r*.3} ${r*.7}-${r*.3}-${r*.7}-${r*.7}-${r*.3} ${r*.7}-${r*.3}Z`,c);
const G=f=>f?{
  torse:'M68 130Q100 118 132 130C132 156 126 176 130 200H70C74 176 68 156 68 130Z',
  bras:'M71 128C46 126 36 139 34 161L29 200H62L66 164C67 150 71 140 71 128Z', dx:12
}:{
  torse:'M58 128Q100 114 142 128C142 156 138 178 138 200H62C62 178 58 156 58 128Z',
  bras:'M62 125C33 122 19 137 17 164L11 200H54L57 162C58 148 63 137 62 125Z', dx:0};
const pad=(x,c,e,d='')=>`<g transform="translate(${x} 0)"><path d="M62 124C30 116 12 134 14 160 30 172 52 166 64 150Z" fill="${c}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>${d}</g>`;
const brassard=(x,c,e)=>`<g transform="translate(${x} 0)"><path d="M15 176h40l-2 24H11Z" fill="${c}" stroke="${e}" stroke-width="2.5"/>${line('M17 184h35M15 192h36',e,2)}</g>`;
const ceint=(c,b)=>fill('M55 192h90v10H55Z',c)+`<rect x="62" y="190" width="14" height="12" rx="3" fill="none" stroke="${b}" stroke-width="3"/>`;
const plis=c=>line('M72 150q5 24 0 48M128 150q-5 24 0 48M82 190v10M118 190v10',c,2.5);
// par classe et sexe : torse, bras, détails torse (découpés), détails bras (découpés), par-dessus
const B={
Barbare:[
 {t:'peau',b:'peau',dt:line('M74 140q10 8 22 3M126 140q-10 8-22 3','#141415',2)+line('M58 130 150 200','#5b3a22',15)+dash('M58 130 150 200','#c9a07a')+dot(78,145,7,'#aeb8c5')+dot(78,145,3,'#4b535e')+ceint('#3d2519','#f2c14e'),
  db:line('M24 160h32M22 168h32','#2f4f6f',3.5),o:o=>both(brassard(o,'#5b3a22','#2c190d')+fur([[62,127,15],[46,129,15],[32,139,14],[24,153,12],[42,147,12],[55,141,10]],'#8a6a4a','#4e3825'))},
 {t:'#6b4226',b:'peau',dt:fill('M60 110h80v32q-40 18-80 0Z','peau')+line('M94 156l12 8M106 156l-12 8','#d8cbb8',2.5)+dash('M74 150v46M126 150v46','#c9a07a')+ceint('#3d2519','#f2c14e')+[82,100,118].map(x=>fill(`M${x-4} 147h8l-4 12Z`,'#fff8ee')).join(''),
  db:line('M38 165h28M36 173h28','#8e1f2f',3.5),o:o=>both(brassard(o,'#6b4226','#2c190d')+fur([[70,129,13],[56,131,13],[44,140,12],[37,153,10],[53,146,10]],'#d8cbb8','#8f7f66'))}],
Barde:[
 {t:'#7d2350',b:'#7d2350',dt:line('M70 134v66M130 134v66','#f2c14e',3)+[140,152].map(y=>dot(78,y,3.5,'#f2c14e')+dot(122,y,3.5,'#f2c14e')).join('')+plis('#5a1839')+ceint('#2a1216','#f2c14e'),
  db:[150,166].map(y=>line(`M22 ${y}q16 10 34 0`,'#f08cc0',5)).join(''),o:o=>both(brassard(o,'#fff8ee','#c9b9a0'))+fur([[68,124,11],[81,129,11],[94,132,11],[106,132,11],[119,129,11],[132,124,11]],'#fff8ee','#c9b9a0')},
 {t:'#5b3a8e',b:'#fff3e2',dt:fill('M50 110h100v30q-50 24-100 0Z','#fff3e2')+line('M92 152l16 10M108 152l-16 10M92 188l16 8M108 188l-16 8','#f2c14e',2.5)+plis('#3f2766'),
  db:line('M38 158q14 10 28 0M35 172q14 10 28 0','#d8c9ac',2.5),o:o=>both(brassard(o,'#5b3a8e','#2f1c50')+fur([[68,133,12],[54,136,12],[43,146,11],[58,149,10]],'#fff3e2','#c9b9a0'))+dot(100,128,7,'#f2c14e')+dot(100,128,3,'#8e1f2f')}],
Clerc:[
 {t:'#efe6d2',b:'#efe6d2',dt:both(fill('M62 118h15v82H62Z','#d9a520')+line('M69.5 138v16M63 144h13','#fff3c4',3)+dash('M65 160v38','#fff3c4'))+plis('#c9bc9c')+ceint('#8a6508','#fff3c4'),
  db:line('M26 156q10 22 4 44M46 156q4 22 0 44','#c9bc9c',2.5),o:o=>both(brassard(o,'#d9a520','#8a6508'))+line('M74 122q26 19 52 0','#d9a520',6)+dash('M74 122q26 19 52 0','#fff3c4')},
 {t:'#f7f2e6',b:'#f7f2e6',dt:both(line('M74 156q4 22 0 44','#d9a520',4))+plis('#ddd2b8')+ceint('#d9a520','#8a6508')+line('M112 198q10 -4 14 2','#d9a520',3),
  db:line('M42 160q6 20 0 40M54 162v38','#ddd2b8',2.5),o:o=>both(brassard(o,'#f7f2e6','#d9a520')+fill('M80 119C50 119 36 138 32 166 56 162 76 148 92 128Z','#cdbd98')+dash('M82 126C58 128 44 142 39 158','#fff8e0'))+line('M84 127q16 13 32 0','#d9a520',5)+dot(100,135,6,'#d9a520')}],
Druide:[
 {t:'#5d4a2f',b:'#7b6540',dt:dash('M70 134v64M130 134v64','#c9b184')+line('M76 138q24 20 48 0','#d8cbb8',2.5)+dot(100,149,6,'#e8dcc0')+plis('#403120')+ceint('#2f5a22','#c9b184'),
  db:line('M22 158q16 8 34 0M18 168q16 8 36 0','#4e3f22',2.5),o:o=>both(brassard(o,'#403120','#221a0d')+['58 124 -15','41 129 -35','27 142 -58','20 159 -78','47 147 -40','36 162 -65'].map(v=>{const [x,y,a]=v.split(' ');return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-17 0Q0-16 17 0 0 16-17 0Z" fill="#4f8a3a" stroke="#2f5a22" stroke-width="2"/>${line('M-12 0H12','#2f5a22',1.5)}</g>`}).join(''))},
 {t:'#3f6b45',b:'#3f6b45',dt:fill('M70 110h60v22q-30 16-60 0Z','peau')+line('M76 154q10 22 0 46M124 154q-10 22 0 46','#2b4a30',2.5)+line('M76 194q24 8 48 0','#8a6a4a',6),
  db:line('M40 156q12 10 26 0M36 170q12 10 28 0','#2b4a30',2.5),o:o=>both(brassard(o,'#7b6540','#403120')+[[88,138,'#fff'],[72,134,'#f2c14e'],[56,136,'#f08cc0'],[43,146,'#fff'],[37,161,'#f2c14e']].map(([x,y,k])=>fill(`M${x+6} ${y+8}q10 8 16-4-12-8-16 4Z`,'#7bb661')+dot(x,y,10,k)+dot(x,y,4,'#c8552b')).join(''))}],
Ensorceleur:[
 {t:'#8e1f2f',b:'#8e1f2f',dt:fill('M78 110h44l-22 28Z','#2a1216')+line('M72 146v54M128 146v54','#f2c14e',2.5)+[154,166].map(y=>dot(66,y,3,'#f2c14e')+dot(134,y,3,'#f2c14e')).join('')+ceint('#2a1216','#f2c14e'),
  db:line('M30 164l8-10 2 12 9-12-2 18-17 2Z','#ffb14e',2.5),o:o=>both(brassard(o,'#2a1216','#f2c14e')+fill('M82 128 48 90 40 146 68 156Z','#b8323f')+line('M78 130 51 102M76 140 47 126','#f2c14e',2.5))+dot(100,133,6,'#ffb14e')},
 {t:'#a8327a',b:'#a8327a',dt:fill('M66 110h68L100 144Z','peau')+line('M66 126 100 144 134 126','#ffc36b',3)+plis('#75215a')+ceint('#ffc36b','#8e1f2f'),
  db:line('M38 168q14 10 28 0','#75215a',2.5),o:o=>both(brassard(o,'#75215a','#ffc36b')+fill('M66 134 32 104 42 146Z','#ff9c6b')+fill('M52 140 14 130 36 166Z','#ffc36b')+fill('M48 156 16 164 42 178Z','#ff9c6b'))+dot(100,139,8,'#ffc36b')+dot(100,139,4,'#c8323f')}],
Guerrier:[
 {t:'#8d97a5',b:'#6d7886',dt:line('M100 118v20M66 188h68M64 196h72','#4b535e',2.5)+line('M72 138q28 16 56 0','#c2cad5',3)+[72,128].map(x=>dot(x,150,3.5,'#4b535e')+dot(x,176,3.5,'#4b535e')).join(''),
  db:Array.from({length:12},(_,i)=>line(`M${16+(i%4)*11} ${162+(i/4|0)*9}a5 5 0 0 0 10 0`,'#454d58',1.8)).join(''),o:o=>both(brassard(o,'#aeb8c5','#4b535e')+pad(o,'#c2cad5','#4b535e',line('M19 148q22 8 40-10M27 160q18 2 33-13','#4b535e',2.5)+dot(34,135,3,'#4b535e')+dot(48,130,3,'#4b535e')))+fill('M72 116q28 22 56 0v14q-28 22-56 0Z','#aeb8c5')},
 {t:'#8d97a5',b:'#8d97a5',dt:Array.from({length:42},(_,i)=>line(`M${66+(i%6)*12+(i/6&1)*6} ${132+(i/6|0)*10}a5 5 0 0 0 10 0`,'#5d6673',2)).join('')+ceint('#5b3a22','#f2c14e'),
  db:Array.from({length:18},(_,i)=>line(`M${32+(i%3)*11} ${142+(i/3|0)*10}a5 5 0 0 0 10 0`,'#5d6673',2)).join(''),o:o=>both(brassard(o,'#7a4a27','#3d2519'))+pad(o,'#7a4a27','#3d2519',dash('M20 154q22 6 38-10','#e0b98f',2)+dot(36,134,4,'#f2c14e'))+line('M70 132 140 196','#5b3a22',8)+dash('M70 132 140 196','#c9a07a')}],
Magicien:[
 {t:'#25316d',b:'#25316d',dt:star(72,150,6,'#f2c14e')+star(129,160,7,'#f2c14e')+star(126,140,4,'#f2c14e')+star(70,180,4,'#f2c14e')+plis('#182050')+ceint('#8a6508','#f2c14e')+`<rect x="116" y="180" width="20" height="20" rx="4" fill="#8e1f2f" stroke="#f2c14e" stroke-width="2"/>`,
  db:star(33,158,7,'#f2c14e')+star(45,172,4,'#f2c14e'),o:o=>both(brassard(o,'#e8ecf8','#8d9ac4')+fill('M78 118 56 128 66 144 94 140Z','#e8ecf8')+dash('M78 123 63 130 70 138 88 136','#8d9ac4'))},
 {t:'#3b2a7a',b:'#3b2a7a',dt:star(78,184,6,'#cfe0ff')+star(122,176,7,'#cfe0ff')+plis('#271b55')+ceint('#f2c14e','#271b55'),
  db:star(46,178,5,'#cfe0ff')+line('M38 166q14 10 28 0','#271b55',2.5),o:o=>both(brassard(o,'#6b54c4','#f2c14e'))+fill('M100 117C62 115 40 130 32 166q68-30 136 0C160 130 138 115 100 117Z','#6b54c4')+dash('M41 154q59-24 118 0','#f2c14e',2)+star(60,139,5,'#f2c14e')+star(141,140,5,'#f2c14e')+fill('M107 120a12 12 0 1 0 0 22 15 15 0 0 1 0-22Z','#f2c14e')}],
Moine:[
 {t:'peau',b:'peau',dt:line('M106 140q10 7 22 1','#141415',2)+fill('M50 205V112h28l72 64v29Z','#e2812b')+line('M78 122q26 36 66 52M66 126q16 46 56 74M60 150q6 30 28 50','#a9551a',3.5)+ceint('#7a3d10','#f2c14e'),
  db:'',o:o=>`<path d="M${62+o} 125C${33+o} 122 ${19+o} 137 ${17+o} 164L${11+o} 200H${54+o}L${57+o} 162C${58+o} 148 ${63+o} 137 ${62+o} 125Z" fill="#e2812b" stroke="${fonce('#e2812b')}" stroke-width="3"/>`+line('M24 156q16 10 32 2M19 176q16 10 34 2','#a9551a',3.5)+Array.from({length:11},(_,i)=>dot(66+i*7,128+Math.sin(i/10*Math.PI)*16,4.5,'#5b3a22')).join('')+`<g transform="matrix(-1 0 0 1 200 0)">${brassard(o,'#e9dcc0','#9a7b4f')}</g>`},
 {t:'#e9dcc0',b:'#e9dcc0',dt:fill('M70 110h60l-30 36Z','peau')+line('M70 122l62 62M130 122l-62 62','#9a7b4f',7)+dash('M70 122l62 62','#fff8e6')+fill('M60 188h80v14H60Z','#2f8f82')+line('M76 190l-8 12M84 190l2 12','#1f655c',4),
  db:line('M38 160q14 10 28 0M35 172q14 10 28 0','#c4b38c',2.5),o:o=>both(brassard(o,'#2f8f82','#1f655c'))+Array.from({length:9},(_,i)=>dot(73+i*7,128+Math.sin(i/8*Math.PI)*14,4,'#8e1f2f')).join('')}],
Occultiste:[
 {t:'#241a33',b:'#241a33',dt:fill('M76 110h48l-24 32Z','#4a2c78')+line('M72 148l8 10-8 10M128 148l-8 10 8 10M70 182h10M120 182h10','#c9a6ff',2.5)+ceint('#4a2c78','#c9a6ff'),
  db:line('M36 152v22M28 160l16 6M44 158l-16 12','#c9a6ff',2.5),o:o=>both(brassard(o,'#4a2c78','#c9a6ff')+fill('M76 128 60 86 52 128 30 104 34 146 10 138 30 166 64 154Z','#4a2c78')+line('M72 134 59 103M58 141 37 118M42 151 24 145','#c9a6ff',2))},
 {t:'#32204a',b:'#32204a',dt:line('M76 160l10 10-10 10M124 158v22M117 168h14','#c9a6ff',3)+plis('#1d1230')+ceint('#120c1c','#c9a6ff'),
  db:line('M38 168q14 10 28 0','#1d1230',2.5)+dot(47,184,4,'#c9a6ff'),o:o=>both(brassard(o,'#120c1c','#c9a6ff')+fill('M82 117C48 115 30 138 28 174L42 160 50 176 60 156 72 166 92 128Z','#120c1c')+dash('M82 125C56 126 42 140 36 156','#c9a6ff'))+line('M78 124q22 18 44 0','#c9a6ff',2.5)+dot(100,136,10,'#c9a6ff')+dot(100,136,5,'#120c1c')}],
Paladin:[
 {t:'#aeb8c5',b:'#8d97a5',dt:fill('M72 110h56v95H72Z','#fbf8ef')+line('M72 125v75M128 125v75','#d9a520',3.5)+dash('M77 132v66M123 132v66','#d9a520')+ceint('#8a6508','#f2c14e'),
  db:line('M20 164q17 9 36 1M17 172q17 9 37 1','#4b535e',2.5),o:o=>both(brassard(o,'#f2c14e','#8a6508')+pad(o,'#f2c14e','#8a6508',line('M19 148q22 8 40-10M27 160q18 2 33-13','#8a6508',2.5)+dot(36,133,5,'#2e5fb8')))+line('M76 122q24 18 48 0','#d9a520',6)},
 {t:'#c5cdd8',b:'#aeb8c5',dt:line('M74 138q26 14 52 0M74 186q26 10 52 0','#6d7886',2.5)+line('M80 130q20 12 40 0','#d9a520',4)+ceint('#2e5fb8','#f2c14e'),
  db:line('M38 164q14 9 28 1M35 172q14 9 29 1','#4b535e',2.5),o:o=>both(brassard(o,'#c5cdd8','#d9a520')+fill('M76 118C38 114 22 144 18 200h18C36 166 46 144 82 128Z','#2e5fb8')+line('M62 126C40 136 30 158 28 194','#1d418a',2.5)+dot(76,128,10,'#f2c14e')+dot(76,128,4,'#2e5fb8'))}],
'Rôdeur':[
 {t:'#3e5a2e',b:'#5b7d32',dt:line('M62 136 146 196','#7a4a27',11)+dash('M62 136 146 196','#e0b98f')+`<rect x="110" y="166" width="15" height="13" rx="3" fill="none" stroke="#f2c14e" stroke-width="3" transform="rotate(35 117 172)"/>`+plis('#27391d')+ceint('#4e321b','#aeb8c5'),
  db:line('M22 158q16 8 34 0','#3e5a2e',2.5),o:o=>both(brassard(o,'#7a4a27','#4e321b'))+fill('M100 148C66 148 44 132 42 110c16 16 34 16 58 9 24 7 42 7 58-9-2 22-24 38-58 38Z','#2a3f1f')+line('M56 128q44 26 88 0','#4f7438',2.5)+[[152,112,15],[164,120,25],[174,131,38]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${line('M0 0v-30','#7a4a27',3.5)}${fill('M0-16-9-28V-42L0-32 9-42V-28Z','#e4572e')}</g>`).join('')},
 {t:'#7a5230',b:'#8a6a3f',dt:dash('M76 156v42M124 156v42','#e0b98f')+line('M92 158l16 10M108 158l-16 10','#e0b98f',2.5)+ceint('#4e321b','#aeb8c5')+`<rect x="116" y="182" width="20" height="18" rx="5" fill="#5b7d32" stroke="#27391d" stroke-width="2"/>`,
  db:line('M38 160q14 9 28 0','#5b4122',2.5),o:o=>both(brassard(o,'#3e5a2e','#1f2f16'))+fill('M52 120q48 30 96 0 8 20-8 30-40 24-80 0-16-10-8-30Z','#6f9440')+line('M60 134q40 24 80 0M64 146q36 20 72 0','#4c6a28',2.5)+fill('M128 144l22 8-4 48-24-6Z','#5b7d32')+line('M126 190v10M134 192v10M142 193v9','#4c6a28',3)}],
Roublard:[
 {t:'#3a3a40',b:'#2c2c33',dt:line('M62 138 142 198M138 138 58 198','#141415',9)+dash('M62 138 142 198M138 138 58 198','#8a8a90')+[[74,147],[126,147]].map(([x,y])=>dot(x,y,5,'#e39a4c')).join(''),
  db:line('M20 154l34 10M17 166l36 10','#141415',5),o:o=>both(brassard(o,'#141415','#e39a4c')+fill('M78 118 52 130 60 148 92 140Z','#1d1a24')+dash('M78 124 59 132 64 142 84 136','#e39a4c'))+`<g transform="translate(${39+o} 148) rotate(192)"><path d="M-5 0V-32L0-44 5-32V0Z" fill="#d5dbe4" stroke="#4b535e" stroke-width="1.5"/><rect x="-12" y="0" width="24" height="7" rx="3.5" fill="#e39a4c"/><rect x="-4.5" y="7" width="9" height="19" rx="3" fill="#141415"/></g><g transform="translate(${o} 0)"><path d="M20.5 146.5 57.5 154.5 57 165.5 18 157Z" fill="#7a4a27" stroke="#3d2519" stroke-width="2" stroke-linejoin="round"/><rect x="31" y="149" width="12" height="14" rx="3" transform="rotate(12 37 156)" fill="none" stroke="#e39a4c" stroke-width="2.5"/></g>`},
 {t:'#4a2b3f',b:'#4a2b3f',dt:line('M92 156l16 10M108 156l-16 10','#e39a4c',2.5)+dash('M76 152v36M124 152v36','#e39a4c')+ceint('#141415','#e39a4c')+[116,128].map(x=>`<rect x="${x}" y="176" width="9" height="18" rx="3" fill="#7bb661" stroke="${fonce('#7bb661')}" stroke-width="2"/>`).join(''),
  db:line('M38 160l28 8M35 172l29 8','#141415',5),o:o=>both(brassard(o,'#141415','#e39a4c'))+fill('M100 116C58 112 36 132 28 174l26-10 16-18 30 14 30-14 16 18 26 10C164 132 142 112 100 116Z','#1d1a24')+dash('M36 160C46 134 66 123 86 122M164 160C154 134 134 123 114 122','#e39a4c')+dot(100,131,9,'#e39a4c')+dot(100,131,4,'#1d1a24')}],
};
let n = 0;
return function(race, classe, a = {f:false, v:0}){
  const k = R[race][4] ?? 1, d = B[classe][+a.f], t = G(a.f), h = face(race, a, true);
  const skin = (h.match(/(?:<rect x="24" y="16"[^>]*|H28q-4 0-4-4Z" |24 57Z" )fill="(#\w+)"/) || [0, '#d99a78'])[1];
  const col = x => x === 'peau' ? skin : x, sub = x => x.replaceAll('"peau"', `"${skin}"`), id = 'corps' + n++;
  const bras = `<path d="${t.bras}" fill="${col(d.b)}"/><g clip-path="url(#${id}b)">${sub(d.db)}</g><path d="${t.bras}" fill="none" stroke="${fonce(col(d.b))}" stroke-width="3" stroke-linejoin="round"/>`;
  const f = a.f, cou = f ? [87, 26] : [83, 34];
  return `<svg viewBox="0 0 200 200" fill="#141415" aria-hidden="true" overflow="visible"><clipPath id="${id}b"><path d="${t.bras}"/></clipPath><clipPath id="${id}t"><path d="${t.torse}"/></clipPath>
  ${R[race][1].includes('wings') ? `<g transform="translate(100 200) scale(${k * 2}) translate(-100 -200)">${AILES}</g>` : ''}<g transform="translate(100 200) scale(${k}) translate(-100 -200)">
  <rect x="${cou[0]}" y="96" width="${cou[1]}" height="40" rx="10" fill="${skin}"/><path d="M${cou[0]} 110q${cou[1] / 2} 14 ${cou[1]} 0v10H${cou[0]}Z" fill="#141415" fill-opacity=".15"/>
  <path d="${t.torse}" fill="${col(d.t)}"/><g clip-path="url(#${id}t)">${sub(d.dt)}</g><path d="${t.torse}" fill="none" stroke="${fonce(col(d.t))}" stroke-width="3" stroke-linejoin="round"/>
  ${both(bras)}${sub(d.o(t.dx))}
  <circle cx="100" cy="172" r="${f ? 26 : 28}" fill="${C[classe][0]}" stroke="#141415" stroke-width="4.500"/><g transform="translate(${f ? 81 : 79.5} ${f ? 153 : 151.5}) scale(${f ? .38 : .41})">${C[classe][1]}</g></g>
  <g transform="translate(40 ${6 + 84 * (1 - k)}) scale(1.2)">${h}</g></svg>`;
};
})();

const trois = o => Object.keys(o).map(k => [Math.random(), k]).sort().slice(0, 3).map(x => x[1]);
const eventail = trois(C);
document.querySelector('.fan').innerHTML = trois(R)
  .map((r, i) => `<div style="--c:${C[eventail[i]][0]};transform:rotate(${[-16, 15, 0][i]}deg)">${fig(r, eventail[i], {f:Math.random() < .5, v:Math.random() * 4 | 0})}</div>`).join('');
// L'éventail se mélange toutes les 3 à 6 s : une des deux cartes du fond passe devant (places[2]).
const places = [...document.querySelectorAll('.fan div')];
places.forEach((c, i) => c.style.zIndex = i);
function melange(){
  setTimeout(melange, 3000 + Math.random() * 3000);
  if(document.hidden || document.getElementById('app').hidden || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const i = Math.random() < .5 ? 0 : 1;
  [places[i], places[2]] = [places[2], places[i]];
  places.forEach((c, j) => {
    const avant = c.style.transform, apres = `rotate(${[-16, 15, 0][j]}deg)`;
    const paquet = `translateY(${j === 2 ? -34 : 0}px) rotate(${[-3, 3, 0][j]}deg)`;
    c.style.transform = apres;
    c.animate([{transform: avant}, {transform: paquet, offset: .45}, {transform: apres}], {duration: 700, easing: 'cubic-bezier(.45,.05,.35,1)'});
    setTimeout(() => c.style.zIndex = j, 315); // l'ordre change quand les cartes sont en paquet
  });
}
setTimeout(melange, 3000 + Math.random() * 3000);
document.querySelector('link[rel=icon]').href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="17 21 66 69" fill="#141415">${face('Halfelin')}</svg>`);

const svg = (body, vb = '0 0 100 100') => `<svg viewBox="${vb}" fill="#141415" aria-hidden="true">${body}</svg>`;
const emb = c => svg(C[c][1]);
document.querySelector('.logo i').innerHTML = svg(face('Halfelin'), '17 21 66 69');
const look = r => apparence(s, Object.keys(R).indexOf(r));
const tete = (r, a = look(r)) => svg(face(r, a));

// Étapes qui remplissent la sacoche : nom, couleur, icône.
const NOM = {classe:'Classe',race:'Espèce',bs:'Backstory',hist:'Historique',trait:'Trait',defaut:'Défaut',but:'But',secret:'Secret',physique:'Physique',vetements:'Vêtements',equip:'Équipement'};
const COL = {classe:'#9ad7f0',race:'#f2a98c',bs:'#ff7a6b',hist:'#f2c14e',trait:'#7bb661',defaut:'#e4572e',but:'#6fa8f5',secret:'#b993e8',physique:'#4fc1b0',vetements:'#f08cc0',equip:'#a9b4c2'};
const ICO = {
 classe:'M12 3 20 6v6c0 5-4 8-8 9-4-1-8-4-8-9V6Z', race:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21a7 7 0 0 1 14 0',
 bs:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zv14', hist:'M4 21V10l8-7 8 7v11ZM10 21v-6h4v6',
 trait:'M12 3l2.5 6 6.5.5-5 4 1.5 6.5-5.5-3.5L6.5 20 8 13.500l-5-4L9.500 9Z', defaut:'M13 2 4 14h7l-1 8 9-12h-7Z',
 but:'M5 22V3h14l-3 5 3 5H5', secret:'M6 11h12v10H6ZM8 11V7a4 4 0 0 1 8 0v4',
 physique:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', vetements:'M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0Z',
 mixte:'M10 16a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9ZM13.200 8.300 19 2.500M14.500 2.500H19V7M10 16v6M7 19h6',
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
const FEMININ = {Gnome:'Gnomette', Goliath:'Goliathe', Halfelin:'Halfeline', Humain:'Humaine', Nain:'Naine', Orc:'Orque', Tieffelin:'Tieffeline', Kobold:'Kobolde', Gobelin:'Gobeline'};
const nomRace = n => s.genre === 'f' && FEMININ[n] || n;
const CLASSES_F = {Clerc:'Clergesse', Druide:'Druidesse', Ensorceleur:'Ensorceleuse', Guerrier:'Guerrière', Magicien:'Magicienne', Moine:'Moniale', Paladin:'Paladine', 'Rôdeur':'Rôdeuse', Roublard:'Roublarde'};
const nomClasse = n => s.genre === 'f' && CLASSES_F[n] || n;
let DATA, s = {}, cur = 'home', last = 'home', options = [], tout = false, retouche = false;
const classe = () => DATA.classes.find(c => c.id === s.classe);
const pack = p => [...p.objets, `${p.po} po`].join(', ');
const proposees = () => classesProposees(s, DATA.races, DATA.classes);
function indiceClasses(){
  if(s.door === 'B' && s.style === 'classique') return `Habituelles pour ton espèce : ${nomRace(montre('race'))}`;
  if(s.door === 'B' && s.style === 'exotique') return `Inattendues pour ton espèce : ${nomRace(montre('race'))}`;
  if(s.door === 'B' && s.faire !== 'aucune') return 'Celles qui font ça bien';
  return `Celles qui collent à « ${g(s.bs.titre)} »`;
}
// Étape narrative : 3 propositions, plus le choix actuel s'il n'en fait pas partie. mine : libellé du champ libre.
const narratif = (titre, mine) => ({titre, mine, kind:'list', plusTard:true, options:() => {
  const {l} = tirage(P, p), v = s[cur];
  if(v !== undefined && v !== LATER && !l.includes(v)) l.push(v);
  return l.map(v => ({v, l:esc(v.own ?? g(v)), p:glyph(cur)}));
}});
const quiz = n => ({titre:QUIZ[n-1].titre, sous:`Question ${n} sur 3`, kind:'list',
  options:() => QUIZ[n-1].reponses.map(([l, p], i) => ({v:String(i), l:g(l), ...(C[p] ? {c:C[p][0], p:emb(p)} : {c:COL[p], p:glyph(p)})}))});

// Un écran par étape de l'arbre (l'ordre et les branches sont dans moteur.js).
// options() : {v: valeur enregistrée, l: libellé, c: couleur, p: illustration}.
const ECRANS = {
 genre:{titre:'Ton perso, c’est plutôt ?', kind:'list', options:() => [
   {v:'h', l:'Un homme', c:'#7bb661', p:tete('Humain', {f:false, v:0})},
   {v:'f', l:'Une femme', c:'#e39a4c', p:tete('Humain', {f:true, v:0})},
   {v:'p', l:'Peu importe', c:'#f2c14e', p:glyph('mixte')},
 ]},
 door:{titre:'Tu pars de quoi ?', kind:'duo', options:() => [
   {v:'A', l:'Une classe', c:'#6fa8f5', p:emb('Magicien')},
   {v:'B', l:'Une espèce', c:'#7bb661', p:tete('Gobelin')},
   {v:'C', l:'Une histoire', c:'#f2c14e', p:glyph('bs')},
   {v:'D', l:'Aucune idée', c:'#f08cc0', p:svg('<circle cx="50" cy="50" r="48"/><path d="M34 38c0-22 34-22 32 0-1 12-16 12-16 27" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><circle cx="50" cy="81" r="7" fill="#fff"/>')},
 ]},
 a2:{titre:'Tu as une idée d’espèce ?', kind:'list', options:() => [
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
       .map(c => ({v:c.id, l:nomClasse(c.nom), c:C[c.nom][0], p:emb(c.nom), pre:p && p.length === 1 && !s.classe})); }},
 race:{titre:'Quelle espèce ?', kind:() => options.length < 6 ? 'illus few' : 'illus races',
   sous:() => !tout && racesProposees(s) ? `Celles qui collent à « ${g(s.bs.titre)} »` : '',
   voirTout:() => !tout && racesProposees(s) && `Voir les ${DATA.races.length}`,
   options:() => { const p = !tout && racesProposees(s);
     return DATA.races.filter(r => !p || p.includes(r.id) || r.id === s.race)
       .map(r => ({v:r.id, l:nomRace(r.nom) + (r.mj ? '<i class="badge">demande à ton MJ</i>' : ''), cls:r.mj ? 'race mj' : 'race',
         p:svg(face(r.nom, look(r.nom)), '-4 -6 108 110'), pre:p && p.length === 1 && !s.race})); }},
 q1:quiz(1), q2:quiz(2), q3:quiz(3),
 hist:{titre:'D’où tu sors ?', sous:'Ton historique officiel', kind:'list', plusTard:true,
   voirTout:() => !tout && `Voir les ${DATA.historiques.length}`,
   options:() => { const p = DATA.historiques.filter(h => h.classes.includes(s.classe)).slice(0, 3);
     return DATA.historiques.filter(h => tout || p.includes(h) || h.id === s.hist)
       .map(h => ({v:h.id, l:`${h.nom}<small>${g(h.description)}</small>`, p:glyph(h.id)})); }},
 trait:narratif('Un trait qui te ressemble', 'Écris le tien'),
 defaut:narratif('Ton plus beau défaut', 'Écris le tien'),
 ame:{titre:'Tu as…', kind:'list', options:() => [
   {v:'but', l:'Un but dans la vie', c:COL.but, p:glyph('but')},
   {v:'secret', l:'Un secret inavouable', c:COL.secret, p:glyph('secret')},
 ]},
 signe:{titre:'On te reconnaît par…', kind:'list', options:() => [
   {v:'physique', l:'Une caractéristique physique', c:COL.physique, p:glyph('physique')},
   {v:'vetements', l:'Un vêtement spécial', c:COL.vetements, p:glyph('vetements')},
 ]},
 but:narratif('Tu cours après quoi', 'Écris le tien'),
 secret:narratif('Personne ne doit savoir', 'Écris le tien'),
 physique:narratif('On remarque quoi en premier', 'Écris le tien'),
 vetements:narratif('Tu portes quoi', 'Écris les tiens'),
 equip:{titre:'Tu emportes quoi ?', kind:'list packs', auHasard:true,
   options:() => classe().packs.map(p => ({v:p.option, l:`Pack ${p.option}${p.objets.length ? `<small>${p.objets.join(' · ')}</small>` : ''}<b>${p.po} pièces d’or</b>`}))},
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
const CFG0 = {serieux:3, type:'mix', hasard:true};
let cfg = {...CFG0}, P = [], p = 0, ecrire = false;
let regle = false; // étape « sérieux » validée pour ce perso
let ouvert = false; // réglage rouvert par son bouton
const enReglage = () => ouvert || (cur === 'bs' && !regle && !s.bs && !ecrire);
const niveau = () => cfg.hasard ? 0 : cfg.serieux;
const nomReglage = () => `Sérieux ${cfg.hasard ? 'au hasard' : virgule(cfg.serieux) + '/5'}`;
const virgule = n => String(n).replace('.', ',');
const nomType = v => TYPES.find(t => t[0] === v)[1];
const nomSerieux = v => Number.isInteger(v) ? NIVEAUX[v-1] : `Entre ${NIVEAUX[Math.floor(v)-1].toLowerCase()} et ${NIVEAUX[Math.ceil(v)-1].toLowerCase()}`;
function tirer(){
  P = paquets(DATA.backstories, s, {serieux:niveau(), type:cfg.type});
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
  const reglages = btn('cfg', `${nomReglage()} · ${nomType(cfg.type)}${icone(REGLETTES)}`, 'chip');
  const ecris = btn('write', crayon + 'Écris la tienne');
  if(!P.length && p >= 0) return `${titre}${reglages}<p class="sub">Aucune histoire avec ces réglages</p><div class="row">${ecris}</div>`;
  const b = p < 0 ? s.bs : carte(P, p), nom = (liste, id) => liste.find(e => e.id === id).nom;
  // seulement ce que le joueur a déjà choisi
  const cl = s.classe && nom(DATA.classes, s.classe), ra = s.race && nom(DATA.races, s.race);
  const illus = cl && ra ? fig(ra, cl, look(ra)) : cl ? emb(cl) : ra ? svg(face(ra, look(ra)), '-4 -6 108 110') : '';
  return `${titre}${reglages}
    <div class="deck"><div class="under"></div><div class="under"></div>
      <div class="swipe${b === s.bs ? ' choisie' : ''}" style="--c:${cl ? C[cl][0] : COL.bs}" aria-live="polite">${illus}
        <b>${g(b.titre)}</b><p>${g(b.texte)}</p><div class="links">Recommandé pour :<br>${b.classes.map(id => nomClasse(nom(DATA.classes, id))).join(', ')}</div>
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
  if(oui){
    const k = cur, a = carteDom.getBoundingClientRect(), c = carteDom.style.getPropertyValue('--c');
    reponse(p < 0 ? s.bs : carte(P, p));
    return envoler(a, c, k);
  }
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

const cadenas = k => {
  if(!s.verrous) return '';
  const oui = s.verrous.includes(k);
  return `<button class="lock" data-lock="${k}" aria-pressed="${oui}" aria-label="${oui ? 'Déverrouiller' : 'Verrouiller'} : ${NOM[k]}">${icone('M6 11h12v10H6ZM8 11V7a4 4 0 0 1 ' + (oui ? '8 0v4' : '7.500-2'))}</button>`;
};
const SEXES = [['h', 'Homme', 'M10 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM14.200 9.800 20 4M15 4h5v5'], ['f', 'Femme', 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM12 15v7M9 19h6']];
const sexe = () => `<div class="sexe" role="group" aria-label="Genre">${SEXES.map(([v, l, d]) => `<button data-genre="${v}" aria-pressed="${s.genre === v}" aria-label="${l}" title="${l}">${icone(d)}</button>`).join('')}</div>`;
// Base de persos commune avec le Minmaxor : même origine, même clé.
const CLE = 'minmaxor.persos';
let idPerso = '', rate = false; // id vide : perso jamais sauvegardé
const adresse = () => `#p=${encoder(s)}${idPerso ? `&id=${idPerso}` : ''}`;
function oublie(){
  idPerso = '';
  history.replaceState(null, '', location.pathname + location.search);
}
// creer = false : met seulement à jour une fiche qui a déjà son histoire. 'oui', 'non' ou 'erreur' (rien n'est écrasé).
function garder(creer){
  let l;
  try { l = JSON.parse(localStorage.getItem(CLE) ?? '[]'); } catch { return 'erreur'; }
  if(!Array.isArray(l)) return 'erreur';
  const i = l.findIndex(x => x?.id === idPerso);
  if(!creer && !l[i]?.histoire) return 'non';
  const id = idPerso || Date.now().toString(36);
  const f = completer(l[i], s, DATA, id, `${nomClasse(montre('classe'))} ${nomRace(montre('race'))}`);
  i < 0 ? l.push(f) : l[i] = f;
  try { localStorage.setItem(CLE, JSON.stringify(l)); } catch { return 'erreur'; }
  idPerso = id;
  history.replaceState(null, '', adresse()); // un rechargement retrouve la même fiche, sans doublon
  return 'oui';
}

function ecranRecap(){
  const garde = idPerso ? garder(false) : 'non', erreur = rate || garde === 'erreur';
  rate = false;
  const sc3 = sousClasse(s, DATA.classes);
  const niv3 = sc3 ? `<div class="f scene"><div><dt>Au niveau 3</dt><dd><i>${esc(sc3.nom)}</i><br>${esc(sc3.description)}</dd></div></div>` : '';
  const rows = sac(s).filter(k => k !== 'classe' && k !== 'race').map(k => {
    const titre = k === 'bs' && s.bs?.titre, t = titre ? g(s.bs.texte) : montre(k);
    return `<div class="f"><div><dt>${NOM[k]}${titre ? ` - <i>${esc(g(titre))}</i>` : ''}</dt>${t ? `<dd>${esc(t)}</dd>` : '<dd class="blank"><span class="sr">À remplir plus tard</span></dd>'}</div>
      <button data-edit="${k}" aria-label="Modifier : ${NOM[k]}">${crayon}</button>${cadenas(k)}</div>`;
  }).join('');
  const cl = montre('classe'), ra = montre('race');
  const sc = scene(DATA.scenes, s).map(([label, t]) => `<dd><small>${label}</small>${esc(g(t))}</dd>`).join('');
  const vers = new URLSearchParams({classe:cl, espece:ra, historique:montre('hist') ?? ''});
  if(idPerso) vers.set('id', idPerso);
  return `<h1 tabindex="-1">Ta carte de perso</h1>
    <div class="sheet"><div class="hero" style="--c:${C[cl][0]}">${fig(ra, cl, look(ra))}${s.verrous ? `<div class="lk"><b>${nomClasse(cl)}</b>${cadenas('classe')}<span>${nomRace(ra)}, niveau 1</span>${cadenas('race')}</div>` : `<b>${nomClasse(cl)}</b><span>${nomRace(ra)}, niveau 1</span>`}${sexe()}<button class="name" data-do="nom">Nom<i>${esc(s.nom ?? '')}</i><span class="sr">${s.nom ? 'Changer' : 'Choisir'}</span>${crayon}</button></div>
      <dl class="fields">${rows}<div class="f scene"><div><dt>Ma première scène</dt>${sc}</div></div>${niv3}</dl></div>
    <div class="row acts">${btn('print', icone('M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6Z') + 'Imprimer', 'primary')}
      ${btn('save', garde === 'oui' ? '✓ Sauvegardé' : 'Sauvegarder')}
      <a class="btn" href="https://thibaut-charron.com/minmaxor/#${esc(vers.toString())}"><span>Envoyer vers le <i>Minmaxor</i></span></a>
      <button class="btn" data-edit="classe">Changer de classe</button><button class="btn" data-edit="race">Changer d’espèce</button>
      ${erreur ? '<p class="echec" role="alert">Sauvegarde impossible : le stockage du navigateur est plein, bloqué ou illisible</p>' : ''}
      ${s.verrous ? `<p class="relance">Tu peux verrouiller les aspects que tu aimes avec les cadenas et ${btn('relance', 'Relancer le reste')}</p>` : ''}</div>`;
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

// La fiche enregistrée fait foi : ni une vieille adresse ni une page en cache ne doivent l'écraser.
function enregistre(id){
  let f;
  try { f = JSON.parse(localStorage.getItem(CLE)).find(x => x?.id === id); } catch {}
  const etat = f?.histoire && decoder(f.histoire, DATA);
  if(!etat) return null;
  // Nom et genre ont pu changer dans le Minmaxor.
  if(f.nom) etat.nom = f.nom;
  if(f.fem) etat.genre = 'f'; else if(etat.genre === 'f') etat.genre = 'h';
  return etat;
}
function ouvrirLien(){
  const h = location.hash, recu = new URLSearchParams(h.slice(1));
  const id = /^[a-z0-9]{1,16}$/.test(recu.get('id') ?? '') ? recu.get('id') : '';
  const fiche = id && enregistre(id);
  const minmaxor = !fiche && h.startsWith('#classe=') && depuisMinmaxor(h.slice(1), DATA);
  const etat = fiche || minmaxor || (h.startsWith('#p=') && decoder(recu.get('p'), DATA));
  if(!etat) return;
  idPerso = id;
  if(minmaxor) etat.graine = Math.floor(Math.random() * 8);
  montrer(etat, minmaxor ? ouverte(etat) : 'recap');
}
function montrer(etat, ecran){
  document.querySelectorAll('dialog[open]').forEach(d => { d.onclose = null; d.close(); });
  s = etat; regle = false; retouche = false; cur = ecran; last = null; render();
}
// « Précédent » peut rendre la page en cache, avec un perso périmé.
addEventListener('pageshow', e => {
  const etat = e.persisted && DATA && idPerso && enregistre(idPerso);
  if(etat) montrer(etat, 'recap');
});
addEventListener('hashchange', () => { if(DATA) ouvrirLien(); });
// Même onglet : le perso reste dans l’adresse, « Précédent » le retrouve.
document.addEventListener('click', e => { if(e.target.closest('a[href*="/minmaxor/"]') && Object.keys(s).length) history.replaceState(null, '', adresse()); });

function ecran(k){
  // le réglage prend la place de l'étape (render y pose le formulaire)
  if(enReglage()){ const t = k === 'bs' ? 'Quelle est ton histoire ?' : ECRANS[k].titre; return `<h1 tabindex="-1">${typeof t === 'function' ? t() : t}</h1><div class="panneau"></div>`; }
  if(k === 'bs') return ecranBs();
  if(k === 'recap') return ecranRecap();
  const e = ECRANS[k], val = x => typeof x === 'function' ? x() : x, plusTard = btn('later', 'Je verrai plus tard', 'quiet');
  if(e.mine && ecrire) return `<h1 tabindex="-1">${e.titre}</h1>${formulaire(k, e.mine, 'Revenir aux propositions')}<div class="row">${plusTard}</div>`;
  options = e.options();
  const titre = val(e.titre), sous = val(e.sous), voirTout = val(e.voirTout);
  return `<h1 tabindex="-1">${titre}</h1>${sous ? `<p class="sub">${sous}</p>` : ''}${e.mine ? btn('cfg', nomReglage() + icone(REGLETTES), 'chip') : ''}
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
    tout = false; ouvert = false; cfgAvant = undefined; ecrire = s[cur]?.own !== undefined;
    if(cur === 'bs') tirer();
    else if(ECRANS[cur]?.mine){ P = propositions(DATA.narratif, cur, s, DATA.classes, niveau()); p = 0; }
  }
  etape.classList.toggle('fixe', cur === last);
  const accueil = cur === 'home';
  home.hidden = !accueil; etape.hidden = accueil;
  document.querySelector('header .nav').hidden = accueil;
  document.querySelector('.bag').hidden = accueil;
  reserve.append(reglage); // à l'abri avant de vider l'écran
  etape.innerHTML = accueil ? '' : ecran(cur);
  const panneau = etape.querySelector('.panneau');
  if(panneau){ panneau.append(reglage); remplitCfg(); }
  if(cur !== last){
    scrollTo(0, 0);
    if(cur === 'recap' && fete){ feux(fete); dejaFete = true; }
    fete = 0;
    (accueil ? home : etape).querySelector('h1')?.focus({preventScroll:true});
    last = cur;
  }
  const fini = cur !== 'recap' && ouverte(s) === 'recap';
  document.querySelector('.pouch .res').hidden = !fini;
  document.querySelector('.pouch .r').hidden = fini;
  document.querySelector('.pouch .r').textContent = `${sac(s).filter(k => s[k] !== undefined).length} sur ${sac(s).length}`;
  [...slots.children].forEach(b => {
    const k = b.dataset.edit, v = s[k];
    b.hidden = !sac(s).includes(k);
    b.className = 'slot' + (v === LATER ? ' later' : v !== undefined ? ' on' : '') + (k === cur ? ' cur' : '');
    b.disabled = v === undefined;
    b.title = v === undefined ? `${NOM[k]}, pas encore choisi` : `Modifier ${NOM[k]} : ${k === 'race' && montre(k) ? nomRace(montre(k)) : k === 'classe' && montre(k) ? nomClasse(montre(k)) : montre(k) || 'plus tard'}`;
    b.setAttribute('aria-label', b.title);
  });
}
function confirme(suite){
  const d = document.getElementById('ask');
  d.returnValue = '';
  d.onclose = () => { if(d.returnValue === 'ok'){ oublie(); cfg = {...CFG0}; regle = false; suite(); } };
  d.showModal();
}
let fete = 0, dejaFete = false; // feux d'artifice à l'arrivée sur le récap : 2 au bout du parcours, 1 pour un perso au hasard
function reponse(v){
  if(retouche){ retoucher(s, cur, v, DATA.classes); retouche = false; cur = 'recap'; return render(); }
  repondre(s, cur, v, DATA);
  cur = ouverte(s); if(cur === 'recap' && !dejaFete) fete = 2; render();
}

// Petits feux d'artifice sur les côtés : n = 1 d'un côté au hasard, 2 des deux côtés.
function feux(n){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const cote = Math.random() < .5 ? 0 : 1, cols = ['#f2c14e', '#e4572e', '#4aa3a2', '#b58ad8', '#ededed'];
  for(let j = 0; j < n; j++) setTimeout(() => {
    const x = innerWidth * ((j + cote) % 2 ? .85 : .15), y = innerHeight * (.2 + Math.random() * .2), col = cols[Math.floor(Math.random() * cols.length)];
    for(let i = 0; i < 22; i++){
      const s = document.createElement('div'), ang = i / 22 * 2 * Math.PI, d = 50 + Math.random() * 30;
      s.style.cssText = `position:fixed;left:0;top:0;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:${i % 3 ? col : '#f2c14e'};box-shadow:0 0 6px currentColor;z-index:20;pointer-events:none`;
      document.body.append(s);
      s.animate([{transform: `translate(${x}px,${y}px)`, opacity: 1}, {transform: `translate(${x + Math.cos(ang) * d}px,${y + Math.sin(ang) * d}px)`, opacity: 1, offset: .55}, {transform: `translate(${x + Math.cos(ang) * d * 1.1}px,${y + Math.sin(ang) * d * 1.1 + 28}px) scale(0)`, opacity: 0}],
        {duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.1,.8,.3,1)'}).finished.then(() => s.remove());
    }
  }, j * 260);
}

// La tuile choisie se replie en rond, file dans la sacoche, l'onglet se lève et des étincelles jaillissent.
function envoler(a, couleur, k){
  const slot = slots.querySelector(`[data-edit="${k}"]`);
  if(!slot || slot.hidden || !slot.classList.contains('on') || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  slot.classList.remove('on');
  const b = slot.getBoundingClientRect(), R = 11, at = (x, y, z = 1) => `translate(${x}px,${y}px) scale(${z})`;
  const sx = a.left + a.width / 2, sy = a.top + a.height / 2, ex = b.left + b.width / 2, ey = document.querySelector('.pouch').getBoundingClientRect().top - 22;
  const el = document.createElement('div');
  el.style.cssText = `position:fixed;left:0;top:0;z-index:20;pointer-events:none;background:${couleur};width:${a.width}px;height:${a.height}px;margin:${-a.height / 2}px 0 0 ${-a.width / 2}px;border-radius:16px`;
  document.body.append(el);
  el.animate([{transform: at(sx, sy), borderRadius: '16px'}, {transform: at(sx, sy, .9), borderRadius: '16px', offset: .25}, {transform: at(sx, sy), width: R * 2 + 'px', height: R * 2 + 'px', margin: `${-R}px 0 0 ${-R}px`, borderRadius: '50%'}],
    {duration: 220, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards'}).finished
  .then(() => el.animate([{transform: at(sx, sy)}, {transform: at((sx + ex) / 2, Math.min(sy, ey) - 70, 1.15), offset: .5}, {transform: at(ex, ey, .85)}],
    {duration: 420, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards'}).finished)
  .then(() => {
    slot.classList.add('on');
    el.animate([{transform: at(ex, ey, .85), opacity: 1}, {transform: at(ex, ey, 1.6), opacity: .9, offset: .3}, {transform: at(ex, ey, 0), opacity: 0}], {duration: 260, easing: 'ease-out'}).finished.then(() => el.remove());
    for(let i = 0; i < 9; i++){
      const s = document.createElement('div'), ang = -Math.PI / 2 + (i / 8 - .5) * Math.PI * 1.3 + (Math.random() - .5) * .3, d = 28 + Math.random() * 34, dx = Math.cos(ang) * d, dy = Math.sin(ang) * d, z = .6 + Math.random() * .8;
      s.style.cssText = 'position:fixed;left:0;top:0;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#f2c14e;box-shadow:0 0 6px #f2c14e;z-index:20;pointer-events:none';
      document.body.append(s);
      s.animate([{transform: at(ex, ey, z), opacity: 1}, {transform: at(ex + dx, ey + dy, z), opacity: 1, offset: .6}, {transform: at(ex + dx * 1.1, ey + dy * 1.1 + 12, 0), opacity: 0}],
        {duration: 380 + Math.random() * 200, easing: 'cubic-bezier(.2,.7,.3,1)'}).finished.then(() => s.remove());
    }
  }).catch(() => { el.remove(); slot.classList.add('on'); });
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.nom) return choisirNom(b.dataset.nom);
  if(b.dataset.i){
    const k = cur, a = b.getBoundingClientRect(), c = b.style.getPropertyValue('--c');
    reponse(options[b.dataset.i].v);
    return envoler(a, c, k);
  }
  if(b.dataset.edit){ retouche = cur === 'recap' && ['classe','race'].includes(b.dataset.edit); cur = b.dataset.edit; return render(); }
  if(b.dataset.genre){ s.genre = b.dataset.genre; render(); return etape.querySelector(`[data-genre=${s.genre}]`).focus({preventScroll:true}); }
  if(b.dataset.lock){ verrouiller(s, b.dataset.lock); render(); return etape.querySelector(`[data-lock=${b.dataset.lock}]`).focus({preventScroll:true}); }
  const a = b.dataset.do;
  if(a === 'accueil'){ if(cur !== 'home'){ retouche = false; cur = 'home'; render(); } } // rien n'est effacé
  else if(a === 'start'){s.graine ??= Math.floor(Math.random() * 8); cur = ouverte(s); render(); }
  else if(a === 'surprise'){
    const go = () => { oublie(); s = surprendre({}, DATA); cur = 'recap'; last = null; fete = 1; render(); };
    if(Object.keys(s).some(k => k !== 'graine')) confirme(go); else go();
  }
  else if(a === 'relance'){ oublie(); s = surprendre(s, DATA); redessine('relance'); }
  else if(a === 'back'){
    if(retouche){ retouche = false; cur = 'recap'; return render(); }
    if(ouvert) return fermeReglage();
    if((cur === 'bs' || ECRANS[cur]?.mine) && ecrire && s[cur]?.own === undefined){ ecrire = false; return redessine('write'); }
    if(cur === 'bs' && regle && !s.bs){ regle = false; return redessine('back'); }
    cur = precedente(s, cur); render();
  }
  else if(a === 'yes' || a === 'no') decide(a === 'yes');
  else if(a === 'more'){ p = cur !== 'bs' ? tirage(P, p).fin : p < 0 ? 0 : p - p % taille(P) + taille(P); redessine('more'); }
  else if(a === 'write'){ ecrire = true; render(); etape.querySelector('textarea').focus(); }
  else if(a === 'cards'){ ecrire = false; redessine('write'); }
  else if(a === 'cfg') ouvreReglage(b);
  else if(a === 'all'){ tout = true; render(); etape.querySelector('h1').focus({preventScroll:true}); }
  else if(a === 'later') reponse(LATER);
  else if(a === 'resultat'){ retouche = false; cur = 'recap'; render(); }
  else if(a === 'print') print();
  else if(a === 'save'){
    rate = garder(true) !== 'oui';
    document.getElementById('copie').textContent = rate ? '' : 'Perso sauvegardé';
    redessine('save');
  }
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
  else if(a === 'reset') confirme(() => { s = {}; dejaFete = false; retouche = false; cur = 'home'; render(); });
});

const reserve = document.getElementById('cfg'), rS = document.getElementById('r-serieux'), rT = document.getElementById('r-type'), cH = document.getElementById('c-hasard');
// Un seul formulaire, rangé dans #cfg quand l'écran de réglage n'est pas affiché.
const reglage = reserve.querySelector('form');
let cfgAvant;
function montreCfg(){
  document.getElementById('o-serieux').textContent = cfg.hasard ? 'Tous les niveaux mélangés' : `${virgule(cfg.serieux)} · ${nomSerieux(cfg.serieux)}`;
  document.getElementById('o-type').textContent = nomType(cfg.type);
  rS.classList.toggle('eteint', cfg.hasard);
}
function remplitCfg(){
  cfgAvant ??= {...cfg};
  rS.value = cfg.serieux; rT.value = TYPES.findIndex(t => t[0] === cfg.type); cH.checked = cfg.hasard;
  // le type ne sert qu'aux backstories
  rT.parentElement.hidden = cur !== 'bs';
  document.getElementById('cfg-t').textContent = cur === 'bs' ? 'Quel genre d’histoire ?' : 'Quel genre de propositions ?';
  reglage.querySelector('.btn').textContent = cur === 'bs' ? 'Voir les histoires' : 'Voir les propositions';
  montreCfg();
}
reglage.addEventListener('input', e => {
  if(e.target === rS) cH.checked = false; // bouger le curseur, c'est choisir un niveau
  cfg = {serieux:+rS.value, type:TYPES[rT.value][0], hasard:cH.checked};
  montreCfg();
});
function ouvreReglage(chip){
  const de = chip.getBoundingClientRect();
  ouvert = true; render();
  const panneau = reglage.parentElement;
  glisse(panneau, de, panneau.getBoundingClientRect(), panneau, true);
}
function fermeReglage(){
  const panneau = reglage.parentElement, de = panneau.getBoundingClientRect(), modele = panneau.cloneNode(true);
  const change = ['serieux','type','hasard'].some(k => cfg[k] !== cfgAvant[k]);
  regle = true; ouvert = false; cfgAvant = undefined;
  if(change){ if(cur === 'bs') tirer(); else { P = propositions(DATA.narratif, cur, s, DATA.classes, niveau()); p = 0; } }
  redessine('cfg');
  const chip = etape.querySelector('[data-do=cfg]');
  if(chip) glisse(modele, de, chip.getBoundingClientRect(), chip, false);
}
reglage.addEventListener('submit', e => { e.preventDefault(); fermeReglage(); });
// Le panneau et le bouton de réglage se transforment l'un en l'autre, pour montrer où retrouver le réglage.
function glisse(modele, de, vers, cible, ouvre){
  const arrivee = () => (ouvre ? cH : cible).focus({preventScroll:true});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return arrivee();
  const el = modele.cloneNode(true), boite = (r, rayon) => ({left:r.left + 'px', top:r.top + 'px', width:r.width + 'px', height:r.height + 'px', borderRadius:rayon});
  el.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
  el.classList.add('fantome'); el.setAttribute('aria-hidden', 'true'); el.inert = true;
  el.firstElementChild.style.width = (ouvre ? vers : de).width - 48 + 'px'; // le contenu ne se réarrange pas en route
  document.body.append(el);
  cible.style.visibility = 'hidden';
  const bouts = [boite(de, ouvre ? '10px' : '16px'), boite(vers, ouvre ? '16px' : '10px')];
  el.firstElementChild.animate({opacity:ouvre ? [0, 1] : [1, 0]}, {duration:ouvre ? 300 : 150, fill:'both'});
  el.animate(bouts, {duration:300, easing:'cubic-bezier(.65,0,.35,1)', fill:'both'}).finished
    .finally(() => {
      el.remove(); cible.style.visibility = ''; arrivee();
      if(!ouvre) cible.animate([{transform:'scale(1)'}, {transform:'scale(1.1)', boxShadow:'0 0 0 3px var(--t1)'}, {transform:'scale(1)'}], {duration:250, easing:'ease-out'});
    });
}

etape.addEventListener('input', e => {
  if(e.target.id === 'own') e.target.form.querySelector('.btn').disabled = !e.target.value.trim();
});
etape.addEventListener('submit', e => {
  if(e.target === reglage) return;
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
  if(e.key === 'Escape' && ouvert && !document.querySelector('dialog[open]')) return fermeReglage();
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
Promise.all([json('classes'), json('races'), json('historiques'), json('noms'), json('scenes'), parNiveau('backstories'), parNiveau('narratif')])
  .then(([classes, races, historiques, noms, scenes, backstories, narratif]) => {
    DATA = {classes, races, historiques, noms, scenes, backstories, narratif};
    document.querySelectorAll('.home .btn').forEach(b => b.disabled = false);
    ouvrirLien();
  })
  .catch(e => { console.error(e); document.querySelector('.error').hidden = false; });
