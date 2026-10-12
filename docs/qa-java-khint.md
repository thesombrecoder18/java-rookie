# Relecture Java : corrections Khint, module 7 et retouches (2026-10-12)

Périmètre : `khint/ds-2021-2022.js`, `khint/ds-2022-2023.js`, `courses/m07-objectif-ds/m07-l01.js` à `m07-l08.js`, et les retouches de m02-l04, m03-l03, m04-l04, m06-l03, m06-l04, m06-l05.
Aucun fichier du projet n'a été modifié. Les réponses et les sorties n'ont pas été rejugées (déjà prouvées) : seule la rédaction est relue.

Contrôles exécutés :
- `node tools/verifier.mjs` (tout le contenu) : 35 leçons, 26 questions de DS, 53 preuves, 348 extraits compilés, aucun problème bloquant.
- Essais complémentaires avec `javac --release 21` (JDK 26), dans `…/scratchpad/relecture-m07/` (dossiers `t1` à `t11`). Chaque « preuve » ci-dessous cite le dossier.

Bilan : **2 points graves, 4 moyens, 11 mineurs.** Rien ne contredit une réponse prouvée. Les deux points graves sont dans les leçons, pas dans les corrections.

Rappel : `khint/sources/*-correction.md` est généré. Corriger les `.js`, puis `node tools/khint.mjs`.

---

## Grave (un étudiant peut recopier un code qui ne marche pas)

### 1. `m07-l06.js` · section « Afficher, puis initialiser », étape « 2. Initialiser », texte « `sc.next().charAt(0)` : le premier caractère… » et corrigé de l'exo « À toi, sur une feuille »

**Problème.** `initialiserEtudiant` lit le nom avec `nextLine()`, puis le sexe avec `next()`. `next()` laisse le ⏎ dans le lecteur, exactement comme `nextInt()` (piège enseigné en m03-l04). Au deuxième appel de la méthode, `nextLine()` lit cette fin de ligne vide : le deuxième étudiant a un nom vide et reçoit pour sexe la première lettre de son nom. Or la méthode est faite pour être appelée plusieurs fois (le programme complet du DS 2022-2023 saisit deux élèves). La leçon contredit aussi la correction du DS 2021-2022, qui écrit `clavier.nextLine().charAt(0)`.

**Preuve** (`t1`) : la méthode de la leçon appelée deux fois, saisie `Adama SECK ⏎ M ⏎ Awa FALL ⏎ F ⏎` :
```
e1=[Adama SECK] M
e2=[] A
```
Avec `sc.nextLine().charAt(0)` (`t1fix`) : `e1=[Adama SECK] M` / `e2=[Awa FALL] F`. Les sorties annoncées par la leçon ne changent pas.

**Remplacement.** Dans l'étape 2 et dans le corrigé de l'exo, remplacer la ligne :
```java
        E.setSexe(sc.nextLine().charAt(0));
```
Bloc `texte` qui suit l'étape :
```
<code>sc.nextLine().charAt(0)</code> : le premier caractère de la ligne lue. C'est ainsi qu'on lit un <code>char</code>. On garde <code>nextLine()</code> partout : <code>next()</code> laisserait le ⏎ en attente, et le nom de l'étudiant suivant serait lu vide (<a href="lecon.html?l=m03-l04">module 3</a>).
```
Retouche liée, `m03-l03.js`, dépliable « Fermer le lecteur (slide 59) », texte « Pour lire un seul caractère (slide 44)… » : la phrase est exacte, mais elle installe l'écriture piégée. Remplacer par :
```
Pour lire un seul caractère (slide 44) : <code>char sexe = sc.next().charAt(0);</code> (le premier caractère du mot lu). Comme <code>nextInt()</code>, <code>next()</code> laisse le ⏎ en attente : si un <code>nextLine()</code> suit, écris plutôt <code>sc.nextLine().charAt(0)</code>.
```

### 2. `m07-l07.js` · dépliable « Ça tombe au DS », code de `initialiserNote`

**Problème.** Il manque `sc.nextLine();` après la boucle `do … while`. La correction du DS 2022-2023 (exercice III, question 3) contient cette ligne et explique qu'elle est nécessaire (« sans le `clavier.nextLine();`, le prochain `nextLine()` lirait une ligne vide à la place du nom de l'élève suivant »). La leçon donne donc, pour la même question, un code que la correction déclare piégé.

