// Parcours de l'arbre, sans DOM. État s : { [étape]: réponse }. Self-check : node data/check-moteur.mjs
export const LATER = '__later';
// Étapes qui remplissent la sacoche et le récap ; les autres ne servent qu'à aiguiller.
export const SAC = ['classe','race','bs','hist','trait','defaut','but','secret','physique','vetements','equip'];

// Étapes au choix : le joueur ne remplit qu'une des deux.
export const PAIRES = {ame:['but','secret'], signe:['physique','vetements']};
const ecartees = s => Object.entries(PAIRES).flatMap(([k, l]) => l.filter(x => x !== (s[k] ?? l[0])));
// Sacoche et récap de ce perso.
export const sac = s => SAC.filter(k => !ecartees(s).includes(k));

// Quiz de la porte D. Réponse : [libellé, illustration (classe ou icône de la sacoche), points par ambiance].
export const QUIZ = [
  {titre:'Une porte fermée. Tu fais quoi ?', reponses:[
    ['Je la défonce', 'Barbare', {bagarre:2}],
    ['Je la crochète', 'Roublard', {autre:2}],
    ['Je lui parle', 'Barde', {magie:1, autre:1}],
    ['Je la fais exploser', 'Ensorceleur', {magie:1, bagarre:1}],
  ]},
  {titre:'On dira quoi à ton enterrement ?', reponses:[
    ['« Quel courage »', 'Paladin', {bagarre:2}],
    ['« Quel génie »', 'Magicien', {magie:2}],
    ['« Quel escroc »', 'secret', {autre:2}],
    ['« Attends, {il|elle} bouge encore »', 'Occultiste', {magie:1, bagarre:1}],
  ]},
  {titre:'C’est qui, ton pire ennemi ?', reponses:[
    ['Un dieu rancunier', 'Clerc', {magie:2}],
    ['Ma propre famille', 'hist', {bagarre:1, autre:1}],
    ['Un canard. Il sait pourquoi.', 'Druide', {autre:2}],
    ['Moi, mais du futur', 'physique', {magie:1, autre:1}],
  ]},
];
// Note d'une backstory : sa meilleure ambiance (le max, pour ne pas avantager celles qui en cumulent).
function note(s){
  const t = {};
  if(s.door === 'D') QUIZ.forEach((q, i) => {
    for(const [a, n] of Object.entries(q.reponses[s[`q${i+1}`]]?.[2] ?? {})) t[a] = (t[a] ?? 0) + n;
  });
  return b => Math.max(0, ...b.ambiances.map(a => t[a] ?? 0));
}

export function etapes(s){
  const L = ['genre','door'], d = s.door;
  if(d==='A'){ L.push('classe','a2'); if(s.a2==='oui') L.push('race'); if(s.a2==='histoire') L.push('amb'); }
  if(d==='B'){ L.push('race','style'); if(s.style==='sais') L.push('faire'); if(s.faire!=='aucune') L.push('classe'); }
  if(d==='C') L.push('amb');
  if(d==='D') L.push('q1','q2','q3');
  L.push('bs');
  if(!L.includes('classe')) L.push('classe');
  if(!L.includes('race')) L.push('race');
  const choix = Object.keys(PAIRES).flatMap(k => s[k] ? [k, s[k]] : [k]);
  return L.concat('hist','trait','defaut',choix,'equip','recap');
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
// Visage de la i-ème race (ordre de races.json) : fixé par le genre et la graine du perso, donc stable d'un écran à l'autre.
export const apparence = ({genre, graine = 0}, i) => ({f:genre === 'f' || (genre === 'p' && (i + graine) % 2 === 1), v:(graine >> 1) + i});
// Textes accordés : {masculin|féminin}. « Peu importe » = masculin.
export const accord = (t, genre) => t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, f) => genre === 'f' ? f : m);
export const ouverte = s => etapes(s).find(k => k==='recap' || s[k]===undefined);
export function precedente(s, k){
  const L = etapes(s), i = L.indexOf(k);
  return i > 0 ? L[i-1] : 'home';
}

