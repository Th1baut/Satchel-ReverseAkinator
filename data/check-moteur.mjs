// node data/check-moteur.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LATER, classesProposees, racesProposees, etapes, ouverte, precedente, repondre } from '../app/moteur.js';
const json = f => JSON.parse(readFileSync(new URL(`../app/data/${f}.json`, import.meta.url), 'utf8'));
const H = json('historiques'), RA = json('races'), CL = json('classes');
const prop = s => classesProposees(s, RA, CL);
const bs = {classes:['guerrier'], races:['orc']};
const va = (s, ...paires) => { for (const [k, v] of paires) { assert.equal(ouverte(s), k); repondre(s, k, v, H); } return s; };
const tronc = [['hist','soldat'],['trait',LATER],['defaut',LATER],['but',LATER],['secret',LATER],['physique',LATER],['vetements',LATER],['equip','A']];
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
for (const b of branches) assert.equal(ouverte(va({}, ...b, ...tronc)), 'recap', JSON.stringify(b));

const fini = () => va({}, ...branches[0], ...tronc);
let s;
// retour
assert.equal(precedente({}, 'door'), 'home');
assert.equal(precedente(fini(), 'recap'), 'equip');
assert.equal(precedente({door:'C'}, 'bs'), 'amb');
// même réponse : rien ne bouge
s = fini(); repondre(s, 'door', 'A', H); assert.deepEqual(s, fini());
// autre porte : tout saute, sauf les textes écrits
s = fini(); s.secret = {own:'x'}; repondre(s, 'door', 'C', H);
assert.equal(ouverte(s), 'amb'); assert.deepEqual(s.secret, {own:'x'}); assert.equal(s.trait, undefined);
// ce qui ne dépend pas reste
s = fini(); repondre(s, 'trait', 'calme', H); assert.equal(ouverte(s), 'recap');
s = fini(); repondre(s, 'a2', 'sais', H);
assert.equal(s.race, undefined); assert.equal(s.bs, undefined); assert.equal(s.classe, 'guerrier'); assert.equal(s.equip, 'A');
// classe incompatible : backstory, pack et historique suggéré sautent
s = fini(); repondre(s, 'classe', 'magicien', H);
assert.deepEqual([s.bs, s.equip, s.hist, s.race, s.trait], [undefined, undefined, undefined, 'orc', LATER]);
// historique pris hors suggestions : gardé
s = fini(); s.hist = 'sage'; repondre(s, 'classe', 'clerc', H); assert.equal(s.hist, 'sage');
// classe effacée par une dépendance puis rechoisie : même classe garde le pack, autre classe non
for (const [c, pack] of [['guerrier','A'], ['magicien',undefined]]) {
  s = va({}, ...branches[3], ...tronc); repondre(s, 'style', 'exotique', H);
  assert.equal(s.classe, undefined);
  repondre(s, 'classe', c, H); assert.equal(s.equip, pack);
}
// première classe choisie après la backstory, hors de ses classes : backstory gardée
s = va({}, ['door','C'], ['amb','magie'], B, ['classe','barde']); assert.equal(s.bs, bs);
// race : efface la backstory seulement si elle a été choisie avant elle
s = fini(); repondre(s, 'race', 'elfe', H); assert.equal(s.bs, undefined);
s = va({}, ...branches[7], ...tronc); repondre(s, 'race', 'elfe', H); assert.equal(s.bs, bs);
// backstory écrite : jamais effacée
s = fini(); s.bs = {own:'ma vie'}; repondre(s, 'classe', 'magicien', H); assert.deepEqual(s.bs, {own:'ma vie'});
// plus de « faire = aucune » : la classe repasse avant la backstory
assert.ok(etapes({door:'B', style:'classique'}).indexOf('classe') < etapes({door:'B', style:'classique'}).indexOf('bs'));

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

console.log(`OK : ${branches.length} branches jusqu'au récap, retour et dépendances`);