**Preuve** (`t2`) : la boucle de la leçon suivie d'un `nextLine()`, saisie `15 ⏎ SARR ⏎` : `nom=[]`. Avec la ligne ajoutée (`t2fix`) : `[SARR]`. La correction elle-même le prouve (2e preuve de la question 3 : `Nom lu : []`).

**Remplacement** (corps de la méthode) :
```java
    public static void initialiserNote(Eleve E, Matiere M) {
        double v;
        do {
            System.out.println("Note en " + M.getNom() + " (0 à 20) ?");
            v = sc.nextDouble();
        } while (v < 0 || v > 20);
        sc.nextLine();
        Note n = new Note();
        n.setMatiere(M);
        n.setValeur(v);
        E.getNotes().add(n);
    }
```
Et compléter le texte qui précède : « …un `do … while` redemande la valeur (module 4), un `sc.nextLine();` vide avale le ⏎ laissé par `nextDouble()` (module 3), puis on crée la `Note` et on l'ajoute à la liste de l'élève. »

---

## Moyen (explication inexacte ou conseil d'examen à sécuriser)

### 3. `ds-2021-2022.js` · exercice II, question 2, bloc `attention` « Ici, `clavier` est un `Scanner` déclaré une seule fois… » — et `ds-2022-2023.js` · exercice III, question 2, bloc `attention` « `clavier` est un `Scanner` créé une seule fois… »

**Problème.** Deux choses.
- La cause est mal décrite : « deux lecteurs sur le même clavier peuvent se voler les lignes ». Au vrai clavier, ligne par ligne, deux `Scanner` sans `close()` fonctionnent. La panne arrive quand la saisie est fournie d'un coup (c'est ce que dit, correctement, m07-l06).
- Le conseil « tu peux aussi le créer dans la fonction, c'est accepté » devient faux si l'étudiant ajoute `close()`, ce que le cours enseigne (slide 59, repris en m03-l03) : `close()` ferme aussi le clavier, et le deuxième appel échoue dans tous les cas, même au clavier. De plus « c'est accepté » affirme une décision du correcteur qu'on ne peut pas prouver.

**Preuve** (`t3`, `t3b`) : un `Scanner` par appel, saisie arrivant ligne par ligne (`(echo DIOP; sleep 1; echo NDIAYE) | java Main`).
- sans `close()` : `Nom lu : DIOP` / `Nom lu : NDIAYE` ;
- avec `c.close();` en fin de méthode : `Nom lu : DIOP` puis `java.util.NoSuchElementException: No line found`.

**Remplacement** (DS 2021-2022 ; même texte pour 2022-2023 en remplaçant « fonction » par « méthode ») :
```
Ici, <code>clavier</code> est un <code>Scanner</code> déclaré une seule fois dans la classe : <code>static Scanner clavier = new Scanner(System.in);</code>. C'est l'écriture la plus sûre. Si tu le crées dans la fonction, ne le ferme surtout pas : <code>close()</code> ferme aussi le clavier, et le deuxième appel de la fonction ne pourrait plus rien lire. Même sans <code>close()</code>, un lecteur par fonction échoue quand la saisie est fournie d'un coup (comme dans OneCompiler) : le premier lecteur emporte tout.
```

### 4. `ds-2022-2023.js` · exercice I, champ `methode` « Deux règles suffisent… » et question 3, bloc `cle`

**Problème.** La règle « pour ranger un grand type dans un plus petit, le cast est obligatoire » est contredite par l'énoncé lui-même : dans `byte a=127, b=1 ;`, 127 et 1 sont des `int` rangés dans un `byte` sans cast, et quatre questions sur sept commencent ainsi. La correction n'en dit pas un mot. Un étudiant qui applique la règle à la lettre peut répondre « erreur » dès `byte a=127` (y compris aux questions 6 et 7, qui compilent). L'exception n'est expliquée que dans un dépliable de m07-l04 et de m02-l04.

**Preuve.** Les preuves des questions 6 et 7 compilent avec `byte a=127, b=1 ;`. Essai `t4a` : `final int X = 2; short Y = X; byte b = 50 + 50;` compile aussi (affiche `2 100`). À l'inverse `byte b = 128;` est refusé (m02-l04).

