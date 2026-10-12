# Contre-correction à l'aveugle : épreuve blanche n° 1

Sujet relu : `khint/sources/ds-blanc-1-sujet.md`. Aucun autre fichier du projet n'a été ouvert (ni `khint/ds-blanc-1.js`, ni la correction).

Méthode : chaque extrait a été recopié tel quel, compilé avec `javac --release 21` (JDK 26.0.1) puis exécuté avec `timeout 3 java`. Les fichiers de preuve sont dans le dossier temporaire `scratchpad/aveugle-blanc/` de la session (un sous-dossier par question : `q1` à `q8`, `c1` à `c5`, `e3orig`, `e3`, `e4`, `e4piege`, `e4npe`).

Verdict : les 13 questions à réponse fermée ont chacune une seule réponse juste, et le barème fait bien 20. Deux défauts de rédaction sont à corriger avant publication (consigne « classe qui compile », format « SOW » en majuscules), plus quelques points mineurs.

## Exercice I : Lire un programme

| Question | Réponse | Preuve exacte | Remarque |
| --- | --- | --- | --- |
| I.1 | B : affiche 10 | compile, code retour 0, sortie `10` | Le `;` termine le `for` ; le bloc s'exécute une fois. A et C sont fausses sans discussion. |
| I.2 | C : erreur à la compilation | `error: cannot find symbol … variable signe` | `signe` n'existe que dans le bloc du `if`. Voir défaut n° 1 (consigne « classe qui compile »). |
| I.3 | C : boucle infinie | compile, aucune sortie, `timeout` code 124 | `i` reste impair (9, 7, …, 1, -1, …), même après dépassement de capacité : il ne vaut jamais 0. La boucle est réellement infinie. |
| I.4 | C : s'arrête à l'exécution, sans afficher la somme | compile, code retour 1, sortie vide, `ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3` | `i <= t.length` lit `t[3]`. Proposition C bien formulée. |
| I.5 | B : affiche 5 une seule fois | code retour 0, sortie `5 ` (2 octets) | `do … while` exécute le corps une fois, puis `4 > 5` est faux. |
| I.6 | B : mardi mercredi autre | sortie `mardi mercredi autre ` | Pas de `break` : l'exécution traverse les cas suivants. |
| I.7 | A : 5 7 7 | sortie `5 7 7` | `a = i++` donne 5 (i passe à 6), `b = ++i` donne 7. |
| I.8 | C : erreur à la compilation | `error: constructor Produit in class Produit cannot be applied to given types; required: String,int; found: no arguments` | Dès qu'un constructeur est écrit, le constructeur par défaut n'existe plus. |

## Exercice II : Conversions de types

| Question | Réponse | Preuve exacte | Remarque |
| --- | --- | --- | --- |
| II.1 | Acceptée ; `s` vaut 4000000000 | compile, sortie `4000000000` | `a` est promu en `long` avant l'addition : pas de dépassement. |
| II.2 | Refusée | `error: incompatible types: possible lossy conversion from int to short` | `a + b` est de type `int` ; il faudrait `(short) (a + b)`. |
| II.3 | Acceptée ; `s` vaut -56 | compile, sortie `-56` | 200 - 256 = -56. Ligne la plus difficile du sujet (voir défaut n° 7). |
| II.4 | Refusée | `error: incompatible types: possible lossy conversion from int to char` | `c + n` est de type `int` ; il faudrait `(char) (c + n)`, qui donnerait `'C'`. |
| II.5 | Acceptée ; `n` vaut 7 | compile, sortie `7` | Le transtypage tronque, il n'arrondit pas. |

## Exercice III : Gestion des exceptions

| Question | Réponse | Preuve exacte | Remarque |
| --- | --- | --- | --- |
| Énoncé | L'affirmation « avec la saisie 25, il affiche Résultat : Admis » est vraie | programme d'origine recopié tel quel, saisie 25 : `Saisir la note de Fatou : Résultat : Admis` | Rien à signaler. |
| III.1 | Classe `NoteInvalideException extends Exception` ; `decision` déclarée `throws NoteInvalideException` et lançant l'exception si `note < 0 \|\| note > 20` ; `try / catch` dans `main` autour de l'appel et de l'affichage du résultat | compile sans erreur (un simple avertissement `[serial]` avec `-Xlint:all`) | Dans le même fichier `Main.java`, la classe d'exception ne doit pas être `public`. |
| III.2 | 14 : `Résultat : Admis` ; 25 : `Attention : note invalide` ; 0 : `Résultat : Ajourné` | trois exécutions séparées, sorties exactes ci-contre ; bornes vérifiées en plus : 20 donne Admis, 10 Admis, 9 Ajourné, -1 et 21 donnent le message d'erreur | Voir défaut n° 3 : « 14, puis 25, puis 0 » se lit mal, le programme ne lit qu'une note par exécution. |

## Exercice IV : Gestion des classes

