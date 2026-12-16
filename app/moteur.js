// Parcours de l'arbre, sans DOM. État s : { [étape]: réponse }. Self-check : node data/check-moteur.mjs
export const LATER = '__later';
// Étapes qui remplissent la sacoche et le récap ; les autres ne servent qu'à aiguiller.
export const SAC = ['classe','race','bs','hist','trait','defaut','but','secret','physique','vetements','equip'];

export function etapes(s){
  const L = ['door'], d = s.door;
  if(d==='A'){ L.push('classe','a2'); if(s.a2==='oui') L.push('race'); if(s.a2==='histoire') L.push('amb'); }
  if(d==='B'){ L.push('race','style'); if(s.style==='sais') L.push('faire'); if(s.faire!=='aucune') L.push('classe'); }
  if(d==='C') L.push('amb');
  if(d==='D') L.push('q1','q2','q3');
  L.push('bs');
  if(!L.includes('classe')) L.push('classe');
  if(!L.includes('race')) L.push('race');
  return L.concat('hist','trait','defaut','but','secret','physique','vetements','equip','recap');
}
// Étape demandée après une backstory de la liste : ses classes ou ses races. Sinon null (tout).
const deLaBs = (s, k, cle) => s.bs && !ecrit(s.bs) && etapes(s).indexOf(k) > etapes(s).indexOf('bs') ? s.bs[cle] : null;
export const racesProposees = s => deLaBs(s, 'race', 'races');
export function classesProposees(s, races, classes){
  if(s.door === 'B'){
    if(s.style === 'classique' || s.style === 'exotique') return races.find(r => r.id === s.race)?.[s.style + 's'] ?? null;
    if(s.faire && s.faire !== 'aucune') return classes.filter(c => c.famille === s.faire).map(c => c.id);
  }
  return deLaBs(s, 'classe', 'classes');
}
export const ouverte = s => etapes(s).find(k => k==='recap' || s[k]===undefined);
export function precedente(s, k){
  const L = etapes(s), i = L.indexOf(k);
  return i > 0 ? L[i-1] : 'home';
}

const DEPEND = {
  door:[...SAC,'a2','amb','style','faire','q1','q2','q3'],
  a2:['race','amb','bs'], amb:['bs'], style:['faire','classe','bs'], faire:['classe','bs'],
  q1:['bs'], q2:['bs'], q3:['bs'],
};
const ecrit = v => v?.own !== undefined; // texte écrit par le joueur : {own}, jamais effacé

// Enregistre la réponse et efface ce qui en dépend. Modifie s.
export function repondre(s, k, v, historiques){
  if(s[k]===v) return;
  const premier = s[k]===undefined, apresBs = etapes(s).indexOf(k) > etapes(s).indexOf('bs');
  for(const x of DEPEND[k] || []) if(!ecrit(s[x])) delete s[x];
  s[k] = v;
  const bs = s.bs && !ecrit(s.bs) && s.bs;
  if(k==='race' && bs && !apresBs && !bs.races.includes(v)) delete s.bs;
  if(k==='classe'){
    if(bs && !(premier && apresBs) && !bs.classes.includes(v)) delete s.bs;
    // _classe survit à l'effacement de classe : c'est d'elle que dépendent pack et historiques suggérés
    if(s._classe && s._classe !== v){
      delete s.equip;
      const h = historiques.find(h => h.id===s.hist);
      if(h?.classes.includes(s._classe) && !h.classes.includes(v)) delete s.hist;
    }
    s._classe = v;
  }
  // shortcut: trait/défaut/but/secret/look survivent à un changement de classe ou race, filtrer sur leurs tags quand CRA-12 posera les vraies propositions
}

// Backstories proposées : un paquet par couple (niveau, type) retenu, meilleurs matchs d'abord.
// Un paquet trop maigre pour sa part d'une main de 5 lâche l'ambiance, puis la race. Jamais la classe.
export function paquets(backstories, s, {serieux, type}, rng = Math.random){
  const niveaux = [...new Set([Math.floor(serieux), Math.ceil(serieux)])];
  const types = type === 'mix' ? ['quete','petrin'] : [type];
  const part = Math.ceil(5 / (niveaux.length * types.length));
  const amb = b => !s.amb || s.amb === 'hasard' || b.ambiances.includes(s.amb);
  const race = b => !s.race || b.races.includes(s.race);
  return niveaux.flatMap(n => types.map(t => {
    const paliers = [[], [], [], []];
    for(const b of backstories[n-1])
      if(b.type === t && (!s.classe || b.classes.includes(s.classe)))
        paliers[(race(b) ? 0 : 2) + (amb(b) ? 0 : 1)].push([rng(), b]);
    const [exact, sansAmb, ...sansRace] = paliers.map(p => p.sort((x, y) => x[0] - y[0]).map(x => x[1]));
    const out = exact;
    if(out.length < part) out.push(...sansAmb);
    if(out.length < part) out.push(...sansRace.flat());
    return out;
  })).filter(p => p.length);
}
// Carte en position p (p >= 0, sans fin) : les paquets servent à tour de rôle et bouclent chacun de leur côté.
export const carte = (P, p) => { const l = P[p % P.length]; return l[Math.floor(p / P.length) % l.length]; };
