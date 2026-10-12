<p align="center">
  <img src="assets/logo.svg" alt="Logo Java Rookie : une tasse dont le contenu est une paire d'accolades" width="120">
</p>

<h1 align="center">Java Rookie</h1>

<p align="center"><strong>Apprendre les bases de Java en partant de zéro, une petite leçon à la fois.</strong></p>

Java Rookie est un site pédagogique gratuit et autonome pour les débutants absolus. On y apprend **les bases de Java en environ 3 h**, en **27 petites leçons d'environ 7 minutes**, sans professeur à côté et sans se fatiguer. Un module optionnel et la rubrique **Khint** (anciennes épreuves corrigées) préparent ensuite aux devoirs surveillés.

Il accompagne le cours « Programmation orientée-objet : Java » du Pr. Samba DIAW (Département Génie Informatique, ESP-UCAD, Dakar). Il prolonge aussi [Algo Rookie](https://github.com/thesombrecoder18/algo-rookie) : les idées de l'algorithmique restent les mêmes, seule la façon de les écrire change.

![Page d'accueil : le parcours](docs/captures/accueil.png)

---

## Le principe

> **Court à lire. Facile à regarder. Simple à comprendre. Riche en exemples. Jamais épuisant.**

- **Une seule idée par leçon.** Les leçons s'arrêtent avant de devenir longues.
- **L'image d'abord, le code ensuite.** Une variable est une boîte, une condition un chemin à deux directions, une méthode une petite machine, une référence une télécommande.
- **Des exemples de quelques lignes**, souvent décortiqués ligne par ligne.
- **Des micro-victoires** : prédire ce qu'affiche un code, compléter un trou, remettre des lignes dans l'ordre, trouver l'erreur.
- **« Explique-moi simplement »** : une seconde explication, imagée, quand une notion résiste.
- **Simple dans la forme, rigoureux dans le fond.** Aucun terme technique n'est utilisé sans être expliqué. Les confusions classiques sont anticipées (`=` et `==`, `'a'` et `"a"`, classe et objet…).

| Une leçon | Sur téléphone |
|---|---|
| ![Une leçon : exemple de code et exécution pas à pas avec la mémoire visible](docs/captures/lecon.png) | <img src="docs/captures/mobile.png" alt="Une leçon sur téléphone" width="260"> |

## Le parcours

| Module | Thème | Leçons |
|---|---|---|
| 1 | **Premiers pas** : écrire, lancer et lire son premier programme | 3 |
| 2 | **Variables et types** : des boîtes étiquetées, conversions | 5 |
| 3 | **Calculer et dialoguer** : opérateurs, `++`, lire au clavier avec `Scanner` | 4 |
| 4 | **Choisir et répéter** : `if`, `&&`/`||`, `switch`, `for`, `while` | 6 |
| 5 | **Les méthodes** : créer, paramètres et `return`, surcharge | 3 |
| 6 | **Penser objet** : classes, objets, constructeur, encapsulation, héritage, et la suite | 6 |
| 7 | **Objectif DS** *(optionnel)* : lire un programme comme le correcteur, tableaux et matrices, calculs entre `byte`/`short`/`long`, classe complète, classes liées, exceptions | 9 |

Un fil rouge relie les modules : la fiche de l'étudiant Adama SECK devient, de version en version, une classe `Etudiant`.

Les modules 1 à 6 sont le parcours de base (environ 3 h). Le module 7 est **optionnel** : il enseigne ce que les devoirs surveillés demandent en plus des bases, avec des variantes des questions types, sans faire apprendre les sujets par cœur. Ce n'est **pas** un cours complet : les chaînes, les interfaces ou JDBC sont présentés comme « la suite ».

## Khint : les anciennes épreuves corrigées

**Khint** rassemble les anciens devoirs surveillés du cours et une épreuve blanche inédite.

- **Le sujet**, affiché comme la feuille d'examen : retranscrit **mot pour mot** depuis le document officiel, lisible sur téléphone.
- **La correction expliquée**, question par question :
  - d'abord « Essaie d'abord » (le QCM est rejouable) ;
  - puis la réponse à écrire sur sa copie, le pourquoi en phrases simples, le piège à retenir ;
  - enfin le lien vers la leçon à revoir.
- **Le téléchargement en PDF** du sujet et de la correction. Aucun PDF n'est stocké : il est **reconstruit par l'application** (page A4, puis « Enregistrer en PDF » dans la fenêtre d'impression).
- **Une épreuve blanche**, clairement marquée « non officielle », pour vérifier qu'on a compris et pas seulement retenu.

| La liste des épreuves | Une correction | Le sujet (grand écran) |
|---|---|---|
| <img src="docs/captures/mobile-khint.png" alt="Khint sur téléphone : la liste des épreuves" width="230"> | <img src="docs/captures/mobile-correction.png" alt="Une correction sur téléphone : essai, réponse, explication" width="230"> | ![Le sujet affiché comme une feuille d'examen](docs/captures/khint-sujet.png) |

Des étudiants révisent leur examen avec ces pages. Trois garanties :

1. **Fidélité des sujets.** Chaque sujet (`khint/sources/*-sujet.md`) est comparé mot à mot au document d'origine, et sa conversion vers l'affichage est contrôlée sans perte.
2. **Exactitude des corrections.** Chaque réponse est **prouvée par la machine** à chaque vérification : « ne compile pas » avec le vrai message de `javac`, « affiche 6 », « boucle infinie » constatée par un délai d'exécution.
3. **Double correction.** Les épreuves officielles ont été résolues deux fois, par deux correcteurs indépendants qui ne se voyaient pas ; ils sont d'accord sur toutes les réponses.

Quand un énoncé est ambigu, la correction le dit et explique l'interprétation retenue.


## Fonctionnalités

- **Leçons dévoilées étape par étape**, avec la position mémorisée : on reprend là où on s'était arrêté.
- **Exercices interactifs** : quiz avec nouvel essai, « que va afficher ce code ? », code à trous, lignes à remettre dans l'ordre, mini-exercices avec une zone d'essai.
- **Exécution pas à pas** : la mémoire est visible et les variables se remplissent ligne après ligne.
- **« Copier pour essayer »** : copie le programme complet, prêt à coller dans [OneCompiler](https://onecompiler.com/java) ou dans son éditeur.
- **Répétition espacée** : des questions « Rappel » sur les leçons précédentes, et une liste « À revoir ».
- **Fiche de révision** imprimable pour chaque module, et un **lexique** de 91 entrées (termes et messages d'erreur de `javac` traduits).
- **« Précision sur le support du cours »** : quand une slide contient une imprécision, la leçon la signale avec respect.
- **Mobile first** : conçu d'abord pour le téléphone (barre d'onglets en bas, cibles tactiles de 44 px, aucun défilement horizontal), puis enrichi pour les grands écrans. Navigable au clavier, contrastes WCAG AA.

La progression est enregistrée dans le navigateur (localStorage). Aucun compte, aucune donnée envoyée.

## Utilisation

Aucune installation : le site est entièrement statique.

```bash
git clone https://github.com/thesombrecoder18/java-rookie.git
cd java-rookie
# puis ouvrir index.html dans un navigateur
```

Ou avec un petit serveur local :

```bash
python3 -m http.server 8000   # puis http://localhost:8000
```

Le site peut aussi être publié tel quel avec GitHub Pages (Settings → Pages → branche `main`, dossier racine).

## Structure du projet

```
index.html  lecon.html  lexique.html  module.html     les pages
assets/css/               le design system, mobile first (base, composants, pages, grand-ecran, khint)
assets/js/noyau.js        utilitaires, progression, coloration Java, programme complet
assets/js/blocs.js        rendu des blocs (code, illustrations, encadrés, trace…)
assets/js/exercices.js    quiz, prédire, trous, ordre, mini-exercices
assets/js/pages.js        page leçon, parcours, lexique, fiche de module
courses/manifest.js       le parcours (généré depuis la carte pédagogique)
courses/<module>/<leçon>.js   le contenu des leçons (données uniquement)
courses/lexique.js        le lexique
khint/sources/*.md        les épreuves : sujets retranscrits et corrections (aucun PDF dans le dépôt)
khint/*.js                les épreuves en données : sujets (générés) et corrections avec leurs preuves
khint.html  epreuve.html  imprimer.html   la rubrique Khint (liste, épreuve, PDF reconstruit)
docs/                     principes, carte pédagogique, format des leçons, revues qualité
tools/                    vérificateur, générateur de manifeste, mesure, tests navigateur
```

**Le contenu et l'affichage sont séparés.** Une leçon n'est qu'un objet de données (`JR.lecon({...})`), composé de blocs typés : `texte`, `illus`, `code`, `simple`, `erreur`, `quiz`, `predire`, `trous`, `ordre`, `trace`… Le contrat complet est dans [`docs/format-lecon.md`](docs/format-lecon.md), et [`docs/exemple/lecon-modele.js`](docs/exemple/lecon-modele.js) sert de leçon de référence.

## Qualité : tout est vérifié automatiquement

Prérequis : **JDK 21 ou plus récent** et **Node.js**. Une seule fois, pour les tests navigateur : `npm install`.

```bash
npm run verifier            # tout le contenu
node tools/verifier.mjs m03 --erreurs
node tools/mesure.mjs       # charge de chaque leçon (contrôle anti-fatigue)
npm run e2e                 # tests navigateur (Playwright)
npm run khint               # épreuves : sujets .md → données, corrections → .md
```

- **`verifier`** compile **chaque extrait Java** avec `javac --release 21`, puis :
  - il exécute les programmes et compare chaque sortie annoncée à la sortie réelle, y compris avec saisie au clavier ;
  - il s'assure que les codes présentés comme « refusés » échouent vraiment ;
  - il contrôle les règles anti-fatigue : 2 questions de test, 3 points « À retenir » au maximum, aucun renvoi vers une leçon future…
- **`mesure`** compte, pour chaque leçon, les mots lus, les interactions, les questions et les erreurs, et les compare aux cibles : environ 300 mots, 3 interactions au maximum, un test de 2 questions.
- **`e2e`** :
  - joue chaque type d'interaction dans un vrai navigateur, sur une leçon de test figée ;
  - vérifie la progression, la fiche de module et le lexique ;
  - contrôle que **les 27 leçons** ne débordent pas sur un écran de téléphone de 375 px.

Le contenu a aussi été relu par des agents spécialisés : une revue Java, un audit pédagogique et de fatigue cognitive, et deux passages d'une « débutante simulée ». Les rapports sont dans [`docs/`](docs/).

## Contribuer au contenu

1. Lire [`docs/principes.md`](docs/principes.md), [`docs/format-lecon.md`](docs/format-lecon.md) et la leçon modèle.
2. Modifier ou ajouter une leçon dans `courses/`.
3. Si le parcours change (ajout, coupe, renommage) : mettre à jour [`docs/carte-pedagogique.md`](docs/carte-pedagogique.md), puis lancer `npm run manifeste`.
4. Lancer `npm run verifier` (0 problème attendu), `node tools/mesure.mjs` et `npm run e2e`.

Les sessions [Claude Code](https://claude.com/claude-code) qui reprennent le projet lisent [`CLAUDE.md`](CLAUDE.md) et [`docs/ETAT.md`](docs/ETAT.md). Le skill de projet `.claude/skills/lecon-java-rookie/` décrit la méthode pour écrire ou corriger une leçon.

## Logo

Le logo (`assets/logo.svg`) est une création originale du projet : une tasse, clin d'œil à Java, dont le contenu est une paire d'accolades `{ }` : du code. Il n'utilise pas le logo officiel de Java, qui est une marque déposée d'Oracle. Déclinaisons : `assets/favicon.svg` (onglet), `assets/apple-touch-icon.png` et `assets/icon-192.png` (écran d'accueil du téléphone), `assets/logo-512.png`.

## Licence

Usage pédagogique et personnel. Le contenu du cours officiel cité reste la propriété de son auteur.