| Question | Réponse | Preuve exacte | Remarque |
| --- | --- | --- | --- |
| IV.1 | `Adherent` (numero, nom, prenom, `ArrayList<Inscription>` inscriptions), `Activite` (code, nom, tarif), `Inscription` (adherent, activite, nbMois) ; attributs privés, get et set, constructeur sans paramètre | les trois classes compilent | La liste doit être créée dans le constructeur (ou à la déclaration). Sinon : `NullPointerException: Cannot invoke "java.util.ArrayList.add(Object)" because the return value of "Adherent.getInscriptions()" is null` (prouvé dans `e4npe`). |
| IV.2 | `setCode(sc.nextLine())`, `setNom(sc.nextLine())`, `setTarif(sc.nextInt())` puis `sc.nextLine()` | saisie `NAT / Natation / 5000 / BAS / Basket / 3000` : les deux activités sont bien remplies | Sans le `sc.nextLine()` final, un second appel échoue avec `InputMismatchException` (prouvé dans `e4piege`). Voir défaut n° 5. |
| IV.3 | Boucle `do … while (nbMois < 1 \|\| nbMois > 12)`, puis création de l'inscription et ajout à `ad.getInscriptions()` | saisies `0`, `13`, `3` : redemande deux fois, puis accepte 3 ; saisie `12` acceptée | Rien à signaler. |
| IV.4 | En-tête `"Inscriptions de " + prenom + " " + nom + " :"`, puis une ligne `nomActivite + " : " + nbMois + " mois"` par inscription | sortie identique, au caractère près, à l'exemple du sujet : `Inscriptions de Aminata SOW :` / `Natation : 3 mois` / `Basket : 12 mois` | Voir défaut n° 2 : le sujet ne dit pas si les majuscules de `SOW` viennent de la donnée ou du programme. |
| IV.5 | Somme de `tarif * nbMois` sur les inscriptions ; l'exemple donne 51000 | sortie `Montant total : 51000` | L'exemple chiffré du sujet est juste : 3 × 5000 + 12 × 3000 = 51000. |

## Barème

4 (I : 8 × 0,5) + 5 (II : 5 × 1) + 3 (III : 2 + 1) + 8 (IV : 3 + 1 + 1,5 + 1 + 1,5) = 20. Le total est juste, et chaque sous-total correspond au titre de son exercice.

## Défauts du sujet

Aucun défaut ne rend une réponse fausse. Ils sont classés du plus gênant au moins gênant.

1. **Consigne contradictoire, exercice I.** « Les instructions sont placées dans la méthode main d'une classe qui compile » : or la bonne réponse de la question 2 est justement une erreur de compilation. Un étudiant qui prend la phrase au pied de la lettre peut écarter la proposition C aux questions 1, 2 et 4. Formulation proposée : « les instructions sont placées dans la méthode main d'une classe Main ; le reste de la classe ne contient aucune erreur ».
2. **Format ambigu, IV.4.** L'exemple affiche `SOW` en majuscules et `Natation` avec une majuscule, alors que le texte du sujet écrit « natation, basket, karaté ». Avec « exactement sous la forme suivante », l'étudiant ne sait pas s'il doit appeler `toUpperCase()` ou si les données sont déjà saisies ainsi. À préciser en une phrase (« les noms sont affichés tels qu'ils ont été saisis »).
3. **Formulation ambiguë, III.2.** « Pour chacune des trois saisies suivantes : 14, puis 25, puis 0 » laisse penser à une seule exécution lisant trois notes, alors que le programme n'en lit qu'une. Écrire plutôt « on lance le programme trois fois, avec les saisies 14, 25 et 0 ».
4. **Piège non signalé, IV.1.** Le constructeur sans paramètre d'`Adherent` doit créer l'`ArrayList`, sinon la question 3 plante à l'exécution. Le sujet ne le dit pas : soit c'est un piège voulu et la correction doit l'expliquer, soit il faut ajouter « le constructeur d'Adherent crée une liste vide ».
5. **Piège Scanner, IV.2.** Lire deux textes puis un entier oblige à vider la fin de ligne après `nextInt()`, sinon l'appel suivant échoue. Le programme de l'exercice III montre le bon réflexe (`sc.nextLine()` après `nextInt()`), mais le lien n'est pas fait. La correction doit le mentionner.
6. **Exercice II, contexte manquant.** La phrase « les instructions sont placées dans main » ne couvre que l'exercice I. Les cinq lignes réutilisent les noms `a`, `b`, `s`, `n` : préciser que chaque ligne est indépendante et placée seule dans un `main`.
7. **Difficulté, II.3.** `(byte) 200` donnant -56 suppose de connaître l'intervalle -128 à 127 et le repli modulo 256. C'est la seule ligne qui dépasse peut-être le niveau visé ; un rappel (« un byte va de -128 à 127 ») la rendrait équitable, comme le rappel déjà donné pour `'A'`.
8. **Durée.** L'exercice IV demande trois classes avec tous leurs accesseurs à la main (dix attributs, donc vingt méthodes) pour 3 points. C'est faisable en 2 heures, mais c'est le poste le plus long pour le moins de réflexion.
9. **Français et typographie.** « Programmation Orientée-Objet » s'écrit « Programmation orientée objet » (sans trait d'union, sans majuscules internes). « Le programme signale une erreur à la compilation » : c'est le compilateur qui signale l'erreur ; « le programme ne compile pas » serait plus juste. « Inscriptions de Aminata » est acceptable pour une sortie de programme (pas d'élision calculée), mais peut surprendre. Aucune faute d'orthographe relevée.
10. **Détail, I.8.** L'attribut `prix` n'a pas d'accesseur et ne sert à rien dans l'extrait. Sans conséquence sur la réponse.
