// node data/check-moteur.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {SAC, completer, sac, sousClasse, accord, decoder, encoder, depuisMinmaxor, taille, tirage, expert, collection, LATER, apparence, carte, colle, paquets, propositions, scene, classesProposees, racesProposees, etapes, ouverte, precedente, repondre, retoucher, surprendre, verrouiller } from '../app/moteur.js';
const json = f => JSON.parse(readFileSync(new URL(`../app/data/${f}.json`, import.meta.url), 'utf8'));
const H = json('historiques'), RA = json('races'), CL = json('classes');
const NA = [1,2,3,4,5].map(n => json(`narratif/${n}`)), D = {historiques:H, classes:CL, narratif:NA};
const prop = s => classesProposees(s, RA, CL);
const bs = {classes:['guerrier'], races:['orc']};
const va = (s, ...paires) => { for (const [k, v] of paires) { assert.equal(ouverte(s), k); repondre(s, k, v, D); } return s; };
const tronc = [['hist','soldat'],['trait',LATER],['defaut',LATER],['ame','secret'],['secret',LATER],['signe','vetements'],['vetements',LATER],['equip','A']];
const C = ['classe','guerrier'], R = ['race','orc'], B = ['bs',bs];

// toutes les branches de l'arbre arrivent au récap
const branches = [
  [['door','A'], C, ['a2','oui'], R, B],
  [['door','A'], C, ['a2','histoire'], ['amb','magie'], B, R],
  [['door','A'], C, ['a2','sais'], B, R],
  [['door','B'], R, ['style','classique'], C, B],
  [['door','B'], R, ['style','exotique'], C, B],
  [['door','B'], R, ['style','sais'], ['faire','bagarre'], C, B],
  [['door','B'], R, ['style','sais'], ['faire','aucune'], B, C],
  [['door','C'], ['amb','hasard'], B, C, R],
  [['door','D'], ['q1','0'], ['q2','1'], ['q3','2'], B, C, R],
];
const G = ['genre','p'], neuf = () => ({genre:'p'});
for (const b of branches) assert.equal(ouverte(va({}, G, ...b, ...tronc)), 'recap', JSON.stringify(b));

const fini = () => va(neuf(), ...branches[0], ...tronc);
let s;
// retour
assert.equal(precedente({}, 'genre'), 'home');
assert.equal(precedente({}, 'door'), 'genre');
assert.equal(precedente(fini(), 'recap'), 'equip');
assert.equal(precedente({door:'C'}, 'bs'), 'amb');
// même réponse : rien ne bouge
s = fini(); repondre(s, 'door', 'A', D); assert.deepEqual(s, fini());
// autre porte : tout saute, sauf les textes écrits
s = fini(); s.secret = {own:'x'}; repondre(s, 'door', 'C', D);
assert.equal(ouverte(s), 'amb'); assert.deepEqual(s.secret, {own:'x'}); assert.equal(s.trait, undefined);
// ce qui ne dépend pas reste
s = fini(); repondre(s, 'trait', 'calme', D); assert.equal(ouverte(s), 'recap');
s = fini(); repondre(s, 'a2', 'sais', D);
assert.equal(s.race, undefined); assert.equal(s.bs, undefined); assert.equal(s.classe, 'guerrier'); assert.equal(s.equip, 'A');
// classe incompatible : backstory, pack et historique suggéré sautent
s = fini(); repondre(s, 'classe', 'magicien', D);
assert.deepEqual([s.bs, s.equip, s.hist, s.race, s.trait], [undefined, undefined, undefined, 'orc', LATER]);
// historique pris hors suggestions : gardé
s = fini(); s.hist = 'sage'; repondre(s, 'classe', 'clerc', D); assert.equal(s.hist, 'sage');
// classe effacée par une dépendance puis rechoisie : même classe garde le pack, autre classe non
for (const [c, pack] of [['guerrier','A'], ['magicien',undefined]]) {
  s = va(neuf(), ...branches[3], ...tronc); repondre(s, 'style', 'exotique', D);
  assert.equal(s.classe, undefined);
  repondre(s, 'classe', c, D); assert.equal(s.equip, pack);
}
// première classe choisie après la backstory, hors de ses classes : backstory gardée
s = va(neuf(), ['door','C'], ['amb','magie'], B, ['classe','barde']); assert.equal(s.bs, bs);
// race : efface la backstory seulement si elle a été choisie avant elle
s = fini(); repondre(s, 'race', 'elfe', D); assert.equal(s.bs, undefined);
s = va(neuf(), ...branches[7], ...tronc); repondre(s, 'race', 'elfe', D); assert.equal(s.bs, bs);
// backstory écrite : jamais effacée
s = fini(); s.bs = {own:'ma vie'}; repondre(s, 'classe', 'magicien', D); assert.deepEqual(s.bs, {own:'ma vie'});
// plus de « faire = aucune » : la classe repasse avant la backstory
assert.ok(etapes({door:'B', style:'classique'}).indexOf('classe') < etapes({door:'B', style:'classique'}).indexOf('bs'));