**Remplacement** du champ `methode` :
```
Deux règles suffisent. Un : dans un calcul, Java transforme d'abord les <code>byte</code> et les <code>short</code> en <code>int</code> ; s'il y a un <code>long</code>, le résultat est un <code>long</code>. Deux : pour ranger un grand type dans un plus petit, le cast est obligatoire. Une seule exception, et elle est dans chaque ligne du sujet : un nombre entier écrit directement dans le code est accepté sans cast s'il tient dans la boîte (<code>byte a=127</code> compile ; <code>byte a=128</code> serait refusé). Elle ne vaut pas pour un calcul sur des variables comme <code>a+b</code>. « Donner le résultat » peut donc vouloir dire « ne compile pas » : écris-le, et dis pourquoi.
```
Même retouche, plus courte, dans `ds-2021-2022.js`, question 4, bloc `cle` :
```
Du grand type vers le petit (<code>int</code> vers <code>short</code>), le cast est obligatoire dès que la valeur vient d'une variable, même si elle est toute petite.
```

### 5. `m07-l01.js` · test final, quiz « Où s'arrête la portée d'une variable ? » (et la définition reprise de m04-l04 / lexique)

**Problème.** La bonne réponse affichée est « À la `}` de son bloc ». Or l'exemple central de cette leçon (question 1 du DS) est `for (int i=1 ; i<=5 ; i++) ;` : aucune accolade, et `i` disparaît quand même à la fin de la boucle. La réponse « juste » ne s'applique pas au cas que la leçon vient d'enseigner ; un étudiant peut en déduire que, sans `}`, `i` vit encore.

**Preuve** (`t11`) : `for (int i=0;i<2;i++) System.out.println(i); int i = 5; System.out.println(i);` compile et affiche `0 1 5`. Le premier `i` n'existe donc plus après la boucle, sans aucune `}`. La question 1 du DS le prouve aussi (`cannot find symbol`).

**Remplacement** du quiz :
```js
{ type: "quiz", rappel: "m04-l04", question: "Où s'arrête la portée d'une variable déclarée dans les parenthèses d'un <code>for</code> ?", options: [
  { t: "À la fin du programme", pourquoi: "Non : elle disparaît avec sa boucle." },
  { t: "À la fin de la boucle <code>for</code>", ok: true, pourquoi: "Elle n'existe que dans les parenthèses et dans le corps de la boucle, qu'il y ait des accolades ou non." },
  { t: "Elle n'a pas de fin : il n'y a pas de <code>}</code>", pourquoi: "Même sans accolades, la variable meurt avec la boucle : c'est l'erreur de la question 1 du DS." }
] }
```
À faire suivre, si possible, dans `m04-l04.js` (bloc `cle`) et le lexique (« portée ») : ajouter « …jusqu'à la `}` de son bloc ; pour une variable déclarée dans un `for`, jusqu'à la fin de la boucle ».

### 6. `ds-2022-2023.js` · exercice II, dépliable « Les autres cas, l'erreur fréquente… », fin du bloc `erreur` « Le même message apparaît si tu oublies `throws`… » — et `m07-l08.js` · « Ça tombe au DS », « Oublier `throws` dans la signature de `debit` donne le même message… »

