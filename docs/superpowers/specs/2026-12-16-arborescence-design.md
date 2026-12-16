# CRA-1 : arborescence du Character Reverse Akinator

## But
Amener un joueur, question par question, à un perso niveau 1 pas banal. Ce document fixe les questions et les branches, pas les textes définitifs ni le visuel.

## Approches envisagées
- **Backstory toujours** (choisie par Thibaut) : une question de plus, mais tout perso a une histoire.
- Backstory seulement si demandée : plus court, mais des persos sortent sans histoire.

## Vue d'ensemble

```
ACCUEIL  [Créer un nouveau perso !]
   │
   « Tu pars de quoi ? »
   ├── A. Une classe
   ├── B. Une race
   ├── C. Une histoire
   └── D. Aucune idée
           │
           ▼
   CLASSE + RACE connues ou filtrées
           │
           ▼
   5 BACKSTORIES → j'en choisis une
           │
           ▼
   TRONC COMMUN : historique → narratif → look → équipement
           │
           ▼
   RÉCAP
```

## Porte A : Classe

```
A1. Quelle classe ?                    [12 classes]
A2. Tu as une idée de race ?
    ├── Oui                            [15 races] ──► 5 backstories (classe + race)
    ├── Non, mais une idée d'histoire
    │     A3. Plutôt quoi ?  [bagarre] [magie] [autre] ──► 5 backstories (classe + ambiance)
    └── Je sais pas                    ──► 5 backstories (classe)
```

## Porte B : Race

Races exotiques : badge « demande à ton MJ ».

```
B1. Quelle race ?                      [15 races]
B2. Tu la joues comment ?
    ├── Classique     B3. [classes habituelles pour cette race]
    ├── Exotique      B3. [classes inattendues pour cette race]
    └── Je sais pas   B3. Tu veux faire quoi ?
                          ├── Cogner       [classes de bagarre]
                          ├── Lancer des sorts [classes de magie]
                          ├── Autre chose  [classes de ruse, parole, nature]
                          └── Aucune idée  ──► 5 backstories (race seule)
──► 5 backstories (race + classe)
```

## Porte C : Histoire

```
C1. Quel genre d'histoire ?
    ├── Bagarre               ──► 5 backstories (bagarre)
    ├── Magie                 ──► 5 backstories (magie)
    └── Fais-moi des suggestions ──► 5 backstories (au hasard)
```

## Porte D : Aucune idée

Questions d'exemple, textes définitifs par `plume`. Chaque réponse ajoute des points à des ambiances ; les backstories les mieux notées sortent.

```
D1. Une porte fermée. Tu fais quoi ?
    [je la défonce] [je la crochète] [je lui parle] [je la fais exploser]
D2. Qu'est-ce qu'on dira à ton enterrement ?
    [quel courage] [quel génie] [quel escroc] [mais qui c'était ?]
D3. Ton pire ennemi ?
    [un dieu] [ta famille] [un canard] [toi]
──► 5 backstories (selon les réponses)
```

## Choix de la backstory (commun aux 4 portes)

```
5 cartes
├── J'en choisis une
├── 5 autres
└── ← Retour
```

Une backstory est liée à une ou plusieurs classes et races. Après le choix :

- classe manquante → « Quelle classe ? » parmi celles de la backstory, + [voir les 12]
- race manquante → « Quelle race ? » parmi celles de la backstory, + [voir les 15]
- une seule possibilité → proposée déjà cochée
- un choix déjà fait par le joueur n'est jamais écrasé

## Niveau de sérieux

Chaque backstory a un niveau : 1 délire, 2 loufoque, 3 décalé, 4 aventure, 5 grave (dramatique, avec un détail décalé). Au moins 100 backstories par niveau, dont au moins 50 « quête d'une vie ».

Le joueur règle le niveau de 1 à 5 par demi-crans, défaut 3. Un cran entier ne tire que dans son niveau ; un demi-cran mélange à parts égales le niveau d'en dessous et celui d'au-dessus. Le filtre de sérieux s'ajoute aux filtres classe, race et ambiance.

## Type d'histoire

Chaque backstory a un type :
- `petrin`, « Je suis dans un drôle de pétrin, moi » : situation de départ qui se résout assez vite et ne se reproduira pas de la même manière, directement utilisable par le MJ.
- `quete`, « La quête d'une vie » : ce qui emporte le perso toute sa vie, long terme, rebondissements imprévisibles. C'est ce qu'on vise en priorité.

Réglage joueur : quête (défaut), pétrin, ou un intermédiaire qui sert un peu des deux.

## Tronc commun

```
T1. Historique officiel    3 suggérés + [voir les 16] + [je verrai plus tard]
T2. Trait                  3 propositions + [3 autres] + [je verrai plus tard]
T3. Défaut                 idem
T4. But                    idem
T5. Secret                 idem
T6. Look : physique        idem
T7. Look : vêtements       idem
T8. Équipement             [packs de la classe] + [je sais pas, choisis pour moi]
──► RÉCAP
```

## Récap

- Classe, race, historique, backstory, trait, défaut, but, secret, look, équipement
- Les « je verrai plus tard » apparaissent en ligne vide à remplir au stylo
- Actions : imprimer, modifier une étape, recommencer
- V0.4 : 3 noms proposés, lien partageable, piste de sous-classe niv 3

## Règles transverses

- « ← Retour » sur tous les écrans ; changer un choix ne réinitialise que ce qui en dépend
- Pas de « plus tard » sur classe, race et backstory : la suite en dépend
- Moins de 5 backstories pour un filtre : on complète en lâchant d'abord l'ambiance, puis la race. Jamais la classe
- Toutes les propositions collent aux choix déjà faits (pas d'histoire de guerrier pour un magicien), historiques suggérés compris
- Les propositions tournent en boucle : on ne tombe jamais à court
- Champ libre « écris la tienne » sur backstory, trait, défaut, but, secret, look physique et vêtements

## Ce que ça impose aux tâches suivantes

- CRA-3 (données) : par race, les classes « classiques » et « exotiques » ; par classe, sa famille (bagarre, magie, autre) ; par historique, de quoi en suggérer 3
- CRA-4 (backstories) : chaque backstory porte classes, races et ambiances
- CRA-5 (listes) : assez d'entrées pour que « 3 autres » serve à quelque chose

## Laissé à plus tard
Textes définitifs, visuel (CRA-2), pondération exacte du quiz (CRA-11).