// genre : le changer ne fait rien sauter, changer de porte le garde
s = fini(); repondre(s, 'genre', 'f', D); assert.deepEqual(s, {...fini(), genre:'f'});
repondre(s, 'door', 'C', D); assert.equal(s.genre, 'f');
// visages : genre imposé, mélange en « peu importe », couleurs qui varient avec la graine
for (let g = 0; g < 8; g++) {
  const l = genre => RA.map((_, i) => apparence({genre, graine:g}, i).f);
  assert.ok(l('f').every(Boolean) && !l('h').some(Boolean));
  assert.ok(l('p').includes(true) && l('p').includes(false));
}
assert.equal(new Set([0,2,4,6].map(g => apparence({graine:g}, 10).v % 4)).size, 4);

// classes proposées : seulement après une backstory de la liste
assert.equal(prop({door:'C', bs}), bs.classes);
assert.equal(prop({door:'B', style:'sais', faire:'aucune', bs}), bs.classes);
assert.equal(prop({door:'A', bs}), null);
assert.equal(prop({door:'C', bs:{own:'ma vie'}}), null);
// porte Race : classes selon le style, puis selon ce qu'on veut faire
assert.deepEqual(prop({door:'B', race:'orc', style:'classique'}), ['barbare','guerrier','rodeur']);
assert.deepEqual(prop({door:'B', race:'orc', style:'exotique'}), ['magicien','barde','moine']);
assert.deepEqual(prop({door:'B', race:'orc', style:'sais', faire:'magie'}), ['clerc','ensorceleur','magicien','occultiste']);
// races proposées : seulement après une backstory de la liste
assert.equal(racesProposees({door:'C', bs}), bs.races);
assert.equal(racesProposees({door:'A', a2:'sais', bs}), bs.races);
assert.equal(racesProposees({door:'A', a2:'oui', bs}), null);
assert.equal(racesProposees({door:'B', bs}), null);
assert.equal(racesProposees({door:'C', bs:{own:'ma vie'}}), null);