**Problème.** Incomplet : si on oublie `throws` en gardant le `try`/`catch` de `main` (c'est le programme de la correction), `javac` affiche deux erreurs, et la première est un autre message, sur la ligne du `catch`. L'étudiant qui essaie ne reconnaîtra pas ce qu'on lui a annoncé.

**Preuve** (`t5`, et la preuve `RETRAIT_SANS_THROWS` de la correction) :
```
Main.java:5: error: exception SoldeInsuffisantException is never thrown in body of corresponding try statement
Main.java:8: error: unreported exception SoldeInsuffisantException; must be caught or declared to be thrown
2 errors
```

**Remplacement** (dernière phrase du bloc `erreur` de la correction) :
```
Si tu oublies <code>throws SoldeInsuffisantException</code> dans la signature de <code>debit</code>, ce même message apparaît sur la ligne du <code>throw</code>. Il est précédé d'un second, sur la ligne du <code>catch</code> : « exception … is never thrown in body of corresponding try statement », c'est-à-dire « cette exception n'est jamais lancée dans le <code>try</code> » : sans <code>throws</code>, <code>javac</code> croit que <code>debit</code> ne lance rien.
```
`m07-l08.js` :
```
Oublier <code>throws</code> dans la signature de <code>debit</code> donne le même message « unreported exception », sur la ligne du <code>throw</code>, accompagné d'un second sur la ligne du <code>catch</code> (« is never thrown » : « jamais lancée »).
```

---

## Mineur (approximations, cohérence de vocabulaire)

### 7. `m07-l04.js` · section « Java juge le type, pas la valeur », bloc `erreur` : « Java juge ce type, jamais la valeur »
« Jamais » est faux, et contredit le dépliable de la même leçon (`byte b = 100;` accepté). Preuve : `t4a`. Remplacement : « Java juge ce type, pas la valeur que contiennent `a` et `b` : vers un `short` aussi, il faut un cast. »
Même nuance dans `ds-2021-2022.js`, question 4, bloc `attention` (« Avec une variable `int`, il ne regarde plus la valeur ») : exact pour une variable ordinaire, faux pour `final int X = 2;` (`t4a`). Remplacement : « Avec une variable `int` ordinaire (sans `final`), il ne regarde plus la valeur. »

### 8. `m07-l04.js` · dépliable « Trois pièges voisins », texte « `+=` contient un cast caché (m03-l02) : `x += 1` compile, là où `x = x + 1` est refusé. »
Le type de `x` n'est donné qu'après, dans le code. Pour un `int x`, les deux compilent (`t7b`) ; pour un `byte`, seule la seconde est refusée (`t7`). Remplacement : « `+=` contient un cast caché (m03-l02) : avec un `byte x`, `x += 1` compile, là où `x = x + 1` est refusé (`x + 1` est un `int`). »

### 9. `ds-2022-2023.js` · exercice I, question 6, bloc `simple` : « quand la valeur dépasse 127, retire 256 »
Vrai jusqu'à 255 seulement. Preuve (`t7b`) : `(byte) 400` vaut −112 (400 − 256 = 144, encore trop grand ; 144 − 256 = −112). Remplacement : « Pour calculer vite : tant que la valeur dépasse 127, retire 256. Ici 128 − 256 = −128. »

### 10. `ds-2021-2022.js` · question 9, quiz, option VRAI : « renvoie la valeur de l'attribut, sans permettre de la changer »
Contredit par la correction du DS 2022-2023, où `E.getNotes().add(n)` modifie la liste obtenue par un `get`. Remplacement : « Une méthode comme `getNom()` renvoie la valeur de l'attribut : elle sert à lire, pas à ranger une nouvelle valeur. »

### 11. `ds-2021-2022.js` · question 8, quiz, option 3 : « seules les méthodes de la classe peuvent lire ou modifier l'attribut »
Les constructeurs aussi (c'est ce que fait `this.nom = nom`). Le bloc `texte` de la correction est juste (« seul le code écrit dans la classe »). Remplacement : « `private` : seul le code écrit dans la classe (ses méthodes, ses constructeurs) peut lire ou modifier l'attribut. »

### 12. `ds-2021-2022.js` · question 10, 1er et 2e blocs `texte` : « une classe incomplète » ; « Elle peut donc avoir un constructeur »
Une classe abstraite n'est pas forcément incomplète, et elle a toujours un constructeur (Java lui en offre un si on n'en écrit pas). Preuve (`t9`) : une classe abstraite sans constructeur écrit en possède un, et sa fille s'instancie. m07-l05 dit mieux (« un modèle »). Remplacement : « Une **classe abstraite** (mot-clé `abstract`) est un modèle : on ne peut pas créer d'objet avec `new` directement à partir d'elle. Elle sert de base à des classes filles. » puis « Mais elle a des attributs, et il faut bien les remplir : elle a donc un constructeur, comme toute classe. C'est la classe fille qui l'appelle, avec `super(…)`, en première ligne de son propre constructeur. »

### 13. `ds-2022-2023.js` · exercice III, question 1, 4e bloc `texte` : « Le constructeur sans paramètre doit créer cette liste »
m07-l07 crée la liste à la déclaration (`private ArrayList<Eleve> eleves = new ArrayList<>();`), sans constructeur. « Doit » fait croire que la leçon est fausse. Remplacement : « La liste doit être créée (`new ArrayList<>()`), ici dans le constructeur sans paramètre ; à la déclaration de l'attribut, comme dans la leçon m07-l07, c'est aussi correct. Sinon elle n'existe pas et le premier `add` plante. »

### 14. `m07-l07.js` · section « Et la note ? », quiz, option 3 « Une classe `Note` : matière et valeur », et code de `Note` du dépliable
La correction du DS donne à `Note` trois attributs (élève, matière, valeur), et l'analogie de la leçon elle-même dit « chaque ligne réunit un élève, une matière et une note ». Les deux modèles sont valables, mais l'écart n'est pas signalé. Remplacement de l'option : « Une classe `Note` : la matière, la valeur (et l'élève, ou bien la note est rangée dans la liste de l'élève) » ; ou ajouter au dépliable : « Dans la correction du DS, `Note` garde aussi l'élève (`setEleve(E)`) : les deux écritures sont acceptables. »
Même leçon, section « Appartient à », 1er `texte` : « un attribut dont le type est une classe » inclut `String nom`. Remplacement : « un attribut dont le type est une de tes classes ».

### 15. `m07-l06.js` · « Ça tombe au DS », 2e texte : « « Dynamiquement » veut dire au clavier, avec `Scanner`. »
La correction le présente, à raison, comme une interprétation (champ `ambigu`). Remplacement : « « Dynamiquement » n'est pas un terme précis de Java : on le comprend comme « pendant l'exécution », donc au clavier, avec `Scanner`. »

### 16. `ds-2021-2022.js` · exercice II, question 2, ligne commentée « sexe est un char : charAt(0) prend le premier caractère du texte tapé. »
Si l'utilisateur appuie seulement sur Entrée, le programme s'arrête. Preuve (`t6`) : `StringIndexOutOfBoundsException: Index 0 out of bounds for length 0`. Rien à changer au code ; ajouter si la place le permet : « (il faut taper au moins une lettre) ».

### 17. Vocabulaire entre leçons et corrections (aucune contradiction de fond)
- Lecteur de clavier : `sc` dans les leçons, `clavier` dans les corrections, `input` dans le sujet 2022-2023. Une demi-phrase dans m07-l06 suffit : « (la correction du DS l'appelle `clavier`) ».
- Matrice : « ligne » dans m07-l03, « vecteur » dans le sujet et la correction. Dans m07-l03, dépliable « Le second programme de la question 7 », ajouter : « Le sujet appelle « vecteur » chaque ligne de la matrice. »
- `throws` : « prévient » dans m07-l08 et le lexique, « annonce » dans la correction (et une fois dans le dépliable de m07-l08). Choisir un seul verbe.

---

## Relu sans remarque
- **Retouches (C)** : m04-l04 (`;` après `for`), m02-l04 (`byte s = a + b`), m06-l03 (`Etudiant() { }`), m06-l04 (« accesseurs »), m06-l05 (classe abstraite) sont exactes. m03-l03 (`charAt(0)`) est exacte mais à compléter : voir le point 1.
- **Corrections (A)** : questions 1, 2, 3, 5, 6, 7 du DS 2021-2022 ; questions 1, 2, 5, 7 de l'exercice I et exercice III questions 4 et 5 du DS 2022-2023 : texte, traductions des messages et conseils conformes aux preuves. Les conseils « écris erreur de compilation, puis la valeur qu'on obtiendrait avec un cast » sont prudents et cohérents avec la contre-correction.
- **Leçons (B)** : m07-l02, m07-l03, m07-l05, m07-l08 sans erreur de fond (boucle vide, indices, `length`, valeur par défaut 0, référence de tableau, lignes de longueurs différentes, `'\t'` contre `"\t"`, promotion, débordement, deux constructeurs, constructeur par défaut, copie de la référence, `E = new …`, `ArrayList` et `null`, `throw`/`throws`, exception vérifiée, `super(message)`, `getMessage()`). Les tableaux `lignes` sont bien alignés sur les lignes de code.