const DEPEND = {
  door:[...SAC,...Object.keys(PAIRES),'a2','amb','style','faire','q1','q2','q3','verrous'],
  a2:['race','amb','bs'], amb:['bs'], style:['faire','classe','bs'], faire:['classe','bs'],
  q1:['bs'], q2:['bs'], q3:['bs'],
};
const ecrit = v => v?.own !== undefined; // texte écrit par le joueur : {own}, jamais effacé

// Enregistre la réponse et efface ce qui en dépend. Modifie s.
export function repondre(s, k, v, {historiques, classes, narratif}){
  if(s[k]===v) return;
  const premier = s[k]===undefined, apresBs = etapes(s).indexOf(k) > etapes(s).indexOf('bs');
  for(const x of DEPEND[k] || []) if(!ecrit(s[x])) delete s[x];
  s[k] = v;
  if(ecrit(v) && s.verrous && !s.verrous.includes(k)) s.verrous.push(k); // une relance n'écrase pas un texte du joueur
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
  // tant que l'une des deux manque, on ne juge pas les tags : le filtre passera quand elle sera choisie
  if((k==='classe' || k==='race') && s.classe && s.race)
    for(const x of NARRATIF){
      const e = typeof s[x]==='string' && narratif.flatMap(n => n[x]).find(e => texte(e) === s[x]);
      if(e && !colle(e, s, classes)) delete s[x];
    }
}

// Classe ou race changée depuis le récap : le reste du perso ne bouge pas.
export function retoucher(s, k, v, classes){
  s[k] = v;
  if(k !== 'classe') return;
  s._classe = v;
  const packs = classes.find(c => c.id === v).packs;
  if(!packs.some(p => p.option === s.equip)) s.equip = packs[0].option;
}

const NARRATIF = ['trait','defaut','but','secret','physique','vetements'];
const texte = e => Array.isArray(e) ? e[0] : e;
// Entrée narrative : "texte" ou [texte, tags]. Taguée, elle colle si un tag est la classe, sa famille ou la race.
export const colle = (e, s, classes) => !Array.isArray(e) ||
  e[1].split(' ').some(t => t === s.classe || t === s.race || t === classes.find(c => c.id === s.classe)?.famille);