// backstories proposées
const b = (titre, classes, races, ambiances, type = 'quete') => ({titre, classes:[classes], races:[races], ambiances:[ambiances], type});
const lot = (n, ...a) => Array.from({length:n}, (_, i) => b(`${a.join('-')}-${i}`, ...a));
const tire = (entrees, etat, cfg = {serieux:3, type:'quete'}) => paquets([[], [], entrees, [], []], etat, cfg).flat();
const moi = {classe:'guerrier', race:'orc', amb:'magie'};
const exact = lot(10, 'guerrier','orc','magie'), autreAmb = lot(4, 'guerrier','orc','bagarre'), autreRace = lot(6, 'guerrier','elfe','magie'), autreClasse = lot(9, 'barde','orc','magie');
// assez de matchs exacts : eux seuls
assert.deepEqual(new Set(tire([...exact, ...autreAmb, ...autreRace, ...autreClasse], moi)), new Set(exact));
// trop peu : on lâche l'ambiance d'abord, meilleurs matchs en tête, la race tient
let t = tire([...autreAmb, ...autreRace, ...exact.slice(0, 6)], moi);
assert.deepEqual(new Set(t), new Set([...exact.slice(0, 6), ...autreAmb]));
assert.deepEqual(new Set(t.slice(0, 6)), new Set(exact.slice(0, 6)));
// toujours trop peu : puis la race
t = tire([...autreRace, exact[0], ...autreAmb], moi);
assert.equal(t[0], exact[0]);
assert.deepEqual(new Set(t.slice(1, 5)), new Set(autreAmb));
assert.deepEqual(new Set(t.slice(5)), new Set(autreRace));
// jamais la classe
assert.deepEqual(tire(autreClasse, moi), []);
// hasard : pas de filtre d'ambiance
assert.equal(tire([...exact, ...autreAmb], {...moi, amb:'hasard'}).length, 14);
// type
const deux = [...lot(6, 'guerrier','orc','magie'), ...lot(6, 'guerrier','orc','magie','petrin')];
assert.ok(tire(deux, moi).every(x => x.type === 'quete'));
assert.ok(tire(deux, moi, {serieux:3, type:'petrin'}).every(x => x.type === 'petrin'));
let P = paquets([[], [], deux, [], []], moi, {serieux:3, type:'mix'});
for (let p = 0; p < 20; p++) assert.equal(carte(P, p).type, p % 2 ? 'petrin' : 'quete');
// demi-cran : parts égales des deux niveaux voisins, même avec des paquets de tailles différentes
const n3 = lot(4, 'guerrier','orc','magie'), n4 = lot(11, 'guerrier','orc','magie');
P = paquets([[], [], n3, n4, []], moi, {serieux:3.5, type:'quete'});
for (let p = 0; p < 60; p += 2) { assert.ok(n3.includes(carte(P, p))); assert.ok(n4.includes(carte(P, p + 1))); }
// au hasard (0) : les 5 niveaux mélangés, une main les couvre tous
const cinq = [1,2,3,4,5].map(() => lot(6, 'guerrier','orc','magie'));
P = paquets(cinq, moi, {serieux:0, type:'quete'});
assert.equal(new Set([0,1,2,3,4].map(p => cinq.findIndex(l => l.includes(carte(P, p))))).size, 5);
// porte D : les points du quiz classent les backstories, sans en écarter, hasard à score égal
const trois = [...lot(4, 'guerrier','orc','autre'), ...lot(4, 'guerrier','orc','magie'), ...lot(4, 'guerrier','orc','bagarre')];
for (const [amb, q1, q2, q3] of [['bagarre','0','0','1'], ['magie','2','1','0'], ['autre','1','2','2']]) {
  t = tire(trois, {door:'D', q1, q2, q3});
  assert.equal(t.length, 12);
  assert.ok(t.slice(0, 4).every(x => x.ambiances[0] === amb), amb);
}
const bag = {door:'D', q1:'0', q2:'0', q3:'1'};
assert.ok(new Set(Array.from({length:200}, () => tire(trois, bag)[0])).size > 1);
// la race choisie après coup passe avant le score
t = tire([...lot(10, 'guerrier','elfe','bagarre'), ...lot(10, 'guerrier','orc','magie')], {...bag, race:'orc'});
assert.ok(t.length === 10 && t.every(x => x.races[0] === 'orc'));
// vraies données : quels que soient classe et réglages, toute main (10 cartes, moins si un paquet est court) est sans doublon, en boucle
const BS = [1,2,3,4,5].map(n => json(`backstories/${n}`));
let mains = 0;
for (const classe of [undefined, ...CL.map(c => c.id)])
  for (const race of [undefined, 'orc', 'fee'])
    for (let serieux = 1; serieux <= 5; serieux += .5)
      for (const type of ['quete','mix','petrin']) {
        for (const etat of [{classe, race, amb:'bagarre'}, {...bag, classe, race}]) {
          P = paquets(BS, etat, {serieux, type});
          for (let h = 0; h < 40; h++, mains++) {
            const main = [...Array(taille(P)).keys()].map(i => carte(P, h * taille(P) + i));
            assert.equal(new Set(main).size, taille(P), `${etat.door} ${classe} ${race} ${serieux} ${type}`);
            assert.ok(main.every(x => !classe || x.classes.includes(classe)));
          }
        }
      }

