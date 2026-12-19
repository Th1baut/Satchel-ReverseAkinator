# Satchel: Character Reverse Akinator

Outil web public qui guide un joueur, question par question, vers un perso DD5 (2024) de niveau 1 pas banal, avec un récap imprimable. En français.

## Liens
- Notion (page projet) : https://app.notion.com/p/438c70aa1b528001a4d0f183f9dcdef1
- Backlog : https://app.notion.com/p/438c70aa1b5281d9b766e1a62aad6ceb
- Boîte à idées (BAI) : https://app.notion.com/p/438c70aa1b5281caa6f3d1cd74d15e3d
- Repo : https://github.com/Th1baut/Satchel-ReverseAkinator (compte perso `Th1baut`, **public** : aucun secret, IP ou `.env`)
- Projet voisin : le Wiki (privé), `e:\AIprojects\DnD-wiki`
- Règles de jeu : https://www.aidedd.org/regles-24/

## Règles
- Réponses en français, tutoiement, skill `i-have-adhd` (courtes, une action à la fois).
- Questions à Thibaut : toujours via AskUserQuestion (2-4 options, recommandation en premier).
- Ne jamais créer de tâches sans validation : les idées passent d'abord par la BAI, je propose les tâches, je crée après son OK.
- Backlog : `Ordre` en entiers consécutifs (insertion en N = +1 sur toutes les tâches ≥ N). Après commit + push d'une tâche : Statut « Live » + « Mise en ligne » = date du jour.
- BAI : pour lier une idée à une tâche, écrire dans la relation « Tâche (lien) » (« Tâche liée » est une formule).
- Tâche finie = commit + push sur `main` sans demander (déploie par FTP via GitHub Actions), Thibaut teste en ligne sur https://thibaut-charron.com/charactergenerator/. Hors fin de tâche, ne commit/push que sur demande.
- Commandes npm à faire lancer par Thibaut : `npm.cmd`, jamais `npm`.
- Utiliser les sous-agents de `.claude/agents/` dès que c'est pertinent, sans demander : `dev` pour implémenter une tâche, `plume` pour le contenu narratif, `deploiement` pour Docker/NAS/domaine.

## Persos partagés avec le Minmaxor
`localStorage['minmaxor.persos']` (même origine) est lu et écrit par les deux apps : chaque app n'écrit que ses champs (`{...fiche, ...champs}`, après relecture).

## Specs (résumé)
- App statique, sans backend, compte ni IA. Docker dès le départ, conteneur séparé du Wiki.
- En ligne sur `satchel.thibaut-charron.com/charactergenerator` (`dnd.` sera renommé en `satchel.`, Wiki compris), tuile sur le portail à côté de Wikis.
- Accueil : gros bouton « Créer un nouveau perso ! ». 4 portes : classe, espèce, histoire/roleplay, aucune idée (mini quiz de 3 questions vers 5 backstories).
- Les branches convergent vers un tronc commun : historique officiel, narratif (un trait, un défaut, un but ou un secret), look (physique ou vêtement), équipement (packs de la classe).
- Gros boutons, « je ne sais pas » / « je verrai plus tard » partout où ça a du sens.
- Contenu : 12 classes, 16 historiques, 15 espèces (9 d'aidedd + aasimar + kobold, centaure, fée, tabaxi, gobelin avec badge « demande à ton MJ »), 200 backstories liées à des classes et espèces. Descriptions réécrites, pas de texte du MdJ copié.
- Récap « narratif + essentiel » (pas de caracs, compétences ni sorts), imprimable en noir et blanc.
- V1 : retour arrière, noms proposés, lien partageable, piste de sous-classe niv 3.
- Identité visuelle propre (pas celle du Wiki). Mockup HTML cliquable validé avant tout code.
