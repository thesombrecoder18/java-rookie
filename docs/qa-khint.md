# QA Khint — dans la peau d'Awa (DUT 2, débutante, téléphone 375 px)

Relecture du 12/10/2026. Aucun fichier du projet n'a été modifié.

**Méthode.** (1) Module 7 lu dans l'ordre, modules 1 à 6 survolés. (2) Les deux DS passés à partir des seuls sujets (`khint/sources/*-sujet.md`), réponses d'Awa écrites avant d'ouvrir la moindre correction. (3) Comparaison avec `khint/sources/*-correction.md`. (4) Rendu réel observé avec Playwright (375 × 667, mode mobile) sur `khint.html`, `epreuve.html` (deux onglets, deux DS) et `imprimer.html` ; PDF générés pour compter les pages ; les 21 boutons « Copier pour essayer » cliqués et leur contenu compilé avec `javac --release 21`.

**Limites.** Les notes sont des estimations (le barème officiel n'a pas de sous-barème). La fenêtre d'impression n'a pas pu être essayée sur un vrai téléphone (Android / iPhone) : les remarques sur le PDF mobile sont à confirmer en main.

---

## Verdict en cinq phrases

1. **Oui, le site prépare à ces deux DS** : Awa obtient environ **19/20** au DS 2021-2022 et **18/20** au DS 2022-2023.
2. **Mais ces notes mesurent la mémoire, pas le niveau** : le module 7 contient les questions des deux DS, souvent mot pour mot, avec leur réponse (10 questions du quizz sur 10, les 7 conversions, l'exercice d'exception entier). Quand Awa « passe » le DS, elle l'a déjà vu corrigé.
3. Le vrai risque est donc un **troisième DS**, que le site ne permet pas de simuler : aucune épreuve inédite, aucune variante.
4. Le point faible du contenu est l'**exercice III du DS 2022-2023 (10 points)** : la leçon m07-l07 est trop dense, et la question à 4 points n'est jamais écrite en entier avant la correction.
5. Sur téléphone, **le sujet 2021-2022 casse la mise en page** (page large de 575 px au lieu de 375), et les corrections sont très longues (jusqu'à 11 écrans pour une question, 18 et 22 pages en PDF).

---

## (a) Les deux DS passés par Awa

### DS 2021-2022 — Exercice I : Quizz (15 points ; 1,5 par question, malus 0,5)

| Q | Réponse d'Awa | Résultat | Leçon source |
|---|---|---|---|
| 1 | 2e case : erreur à la compilation (`i` est née dans le `for`, elle n'existe plus après le `;`) | Juste | m07-l01 (bloc « erreur », cité comme « question 1 du DS ») |
| 2 | 3e case : affiche 6 | Juste | m07-l01 (trace pas à pas, puis le code du DS tel quel) |
| 3 | 3e case : boucle infinie | Juste | m07-l01 (quiz « Question 3 ») |
| 4 | FAUX : `int` vers `short`, il faut un cast | Juste, **fragile** | m07-l04, mais tout au bout d'un dépliable fermé (« Trois pièges voisins ») ; base dans m02-l04 |
| 5 | 1er programme (`i<=4`) : 1×2×3×4 = 24 ; l'autre s'arrête à 3 et donne 6 | Juste | m07-l01 (factorielle sans accolades) + m04-l04 |
| 6 | 1er programme (`print` + `"\t"`) | Juste | m07-l03 (quiz « question 6 ») |
| 7 | 2e programme (celui avec `jmax`, boucle `j` dehors) | Juste, **fragile** | m07-l03 (quiz « question 7 »). Awa coche parce que le quiz lui a donné la réponse ; elle ne sait pas vraiment lire le `for … if … else …` sans accolades |
| 8 | 3e case : visible uniquement dans sa classe | Juste | m06-l04 (« Qui voit quoi ? ») ; rappel dans m07-l05 |
| 9 | VRAI | Juste | m06-l04 ; m07-l05 |
| 10 | VRAI : pas de `new`, mais un constructeur appelé par `super(…)` | Juste | m07-l05 (section « Et une classe abstraite ? » + test) ; m06-l05 |

### DS 2021-2022 — Exercice II : Classe (5 points)

| Q | Réponse d'Awa | Résultat | Leçon source |
|---|---|---|---|
| 1 (3 pts) | `class Etudiant` : `ine`, `nom`, `prenom` (`String`), `sexe` (`char`), tous `private` ; `public Etudiant() { }` ; constructeur à 4 paramètres avec `this.` ; 4 `get` + 4 `set` | Juste (identique au corrigé) | m07-l05 (l'exercice « À toi, sur une feuille » est cette question) |
| 2 (1 pt) | `static Scanner sc` ; `E.setIne(sc.nextLine())`, `setNom`, `setPrenom`, puis `E.setSexe(sc.next().charAt(0))` | Juste sur copie. Diffère du corrigé (`clavier`, `nextLine().charAt(0)`) | m07-l06. La leçon n'a pas l'INE : Awa l'ajoute seule |
| 3 (1 pt) | 4 `System.out.println("… : " + E.get…())` | Juste | m07-l06 |

**Note estimée : 19/20** (fourchette 17 à 20). Les points en jeu : question 4 si le dépliable n'a pas été ouvert (−2 avec le malus), question 7 si elle doute, un oubli d'écriture à l'exercice II (−0,5).

### DS 2022-2023 — Exercice I : Conversion de types (7 points)

| Q | Réponse d'Awa | Résultat | Leçon source |
|---|---|---|---|
| 1 | 70 (`long + long` donne un `long`) | Juste | m07-l04 (table de calcul) |
| 2 | Erreur de compilation | Juste | m07-l04 (quiz « Question 2 ») |
| 3 | Erreur de compilation (`a+b` est un `int`) | Juste | m07-l04 (bloc « erreur ») |
| 4 | Erreur de compilation | Juste | m07-l04 (quiz « Question 4 ») |
| 5 | 70 | Juste | m07-l04 (dans le « pourquoi » du quiz question 2) |
| 6 | −128 | Juste | m07-l04 (code `s5`) ; roue du `byte` : m02-l04 |
| 7 | 128 | Juste | m07-l04 (code `s4`) |

Écart avec le corrigé : Awa écrit « erreur de compilation » sans la raison ni « avec un cast, on obtiendrait… ». Le corrigé conseille d'écrire les deux ; la leçon ne le dit pas.

### DS 2022-2023 — Exercice II : Exceptions (3 points)

| Q | Réponse d'Awa | Résultat | Leçon source |
|---|---|---|---|
| unique | `class SoldeInsuffisantException extends Exception` avec `super(message)` ; `debit(…) throws …` + `if (montant > solde) throw new …("Attention Solde insuffisant")` ; `try` / `catch` dans `main` avec `e.getMessage()` | Juste (identique au corrigé) | m07-l08 (l'exercice « À toi » est cette question) ; base m06-l06 |

### DS 2022-2023 — Exercice III : Gestion des classes (10 points)

| Q | Réponse d'Awa | Résultat | Leçon source |
|---|---|---|---|
| 1 (4 pts) | Quatre classes : `Eleve`, `Matiere`, `Classe`, `Note`. `Matiere` complète. `Eleve` : nom, prénom, dateNaissance (`String`), sexe (`char`), + `Classe classe` et `ArrayList<Note> notes`. `Classe` : nom, effectif, `ArrayList<Eleve> eleves = new ArrayList<>()`. `Note` : `Matiere matiere`, `double valeur`. Constructeur vide partout, get/set des attributs simples | **Partiel : environ 3/4**. Oublis probables : un des deux liens dans `Eleve`, les `set` des listes, `import java.util.ArrayList;`. Sa `Note` n'a pas d'attribut `eleve` (accepté, mais différent du corrigé) | m07-l07 (les quatre noms sont donnés ; seule `Matiere` est écrite en entier) ; m07-l05 pour le plan en trois étages |
| 2 (1,5) | `initialiseEleve` : `setNom(sc.nextLine())`, prénom, date, puis `setSexe(sc.next().charAt(0))` | Juste | m07-l06 |
| 3 (1,5) | `do … while (v < 0 \|\| v > 20)` avec `nextDouble()`, puis `new Note()`, `setMatiere(M)`, `setValeur(v)`, `E.getNotes().add(n)` — si elle s'en souvient | **Partiel : 0,75 à 1/1,5**. Vu une seule fois, dans un dépliable fermé, sans exercice. Risque d'oublier le `add` | m07-l07 (dépliable « Ça tombe au DS ») ; m04-l05 pour `do … while` |
| 4 (1,5) | 3 `println` avec `M.getCode()`, `M.getNom()`, `M.getCoefficient()` | Juste | m07-l06 (modèle `affichage`) |
| 5 (1,5) | `for (Eleve e : C.getEleves()) System.out.println(e.getNom());` | Juste (le corrigé accepte nom + prénom seuls) | m07-l07 (étape « 2. afficherEleves ») |

**Note estimée : 18/20** (fourchette 15,5 à 19) : 7 + 3 + environ 8,25.

### Ce qui a manqué à Awa, précisément

1. **Écrire `Eleve` et `Classe` en entier avec leurs liens.** La leçon montre les morceaux dans trois extraits différents, jamais la classe complète. Sur 4 points, c'est là qu'elle perd le plus.
2. **`initialiserNote`** : aucune pratique. Le code est donné sans explication ligne par ligne, dans un dépliable, avec `copier: false`.
3. **Le modèle de la leçon n'est pas celui du corrigé** (voir G1) : en comparant sa copie, Awa croit s'être trompée alors qu'elle a juste.
4. **La rédaction d'une réponse « erreur de compilation »** : dire la raison, puis ce que donnerait le cast.
5. **Lire un `if … else` sans accolades dans un `for` sans accolades** (question 7 du quizz) : la règle « un `if … else` entier compte pour une seule instruction » n'est écrite nulle part.
6. **Rien ne lui a appris** : gérer le malus (quand s'abstenir), répartir les 2 heures, et surtout répondre à une question qu'elle n'a jamais vue.

### Pour viser 16/20 à un DS inédit, il manque encore

- Une **épreuve blanche inédite** dans le style de M. DIAW, non citée dans les leçons.
- Des **variantes** des questions types : `i<5` au lieu de `i<=5`, `short + short`, `int + long`, `char + int`, une autre classe (Livre, Compte), un tableau d'objets (`Eleve[]`).
- Des **calculs sur le modèle** : moyenne pondérée d'un élève (parcourir `getNotes()`, `getValeur() * getMatiere().getCoefficient()`), compter, chercher. C'est la suite naturelle de l'exercice III.
- L'**héritage en rédaction** (écrire une classe fille avec `extends` et `super`), la redéfinition, `toString` : présents au module 6 en lecture, jamais écrits sur feuille.
- Une **fiche méthode d'examen** : temps par exercice, malus, recopier la signature, que faire quand l'énoncé est ambigu.

---

## (b) Problèmes classés

### BLOQUANT

**B1. Le sujet 2021-2022 déborde de l'écran sur téléphone.**
Où : `epreuve.html?e=ds-2021-2022`, onglet Sujet, question 5 (les deux programmes `Factoriel` placés dans des cases à cocher) ; même défaut dans l'aperçu de `imprimer.html?e=ds-2021-2022&doc=sujet`.
Mesure : `scrollWidth` = 575 px pour un écran de 375 px. La page entière glisse sur le côté, et la barre d'onglets du bas est calculée sur 575 px : « Lexique » sort de l'écran. Le sujet 2022-2023 et les deux corrections sont à 375 px, sans débordement.
Cause : `li > .case-texte > pre.feuille-code` ; l'élément flexible `.case-texte` n'a pas de `min-width: 0`, donc le `pre` ne peut pas défiler à l'intérieur.
Correction : dans `assets/css/khint.css`, `.feuille-cases .case-texte { min-width: 0; }` (et `overflow-x: auto` sur le `pre`). Ajouter au test e2e un contrôle `scrollWidth <= innerWidth` sur les pages Khint.

**B2. Le module 7 donne les réponses des DS : aucune épreuve ne sert plus de test.**
Où : m07-l01 (questions 1, 2, 3, 5), m07-l03 (6, 7), m07-l04 (questions 2 et 4 de 2022-2023, question 4 de 2021-2022), m07-l05 (8, 9, 10 et l'exercice II), m07-l08 (l'exercice II de 2022-2023 en entier). Les liens des leçons pointent en plus vers `#correction`.
Effet : Awa a 19 et 18 sans que l'on sache si elle a compris. Elle arrive au DS réel avec une confiance que rien n'a vérifiée.
Correction : (1) dans les leçons, remplacer la question exacte du DS par une variante (autres bornes, autres types, autre classe) et renvoyer vers le sujet « à faire à blanc » ; (2) ajouter dans Khint une épreuve blanche inédite ; (3) sur `khint.html`, conseiller l'ordre : un DS à blanc avant le module 7, l'autre après.

**B3. La question à 4 points n'est jamais travaillée (m07-l07).**
Où : m07-l07 en entier. Sept notions nouvelles en « 7 minutes » : attribut objet, `ArrayList`, `< >`, `add` / `size`, for-each, `NullPointerException`, classe `Note`. L'exercice final fait écrire `Matiere`, la classe la plus facile. `initialiserNote` est dans un dépliable.
Correction : couper en deux leçons. 7a : « appartient à » et « plusieurs » (attribut objet, liste, for-each). 7b : « le modèle complet du DS » : écrire `Eleve` et `Classe` en entier sur feuille, puis `initialiserNote` en trois temps (lire, créer, ranger), avec un exercice à trous.

### GÊNANT

**G1. La leçon et la correction ne racontent pas la même solution.**

| Point | Leçons (m07-l06, m07-l07) | Correction |
|---|---|---|
| Nom du lecteur | `sc` | `clavier` |
| Lire le sexe | `sc.next().charAt(0)` | `clavier.nextLine().charAt(0)` |
| Type du sexe (2022-2023) | `char` | `String` |
| Classe `Note` | matière + valeur | élève + matière + valeur |
| Création de la liste | à la déclaration | dans le constructeur |
| Après `nextDouble()` | rien | `clavier.nextLine();` |
| Métaphore de la référence | « télécommande » | « flèche » |

Correction : choisir une seule version (celle du corrigé, plus sûre) et l'utiliser partout ; sinon, ajouter aux « variantes acceptées » : « `Note` sans attribut élève » et « liste créée à la déclaration ».

**G2. Le modèle de saisie de m07-l06 donne un résultat faux dès le deuxième appel.**
Où : m07-l06, étape « 2. Initialiser », et le corrigé de l'exercice « À toi ».
Vérifié en exécutant : deux appels de `initialiserEtudiant` avec la saisie `Adama SECK ⏎ M ⏎ Awa FALL ⏎ F ⏎` donnent un deuxième étudiant de nom vide et de sexe `A`. `next()` laisse le ⏎, et le `nextLine()` suivant lit une ligne vide (le piège de m03-l04). C'est exactement le cas du DS 2022-2023, qui saisit plusieurs élèves.
Correction : écrire `sc.nextLine().charAt(0)`, comme dans la correction.

**G3. Corrections trop longues sur téléphone.**
Mesures à 375 px : une question ouverte fait de 1,5 à 11 écrans. DS 2021-2022 : question 7 = 5,6 écrans, exercice II question 3 = 6 écrans. DS 2022-2023 : exercice II = 9,4 écrans, exercice III question 5 = 10,7 écrans, question 4 (« la plus simple », dit le texte) = 6 écrans. Tout ouvert : 55 et 61 écrans. PDF : 18 et 22 pages pour des sujets de 4 et 2 pages.
Cause principale : les quatre classes (100 lignes) sont recopiées trois fois dans l'exercice III (questions 1, 4 et 5).
Correction : à la question 4, un essai de 15 lignes avec la seule classe `Matiere` ; le programme complet une seule fois, replié par défaut (« Voir le programme complet ») ; en bas de chaque solution, deux boutons « Refermer » et « Question suivante » ; un PDF « réponses seules » en plus du PDF complet.

**G4. La barre d'onglets Sujet / Correction flotte au milieu du texte.**
Où : `assets/css/khint.css` ligne 27, `.onglets { position: sticky; top: 3.6rem; }`. Sur téléphone, l'en-tête n'est pas collant : la barre reste à 58 px du haut, le texte défile au-dessus et au-dessous, et elle masque en permanence une ligne (un titre « Question 6 », une proposition de QCM coupée en deux). Les ancres `#ex1-q1` arrivent avec le titre de la question caché dessous.
Correction : sur mobile, `top: 0` avec un bandeau opaque sur toute la largeur, et `scroll-margin-top: 4rem` sur `.question`.

**G5. « Revoir la leçon » mène à la bonne leçon, mais pas au bon endroit.**
Les liens ouvrent le haut de la leçon (`lecon.html?l=…`, pas d'ancre de section). Cas précis :
- DS 2021-2022 question 4 → m07-l04 : la réponse est dans le dernier dépliable, fermé.
- Questions 8 et 9 → m07-l05 en premier, alors que l'explication est dans m06-l04 (« Qui voit quoi ? »).
- Question 6 → m07-l02 en premier, alors que `print` / `println` est dans m07-l03.
- DS 2022-2023 exercice III question 3 → m07-l07 : le code est dans un dépliable fermé.
- Exercice III question 5 → « for : répéter un nombre de fois connu » pour un for-each : hors sujet.
- Jusqu'à 5 liens par question : Awa ne sait pas lequel ouvrir.
Correction : 2 liens au plus, le plus utile d'abord ; permettre une ancre de section (`lecon.html?l=m07-l04#s4`) qui ouvre le dépliable visé.

**G6. Le DS 2022-2023 n'a aucun « Essaie d'abord ».**
Le DS 2021-2022 en a 10, le DS 2022-2023 zéro, alors que l'exercice I s'y prête parfaitement (trois choix : une valeur, une autre valeur, erreur de compilation). Awa n'a qu'à ouvrir la réponse.
Correction : ajouter un `essai` aux 7 questions de l'exercice I.

**G7. Les lignes de code de l'exercice I (2022-2023) sont coupées à 375 px.**
Où : onglet Correction, questions 5, 6 et 7. On lit `long a= 50, b= 20 ; int s=(int) (` et la partie décisive, `(a+b)`, est hors écran. Le bouton « Copier pour essayer » occupe une ligne entière au-dessus.
Correction : afficher ces énoncés sur deux lignes (déclaration, puis affectation).

**G8. Mots ou tournures qu'Awa ne connaît pas.**
- Corrections : « choix de modélisation », « `LocalDate` », « `C.getEleves().get(i)` » (cités sans explication) ; « Composition » comme nom de classe.
- m07-l03 : « vecteur » (dans le commentaire du sujet) n'est expliqué que dans la correction.
- m07-l06 : `static Scanner sc` est un attribut `static`, notion jamais vue (le module 5 ne parle que de méthodes `static`). Une phrase suffit : « déclaré dans la classe, hors des méthodes, il est partagé par toutes ».
- m07-l01 / m07-l03 : dire qu'un `if … else` entier compte pour une seule instruction.

**G9. L'explication du PDF est écrite pour un ordinateur.**
Où : `imprimer.html`, encadré « Télécharger en PDF ». Le texte parle de « Destination » et « Imprimante » : ce sont les mots de Chrome sur ordinateur. La fenêtre s'ouvre seule au bout d'une demi-seconde, avant qu'Awa ait lu la consigne. À confirmer sur un vrai téléphone.
Correction : détecter le mobile et adapter le texte (Android : « choisis Enregistrer au format PDF dans la liste des imprimantes » ; iPhone : « touche Partager, puis Enregistrer dans Fichiers ») ; ne pas lancer l'impression automatiquement sur mobile.

**G10. Les leçons 5 à 8 du module 7 annoncent 7 minutes et en demandent bien plus.**
Elles pèsent 10 à 11,6 Ko contre 6 à 7,5 Ko pour les leçons 1 à 4, et demandent chacune d'écrire une classe ou un programme sur feuille. Le soir, sur téléphone, c'est 15 à 20 minutes.
Correction : annoncer la vraie durée, ou sortir de m07-l05 la section « Et une classe abstraite ? » (elle coupe le fil de la classe `Etudiant`).

### DÉTAIL

- **D1.** L'étiquette « Énoncé ambigu » sert à des remarques qui n'ont rien d'ambigu (DS 2021-2022 question 5 : « Rien de caché ici »). 12 encadrés en tout : l'étiquette perd son sens. Renommer « Remarque sur l'énoncé » quand il n'y a pas de doute.
- **D2.** « Copier pour essayer » sur les énoncés des questions 1, 5, 6 et 7 (2022-2023) copie un programme sans `println` : collé dans OneCompiler, il n'affiche rien. Copier la version avec l'affichage.
- **D3.** Rien ne dit où coller le programme complet ni où mettre la saisie (aucune mention de OneCompiler ou de l'onglet STDIN dans Khint). Une ligne sous le bouton suffit.
- **D4.** La sortie du programme complet tient sur une seule ligne illisible (« Nom : Prénom : Date de naissance : … »). L'encadré l'explique, mais des `println` pour les invites éviteraient la question.
- **D5.** Sur `khint.html`, « Voir le sujet » et « Correction expliquée » ont le même poids visuel : la correction devrait être un bouton secondaire.
- **D6.** Les cases du sujet ne se cochent pas, et rien ne dit que l'essai interactif est dans l'onglet Correction. Ajouter une phrase sous le bouton de téléchargement.
- **D7.** Les liens des leçons vers Khint arrivent en haut de l'onglet Correction ; viser la question (`#ex1-q6`).
- **D8.** m07-l04 : la question 4 du DS 2021-2022 est cachée au bout d'un dépliable de 5 blocs ; la sortir en quiz visible.
- **D9.** m07-l02, dépliable « D'où vient ce module ? » (« slide 22 ») : sans intérêt pour Awa à cet endroit.
- **D10.** m07-l03 : l'encadré sur `'\t'` avec des apostrophes et son dépliable « La preuve » détournent du sujet de la leçon.

### Ce qui marche bien (à garder)

- Les corrections sont justes et claires : phrases courtes, chaque message de `javac` traduit, un « À retenir » par question, un « Explique-moi simplement » aux bons endroits.
- Le déroulé « énoncé, Essaie d'abord, Voir la réponse » du DS 2021-2022.
- Les 21 codes copiés compilent tous ; le programme complet de l'exercice III s'exécute et donne la sortie annoncée.
- La feuille du sujet est lisible et fidèle ; le PDF du sujet tient en 4 et 2 pages, sans débordement à l'impression.
- La barre d'onglets du bas ne masque rien : la page garde une marge suffisante en fin de contenu.
- Le compteur « 0 / 13 questions comprises » et le bouton « J'ai compris ».

---

## (c) Top 8 des améliorations

1. **Corriger le débordement du sujet 2021-2022 à 375 px** (`.case-texte { min-width: 0 }`) et ajouter le contrôle au test e2e. (B1)
2. **Ajouter une épreuve blanche inédite** et remplacer, dans le module 7, les questions exactes des DS par des variantes. (B2)
3. **Couper m07-l07 en deux** et faire écrire `Eleve`, `Classe` et `initialiserNote` sur feuille. (B3)
4. **Aligner les leçons sur la correction** : `nextLine().charAt(0)`, un seul nom de `Scanner`, la même classe `Note`. Cela corrige aussi le bug du deuxième appel. (G1, G2)
5. **Raccourcir les corrections** : programme complet une seule fois et replié, boutons « Refermer » et « Question suivante », PDF « réponses seules ». (G3)
6. **Refaire la barre d'onglets collante sur mobile** (`top: 0`, bandeau opaque, `scroll-margin-top` sur les questions). (G4)
7. **« Revoir la leçon » : 2 liens au plus, vers la section exacte**, dépliable ouvert. (G5)
8. **Ajouter « Essaie d'abord » aux 7 conversions de 2022-2023**, et une fiche méthode d'examen (malus, temps, rédaction d'une réponse « erreur de compilation »). (G6)