// narratif : filtre par tags
const moiN = {classe:'guerrier', race:'orc'};
for (const [e, ok] of [['libre', true], [['x','guerrier'], true], [['x','barde bagarre'], true], [['x','magie'], false], [['x','barde'], false], [['x','elfe orc'], true], [['x','elfe'], false]])
  assert.equal(colle(e, moiN, CL), ok, JSON.stringify(e));
// niveau : un cran ne tire que dans son niveau, un demi-cran alterne les deux voisins
const faux = [1,2,3,4,5].map(n => ({trait:[n+'a', n+'b', n+'c', [n+'non', 'barde'], [n+'oui', 'orc']]}));
assert.deepEqual(propositions(faux, 'trait', moiN, CL, 3).map(l => [...l].sort()), [['3a','3b','3c','3oui']]);
for (let p = 0, i = 0; i < 30; i++) {
  const t = tirage([['Tu es spécialiste en a','Tu es {expert|experte} en b','c','Tu es {diplômé|diplômée} en d','e']], p);
  assert.equal(t.l.length, 3); assert.ok(t.l.filter(expert).length <= 1); p = t.fin;
}
for (const c of CL) for (let n = 1; n <= 5; n++) {
  const Q = propositions(NA, 'trait', {classe:c.id, race:'orc'}, CL, n);
  for (let p = 0, h = 0; h < 100; h += 5) {
    let avec = 0, coll = 0;
    for (let i = 0; i < 5; i++) { const t = tirage(Q, p); avec += t.l.some(expert); coll += t.l.some(collection); p = t.fin; }
    assert.equal(coll, 1, '1 tirage de traits sur 5 a une collection');
    assert.equal(avec, 2, '2 tirages de traits sur 5 ont un expert');
  }
}
P = propositions(faux, 'trait', moiN, CL, 3.5);
for (let p = 0; p < 40; p++) assert.equal(carte(P, p)[0], p % 2 ? '4' : '3');
// vraies données : toute page de 3 est sans doublon, en boucle
for (const c of CL) for (let serieux = 1; serieux <= 5; serieux += .5) for (const k of Object.keys(NA[0])) {
  P = propositions(NA, k, {classe:c.id, race:'orc'}, CL, serieux);
  for (let p = 0; p < 300; p += 3) assert.equal(new Set([0,1,2].map(i => carte(P, p + i))).size, 3);
}
// changement de classe ou de race : seules les réponses dont les tags ne collent plus sautent
const nar = {...D, narratif:[{trait:[['de guerrier','guerrier']], defaut:[['de bagarre','bagarre']], but:[['d’orc','orc']], secret:['libre'], physique:[['de guerrier 2','guerrier']], vetements:[['d’elfe','elfe']]}]};
const avant = () => ({classe:'guerrier', race:'orc', trait:'de guerrier', defaut:'de bagarre', but:'d’orc', secret:'libre', physique:{own:'de guerrier 2'}, vetements:LATER});
const apres = (k, v) => { const e = avant(); repondre(e, k, v, nar); return [e.trait, e.defaut, e.but, e.secret, e.physique, e.vetements]; };
const garde = [{own:'de guerrier 2'}, LATER];
assert.deepEqual(apres('classe', 'barbare'), [undefined, 'de bagarre', 'd’orc', 'libre', ...garde]);
assert.deepEqual(apres('classe', 'magicien'), [undefined, undefined, 'd’orc', 'libre', ...garde]);
assert.deepEqual(apres('race', 'elfe'), ['de guerrier', 'de bagarre', undefined, 'libre', ...garde]);
// race effacée par une dépendance : rien n'est jugé avant qu'elle soit rechoisie
s = avant(); delete s.race; repondre(s, 'classe', 'barbare', nar);
assert.equal(s.but, 'd’orc');
repondre(s, 'race', 'elfe', nar); assert.equal(s.but, undefined);

