# Piste de sous-classe niv 3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Ligne « Au niveau 3 » sur le récap, avec une sous-classe liée à la backstory.
**Architecture:** Sous-classes dans `classes.json`, tags `sous` dans les backstories, une fonction pure dans `moteur.js`, une ligne dans `ecranRecap`.
**Tech Stack:** JS vanilla, sans build.
**Spec:** docs/superpowers/specs/2026-12-17-sous-classe-niv3-design.md

## Global Constraints
- Descriptions réécrites, pas de texte du MdJ copié. Une phrase, tutoiement, ton de `classes.json`, sans genrer le perso.
- Rien n'est ajouté à l'état du perso ni au lien partageable.
- Ids (ordre fixe) :
  - barbare: arbre-monde, berserker, coeur-sauvage, zelateur
  - barde: danse, seduction, savoir, vaillance
  - clerc: duperie, guerre, lumiere, vie
  - druide: astres, lune, mers, terre
  - ensorceleur: aberrant, draconique, mecanique, sauvage
  - guerrier: champion, chevalier-occulte, maitre-de-guerre, soldat-psi
  - magicien: abjurateur, devin, evocateur, illusionniste
  - moine: elements, main-ouverte, misericorde, ombre
  - occultiste: archifee, celeste, fielon, grand-ancien
  - paladin: anciens, devotion, gloire, vengeance
  - rodeur: betes, chasseur, feerique, tenebres
  - roublard: ame-aceree, arnaqueur-arcanique, assassin, voleur

## Review Focus
- Backstory `{own}` sans `classes` ni `sous` : une sous-classe de la classe, stable.
- Classe changée depuis le récap vers une classe hors `sous` : sous-classe de la nouvelle classe.
- Backstory « plus tard » / absente : pas de crash.
- Ancien lien partagé : affiche la ligne sans rien changer à l'encodage.
- Impression : la ligne sort en noir et blanc.

### Task 1: Code (agent dev)
**Files:** `app/data/classes.json`, `app/moteur.js`, `app/app.js`, `app/style.css` si besoin, `data/check.mjs`, `data/check-moteur.mjs`
**Produces:** `classes[i].sous = [{id, nom, description}]` (4) ; `sousClasse(s, classes) -> {id, nom, description} | null` exportée de `moteur.js`.
- [ ] Test dans `check-moteur.mjs` : tag respecté ; `{own}` stable et dans les 4 ; classe hors tag ; bs absente.
- [ ] Implémenter `sousClasse` (tag, sinon hash du titre ou du texte libre modulo 4).
- [ ] Remplir les 48 `sous`, afficher « Au niveau 3 » juste après la ligne backstory du récap (nom en italique + phrase, ni crayon ni cadenas).
- [ ] `check.mjs` : 4 sous-classes par classe avec ces ids ; chaque backstory a `sous` dont les clés = `classes` et les valeurs = ids valides.

### Task 2: Tags (5 agents plume, un par fichier, en parallèle de la 1)
**Files:** `app/data/backstories/N.json`
- [ ] Ajouter en fin de chaque objet `"sous":{"<classe>":"<id>",...}`, une clé par entrée de `classes`, sans toucher au reste ni au formatage (un objet par ligne).

### Task 3: Vérif et mise en ligne (session principale)
- [ ] `node data/check.mjs` et `node data/check-moteur.mjs` passent ; diff des backstories sans `sous` identique à HEAD.
- [ ] Commit + push sur `main`, CRA-16 en Live avec date du jour.
