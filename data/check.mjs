// node data/check.mjs
import { readFileSync } from 'node:fs';
const load = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const [classes, races, historiques] = ['classes.json', 'races.json', 'historiques.json'].map(load);
const errs = [], ok = (c, m) => c || errs.push(m);
const str = v => typeof v === 'string' && v.trim();
for (const [nom, liste, n] of [['classes', classes, 12], ['races', races, 15], ['historiques', historiques, 16]]) {
  ok(liste.length === n, `${nom} : ${liste.length} entrées au lieu de ${n}`);
  ok(new Set(liste.map(e => e.id)).size === liste.length, `${nom} : ids en double`);
  for (const e of liste) ok(str(e.id) && str(e.nom) && str(e.description), `${nom}/${e.id} : id, nom ou description vide`);
}
const ids = new Set(classes.map(c => c.id));
const refs = (l, ou) => {
  ok(l?.length && new Set(l).size === l.length, `${ou} : liste vide ou en double`);
  for (const id of l ?? []) ok(ids.has(id), `${ou} : classe inconnue « ${id} »`);
};
for (const c of classes) {
  ok(['bagarre', 'magie', 'autre'].includes(c.famille), `${c.id} : famille invalide`);
  ok(c.packs?.map(p => p.option).join('') === (c.id === 'guerrier' ? 'ABC' : 'AB'), `${c.id} : options de pack inattendues`);
  for (const p of c.packs ?? []) ok(Array.isArray(p.objets) && p.objets.every(str) && p.po > 0, `${c.id}/${p.option} : pack invalide`);
  const n = historiques.filter(h => h.classes?.includes(c.id)).length;
  ok(n >= 3, `${c.id} : ${n} historiques, il en faut 3`);
}
for (const r of races) {
  ok(typeof r.mj === 'boolean', `${r.id} : mj non booléen`);
  refs(r.classiques, `${r.id}.classiques`);
  refs(r.exotiques, `${r.id}.exotiques`);
  ok(!r.classiques?.some(id => r.exotiques?.includes(id)), `${r.id} : classe à la fois classique et exotique`);
}
ok(races.filter(r => r.mj).map(r => r.id).sort().join() === 'centaure,fee,gobelin,kobold,tabaxi', 'badges MJ inattendus');
for (const h of historiques) refs(h.classes, `${h.id}.classes`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK : ${classes.length} classes, ${races.length} races, ${historiques.length} historiques`);
for (const c of classes) console.log(`  ${c.id} : ${historiques.filter(h => h.classes.includes(c.id)).map(h => h.id).join(', ')}`);