// accord au genre : féminin seulement en « f », et aucune accolade, « | » ou « · » ne survit dans les vraies données
assert.equal(accord('{Le roi|La reine} est {seul|seule}', 'f'), 'La reine est seule');
for (const g of ['h', 'p', undefined]) assert.equal(accord('{Le roi|La reine} est {seul|seule}', g), 'Le roi est seul');
const textes = v => typeof v === 'string' ? [v] : Object.values(v).flatMap(textes);
for (const t of textes([H, NA, BS])) for (const g of ['h', 'f']) assert.doesNotMatch(accord(t, g), /[{}|·]/, t);

// étapes au choix : une seule des deux, et un lien d'avant retrouve son choix
s = fini(); assert.deepEqual(sac(s), ['classe','race','bs','hist','trait','defaut','secret','vetements','equip']);
repondre(s, 'ame', 'but', D); assert.equal(ouverte(s), 'but');

// lien partageable
const DL = {...D, races:RA, backstories:BS}, b0 = BS[2][5], code = o => Buffer.from(JSON.stringify(o)).toString('base64url');
assert.equal(new Set(BS.flat().map(x => x.titre)).size, BS.flat().length, 'titres de backstories uniques');
const perso = {genre:'f', graine:5, door:'A', classe:'guerrier', _classe:'guerrier', a2:'oui', race:'orc', bs:b0, hist:LATER,
  ame:'secret', signe:'physique',
  trait:NA.flatMap(n => n.trait).map(e => Array.isArray(e) ? e[0] : e).find(t => /[éèà’]/.test(t)),
  defaut:{own:'Trop bavarde, ça m’a coûté cher 🐉'}, but:LATER, secret:{own:'<b>rien</b>'}, physique:LATER, vetements:LATER, equip:'A', nom:'Élodie'};
let lu = decoder(encoder(perso), DL);
assert.deepEqual(lu, perso); assert.equal(lu.bs, b0); assert.equal(ouverte(lu), 'recap');
assert.match(encoder(perso), /^[\w-]+$/);
lu = decoder(code({secret:{own:'x'}, but:LATER, vetements:LATER}), DL); assert.deepEqual([lu.ame, lu.signe], ['secret', 'vetements']);
for (const x of ['', '%%%', 'bm9u', code(null), code(12), code({}), Buffer.from([255, 254]).toString('base64url')]) assert.equal(decoder(x, DL), null, x);
assert.deepEqual(decoder(code({genre:'h', classe:'<img onerror=alert(1)>', _classe:'x', race:'<svg>', bs:{titre:'<script>', texte:'x'}, hist:'nope', trait:'<i>x</i>', equip:'A', graine:99, door:'Z', q1:4, nom:'x'.repeat(501), but:{own:12}, secret:{own:'ok', titre:'<script>'}, inconnu:1}), DL), {genre:'h', secret:{own:'ok'}, ame:'secret'});
lu = decoder(Buffer.from('{"genre":"f","__proto__":{"pollue":1},"bs":{"own":"a","__proto__":{"titre":"<script>"}}}').toString('base64url'), DL);
assert.deepEqual(lu, {genre:'f', bs:{own:'a'}}); assert.equal(Object.getPrototypeOf(lu), Object.prototype); assert.equal({}.pollue, undefined);

