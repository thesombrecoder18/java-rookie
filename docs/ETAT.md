# État du projet — Java Rookie

> Journal à tenir à jour à la fin de chaque session de travail (le plus récent en haut).

## Où on en est (2026-10-12) — parcours, module « Objectif DS » et rubrique Khint terminés et vérifiés

| Élément | État |
|---|---|
| Parcours de base (modules 1 à 6, 27 leçons, ~3 h 15) | ✅ inchangé sur le fond ; 7 petites retouches en dépliables pour préparer aux DS |
| Module 7 optionnel « Objectif DS » (9 leçons, 63 min) | ✅ écrit en VARIANTES (aucune question réelle de DS n'y figure) ; cibles anti-fatigue respectées |
| Khint : 2 DS officiels (2021-2022, 2022-2023) + 1 épreuve blanche | ✅ sujets en `.md`, corrections avec preuves, pages `khint.html` / `epreuve.html` / `imprimer.html` |
| Fidélité des sujets officiels | ✅ PDF → `.md` : zéro écart de mots (`node tools/khint-fidelite.mjs`, local) ; `.md` → affichage : sans perte (contrôlé à chaque génération) |
| Exactitude des corrections | ✅ 46 questions, 119 preuves rejouées par `npm run verifier` ; chaque épreuve résolue deux fois par deux agents indépendants (`docs/qa-khint-aveugle.md`, `docs/qa-khint-blanc-aveugle.md`), d'accord sur toutes les réponses |
| PDF | ✅ aucun PDF dans le dépôt ; reconstruit par `imprimer.html` + impression (lisible sans les fonds). Sujets : 4, 2 et 5 pages ; corrections : 15, 18 et 24 pages |
| Mobile first | ✅ 5 fichiers CSS (`assets/css/`), base téléphone + `min-width` 640 et 960 ; barre d'onglets en bas ; tests e2e à 360 et 375 px sur toutes les pages |
| Lexique | ✅ 125 entrées |
| Vérifications | ✅ `npm run verifier` : 36 leçons, 445 extraits compilés, 0 problème ; `npm run e2e` : tous les tests passent |

Avertissements assumés du vérificateur : « 1 seul exemple de code » en m01-l02, m01-l03, m06-l01.
Le dossier local `DS JAVA/` (PDF d'origine, copies d'étudiants) est ignoré par git : ne jamais le publier ni citer son contenu.

## Ce que disent les relectures (à lire avant de modifier Khint ou le module 7)
- `docs/analyse-ds.md` : avec les 27 leçons seules, un étudiant vise environ 12-13/20 (DS 2021-2022) et 10/20 (DS 2022-2023) ; le module 7 comble l'écart.
- `docs/qa-khint.md` (étudiante simulée) : avec le module 7, environ 19/20 et 18/20 sur les deux DS officiels. Mais la première version du module 7 reprenait les questions mot pour mot : ces notes mesuraient la mémoire. Corrigé : variantes dans le module 7, et une épreuve blanche inédite.
- `docs/qa-java-khint.md` : 17 points (2 graves sur la saisie clavier), tous traités. Recette unique : un `static Scanner sc`, `sc.nextLine()`, `sc.nextLine().charAt(0)`, et `sc.nextLine()` après `nextInt()`/`nextDouble()`.

## Prochaines étapes possibles (à proposer, rien n'est demandé)
1. Refaire passer une étudiante simulée sur l'épreuve blanche, sans les corrections : c'est le vrai test de compréhension après la refonte en variantes.
2. Ajouter d'autres épreuves (officielles : déposer le PDF dans `DS JAVA/`, retranscrire, contrôler ; ou blanches).
3. Points restants de `docs/qa-khint.md` : fiche méthode d'examen (malus, gestion du temps), héritage en rédaction, PDF « réponses seules », boutons « question suivante ».
4. Essayer le téléchargement PDF sur un vrai téléphone (Android et iPhone) : seul le rendu Chrome de bureau a été testé.
5. Activer GitHub Pages ; mode sombre ; alléger encore les bilans si l'on veut se rapprocher de 2 h 30.

## Décisions prises (et pourquoi)
- **Périmètre réduit à environ 2 h 30**, après le retour de l'utilisateur : « 16 h c'est trop, personne n'aura la patience ». L'ancienne carte de 134 leçons est archivée.
- **Ordre** : l'approche objet (partie 1 des slides) est placée en m06, juste avant le Java objet, pour qu'elle s'appuie sur du code déjà connu.
- **Le cadre `main`** est présenté au début comme un « formulaire officiel ». Chaque mot est expliqué au moment où il devient utile (m05, puis m06), et le bloc `cadre` montre l'avancement.
- **Outil en ligne recommandé : OneCompiler**, avec l'installation locale en dépliable. Les extraits sont copiés avec la classe `Main`, qui est compatible avec cet outil.
- **Erreurs des slides** : bloc `ecart`, ton respectueux.
  - p.54 (« la machine virtuelle » choisit la surcharge) : à corriger, c'est le compilateur.
  - p.53 (`div` renvoie une division entière) : c'est un piège, pas une erreur du cours.
- **Vérification avec `javac --release 21`** : JDK 25+ accepte du code que JDK 21 refuse.
- **Fil rouge** : la fiche d'Adama, en 4 versions (m02-l05 → m03-l04 → m04-l06 → classe `Etudiant` en m06).

## Historique
- 2026-10-11 / 12 : rubrique **Khint** (2 DS officiels retranscrits et corrigés, 1 épreuve blanche), module 7 « Objectif DS », passage en **mobile first**, PDF reconstruit par l'impression. Agents : analyse DS ↔ parcours, retranscription, correction + contre-correction à l'aveugle, refonte CSS, rédaction, étudiante simulée, relecture Java. Décisions de l'utilisateur : aucun PDF dans le projet (documents en `.md`), ne pas publier les copies d'étudiants, module 7 optionnel, nom « Khint », PDF par l'impression du navigateur.
- 2026-10-12 : **module 7 réécrit en variantes** après `docs/qa-khint.md` et `docs/qa-java-khint.md`. Plus aucun extrait des sujets dans les leçons (bibliothèque `Livre` / `Rayon` / `Abonne` / `Emprunt`, stock insuffisant, autres valeurs) ; « Ça tombe au DS » = une phrase d'orientation sans réponse, lien vers l'onglet Sujet. Recette de saisie unique (`static Scanner sc`, `sc.nextLine()`, `sc.nextLine().charAt(0)`, `sc.nextLine();` après `nextInt()` / `nextDouble()`), prouvée avec deux saisies successives ; m03-l03 alignée. m07-l07 coupée en deux : m07-l08 « Relier deux classes par une troisième » est nouvelle, les exceptions passent en **m07-l09** (titre : « Lancer et rattraper une exception »). 9 leçons, 63 min, ~367 mots. Règles écrites en tête du module 7 de la carte. **Reste à faire par ailleurs** : dans `khint/ds-2022-2023.js`, l'exercice II pointe encore vers m07-l08 (→ m07-l09) et l'exercice III question 3 vers m07-l07 (→ m07-l08) ; y appliquer aussi les points 3, 4, 6, 9 à 13 et 16 de `qa-java-khint.md` et le vocabulaire « annonce / rattrape ».
- 2026-10-03 (fin) : passe d'allègement (−25 % de mots, test = 2) et corrections Java ; second passage du débutant simulé (blocages résolus, 6 h → environ 3 h 30 réelles) ; derniers correctifs (notes d'Adama 12.5 / 16.0 / 13.5 = 14.0, `copier: false`, dessins ASCII sans ascenseur sur mobile, prédire copiable) ; durées annoncées honnêtes (3 h 15).
- 2026-10-03 : relectures qualité. Constat : le parcours est 2 fois trop long (environ 464 mots par leçon, 3 h 40 à 6 h réelles). Décision : alléger à environ 300 mots par leçon (brief-corrections.md). Ajout de `tools/mesure.mjs`. Correctifs du moteur : débordement sur mobile (test sur les 27 leçons dans e2e), prédiction tolérante aux accents. Les 3 rédacteurs appliquent les corrections.
- 2026-10-02 (suite) : les 27 leçons et le lexique sont écrits par 3 agents ; le moteur affiche désormais la saisie clavier (`entree`) ; le vérificateur compare désormais strictement les sorties avec saisie. Relectures qualité lancées (débutant simulé, expert Java, pédagogie et fatigue).
- 2026-10-02 : création du projet (moteur, outils, carte, revues), réduction du périmètre, lancement de la rédaction par 3 agents en parallèle (m01-m02 avec le lexique, m03-m04, m05-m06).
