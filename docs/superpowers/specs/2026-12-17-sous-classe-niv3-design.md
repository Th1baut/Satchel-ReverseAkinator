# CRA-16 : piste de sous-classe niv 3

**But** : sur la carte de perso, suggérer une sous-classe de niveau 3 qui colle à l'histoire.

## Approches
- **Taguer chaque backstory (choisie)** : suggestion vraiment liée à l'histoire, coûte ~1500 tags.
- Selon l'ambiance : rapide, lien souvent vague.
- Montrer les 4 : le plus simple, mais plus de suggestion.

## Design
- Données : `classes.json` reçoit les 4 sous-classes (MdJ 2024) de chaque classe : id, nom, une phrase réécrite dans le ton de l'app.
- Données : chaque backstory reçoit `sous`, un objet `{ classe: idSousClasse }` avec une entrée par classe de sa liste `classes`.
- Choix : `sous[classe]` de la backstory. Sans tag (backstory écrite à la main, classe changée vers une classe hors liste) : une des 4, calculée depuis le texte de la backstory, donc stable au rechargement et dans le lien partagé. Rien n'est ajouté à l'état du perso.
- Affichage : une ligne « Au niveau 3 » dans le récap, sous la backstory, imprimée aussi. Nom de la sous-classe en italique + sa phrase. Ni crayon ni cadenas.
- Vérif : `data/check.mjs` contrôle les 48 sous-classes et la présence d'un tag valide pour chaque couple backstory/classe.

## Hors périmètre
- Choisir ou relancer la sous-classe à la main.
- Capacités, sorts ou règles de la sous-classe.
- Une phrase écrite sur mesure par backstory.
