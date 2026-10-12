# Contre-correction à l'aveugle — DS POO/Java 2021-2022 et 2022-2023

Contre-correction faite **sans lire** la correction existante : seuls les deux sujets
(`khint/sources/ds-2021-2022-sujet.md`, `khint/sources/ds-2022-2023-sujet.md`) ont été ouverts.

## Conditions de la preuve

- Compilateur : `javac 26.0.1` lancé avec `--release 21 -encoding UTF-8` ; exécution : `java` (OpenJDK 26.0.1).
- Dossier de travail : `/tmp/claude-1000/-home-bayeeli-Bureau-Baye-me-algo-rookie/1a9836bf-f3b2-4f1f-a542-1c10c56fab9a/scratchpad/aveugle/` (noté `$D`).
- Chaque extrait du sujet est recopié **tel quel** dans `public static void main(String[] args) { ... }` d'une classe `Qn` / `Cn`
  (seuls ajouts : la déclaration du tableau quand le sujet ne la donne pas, et un `System.out.println(s)` pour lire le résultat de l'exercice de conversion).
- Commande type : `javac --release 21 -encoding UTF-8 -d $D/out/Q1 $D/a/Q1.java && timeout 3 java -cp $D/out/Q1 Q1`.
- « Ne se termine pas » = `timeout 3` a tué le processus (code de sortie 124) sans aucun affichage.
- Dans les sorties, `→` représente une tabulation.

---

## DS 2021-2022 — Exercice I : Quizz

Rappel du barème : 1,5 point par question, **malus de 0,5 par mauvaise réponse**.

| Q | Réponse à cocher | Preuve (résultat exact) | Ambiguïté / remarque |
|---|---|---|---|
| 1 | **2e case** : erreur à la compilation | `javac a/Q1.java` → `Q1.java:6: error: cannot find symbol` / `S=S+i ;` / `symbol: variable i` (1 error) | Le `;` après le `for` termine la boucle (corps vide) ; `i`, déclaré dans le `for`, n'existe plus à la ligne suivante. Rigoureusement ce n'est pas une erreur de *syntaxe* mais de portée (« symbole introuvable ») : c'est tout de même la seule proposition juste. Écrire sur la copie : « erreur de compilation, `i` n'est pas visible hors du `for` ». |
| 2 | **3e case** : affiche 6 | `java Q2` → `6` | Boucle à corps vide : `i` sort avec la valeur 6, puis `S = 0 + 6`. Aucune ambiguïté. |
| 3 | **3e case** : boucle infinie | `javac a/Q3.java` → compile sans erreur ; `timeout 3 java Q3` → aucun affichage, code 124 (ne se termine pas) | Le `;` après `while (i<=5)` est le corps de la boucle : `i` n'est jamais incrémenté. Le bloc `{ ... }` qui suit n'est jamais atteint. Ce n'est PAS une erreur de compilation (la condition n'est pas une constante, donc le code qui suit reste « atteignable » pour javac). |
| 4 | **FAUX** | `javac a/Q4.java` → `Q4.java:5: error: incompatible types: possible lossy conversion from int to short` / `short Y=X;` | `int` → `short` est un rétrécissement : cast obligatoire (`short Y = (short) X;`). Nuance vérifiée : avec `final int X = 2;` le même code compile et affiche `2` (constante de compilation), mais l'énoncé n'a pas de `final` : la réponse est FAUX. |
| 5 | **1er programme** (`i<=4`) | 1er : `Le Factoriel de 4 est : 24` ; 2e (`i<4`) : `Le Factoriel de 4 est : 6` | 4! = 24. Le second s'arrête à 3 et calcule 3! = 6. Aucune ambiguïté. |
| 6 | **1er programme** (`print` + `"\t"`) | Avec `int[] T = {10, 20, 30};` — 1er : `10→20→30→` sur une seule ligne ; 2e (`println`) : `10` / `20` / `30` sur trois lignes | Le 2e extrait utilise `T1` et non `T` : il n'affiche de toute façon pas « le tableau T ». Aucune ambiguïté sur la réponse. |
| 7 | **2e programme** (boucle externe sur `j`, appel à `max(m)`) | Avec `int[][] m = {{1,2,3},{4,5},{6,7,8,9}};` — 1er : `1→2→3→` / `4→5→` / `6→7→8→9→` (chaque vecteur sur une ligne) ; 2e : `1→4→6→` / `2→5→7→` / `3→→8→` / `→→9→` (chaque vecteur en colonne) | **Ambiguïté de vocabulaire** : « verticalement » = chaque vecteur `m[i]` est écrit de haut en bas (en colonne), ce que fait le 2e. Le 1er est l'affichage « naturel » ligne par ligne (horizontal), symétrique de la question 6. Le 2e programme appelle une méthode `max(int[][])` non fournie par le sujet (je l'ai écrite : taille du plus grand vecteur) ; sans elle il ne compile pas, mais le commentaire du sujet indique clairement qu'elle est supposée exister. Conseil : cocher le 2e. |
| 8 | **3e case** : visible uniquement dans sa classe | `javac a/Q8.java` (accès à `a.x` depuis une autre classe **du même paquetage**) → `Q8.java:2: error: x has private access in A8` ; via une méthode de la classe (`Q8ok`) → `1` | Élimine aussi la 2e case (« même paquetage » = visibilité par défaut, pas `private`). Aucune ambiguïté. |
| 9 | **VRAI** | `Q8ok` : la lecture d'un attribut privé par une méthode d'accès affiche `1` ; solution de l'exercice II (getters) compilée et exécutée | `get` n'est pas un mot-clé de Java mais une **convention de nommage** (`getNom()`). L'affirmation, telle qu'elle est formulée dans le cours, est vraie : cocher VRAI. |
| 10 | **VRAI** | `java Q10` → `constructeur de Forme : carre` puis `4.0` (constructeur d'une classe abstraite appelé par `super(...)`). Contre-épreuve `Q10b` (`new Forme2()`) → `error: Forme2 is abstract; cannot be instantiated` | Piège classique : on ne peut pas **instancier** une classe abstraite, mais elle **peut avoir** un constructeur (appelé par les sous-classes). Réponse : VRAI. |

## DS 2021-2022 — Exercice II : Classe (5 points)

| Q | Réponse | Preuve | Ambiguïté / remarque |
|---|---|---|---|
| 1 | Classe `Etudiant` : 4 attributs privés (`ine`, `nom`, `prenom`, `sexe`), constructeur sans paramètre, constructeur à 4 paramètres, 4 `get` + 4 `set` | `javac --release 21 -encoding UTF-8 -d $D/e2021/out $D/e2021/*.java` → aucune erreur | « un constructeur avec et sans paramètre » = **deux** constructeurs. « les accesseurs » : écrire les `get` ET les `set` (la question 2 a besoin des `set`). Type du sexe : `char` (`'M'`/`'F'`) conseillé ; `String` accepté. Type de l'INE : `String` conseillé (un INE peut contenir des lettres), `int`/`long` défendable. |
| 2 | `public static void initialiserEtudiant (Etudiant E)` : lit au clavier (`Scanner`) et remplit E par les `set` | Saisie `N001`, `Diop`, `Moussa`, `x`, `m` → l'objet contient N001 / Diop / Moussa / M (le `x` est refusé, la question est reposée) | « initialiser » sans préciser la source : la lecture au clavier est l'interprétation attendue (même formulation « dynamiquement » en 2022-2023). **Ne pas écrire `E = new Etudiant(...)`** dans la méthode : Java passe la référence par valeur, l'objet de l'appelant ne serait pas modifié. La méthode est `void` : elle modifie l'objet reçu. |
| 3 | `public static void affichage (Etudiant E)` : affiche les 4 attributs via les `get` | Sortie : `INE    : N001` / `Nom    : Diop` / `Prenom : Moussa` / `Sexe   : M` | Les attributs étant privés, `E.nom` ne compile pas hors de la classe `Etudiant` : passer par `E.getNom()`. |

---

## DS 2022-2023 — Exercice I : Conversion de types (7 points)

| Q | Réponse à écrire | Preuve (résultat exact) | Ambiguïté / remarque |
|---|---|---|---|
| 1 | `s = 70` (type `long`) | `java C1` → `70` | Aucune. |
| 2 | **Erreur de compilation** : `a+b` est de type `long`, on ne peut pas le ranger dans un `int` sans cast | `javac a/C2.java` → `C2.java:4: error: incompatible types: possible lossy conversion from long to int` | L'énoncé dit « évaluer et donner le résultat » : le résultat est l'erreur. Ne PAS écrire 70. |
| 3 | **Erreur de compilation** : `a+b` est de type `int` (promotion des `byte`), pas `byte` | `javac a/C3.java` → `C3.java:4: error: incompatible types: possible lossy conversion from int to byte` | Ne PAS écrire -128 ni 128 : sans cast, ça ne compile pas. Les déclarations `byte a=127, b=1` sont, elles, correctes (constantes dans l'intervalle). |
| 4 | **Erreur de compilation** : `a+b` est de type `int`, pas `short` | `javac a/C4.java` → `C4.java:4: error: incompatible types: possible lossy conversion from int to short` | Piège : 128 « tiendrait » dans un `short`, mais c'est le **type** de l'expression (`int`) qui compte, pas la valeur. Ne PAS écrire 128. |
| 5 | `s = 70` | `java C5` → `70` | Le cast `(int)` rend l'affectation légale ; 70 tient dans un `int`, pas de perte. |
| 6 | `s = -128` | `java C6` → `-128` | 127 + 1 = 128 (en `int`), hors de l'intervalle `byte` [-128 ; 127] : le cast tronque à 8 bits → -128 (dépassement). |
| 7 | `s = 128` | `java C7` → `128` | 128 tient dans un `short` [-32768 ; 32767] : pas de perte. |

Remarque générale : les questions 2, 3 et 4 sont celles où « l'intuition » (70, 128, 128) diffère de la vérité du langage (erreur de compilation). La série est construite par paires (2↔5, 3↔6, 4↔7 : sans cast / avec cast), ce qui confirme que la réponse attendue pour 2, 3, 4 est bien « erreur de compilation ». Sur la copie, donner le résultat **et** une phrase de justification.

## DS 2022-2023 — Exercice II : Gestion des exceptions (3 points)

| Q | Réponse | Preuve | Ambiguïté / remarque |
|---|---|---|---|
| Programme d'origine | (constat) accepte un retrait supérieur au solde | Saisie `150000` → `Le nouveau solde est :-50000` | C'est le défaut à corriger. |
| Travail demandé | Classe `SoldeInsuffisantException extends Exception` ; `debit(...) throws SoldeInsuffisantException` avec `if (montant > solde) throw new SoldeInsuffisantException("Attention Solde insuffisant");` ; `try/catch` dans `main` qui affiche le message | `30000` → `Le nouveau solde est :70000` ; `100000` → `Le nouveau solde est :0` ; `150000` → `Attention Solde insuffisant` (code de sortie 0, pas de trace d'erreur) | « supérieur au solde » = `montant > solde` **strict** : retirer exactement le solde est permis (solde 0). Le nom de la classe d'exception est libre. Le message peut être passé au constructeur (`super(message)`) puis affiché par `e.getMessage()`, ou écrit directement dans le `catch` : les deux affichent le texte demandé. |
| Contre-épreuve 1 | `throws` est obligatoire dans la signature de `debit` | Sans `throws` : `error: unreported exception SoldeInsuffisantException; must be caught or declared to be thrown` | Vient du fait que l'on hérite de `Exception` (exception contrôlée). Hériter de `RuntimeException` ne respecterait pas l'énoncé. |
| Contre-épreuve 2 | `try/catch` (ou `throws`) obligatoire dans `main` | Sans `try/catch` : `error: unreported exception SoldeInsuffisantException; must be caught or declared to be thrown` | L'énoncé impose l'interception dans `main` : ne pas mettre `throws` sur `main`. |

## DS 2022-2023 — Exercice III : Gestion des classes (10 points)

| Q | Réponse | Preuve | Ambiguïté / remarque |
|---|---|---|---|
| 1 | **4 classes** : `Eleve` (nom, prenom, dateNaissance, sexe, sa `Classe`, ses notes), `Matiere` (code, nom, coefficient), `Note` (élève, matière, valeur), `Classe` (nom, effectif, liste des élèves). Attributs privés, `get`/`set` pour chacun, constructeur sans paramètre | `javac --release 21 -encoding UTF-8 -d $D/e3/out $D/e3/*.java` → aucune erreur | **Point clé** : la note dépend à la fois de l'élève ET de la matière → il faut une 4e classe (classe d'association `Note`). Une copie qui ne cite que Eleve / Matiere / Classe est incomplète ; mettre un attribut `note` dans `Eleve` ou dans `Matiere` est faux (une seule note possible). Le nom de la 4e classe est libre (`Note`, `Composition`, `Evaluation`). Type de la date : `String` suffit (`LocalDate` accepté). |
| 2 | `public static void initialiseEleve( Eleve E)` : saisie clavier de nom, prénom, date de naissance, sexe, rangés par les `set` | Saisie `Diop`, `Moussa`, `12/03/2005`, `x`, `m` → élève affiché `Diop Moussa 12/03/2005 Masculin` | Le sujet écrit `initialiseEleve` (**sans r**) mais `initialiserNote` (avec r) : recopier les noms exactement comme dans l'énoncé. « dynamiquement » = valeurs lues à l'exécution. |
| 3 | `public static void initialiserNote( Eleve E, Matiere M)` : saisie de la note, **contrôle 0 ≤ note ≤ 20** (boucle `do … while`), création d'un objet `Note` reliant E et M, rangé dans la liste des notes de E | Saisies `25`, `-1` refusées (question reposée), `14.5` acceptée → `Moussa Diop : MATH = 14.5` ; `20` accepté (borne incluse) | La méthode est `void` et ne reçoit que E et M : la note doit donc être **stockée dans un objet accessible depuis E (ou M)**, d'où la liste `notes` dans `Eleve`. Le contrôle 0–20 est exigé par l'énoncé (« comprise entre zéro et vingt », bornes incluses). |
| 4 | `public static void afficherMatiere( Matiere M)` : affiche code, nom, coefficient via les `get` | Sortie : `Code        : MATH` / `Nom         : Mathematiques` / `Coefficient : 5` | Aucune. |
| 5 | `public static void afficherEleves( Classe C)` : parcourt la liste des élèves de C et affiche chaque élève | Sortie : `Eleves de la classe Terminale S2 (effectif : 2)` / `Diop→Moussa→12/03/2005→Masculin` / `Fall→Awa→01/01/2006→Féminin` | Impose que `Classe` contienne la collection de ses élèves (`ArrayList<Eleve>` ou tableau `Eleve[]`) : c'est la traduction de « une classe contient plusieurs élèves ». L'attribut `effectif` est demandé par l'énoncé même s'il fait double emploi avec la taille de la liste. |

### Pièges vérifiés par exécution (utiles à signaler aux étudiants)

| Piège | Preuve |
|---|---|
| Créer un `new Scanner(System.in)` dans chaque méthode : fonctionne au clavier, mais perd des données dès que l'entrée est redirigée (le 1er Scanner a tout mis en tampon) | `printf 'un\ndeux\n' \| java Piege1` → `un` puis `java.util.NoSuchElementException: No line found`. Solution retenue pour l'exercice III : un seul `Scanner` statique partagé. Sur une copie, un Scanner local par méthode reste accepté. |
| `nextDouble()` dépend de la langue du système : sur une machine en français il attend une virgule | Locale `fr_FR.UTF-8` : saisie `14.5` → `java.util.InputMismatchException` ; saisie `14,5` → `d=14.5`. Solution retenue : `Double.parseDouble(clavier.nextLine())`, qui attend toujours un point. |
| `nextDouble()`/`nextInt()` suivi de `nextLine()` : le `nextLine()` lit la fin de ligne restante | Saisie `14,5` puis `Diop` → `n=[]` (chaîne vide au lieu de `Diop`). |
| Oublier d'instancier les listes dans le constructeur sans paramètre → `NullPointerException` au premier `add` | Avec la solution proposée : `new Eleve().getNotes().size()` → `0` (liste créée dans le constructeur). |

---

## Solutions complètes des exercices de rédaction

### DS 2021-2022 — Exercice II

Points qu'une bonne copie doit contenir :

1. `public class Etudiant`, les 4 attributs **`private`**.
2. Le constructeur **sans** paramètre ET le constructeur **avec** paramètres (avec `this.x = x`).
3. Un `get` par attribut (type de retour = type de l'attribut) et un `set` par attribut (`void`, un paramètre).
4. Les deux fonctions avec **exactement** les signatures de l'énoncé : `public static void initialiserEtudiant (Etudiant E)` et `public static void affichage (Etudiant E)`.
5. Dans `initialiserEtudiant` : modifier l'objet reçu par les `set` (pas de `E = new ...`).
6. Dans `affichage` : lire par les `get`.

`Etudiant.java`

```java
public class Etudiant {
    private String ine;
    private String nom;
    private String prenom;
    private char sexe; // 'M' ou 'F'

    // constructeur sans paramètre
    public Etudiant() {
    }

    // constructeur avec paramètres
    public Etudiant(String ine, String nom, String prenom, char sexe) {
        this.ine = ine;
        this.nom = nom;
        this.prenom = prenom;
        this.sexe = sexe;
    }

    // accesseurs en lecture (get)
    public String getIne() { return ine; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public char getSexe() { return sexe; }

    // accesseurs en écriture (set)
    public void setIne(String ine) { this.ine = ine; }
    public void setNom(String nom) { this.nom = nom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public void setSexe(char sexe) { this.sexe = sexe; }
}
```

`TestEtudiant.java`

```java
import java.util.Scanner;

public class TestEtudiant {

    public static void initialiserEtudiant(Etudiant E) {
        Scanner input = new Scanner(System.in);
        System.out.print("Numero INE : ");
        E.setIne(input.nextLine());
        System.out.print("Nom : ");
        E.setNom(input.nextLine());
        System.out.print("Prenom : ");
        E.setPrenom(input.nextLine());
        char s;
        do {
            System.out.print("Sexe (M/F) : ");
            s = input.nextLine().toUpperCase().charAt(0);
        } while (s != 'M' && s != 'F');
        E.setSexe(s);
    }

    public static void affichage(Etudiant E) {
        System.out.println("INE    : " + E.getIne());
        System.out.println("Nom    : " + E.getNom());
        System.out.println("Prenom : " + E.getPrenom());
        System.out.println("Sexe   : " + E.getSexe());
    }

    public static void main(String[] args) {
        Etudiant e = new Etudiant();   // constructeur sans paramètre
        initialiserEtudiant(e);
        affichage(e);
        Etudiant f = new Etudiant("N002", "Fall", "Awa", 'F'); // avec paramètres
        affichage(f);
    }
}
```

Exécution (`printf 'N001\nDiop\nMoussa\nx\nm\n' | java -cp $D/e2021/out TestEtudiant`) :

```
Numero INE : Nom : Prenom : Sexe (M/F) : Sexe (M/F) : INE    : N001
Nom    : Diop
Prenom : Moussa
Sexe   : M
INE    : N002
Nom    : Fall
Prenom : Awa
Sexe   : F
```

(Le `main` et le contrôle M/F ne sont pas exigés par l'énoncé ; ils servent à la preuve. Une ligne vide saisie pour le sexe ferait échouer `charAt(0)` : sans importance pour la copie.)

### DS 2022-2023 — Exercice II

Points qu'une bonne copie doit contenir :

1. Une classe d'exception **qui hérite de `Exception`** (`extends Exception`).
2. Dans `debit` : le test `if (montant > solde)`, le **`throw new ...`**, et **`throws ...`** dans la signature.
3. Dans `main` : l'appel à `debit` placé dans un **`try`**, et un **`catch`** de l'exception personnalisée.
4. L'affichage du message exact **« Attention Solde insuffisant »**.
5. L'affichage du nouveau solde **à l'intérieur du `try`** (sinon il s'afficherait même en cas d'erreur, ou `newsolde` ne serait pas visible).

`SoldeInsuffisantException.java`

```java
public class SoldeInsuffisantException extends Exception {
    public SoldeInsuffisantException(String message) {
        super(message);
    }
}
```

`TestException.java`

```java
import java.util.Scanner;

public class TestException {

    public static void main(String[] args) {
        int soldeinitial = 100000;
        Scanner input = new Scanner(System.in);
        System.out.print("Saisir le montant à retirer: ");
        int montant = input.nextInt();
        try {
            int newsolde = debit(soldeinitial, montant);
            System.out.println("Le nouveau solde est :" + newsolde);
        } catch (SoldeInsuffisantException e) {
            System.out.println(e.getMessage());
        }
    } // fin main

    // définition de la méthode débit
    private static int debit(int solde, int montant) throws SoldeInsuffisantException {
        if (montant > solde) {
            throw new SoldeInsuffisantException("Attention Solde insuffisant");
        }
        solde = solde - montant;
        return solde;
    }
} // fin classe
```

Exécutions (`echo <montant> | java -cp $D/e2022/out TestException`) :

```
Saisir le montant à retirer: Le nouveau solde est :70000        (montant 30000)
Saisir le montant à retirer: Le nouveau solde est :0            (montant 100000)
Saisir le montant à retirer: Attention Solde insuffisant        (montant 150000)
```

### DS 2022-2023 — Exercice III

Points qu'une bonne copie doit contenir :

1. Les **quatre** classes : `Eleve`, `Matiere`, `Classe` et la classe qui porte la note (`Note`).
2. Tous les attributs `private`, un `get` et un `set` par attribut, un constructeur sans paramètre par classe.
3. Les liens entre classes : `Eleve` a une `Classe` (une et une seule) ; `Classe` a une collection d'`Eleve` (plusieurs) ; `Note` référence un `Eleve` et une `Matiere`.
4. Les collections **instanciées** (dans le constructeur sans paramètre).
5. Les quatre méthodes avec les signatures exactes de l'énoncé (`initialiseEleve`, `initialiserNote`, `afficherMatiere`, `afficherEleves`).
6. Dans `initialiserNote` : le contrôle de la note entre 0 et 20, et le rattachement de la note à l'élève et à la matière.
7. Dans `afficherEleves` : une boucle sur les élèves de la classe.

`Classe.java`

```java
import java.util.ArrayList;

public class Classe {
    private String nom;
    private int effectif;
    private ArrayList<Eleve> eleves;   // une classe contient plusieurs élèves

    public Classe() {
        eleves = new ArrayList<Eleve>();
    }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getEffectif() { return effectif; }
    public void setEffectif(int effectif) { this.effectif = effectif; }
    public ArrayList<Eleve> getEleves() { return eleves; }
    public void setEleves(ArrayList<Eleve> eleves) { this.eleves = eleves; }
}
```

`Matiere.java`

```java
public class Matiere {
    private String code;
    private String nom;
    private int coefficient;

    public Matiere() {
    }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getCoefficient() { return coefficient; }
    public void setCoefficient(int coefficient) { this.coefficient = coefficient; }
}
```

`Note.java`

```java
// Classe d'association : UNE note pour UN élève dans UNE matière
public class Note {
    private Eleve eleve;
    private Matiere matiere;
    private double valeur;   // comprise entre 0 et 20

    public Note() {
    }

    public Eleve getEleve() { return eleve; }
    public void setEleve(Eleve eleve) { this.eleve = eleve; }
    public Matiere getMatiere() { return matiere; }
    public void setMatiere(Matiere matiere) { this.matiere = matiere; }
    public double getValeur() { return valeur; }
    public void setValeur(double valeur) { this.valeur = valeur; }
}
```

`Eleve.java`

```java
import java.util.ArrayList;

public class Eleve {
    private String nom;
    private String prenom;
    private String dateNaissance;
    private String sexe;             // "Masculin" ou "Féminin"
    private Classe classe;           // un élève appartient à une et une seule classe
    private ArrayList<Note> notes;   // ses notes, une par matière composée

    public Eleve() {
        notes = new ArrayList<Note>();
    }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public String getDateNaissance() { return dateNaissance; }
    public void setDateNaissance(String dateNaissance) { this.dateNaissance = dateNaissance; }
    public String getSexe() { return sexe; }
    public void setSexe(String sexe) { this.sexe = sexe; }
    public Classe getClasse() { return classe; }
    public void setClasse(Classe classe) { this.classe = classe; }
    public ArrayList<Note> getNotes() { return notes; }
    public void setNotes(ArrayList<Note> notes) { this.notes = notes; }
}
```

`GestionNotes.java`

```java
import java.util.Scanner;

public class GestionNotes {

    // UN SEUL Scanner pour tout le programme
    private static Scanner clavier = new Scanner(System.in);

    // Question 2
    public static void initialiseEleve(Eleve E) {
        System.out.print("Nom : ");
        E.setNom(clavier.nextLine());
        System.out.print("Prenom : ");
        E.setPrenom(clavier.nextLine());
        System.out.print("Date de naissance (jj/mm/aaaa) : ");
        E.setDateNaissance(clavier.nextLine());
        String s;
        do {
            System.out.print("Sexe (M pour Masculin, F pour Feminin) : ");
            s = clavier.nextLine();
        } while (!s.equalsIgnoreCase("M") && !s.equalsIgnoreCase("F"));
        if (s.equalsIgnoreCase("M")) {
            E.setSexe("Masculin");
        } else {
            E.setSexe("Féminin");
        }
    }

    // Question 3
    public static void initialiserNote(Eleve E, Matiere M) {
        double valeur;
        do {
            System.out.print("Note de " + E.getPrenom() + " " + E.getNom()
                    + " en " + M.getNom() + " (entre 0 et 20) : ");
            valeur = Double.parseDouble(clavier.nextLine());
        } while (valeur < 0 || valeur > 20);
        Note n = new Note();
        n.setEleve(E);
        n.setMatiere(M);
        n.setValeur(valeur);
        E.getNotes().add(n);
    }

    // Question 4
    public static void afficherMatiere(Matiere M) {
        System.out.println("Code        : " + M.getCode());
        System.out.println("Nom         : " + M.getNom());
        System.out.println("Coefficient : " + M.getCoefficient());
    }

    // Question 5
    public static void afficherEleves(Classe C) {
        System.out.println("Eleves de la classe " + C.getNom()
                + " (effectif : " + C.getEffectif() + ")");
        for (int i = 0; i < C.getEleves().size(); i++) {
            Eleve e = C.getEleves().get(i);
            System.out.println(e.getNom() + "\t" + e.getPrenom() + "\t"
                    + e.getDateNaissance() + "\t" + e.getSexe());
        }
    }

    // Programme de test (non demandé par l'énoncé)
    public static void main(String[] args) {
        Classe c = new Classe();
        c.setNom("Terminale S2");

        Matiere m = new Matiere();
        m.setCode("MATH");
        m.setNom("Mathematiques");
        m.setCoefficient(5);

        for (int i = 0; i < 2; i++) {
            Eleve e = new Eleve();
            initialiseEleve(e);
            e.setClasse(c);
            c.getEleves().add(e);
            initialiserNote(e, m);
        }
        c.setEffectif(c.getEleves().size());

        afficherMatiere(m);
        afficherEleves(c);
        for (Eleve e : c.getEleves()) {
            for (Note n : e.getNotes()) {
                System.out.println(e.getPrenom() + " " + e.getNom() + " : "
                        + n.getMatiere().getCode() + " = " + n.getValeur());
            }
        }
    }
}
```

Exécution
(`printf 'Diop\nMoussa\n12/03/2005\nx\nm\n25\n-1\n14.5\nFall\nAwa\n01/01/2006\nF\n20\n' | java -cp $D/e3/out GestionNotes`),
après les invites de saisie (le sexe `x` et les notes `25` et `-1` sont refusés et redemandés) :

```
Code        : MATH
Nom         : Mathematiques
Coefficient : 5
Eleves de la classe Terminale S2 (effectif : 2)
Diop	Moussa	12/03/2005	Masculin
Fall	Awa	01/01/2006	Féminin
Moussa Diop : MATH = 14.5
Awa Fall : MATH = 20.0
```

Limites connues de cette solution (sans effet sur le barème) : une saisie non numérique pour la note lève `NumberFormatException` ; `initialiserNote` appelé deux fois pour le même couple élève/matière ajoute une seconde note au lieu de remplacer la première ; la cohérence entre `effectif` et la taille de la liste est laissée à l'appelant.