// surprise : perso complet, verrous respectés, tirages cohérents avec eux
const graine = x => () => (x = x * 48271 % 2147483647) / 2147483647, rng = graine(42);
const entree = (k, v) => NA.flatMap(n => n[k]).find(e => (Array.isArray(e) ? e[0] : e) === v);
const NK = ['trait','defaut','but','secret','physique','vetements'], tous = BS.flat();
for (let i = 0; i < 400; i++) {
  s = surprendre({}, DL, rng);
  assert.equal(ouverte(s), 'recap');
  assert.ok(['h','f'].includes(s.genre) && s.door === 'C' && s.amb === 'hasard' && s._classe === s.classe && s.graine >= 0 && s.graine < 8);
  assert.ok(tous.includes(s.bs) && s.bs.classes.includes(s.classe) && s.bs.races.includes(s.race));
  assert.ok(H.find(h => h.id === s.hist).classes.includes(s.classe) || !H.some(h => h.classes.includes(s.classe)));
  assert.ok(CL.find(c => c.id === s.classe).packs.some(p => p.option === s.equip));
  assert.equal(sac(s).length, SAC.length - 2);
  for (const k of NK) assert.equal(k in s, sac(s).includes(k), k);
  for (const k of NK.filter(k => k in s)) assert.ok(colle(entree(k, s[k]), s, CL), k);
  assert.deepEqual(s.verrous, []);
}
// verrous : un pack entraîne sa classe, déverrouiller la classe libère le pack
s = {verrous:[]};
verrouiller(s, 'equip'); assert.deepEqual(new Set(s.verrous), new Set(['equip','classe']));
verrouiller(s, 'classe'); assert.deepEqual(s.verrous, []);
verrouiller(s, 'race'); verrouiller(s, 'race'); assert.deepEqual(s.verrous, []);
// chaque clé verrouillée seule survit aux relances, avec le nom et le genre
for (const k of SAC) {
  let depart; do depart = {...surprendre({}, DL, rng), nom:'Élodie'}; while (!sac(depart).includes(k));
  verrouiller(depart, k);
  for (let i = 0; i < 60; i++) {
    s = surprendre(depart, DL, rng);
    for (const x of depart.verrous) assert.equal(s[x], depart[x], k);
    assert.deepEqual([s.nom, s.genre, s.verrous, ouverte(s)], ['Élodie', depart.genre, depart.verrous, 'recap']);
    if (k === 'race') assert.equal(s.graine, depart.graine);
    if (['classe','race','bs'].includes(k)) assert.ok(s.bs.classes.includes(s.classe), k);
    if (k === 'bs') assert.ok(s.bs.races.includes(s.race));
    if (NK.includes(k)) assert.ok(colle(entree(k, s[k]), s, CL), k);
  }
}
// backstory écrite ou « plus tard » verrouillées : gardées telles quelles
for (const v of [{own:'ma vie'}, LATER]) {
  s = surprendre({...surprendre({}, DL, rng), bs:v, verrous:['bs']}, DL, rng);
  assert.equal(s.bs, v); assert.equal(ouverte(s), 'recap');
}
// un texte écrit sur un perso surprise se verrouille tout seul ; changer de porte sort du mode surprise
s = surprendre({}, DL, rng); repondre(s, 'trait', {own:'à moi'}, D); assert.deepEqual(s.verrous, ['trait']);
repondre(s, 'door', 'A', D); assert.equal(s.verrous, undefined);
s = fini(); repondre(s, 'trait', {own:'à moi'}, D); assert.equal(s.verrous, undefined);
assert.equal(decoder(encoder(surprendre({}, DL, rng)), DL).verrous, undefined);

// classe ou race changée depuis le récap : rien d'autre ne bouge, sauf un pack que la nouvelle classe n'a pas
for (const c of CL) for (const option of ['A','B','C']) {
  const avant = {...surprendre({}, DL, rng), equip:option}; s = {...avant}; retoucher(s, 'classe', c.id, CL);
  assert.deepEqual(s, {...avant, classe:c.id, _classe:c.id, equip:c.packs.some(p => p.option === option) ? option : c.packs[0].option});
  assert.equal(ouverte(s), 'recap');
  s = {...avant}; retoucher(s, 'race', 'gnome', CL); assert.deepEqual(s, {...avant, race:'gnome'});
}

