// node data/check.mjs
import { readFileSync } from 'node:fs';
const load = f => JSON.parse(readFileSync(new URL('../app/data/' + f, import.meta.url), 'utf8'));
const [classes, races, historiques] = ['classes.json', 'races.json', 'historiques.json'].map(load);
const errs = [], ok = (c, m) => c || errs.push(m);
const str = v => typeof v === 'string' && v.trim();
for (const [nom, liste, n] of [['classes', classes, 12], ['races', races, 15], ['historiques', historiques, 16]]) {
  ok(liste.length === n, `${nom} : ${liste.length} entrées au lieu de ${n}`);
  ok(new Set(liste.map(e => e.id)).size === liste.length, `${nom} : ids en double`);
  for (const e of liste) ok(str(e.id) && str(e.nom) && str(e.description), `${nom}/${e.id} : id, nom ou description vide`);
}
const ids = new Set(classes.map(c => c.id));
const SOUS = {
  barbare: 'arbre-monde berserker coeur-sauvage zelateur',
  barde: 'danse seduction savoir vaillance',
  clerc: 'duperie guerre lumiere vie',
  druide: 'astres lune mers terre',
  ensorceleur: 'aberrant draconique mecanique sauvage',
  guerrier: 'champion chevalier-occulte maitre-de-guerre soldat-psi',
  magicien: 'abjurateur devin evocateur illusionniste',
  moine: 'elements main-ouverte misericorde ombre',
  occultiste: 'archifee celeste fielon grand-ancien',
  paladin: 'anciens devotion gloire vengeance',
  rodeur: 'betes chasseur feerique tenebres',
  roublard: 'ame-aceree arnaqueur-arcanique assassin voleur',
};
for (const c of classes) {
  ok(c.sous?.map(x => x.id).join(' ') === SOUS[c.id], `${c.id} : sous-classes inattendues`);
  for (const x of c.sous ?? []) ok(str(x.nom) && str(x.description), `${c.id}/${x.id} : nom ou description vide`);
}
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
const raceIds = new Set(races.map(r => r.id)), titres = new Set();
for (let n = 1; n <= 5; n++) {
  let bs = [];
  try { bs = load(`backstories/${n}.json`); } catch (e) { errs.push(`backstories/${n}.json : ${e.message}`); continue; }
  ok(bs.length >= 100, `niveau ${n} : ${bs.length} backstories, minimum 100`);
  const q = bs.filter(b => b.type === 'quete').length;
  ok(q >= 50, `niveau ${n} : ${q} quêtes, minimum 50`);
  const compte = {};
  for (const b of bs) {
    const ou = `backstories/${n} « ${b.titre} »`;
    ok(str(b.titre) && str(b.texte), `${ou} : titre ou texte vide`);
    ok(['petrin', 'quete'].includes(b.type), `${ou} : type invalide`);
    ok(!titres.has(b.titre?.toLowerCase()), `${ou} : titre en double`);
    titres.add(b.titre?.toLowerCase());
    for (const [k, valide] of [['classes', ids], ['races', raceIds], ['ambiances', new Set(['bagarre', 'magie', 'autre'])]]) {
      ok(b[k]?.length && new Set(b[k]).size === b[k].length && b[k].every(v => valide.has(v)), `${ou} : ${k} invalide ${JSON.stringify(b[k])}`);
      for (const v of b[k] ?? []) compte[v] = (compte[v] ?? 0) + 1;
    }
    ok(Object.keys(b.sous ?? {}).sort().join() === [...b.classes ?? []].sort().join(), `${ou} : sous absent ou clés différentes de classes`);
    for (const [c, id] of Object.entries(b.sous ?? {})) ok(SOUS[c]?.split(' ').includes(id), `${ou} : sous-classe invalide « ${c}: ${id} »`);
  }
  for (const [vals, min] of [[ids, 15], [raceIds, 10], [['bagarre', 'magie', 'autre'], 20]])
    for (const v of vals) ok((compte[v] ?? 0) >= min, `niveau ${n} : ${v} servi ${compte[v] ?? 0} fois, minimum ${min}`);
}
const tagsCl = new Set([...ids, 'bagarre', 'magie', 'autre']), vus = new Set();
for (let n = 1; n <= 5; n++) {
  let listes = {};
  try { listes = load(`narratif/${n}.json`); } catch (e) { errs.push(`narratif/${n}.json : ${e.message}`); continue; }
  for (const k of ['trait', 'defaut', 'but', 'secret', 'physique', 'vetements']) {
    const l = listes[k] ?? [];
    ok(l.length >= 40, `narratif/${n} ${k} : ${l.length} entrées, minimum 40`);
    ok(l.filter(e => typeof e === 'string').length >= 20, `narratif/${n} ${k} : moins de 20 entrées sans tag`);
    for (const e of l) {
      const [t, tags] = Array.isArray(e) ? e : [e], ou = `narratif/${n} ${k} « ${t} »`;
      ok(str(t), `${ou} : texte vide`);
      ok(!vus.has(t?.toLowerCase?.()), `${ou} : en double`);
      vus.add(t?.toLowerCase?.());
      if (Array.isArray(e)) {
        const g = tags?.split(' ') ?? [];
        ok(g.length && (g.every(x => tagsCl.has(x)) || g.every(x => raceIds.has(x))), `${ou} : tags invalides « ${tags} »`);
      }
    }
  }
}
const noms = load('noms.json');
ok(Object.keys(noms).sort().join() === [...raceIds].sort().join(), 'noms.json : races attendues ' + [...raceIds].join(', '));
for (const [id, o] of Object.entries(noms)) {
  for (const g of ['h', 'f']) ok(o[g]?.length >= 96 && o[g].every(str), `noms/${id}.${g} : moins de 96 noms ou nom vide`);
  const tous = [...o.h ?? [], ...o.f ?? []].map(n => n.toLowerCase());
  ok(new Set(tous).size === tous.length, `noms/${id} : doublon ${tous.filter((n, i) => tous.indexOf(n) !== i).join(', ')}`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK : ${classes.length} classes, ${races.length} races, ${historiques.length} historiques`);
for (const c of classes) console.log(`  ${c.id} : ${historiques.filter(h => h.classes.includes(c.id)).map(h => h.id).join(', ')}`);