// Niveaux de sérieux à piocher. 0 = au hasard : les 5, dans un ordre mélangé.
const niveauxDe = (serieux, rng) => serieux ? [...new Set([Math.floor(serieux), Math.ceil(serieux)])]
  : [1,2,3,4,5].map(n => [rng(), n]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
// Propositions d'une étape narrative : un paquet mélangé par niveau retenu, à lire avec carte().
export function propositions(narratif, k, s, classes, serieux, rng = Math.random){
  return niveauxDe(serieux, rng).map(n =>
    doser(narratif[n-1][k].filter(e => colle(e, s, classes)).map(e => [rng(), texte(e)]).sort((x, y) => x[0] - y[0]).map(x => x[1]), rng));
}
// Sur 5 tirages de 3 : 2 ont un expert, 1 a une collection, les autres traits bouclent autour.
function doser(l, rng){
  const E = l.filter(expert), C = l.filter(collection), O = l.filter(t => !expert(t) && !collection(t));
  if(!(E.length || C.length) || !O.length) return l;
  let e = 0, c = 0, o = 0;
  return Array.from({length:Math.max(Math.ceil(E.length / 2), C.length)}, () => {
    const places = [E[e++ % E.length], E[e++ % E.length], C[c++ % C.length], null, null]
      .map(x => [rng(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    return places.flatMap(x => {
      const main = Array.from({length:x ? 2 : 3}, () => O[o++ % O.length]);
      if(x) main.splice(Math.floor(rng() * 3), 0, x);
      return main;
    });
  }).flat();
}

// Traits « Tu es spécialiste / expert / diplômé en…, amateur de… » : un seul par tirage.
export const expert = t => /^Tu es (spécialiste|\{expert\|experte\}|\{diplômé\|diplômée\}) en |^Tu es \{amateur\|amatrice\} d(e |’)/.test(t);
export const collection = t => /^Tu collectionnes /.test(t);
const special = t => expert(t) || collection(t);
// Les 3 cartes à partir de p, en sautant une deuxième expertise ou collection. fin : position du tirage suivant.
export function tirage(P, p){
  const l = []; let i = p;
  for(; l.length < 3 && i < p + 300; i++){ const c = carte(P, i); if(!special(c) || !l.some(special)) l.push(c); }
  return {l, fin:i};
}

// « Ma première scène » : [libellé, texte]. La réplique vient de la backstory, l'action du trait, l'entrée est l'une des 20
// de la classe, fixée par la combinaison. Backstory ou trait écrits par le joueur ou « plus tard » : pas de ligne.
export function scene(scenes, s){
  const l = scenes.entree[s.classe] ?? [], titre = s.bs?.titre;
  let h = 2166136261;
  for(const c of JSON.stringify([s.classe, s.race, titre, s.trait])) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return [['Tu entres', l[h % l.length]], ['Tu dis', scenes.replique[titre]], ['Ton action', scenes.action[s.trait]]].filter(x => x[1]);
}

// Piste de sous-classe niv 3 : le tag de la backstory, sinon une des 4 fixée par son texte. null sans backstory.
export function sousClasse(s, classes){
  const c = classes.find(c => c.id === s.classe), cle = s.bs?.titre ?? s.bs?.own;
  if(!c || !cle) return null;
  let h = 2166136261;
  for(const x of cle) h = Math.imul(h ^ x.charCodeAt(0), 16777619) >>> 0;
  return c.sous.find(x => x.id === s.bs.sous?.[c.id]) ?? c.sous[h % c.sous.length];
}

// Cartes par main : 10, moins si un paquet est trop court pour éviter les doublons.
export const taille = P => Math.min(10, P.length * Math.min(...P.map(l => l.length)));
// Backstories proposées : un paquet par couple (niveau, type) retenu, meilleurs matchs d'abord.
// Un paquet trop maigre pour sa part d'une main de 10 lâche l'ambiance, puis la race. Jamais la classe.
export function paquets(backstories, s, {serieux, type}, rng = Math.random){
  const niveaux = niveauxDe(serieux, rng);
  const types = type === 'mix' ? ['quete','petrin'] : [type];
  const part = Math.ceil(10 / (niveaux.length * types.length));
  const amb = b => !s.amb || s.amb === 'hasard' || b.ambiances.includes(s.amb);
  const race = b => !s.race || b.races.includes(s.race);
  const score = note(s);
  return niveaux.flatMap(n => types.map(t => {
    const paliers = [[], [], [], []];
    for(const b of backstories[n-1])
      if(b.type === t && (!s.classe || b.classes.includes(s.classe)))
        paliers[(race(b) ? 0 : 2) + (amb(b) ? 0 : 1)].push([score(b), rng(), b]);
    const [exact, sansAmb, ...sansRace] = paliers.map(p => p.sort((x, y) => y[0] - x[0] || x[1] - y[1]).map(x => x[2]));
    const out = exact;
    if(out.length < part) out.push(...sansAmb);
    if(out.length < part) out.push(...sansRace.flat());
    return out;
  })).filter(p => p.length);
}
// Carte en position p (p >= 0, sans fin) : les paquets servent à tour de rôle et bouclent chacun de leur côté.
export const carte = (P, p) => { const l = P[p % P.length]; return l[Math.floor(p / P.length) % l.length]; };

// « Surprise-moi » : s.verrous liste les clés verrouillées, sa présence marque un perso né du tirage.
export function verrouiller(s, k){
  const oui = !s.verrous.includes(k), lies = oui ? (k === 'equip' ? [k, 'classe'] : [k]) : (k === 'classe' ? [k, 'equip'] : [k]);
  s.verrous = s.verrous.filter(x => !lies.includes(x)).concat(oui ? lies : []);
}
// Perso complet : les clés verrouillées de s sont gardées, le reste est tiré en cohérence avec elles.
export function surprendre(s, {classes, races, historiques, backstories, narratif}, rng = Math.random){
  const au = l => l[Math.floor(rng() * l.length)], sinon = (l, f) => { const r = l.filter(f); return r.length ? r : l; };
  const verrous = s.verrous ?? [], fixe = k => verrous.includes(k) && s[k] !== undefined;
  const n = {genre:s.genre ?? au(['h','f']), graine:fixe('race') ? s.graine : Math.floor(rng() * 8), door:'C', amb:'hasard', verrous};
  if(s.nom !== undefined) n.nom = s.nom;
  for(const [k, l] of Object.entries(PAIRES)) n[k] = fixe(s[k]) ? s[k] : l.find(fixe) ?? au(l);
  for(const k of SAC) if(fixe(k)) n[k] = s[k];
  const narratives = sac(n).filter(k => NARRATIF.includes(k));
  const textes = narratives.filter(fixe).map(k => narratif.flatMap(x => x[k]).find(e => texte(e) === s[k])).filter(Boolean);
  let couples = (n.classe ? [n.classe] : classes.map(c => c.id)).flatMap(classe => (n.race ? [n.race] : races.map(r => r.id)).map(race => ({classe, race})));
  couples = sinon(couples, c => textes.every(e => colle(e, c, classes)));
  const va = b => c => b.classes.includes(c.classe) && b.races.includes(c.race);
  let serieux = 1 + Math.floor(rng() * 5);
  if(fixe('bs')){
    const i = backstories.findIndex(l => l.includes(n.bs));
    if(i >= 0){
      serieux = i + 1;
      couples = sinon(sinon(couples, c => n.bs.classes.includes(c.classe)), va(n.bs));
    }
  } else {
    // le niveau tiré d'abord, les autres s'il n'a rien pour cette classe et cette race
    const niveaux = [0,1,2,3,4].map(i => (serieux - 1 + i) % 5 + 1);
    const lots = niveaux.map(x => paquets(backstories, {classe:n.classe, race:n.race}, {serieux:x, type:'mix'}, rng).flat());
    let i = lots.findIndex(l => l.some(b => couples.some(va(b))));
    if(i < 0) i = lots.findIndex(l => l.length);
    serieux = niveaux[i];
    n.bs = au(sinon(lots[i], b => couples.some(va(b))));
    couples = sinon(sinon(couples, c => n.bs.classes.includes(c.classe)), va(n.bs));
  }
  const {classe, race} = au(couples);
  Object.assign(n, {classe, _classe:classe, race});
  if(!fixe('hist')) n.hist = au(sinon(historiques, h => h.classes.includes(classe))).id;
  for(const k of narratives) if(!fixe(k)) n[k] = propositions(narratif, k, n, classes, serieux, rng)[0][0] ?? LATER;
  if(!fixe('equip')) n.equip = au(classes.find(c => c.id === classe).packs).option;
  return n;
}

// Lien partageable : l'état en JSON UTF-8 puis base64url. Une backstory de la liste voyage par son titre seul.
// shortcut: un titre ou un texte narratif reformulé après coup fait tomber ce champ des anciens liens, passer à des id stables si ça arrive.
export function encoder(s){
  const json = JSON.stringify({...s, bs:s.bs && !ecrit(s.bs) ? s.bs.titre : s.bs});
  return btoa(String.fromCharCode(...new TextEncoder().encode(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const CHOIX = {genre:['h','f','p'], graine:[0,1,2,3,4,5,6,7], door:['A','B','C','D'], a2:['oui','histoire','sais'],
  amb:['bagarre','magie','autre','hasard'], style:['classique','exotique','sais'], faire:['bagarre','magie','autre','aucune'],
  q1:['0','1','2','3'], q2:['0','1','2','3'], q3:['0','1','2','3']};
// Perso envoyé par le Minmaxor (#classe=…, noms affichés) : on reprend à la backstory. Entrée non fiable, null si inconnu.
export function depuisMinmaxor(hash, {classes, races, historiques}){
  const p = new URLSearchParams(hash);
  const id = (k, l) => { const n = (p.get(k) ?? '').toLowerCase().normalize('NFD').replace(/\p{M}| \(.*/gu, ''); return l.find(e => e.id === n)?.id; };
  const classe = id('classe', classes), race = id('espece', races), hist = id('historique', historiques);
  if(!classe || !race || !hist) return null;
  return {genre:p.get('genre') === 'f' ? 'f' : 'h', door:'A', classe, _classe:classe, a2:'oui', race, hist};
}
// Fiche partagée avec le Minmaxor (localStorage) : on n'écrit que nos champs, le reste est gardé.
export function completer(fiche, s, data, id, defaut){
  const nom = (l, k) => l.find(e => e.id === s[k])?.nom;
  // Le nom du code précédent n'est pas un nouveau choix : il n'écrase pas un renommage fait dans le Minmaxor.
  const avant = fiche?.histoire && decoder(fiche.histoire, data)?.nom;
  return {...fiche, id,
    nom: s.nom && s.nom !== avant ? s.nom : fiche?.nom || s.nom || defaut,
    // Le Minmaxor rejoue son chemin avec la classe d'origine : on la note avant de la changer.
    ...(fiche?.chemin && !fiche.classeBuild && {classeBuild: fiche.classe}),
    classe: nom(data.classes, 'classe'), espece: nom(data.races, 'race'),
    historique: nom(data.historiques, 'hist') ?? fiche?.historique ?? '',
    fem: s.genre === 'f' || (s.genre !== 'h' && !!fiche?.fem),
    histoire: encoder(s)};
}
// Le lien est une entrée non fiable : liste blanche clé par clé, le reste est ignoré. null si rien d'exploitable.
export function decoder(code, {classes, races, historiques, backstories, narratif}){
  let x;
  try {
    const octets = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    x = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(octets));
  } catch { return null; }
  if(!x || typeof x !== 'object') return null;
  const s = {}, court = t => typeof t === 'string' && t.length <= 500;
  const garde = (k, ok) => { if(ok) s[k] = x[k]; };
  const own = k => { if(court(x[k]?.own) && x[k].own.trim()) s[k] = {own:x[k].own}; };
  for(const [k, l] of Object.entries(CHOIX)) garde(k, l.includes(x[k]));
  for(const [k, l] of [['classe', classes], ['_classe', classes], ['race', races], ['hist', historiques]]) garde(k, l.some(e => e.id === x[k]));
  garde('hist', x.hist === LATER || s.hist);
  garde('nom', court(x.nom));
  const bs = backstories.flat().find(b => b.titre === x.bs);
  if(bs) s.bs = bs; else own('bs');
  for(const k of NARRATIF){
    garde(k, x[k] === LATER || narratif.some(n => n[k].some(e => texte(e) === x[k])));
    own(k);
  }
  // liens d'avant les étapes au choix : on déduit le choix de ce qui est rempli
  for(const [k, l] of Object.entries(PAIRES)){
    const v = l.includes(x[k]) ? x[k] : l.find(e => s[e] !== undefined && s[e] !== LATER) ?? l.find(e => s[e] !== undefined);
    if(v) s[k] = v;
  }
  garde('equip', classes.find(c => c.id === s.classe)?.packs.some(p => p.option === x.equip));
  return Object.keys(s).length ? s : null;
}
