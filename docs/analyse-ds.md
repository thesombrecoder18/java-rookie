# Analyse des devoirs surveillés (DS) — couverture par le parcours

> **But du site : comprendre la POO avec Java.** Réussir le DS doit en être la conséquence, pas l'objectif. Cette analyse sert à vérifier que la compréhension construite par les 27 leçons suffit pour les DS, et à dire honnêtement où elle ne suffit pas.
>
> **Sources** : les deux sujets officiels fournis dans `DS JAVA/` (dossier local, hors dépôt) :
> - **DS A** = `DS POO-DUT-DST-TR-2022.pdf` (2021-2022, 2 h) : quiz de 10 questions (15 points, 1,5 par question, **−0,5 par mauvaise réponse**) + une classe à écrire (5 points) ;
> - **DS B** = `DS POO-DST-DUT-2022-2023.pdf` (2022-2023, 2 h) : conversions de types (7 points), exceptions (3 points), modélisation en classes (10 points).
>
> Les deux autres PDF du dossier sont des copies d'étudiant, avec des erreurs : ils n'ont **pas** été utilisés.
>
> **Méthode** : chaque réponse attendue a été établie en compilant et en exécutant le code du sujet avec `javac --release 21`. Chaque verdict vient de la lecture du fichier de leçon (`courses/…`), pas de la carte. « Chemin principal » = ce que lit un étudiant qui n'ouvre aucun dépliable.
>
> **Verdicts** : **COUVERT** (la leçon enseigne ce qu'il faut) · **PARTIEL** (une partie est enseignée, ou seulement dans un dépliable, ou la forme du DS n'a jamais été vue) · **ABSENT** (la notion n'est pas dans le parcours).

---

## 1. DS A (2021-2022) — question par question

### Exercice I — Quiz (15 points)

| Q | Ce que le sujet demande | Réponse vérifiée | Notions nécessaires | Leçon(s) | Verdict | Preuve |
|---|---|---|---|---|---|---|
| 1 | `for (int i=1; i<=5; i++) ;` puis `S=S+i;` | Erreur à la compilation (`cannot find symbol … variable i`) | `;` isolé = corps vide de la boucle ; portée de `i` | m04-l04, m04-l01 | **PARTIEL** | m04-l04 montre exactement « utiliser `i` après le `for` → `cannot find symbol` ». Mais aucune leçon ne dit qu'un `;` après `for (…)` termine la boucle : la règle n'est donnée que pour `if` (m04-l01) et `while` (m04-l05). Sans elle, l'étudiant répond « 15 ». |
| 2 | Même code, `int i;` déclaré avant | Affiche **6** | `;` isolé ; valeur du compteur à la sortie (6) | m04-l04 | **PARTIEL** | La trace de m04-l04 montre que `i` dépasse la borne avant la sortie (« i++ : 4. 4 <= 3 : faux »). Mais la forme `int i; for (i = 1; …)` et la boucle à vide ne sont jamais montrées. |
| 3 | `while (i<=5) ;` suivi d'un bloc | **Boucle infinie** | `;` après `while (…)` | m04-l05 | **COUVERT** | m04-l05, bloc `erreur` du chemin principal : « `while (i <= 5);` ferait une boucle vide, infinie ». |
| 4 | `int X = 2; short Y = X;` correct ? | **FAUX** (`possible lossy conversion from int to short`) | Du grand vers le petit : cast obligatoire ; Java juge le type, pas la valeur | m02-l04 (m02-l03 pour `short`) | **COUVERT** | m02-l04, quiz `long y = 20; int z = y;` : « Java ne regarde que le type de y, pas sa valeur ». `short` n'est défini que dans le dépliable « examen » de m02-l03 (16 bits). |
| 5 | Quel programme calcule 4! ? (`i<=4` ou `i<4`) | Le **premier** (24 ; le second donne 6) | Accumulateur ; `<` contre `<=` ; boucle **sans accolades** | m04-l04 | **COUVERT** | m04-l04 contient ce programme (« Factorielle de 4 (slide 42) ») et insiste sur `<` / `<=`. Réserve : le DS l'écrit sans accolades, forme jamais montrée dans le parcours. |
| 6 | Quel programme affiche le tableau `T` **horizontalement** ? | Le **premier** (`print(T[i] + "\t")`) | Tableau, `T[i]`, `T.length` ; `print` contre `println` ; `"\t"` | m03-l03 ; m06-l06 (mention) | **PARTIEL** | `print` / `println` : bloc `compare` de m03-l03 (« `print` ne va pas à la ligne »), ce qui suffit pour choisir. Mais le code est illisible pour l'étudiant : les tableaux ne sont que cités (« une notion à découvrir ensuite », m06-l06) et `\t` n'apparaît nulle part. |
| 7 | Quel programme affiche la matrice `m` **verticalement** ? | Le **second** (boucle sur `j` à l'extérieur : chaque vecteur `m[i]` occupe une colonne) | Tableau à deux dimensions ; boucles `for` imbriquées ; `m.length`, `m[i].length` | — | **ABSENT** | Aucune matrice, aucun `for` dans un `for` (la seule imbrication est un `do…while` dans un `for`, m04-l06). |
| 8 | Un attribut privé est visible… | **Uniquement dans sa classe** | `private` | m06-l04 | **COUVERT** | m06-l04 : « `private` rend un attribut visible seulement dans sa classe », avec un quiz presque identique. Le distracteur « même paquetage » est traité par le bloc `attention`. |
| 9 | `get` est un accesseur en lecture | **VRAI** | Accesseur | m06-l04 | **COUVERT** | m06-l04 : « Pour le lire, on offre un accesseur (getter, `getAge()`) ». |
| 10 | Une classe abstraite peut avoir un constructeur | **VRAI** | Classe abstraite ; `super(…)` | m06-l05 (dépliable « examen ») | **PARTIEL** | Le dépliable dit seulement qu'elle « ne peut pas être instanciée ». Un étudiant en déduit naturellement « donc pas de constructeur » : réponse fausse, et malus. C'est le seul endroit où le parcours pousse vers la mauvaise réponse. |

### Exercice II — Classe (5 points)

| Q | Ce que le sujet demande | Notions nécessaires | Leçon(s) | Verdict | Preuve |
|---|---|---|---|---|---|
| II.1 (3 pts) | Classe `Etudiant` : INE, nom, prénom, sexe (M, F), accesseurs, constructeur **avec et sans** paramètre | Attributs `private` ; `char` ; get / set ; deux constructeurs (surcharge) ; constructeur sans paramètre écrit à la main | m06-l02, m06-l03, m06-l04, m02-l03 | **PARTIEL** | Attributs, `this`, get et set : enseignés et pratiqués (m06-l03, m06-l04). Mais « plusieurs constructeurs » n'est qu'une phrase dans un dépliable de m06-l03, sans code, et `Etudiant() { }` n'est jamais écrit. Et l'étudiant n'a jamais écrit une classe **entière** : les exercices de m06 modifient un code fourni. |
| II.2 (1 pt) | `public static void initialiserEtudiant(Etudiant E)` | Méthode `static` qui reçoit un **objet** ; la référence est partagée ; `set…` ; `Scanner` ; lire un `char` | m05-l02, m06-l02, m03-l03 | **PARTIEL** | Aucune méthode du parcours ne prend un objet en paramètre. L'idée est là (m06-l02 : `e2 = e` ne copie pas l'objet ; dépliable : une méthode `static` « peut utiliser [l'attribut] d'un objet qu'elle crée ou reçoit »), mais jamais appliquée. Lire un caractère au clavier est hors périmètre (carte : slide 44 non traitée). |
| II.3 (1 pt) | `public static void affichage(Etudiant E)` | Idem, avec `get…` et `println` | m05-l01, m06-l04 | **PARTIEL** | Même manque (objet en paramètre). Le reste est acquis : méthode `void`, getters, concaténation. |

---

## 2. DS B (2022-2023) — question par question

### Exercice I — Conversion de types (7 points)

| Q | Expression | Réponse vérifiée | Notions nécessaires | Leçon(s) | Verdict | Preuve |
|---|---|---|---|---|---|---|
| 1 | `long a=50, b=20; long s=a+b;` | **70** | `long` ; addition | m02-l03 | **COUVERT** | `long` est sur le chemin principal de m02-l03. |
| 2 | `long …; int s=a+b;` | **Erreur de compilation** (`from long to int`) | Du grand vers le petit : refusé | m02-l04 | **COUVERT** | C'est le quiz de m02-l04 (`long y = 20; int z = y;` : « refusé, il faut `(int) y` »). |
| 3 | `byte a=127, b=1; byte s=a+b;` | **Erreur de compilation** (`from int to byte`) | **Dans un calcul, `byte` et `short` deviennent des `int`** | — | **ABSENT** | La règle n'est écrite nulle part. L'étudiant peut tomber juste pour une mauvaise raison (« 128 ne tient pas dans un byte »), ce qui n'est pas comprendre. |
| 4 | `byte …; short s=a+b;` | **Erreur de compilation** (`from int to short`) | Idem | — | **ABSENT** | Avec ce qu'il sait, l'étudiant raisonne « 128 tient dans un short » et répond 128 : **faux**. C'est la question qui révèle le manque. |
| 5 | `long …; int s=(int)(a+b);` | **70** | Cast | m02-l04 | **COUVERT** | « Du grand vers le petit : cast obligatoire ». |
| 6 | `byte …; byte s=(byte)(a+b);` | **−128** | Débordement d'un cast vers `byte` | m02-l04 (dépliable « examen ») | **PARTIEL** | Le dépliable donne la roue de 256 crans et même « 128 → −128 ». Mais c'est un dépliable : un étudiant fatigué l'a sauté. |
| 7 | `byte …; short s=(short)(a+b);` | **128** | Cast vers `short` ; 128 tient dans un `short` | m02-l04, m02-l03 (dépliable) | **PARTIEL** | Le cast est acquis ; la plage de `short` (16 bits) n'est que dans le dépliable de m02-l03. |

### Exercice II — Exceptions (3 points)

| Q | Ce que le sujet demande | Notions nécessaires | Leçon(s) | Verdict | Preuve |
|---|---|---|---|---|---|
| II | Reprendre `debit` : lancer sa propre exception (classe qui hérite de `Exception`) si le montant dépasse le solde, la propager (`throws` / `throw`), l'intercepter dans `main` (`try` / `catch`) et afficher « Attention Solde insuffisant » | `class … extends Exception` ; constructeur avec `super(message)` ; `throw new …` ; `throws` ; `try` / `catch` ; `getMessage()` | m06-l06, m06-l05 | **PARTIEL** (proche d'ABSENT) | m06-l06 enseigne `try` / `catch` et `getMessage()`, en « aperçu : rien n'est à maîtriser ce soir ». `throw` n'apparaît jamais ; `throws` est une ligne de la liste « la suite du chemin ». `extends` et `super(…)` sont acquis (m06-l05), mais jamais appliqués à une exception. |

### Exercice III — Gestion des classes (10 points)

| Q | Ce que le sujet demande | Notions nécessaires | Leçon(s) | Verdict | Preuve |
|---|---|---|---|---|---|
| III.1 (4 pts) | Identifier **toutes** les classes (élève, matière, classe, et la note d'un élève dans une matière), les écrire avec get / set et un constructeur sans paramètre | Passer d'un énoncé à des classes ; attribut dont le type est une classe ; « plusieurs » → une liste ; une information portée par deux objets → sa propre classe | m06-l01 à m06-l04 | **PARTIEL** | Chaque classe **isolée** est à sa portée (attributs, get, set). Mais le parcours ne montre jamais deux classes liées autrement que par l'héritage : aucun attribut de type classe, aucune collection. « Chaque élève appartient à une classe » et « une classe contient plusieurs élèves » n'ont pas de traduction connue. |
| III.2 (1,5 pt) | `public static void initialiseEleve(Eleve E)` : initialiser « dynamiquement » (au clavier) | Méthode `static` qui reçoit un objet ; `Scanner` ; set | m03-l03, m06-l04 | **PARTIEL** | Même manque qu'en A-II.2. |
| III.3 (1,5 pt) | `initialiserNote(Eleve E, Matiere M)` : note entre 0 et 20 | Deux objets en paramètre ; où ranger la note ; validation | m04-l05 | **PARTIEL** | La validation est acquise (m04-l05 : `do…while (note < 0 || note > 20)`). Où ranger la note (classe `Note`, liste dans `Eleve`) ne l'est pas. |
| III.4 (1,5 pt) | `afficherMatiere(Matiere M)` | Objet en paramètre ; get ; `println` | m06-l04 | **PARTIEL** | Presque acquis : seul l'objet en paramètre est nouveau. |
| III.5 (1,5 pt) | `afficherEleves(Classe C)` | Parcourir une liste d'objets (tableau ou `ArrayList`, boucle) | — | **ABSENT** | Aucune collection dans le parcours (`ArrayList` est une ligne de « la suite du chemin »). |

---

## 3. Synthèse : quelle note avec les 27 leçons seulement ?

Estimations, pas mesures : elles supposent un étudiant qui a compris le chemin principal, qui a ouvert peu de dépliables, et qui écrit sur papier, sans compilateur.

### DS A — autour de 12 ou 13 sur 20 (fourchette 11 à 14)

| Bloc | Points probables | Détail |
|---|---|---|
| Quiz, acquis | 7,5 / 7,5 | Q3, Q4, Q5, Q8, Q9. |
| Quiz, Q6 | +1,5 | Trouvable avec `print` / `println`, sans comprendre le tableau. |
| Quiz, Q1 et Q2 | de −1 à +3 | Tout dépend du `;` après `for (…)` : celui qui transpose la règle du `if` gagne 3 points, l'autre répond « 15 » deux fois et en perd 1. |
| Quiz, Q7 | 0 | Notion absente : mieux vaut s'abstenir (malus). |
| Quiz, Q10 | −0,5 probable | Le raisonnement naturel (« pas instanciable, donc pas de constructeur ») est faux. |
| Exercice II | 3,5 à 4 / 5 | La classe est presque complète ; il manque le constructeur sans paramètre, et l'aisance avec un objet passé en paramètre. |

### DS B — autour de 10 sur 20 (fourchette 8,5 à 12)

| Bloc | Points probables | Détail |
|---|---|---|
| Exercice I | 4 à 5,5 / 7 | Q1, Q2, Q5 acquis ; Q6 et Q7 si le dépliable a été lu ; Q4 faux ; Q3 au hasard. |
| Exercice II | 0,5 à 1 / 3 | Seul le `try` / `catch` peut être écrit. |
| Exercice III | 4 à 5,5 / 10 | Des classes isolées correctes, sans liens ; les méthodes d'affichage simples ; rien pour la liste d'élèves. |

### Ce qui manque, par ordre d'effet sur la note

1. **Des classes liées entre elles** (attribut de type classe, liste d'objets, parcours) : jusqu'à 5 points du DS B.
2. **Lancer une exception** (`throw`, `throws`, sa propre classe) : 2 à 2,5 points du DS B.
3. **Les tableaux et les matrices** : 1,5 à 3 points du DS A, et le parcours de la liste d'élèves du DS B.
4. **La promotion en `int`** (`byte + byte` donne un `int`) : 2 points du DS B.
5. **Lire un code écrit « à la manière du DS »** : `;` isolé, boucle sans accolades, pas d'indentation : jusqu'à 4 points du DS A (Q1, Q2, avec le malus).
6. **Écrire une classe entière sur une feuille blanche**, avec deux constructeurs, et des méthodes `static` qui reçoivent un objet : 1 à 2 points dans chaque DS.
7. **Le constructeur d'une classe abstraite** : 1,5 point du DS A, plus le malus évité.

Le constat est cohérent avec le périmètre choisi : les 27 leçons couvrent les fondamentaux et l'objet « à une classe » ; les DS demandent en plus les tableaux, les exceptions et plusieurs classes qui collaborent. Le module 7 optionnel (voir `docs/carte-pedagogique.md`) traite exactement ces sept manques, une idée par leçon.

---

## 4. Retouches minimales proposées aux leçons existantes

**Non appliquées : à valider.** Toutes sont placées dans des dépliables existants (ou remplacent un texte existant) : **0 mot ajouté au chemin principal**, donc aucune alerte nouvelle dans `node tools/mesure.mjs` (m04-l04 est déjà à 353 mots, m06-l05 à 373, m02-l04 à 364).

| # | Fichier | Bloc | Changement | Question de DS |
|---|---|---|---|---|
| R1 | `courses/m06-objets/m06-l05.js` | dépliable « examen » *Une seule mère, et la classe abstraite*, bloc `texte` | Ajouter une phrase (15 mots) : « Elle peut pourtant avoir un constructeur : ses filles l'appellent avec `super(…)`. » | A-Q10 (corrige la seule fausse piste du parcours) |
| R2 | `courses/m04-choisir-repeter/m04-l04.js` | dépliable « plus » *Autres erreurs fréquentes* | Ajouter un bloc `attention` (25 mots) : « Jamais de `;` juste après `for (…)` : la boucle tourne à vide, et l'instruction suivante ne s'exécute qu'une fois, après la boucle. » | A-Q1, A-Q2 |
| R3 | `courses/m02-variables/m02-l04.js` | dépliable « examen » *Exceptions et débordements* | Ajouter un bloc `erreur` : `byte a = 127, b = 1; byte s = a + b;` → `incompatible types: possible lossy conversion from int to byte`, avec l'explication « dans un calcul, `byte` et `short` deviennent des `int` : le résultat est un `int` ». | B-I.3, B-I.4 |
| R4 | `courses/m06-objets/m06-l03.js` | dépliable « plus » *Plusieurs constructeurs* | Remplacer la phrase par un bloc `code` de 6 lignes montrant `Etudiant() { }` et `Etudiant(String nom) { this.nom = nom; }` côte à côte, avec une ligne : « le constructeur sans paramètre, il faut maintenant l'écrire toi-même ». | A-II.1, B-III.1 |
| R5 | `courses/m06-objets/m06-l04.js` | dépliable « examen » *Dans les mots du cours* | Ajouter une phrase (12 mots) : « Au DS, « les accesseurs » désigne les deux : `get…` et `set…`. » | A-II.1, B-III.1 |
| R6 | `courses/m03-calculer-dialoguer/m03-l03.js` | dépliable « examen » *Fermer le lecteur* | Ajouter une ligne : « Pour lire un seul caractère (slide 44) : `char sexe = sc.next().charAt(0);` (le premier caractère du mot lu). » La carte notait ce point « non traité ». | A-II.2, B-III.2 (sexe M / F) |
| R7 | `courses/m06-objets/m06-l06.js` | `illus` *La suite du chemin* et `cle` final | Sans ajouter de mot : faire pointer les lignes « tableaux », « ArrayList » et « throws » vers le module 7 (« → module 7, optionnel »). | Oriente vers le module 7 |

Si l'on ne garde que trois retouches : **R1, R2, R3**. Environ 70 mots, tous en dépliable, pour 5 à 6 points sécurisés sur les deux DS.

À faire en même temps que la rédaction du module 7 (hors leçons existantes) : ajouter `"m07-objectif-ds"` dans `tools/resumes.json`, lancer `npm run manifeste`, compléter `courses/lexique.js` avec les termes du glossaire, vérifier que l'accueil présente bien le module comme optionnel (`optionnel: true` est déjà produit par `tools/manifeste.mjs`).

---

## 5. Quelles compétences demandent ces DS, et comment le parcours les entraîne

| Compétence demandée | Où, dans les DS | Poids | Ce que fait le parcours | Écart |
|---|---|---|---|---|
| **Lire un programme et prédire** ce qu'il fait | A-Q1 à Q5 ; B-I | ≈ 14,5 points | Point fort : un bloc `predire` ou `trace` dans presque chaque leçon, sorties vérifiées par le compilateur. | Le code des leçons est propre (indenté, accolades partout). Celui du DS est écrit pour piéger : `;` isolé, pas d'accolades, pas d'indentation. |
| **Repérer le piège**, y compris « ça ne compile pas » | A-Q1, Q4 ; B-I.2 à I.4 | ≈ 6 points | Bon entraînement : les blocs `erreur` montrent le vrai message de `javac`, m01-l03 apprend à le lire. | L'étudiant n'a jamais à décider **seul** si un code compile : le bloc `erreur` l'annonce d'avance. Deux des pièges du DS (promotion en `int`, `;` après `for`) ne sont pas enseignés. |
| **Choisir entre deux programmes** | A-Q5, Q6, Q7 | 4,5 points | Blocs `quiz` avec du code, bloc `compare`. | Peu fréquent ; jamais sur des tableaux. |
| **Connaître le vocabulaire du cours** (vrai / faux, avec malus) | A-Q8, Q9, Q10 | 4,5 points | Point fort : terminologie du professeur, lexique, dépliables « dans les mots du cours ». | Le malus n'est jamais évoqué : savoir **s'abstenir** quand on ne peut pas justifier fait partie de l'épreuve. |
| **Écrire une classe complète sur papier** | A-II ; B-III.1 à III.4 | ≈ 13,5 points | Les exercices de m06 font **modifier** ou **corriger** un programme fourni (niveaux « modifier », « corriger », « trous »). | Jamais de feuille blanche : le seul exercice « créer » du parcours est une méthode de 3 lignes (m05-l02). Et sur papier, pas de compilateur pour rattraper un `;` oublié. |
| **Reprendre un programme et le transformer** | B-II | 3 points | Bon entraînement : le fil rouge (v1 → v4) et les exercices « modifier ». | La notion elle-même (`throw` / `throws`) manque. |
| **Modéliser un énoncé en classes** | B-III.1 | 4 points | m06-l01 fait classer (état ou comportement, classe ou instance) sur **un** objet à la fois. | Jamais à partir d'un texte, jamais avec plusieurs classes liées. |

**Ce que cela dit du parcours.** Il entraîne bien la *lecture* (prédire, tracer, lire une erreur), qui est une vraie compréhension : c'est pour cela que l'étudiant garde environ la moitié des points sur des sujets qui débordent le périmètre. Il entraîne peu la *production* sans filet, et pas du tout la *modélisation*.

**Ce que fait le module 7 pour y répondre, sans bachotage.**
- Chaque leçon part d'une **incompréhension réelle** (« 128 tient dans un `short`, pourquoi Java refuse-t-il ? », « la méthode est `void`, comment mon étudiant est-il rempli ? ») et donne une règle qui explique, pas une liste de réponses.
- Les trois leçons de lecture (m07-l01, m07-l03, m07-l04) donnent chacune une **méthode en trois questions**, réutilisable sur un code jamais vu.
- Les leçons d'écriture (m07-l05 à m07-l08) montent en niveau : `ordre` ou `trous` d'abord, puis un seul exercice « créer », toujours précédé d'un exemple complet.
- Chaque fiche se termine par « Ça tombe au DS », qui cite les questions préparées : l'étudiant voit le lien, mais la leçon reste lisible par quelqu'un qui ne prépare aucun examen.
