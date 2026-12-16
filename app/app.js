// Illustrations de l'accueil : uniquement les classes, races et traits de visage de l'éventail.
const C = { // classe : couleur, emblème (viewBox 100)
 'Barbare':['#e4572e','<rect x="46" y="14" width="9" height="76" rx="4"/><path d="M46 18C10 8 10 68 46 58ZM55 18c36-10 36 50 0 40Z"/>'],
 'Clerc':['#f2c14e','<circle cx="50" cy="50" r="22"/><path d="M50 4v16M50 80v16M4 50h16M80 50h16M17 17l12 12M71 71l12 12M83 17 71 29M29 71 17 83" stroke="#141415" stroke-width="9" stroke-linecap="round"/>'],
 'Moine':['#4fc1b0','<circle cx="50" cy="50" r="44"/><path d="M50 14a18 18 0 0 1 0 36 18 18 0 0 0 0 36 36 36 0 0 0 0-72Z" fill="#fff"/>'],
};
const R = { // race : peau, traits du visage
 'Kobold':['#d8894f','snout big'], 'Tabaxi':['#f0b24f','cat snout'], 'Gobelin':['#a7c957','big nose'],
};
function face(race){
  const [skin, f] = R[race], h = k => f.includes(k), p = [];
  if(h('big')) p.push(`<path d="M28 42 0 30l28 32ZM72 42l28-12-28 32Z" fill="${skin}"/>`);
  if(h('cat')) p.push(`<path d="m26 36 0-30 24 18ZM74 36V6L50 24Z" fill="${skin}"/>`);
  p.push(`<rect x="24" y="16" width="52" height="72" rx="26" fill="${skin}"/>`);
  if(h('snout')) p.push('<ellipse cx="50" cy="70" rx="21" ry="15" fill="#fff" fill-opacity=".35"/>');
  p.push('<circle cx="38" cy="48" r="5.5"/><circle cx="62" cy="48" r="5.5"/>');
  if(h('nose')) p.push('<path d="M50 48 61 68H39Z" fill="#141415" fill-opacity=".22"/>');
  p.push('<rect x="39" y="73" width="22" height="5" rx="2.5"/>');
  return p.join('');
}
const fig = (race, classe) => `<svg viewBox="0 0 200 200" fill="#141415" aria-hidden="true"><path d="M8 200c0-60 34-84 92-84s92 24 92 84Z"/><g transform="translate(40 6) scale(1.2)">${face(race)}</g>
  <circle cx="100" cy="163" r="31" fill="${C[classe][0]}"/><g transform="translate(78 141) scale(.44)">${C[classe][1]}</g></svg>`;

document.querySelector('.fan').innerHTML = [['#4fc1b0','Tabaxi','Moine',-16],['#e4572e','Kobold','Barbare',15],['#f2c14e','Gobelin','Clerc',0]]
  .map(([c,r,k,a]) => `<div style="--c:${c};transform:rotate(${a}deg)">${fig(r,k)}</div>`).join('');

// Chemins relatifs : l'app est servie sous /charactergenerator/.
const json = async f => {
  const r = await fetch(`data/${f}.json`);
  if(!r.ok) throw new Error(`${f}.json : HTTP ${r.status}`);
  return r.json();
};
const parNiveau = d => Promise.all([1,2,3,4,5].map(n => json(`${d}/${n}`)));
let DATA;
Promise.all([json('classes'), json('races'), json('historiques'), parNiveau('backstories'), parNiveau('narratif')])
  .then(([classes, races, historiques, backstories, narratif]) => { DATA = {classes, races, historiques, backstories, narratif}; })
  .catch(e => { console.error(e); document.querySelector('.error').hidden = false; });