// première scène : entrée de la classe, réplique de la backstory, action du trait, stable à combinaison égale
const SC = json('scenes'), traits = NA.flatMap(n => n.trait).map(e => Array.isArray(e) ? e[0] : e);
assert.deepEqual(Object.keys(SC.action).sort(), [...traits].sort(), 'une action par trait');
assert.deepEqual(Object.keys(SC.replique).sort(), BS.flat().map(x => x.titre).sort(), 'une réplique par backstory');
for (const c of CL) {
  assert.equal(new Set(SC.entree[c.id]).size, 20, c.id);
  const e = {classe:c.id, race:'orc', bs:b0, trait:traits[0]}, r = scene(SC, e);
  assert.deepEqual(r, scene(SC, {...e}));
  assert.ok(SC.entree[c.id].includes(r[0][1]));
  assert.deepEqual(r.slice(1), [['Tu dis', SC.replique[b0.titre]], ['Ton action', SC.action[traits[0]]]]);
  for (const v of [LATER, {own:'x'}]) assert.deepEqual(scene(SC, {...e, bs:v, trait:v}).map(x => x[0]), ['Tu entres']);
}
for (const t of textes(SC)) for (const g of ['h', 'f']) assert.doesNotMatch(accord(t, g), /[{}|·]/, t);

// sous-classe niv 3 : tag respecté, sinon une des 4 de la classe, stable (aussi via le lien)
for (const c of CL) {
  for (const x of c.sous) assert.equal(sousClasse({classe:c.id, bs:{titre:'t', sous:{[c.id]:x.id}}}, CL), x);
  for (const bs of [{own:'ma vie'}, {titre:'t', sous:{autre:'x'}}]) {
    const r = sousClasse({classe:c.id, bs}, CL);
    assert.ok(c.sous.includes(r)); assert.equal(sousClasse({classe:c.id, bs:{...bs}}, CL), r);
  }
  const e = {classe:c.id, bs:{own:'ma vie'}};
  assert.equal(sousClasse(decoder(encoder(e), DL), CL), sousClasse(e, CL));
}
for (const v of [undefined, LATER]) assert.equal(sousClasse({classe:'barde', bs:v}, CL), null);
assert.equal(sousClasse({bs:b0}, CL), null);

console.log(`OK : ${branches.length} branches jusqu'au récap, retour, dépendances, ${mains} mains de backstories`);

// fiche partagée avec le Minmaxor : seuls nos champs changent
{
  const e = {classe:'barde', race:'nain', hist:H[0].id, genre:'f'};
  const neuve = completer(undefined, e, DL, 'a1', 'Barde Nain');
  assert.deepEqual([neuve.id, neuve.nom, neuve.classe, neuve.espece, neuve.historique, neuve.fem], ['a1', 'Barde Nain', 'Barde', 'Nain', H[0].nom, true]);
  assert.deepEqual(decoder(neuve.histoire, DL), e);
  const mm = {id:'a1', nom:'Brom', classe:'Guerrier', chemin:[0], choix:{x:1}, retouches:{y:2}, generator:{espece:'Orc'}, fem:true};
  const f = completer(mm, {...e, genre:'p'}, DL, 'a1', 'Barde Nain');
  assert.deepEqual([f.nom, f.classe, f.classeBuild, f.chemin, f.choix, f.retouches, f.generator, f.fem], ['Brom', 'Barde', 'Guerrier', [0], mm.choix, mm.retouches, mm.generator, true]);
  assert.equal(completer(f, {...e, classe:'clerc'}, DL, 'a1', '').classeBuild, 'Guerrier');
  // un nom choisi ici remplace ; celui d'un ancien code n'écrase pas un renommage du Minmaxor
  const nomme = completer(f, {...e, nom:'Lia'}, DL, 'a1', '');
  assert.equal(nomme.nom, 'Lia');
  assert.equal(completer({...nomme, nom:'Liane'}, {...e, nom:'Lia'}, DL, 'a1', '').nom, 'Liane');
  assert.equal(completer(nomme, e, DL, 'a1', '').nom, 'Lia');
}

// arrivée depuis le Minmaxor : on reprend à la backstory, puis on saute l'historique déjà connu
const M = {classes:CL, races:RA, historiques:H};
s = depuisMinmaxor('classe=R%C3%B4deur&espece=Elfe+%28lignage+des+drows%29&historique=Guide&genre=f', M);
assert.deepEqual([s.classe, s.race, s.hist, s.genre, ouverte(s)], ['rodeur','elfe','guide','f','bs']);
repondre(s, 'bs', bs, D); assert.equal(ouverte(s), 'trait');
assert.equal(depuisMinmaxor('classe=Pirate&espece=Orc&historique=Guide', M), null);
