# Correction — Devoir surveillé de POO / Java (2022-2023)

> Correction rédigée pour Java Rookie. Chaque réponse a été vérifiée en compilant et en exécutant le code (Java 21).
> Fichier généré par `tools/khint.mjs` à partir de `khint/ds-2022-2023.js` : ne pas le modifier à la main.

## Exercice I: Conversion de types (7 points)

*Méthode :* Deux règles suffisent. Un : dans un calcul, Java transforme d'abord les `byte` et les `short` en `int` ; s'il y a un `long`, le résultat est un `long`. Deux : pour ranger un grand type dans un plus petit, le cast est obligatoire. Une seule exception, et elle est dans chaque ligne du sujet : un nombre entier écrit directement dans le code est accepté sans cast s'il tient dans la boîte (`byte a=127` compile ; `byte a=128` serait refusé). Elle ne vaut pas pour un calcul sur des variables comme `a+b`. « Donner le résultat » peut donc vouloir dire « ne compile pas » : écris-le, et dis pourquoi.

### Question 1

```java
long a= 50, b= 20 ;
long s=a+b ;
```

**Réponse :** Correct : s vaut 70 (de type long).

`a` et `b` sont des `long` (entiers sur 64 bits). Un `long` plus un `long` donne un `long`. On le range dans `s`, qui est aussi un `long` : même type des deux côtés, aucune conversion.

```java
long a= 50, b= 20 ;
long s=a+b ;
System.out.println(s);
```

Ce qui s'affiche :

```text
70
```

**À retenir :** Avant de calculer la valeur, regarde les types : celui du calcul à droite du `=`, et celui de la boîte à gauche.

### Question 2

```java
long a= 50, b= 20 ;
int s=a+b ;
```

**Réponse :** Erreur à la compilation : a+b est de type long, on ne peut pas le ranger dans un int sans cast. Aucune valeur n'est calculée.

> **Énoncé ambigu :** Le sujet demande de « donner le résultat », ce qui fait attendre un nombre. Ici, le vrai résultat est une erreur de compilation. Sur ta copie, écris les deux choses : « erreur de compilation, car a+b est un long et s un int », puis « avec un cast, `(int) (a+b)`, on obtiendrait 70 ».

`a+b` est un `long` (64 bits). `s` est un `int` (32 bits). Du grand vers le petit, Java refuse : une partie du nombre pourrait se perdre.

Code refusé par Java :

```java
long a= 50, b= 20 ;
int s=a+b ;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from long to int
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de long vers int avec perte possible ». Le programme n'est pas traduit : `s` n'a aucune valeur.

> **Attention, piège :** 70 tiendrait largement dans un `int`. Mais `javac` ne calcule pas 50 + 20 : il regarde seulement les **types**. Pour lui, un `long` est trop grand pour un `int`, quelle que soit sa valeur.

**À retenir :** `long` vers `int` : jamais sans cast. La solution est à la question 5 : `int s=(int) (a+b) ;`

### Question 3

```java
byte a=127, b=1 ;
byte s=a+b;
```

**Réponse :** Erreur à la compilation : a+b est de type int (les byte sont transformés en int pour le calcul), on ne peut pas le ranger dans un byte sans cast.

> **Énoncé ambigu :** Comme à la question 2 : le « résultat » est une erreur de compilation. Écris-le, donne la raison (a+b est un int), et ajoute qu'avec le cast `(byte) (a+b)` on obtiendrait −128.

Le piège : `byte` + `byte` ne donne **pas** un `byte`. Avant un calcul, Java transforme les `byte` et les `short` en `int`. Cette règle s'appelle la **promotion numérique**.

- `a` = 127 (byte)
- `b` = 1 (byte)
- `a+b` = 128 (int)

*Les deux boîtes sont des byte, mais le résultat du calcul est un int.*

Code refusé par Java :

```java
byte a=127, b=1 ;
byte s=a+b;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from int to byte
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de int vers byte avec perte possible ». Le message parle de `int` alors qu'aucun `int` n'est écrit : c'est le type de `a+b`.

> **Attention, piège :** L'erreur ne vient pas du nombre 128 : même `byte a=1, b=1 ; byte s=a+b;` est refusé. Et pourquoi `byte a=127` compile-t-il, alors que 127 est un `int` ? Parce que c'est un nombre écrit directement dans le code : `javac` voit qu'il tient dans un `byte` (`byte a=128` serait refusé). `a+b`, lui, est un calcul sur des variables : `javac` ne regarde que son type.

**À retenir :** `byte + byte` donne un `int`. Pour le ranger dans un `byte`, il faut un cast (question 6).

### Question 4

```java
byte a=127, b=1 ;
short s=a+b ;
```

**Réponse :** Erreur à la compilation : a+b est de type int, on ne peut pas le ranger dans un short sans cast (même si 128 tiendrait dans un short).

> **Énoncé ambigu :** Si tu réponds seulement « 128 », tu donnes la valeur du calcul, pas le résultat du programme : il ne compile pas. Écris : « erreur de compilation (a+b est un int) ; avec le cast `(short) (a+b)`, s vaudrait 128 ».

Même calcul qu'à la question 3 : `a+b` est un `int` (32 bits). Un `short` n'a que 16 bits. Du grand vers le petit : refusé.

Code refusé par Java :

```java
byte a=127, b=1 ;
short s=a+b ;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from int to short
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de int vers short avec perte possible ».

> **Attention, piège :** C'est la question la plus trompeuse de l'exercice. 128 tient dans un `short` (qui va de −32768 à 32767), donc on a envie de répondre 128. Mais `javac` ne regarde pas la valeur de `a+b` : il voit un `int` à ranger dans un `short`, et il refuse.

**À retenir :** Le type d'un calcul entre `byte` ou `short` est toujours `int`. Sans cast, seule une boîte `int` (ou plus grande) peut le recevoir : `int s=a+b ;` compile, et `s` vaut 128.

### Question 5

```java
long a= 50, b= 20 ;
int s=(int) (a+b) ;
```

**Réponse :** Correct : s vaut 70 (de type int), grâce au cast.

C'est la question 2, réparée. Le **cast** (transtypage) `(int)` placé devant `(a+b)` dit à Java : « transforme ce `long` en `int`, j'accepte le risque ». 70 tient dans un `int` : rien n'est perdu.

```java
long a= 50, b= 20 ;
int s=(int) (a+b) ;
System.out.println(s);
```

Ce qui s'affiche :

```text
70
```

> **Attention, piège :** Les parenthèses autour de `a+b` comptent. Sans elles, `(int) a+b` ne transforme que `a` ; on ajoute ensuite `b`, un `long`, et le résultat redevient un `long` : même erreur qu'à la question 2.

**À retenir :** Le cast s'applique à ce qui le suit immédiatement. Pour transformer tout un calcul, mets le calcul entre parenthèses.

### Question 6

```java
byte a=127, b=1 ;
byte s=(byte) (a+b);
```

**Réponse :** Compile, et s vaut -128 (et non 128) : 128 dépasse le maximum d'un byte, la valeur repart du minimum.

Le cast `(byte)` rend la ligne correcte : elle compile. Mais `a+b` vaut 128, et un `byte` ne va que de −128 à 127. La valeur ne tient pas.

```text
  … 125  126  127 │ -128  -127  -126 …
                  │
          le maximum, puis on repart
          du minimum

  127 + 1  ─▶  -128
```

*Un byte est une roue de 256 crans, de −128 à 127. Un cran après 127, on retombe sur −128, comme un compteur kilométrique qui repasse à zéro.*

```java
byte a=127, b=1 ;
byte s=(byte) (a+b);
System.out.println(s);
```

Ce qui s'affiche :

```text
-128
```

**À retenir :** Un cast vers un type trop petit compile toujours, mais peut changer la valeur. Pour calculer vite : tant que la valeur dépasse 127, retire 256. Ici 128 − 256 = −128.

### Question 7

```java
byte a=127, b=1 ;
short s=(short) (a+b) ;
```

**Réponse :** Correct : s vaut 128 (de type short). 128 tient dans un short, rien n'est perdu.

C'est la question 4, réparée par le cast `(short)`. `a+b` vaut 128 (un `int`). Un `short` va de −32768 à 32767 : 128 y tient sans problème, la valeur ne change pas.

```java
byte a=127, b=1 ;
short s=(short) (a+b) ;
System.out.println(s);
```

Ce qui s'affiche :

```text
128
```

**Question 6 : (byte) 128**

Le maximum d'un `byte` est 127.
128 ne tient pas : **−128**.

**Question 7 : (short) 128**

Le maximum d'un `short` est 32767.
128 tient : **128**.

Même calcul, même cast, deux résultats : tout dépend de la taille du type d'arrivée.

**À retenir :** Après un cast, vérifie si la valeur tient dans le type d'arrivée. Si oui, elle ne change pas.

## Exercice II: Gestion des exceptions (3 points)

*Méthode :* Une **exception** est un objet qui signale un problème pendant l'exécution. Le programme du sujet n'en signale aucun : si tu retires 150000, il affiche un solde de −50000. L'indication du sujet donne le plan, en trois ajouts : une classe d'exception, `throw` et `throws` dans la méthode `debit`, `try`/`catch` dans `main`. Garde tout le reste du programme tel quel.

### Question unique

Reprendre le programme `TestException` (retrait d'un montant sur un solde de 100000) : déclencher une exception si le montant à retirer est supérieur au solde, et afficher « Attention Solde insuffisant », en définissant sa propre classe d'exception qui hérite de `Exception`. Indication : `throws`/`throw` dans la méthode `debit`, `try`/`catch` dans `main`.

**Réponse :** Trois ajouts : une classe SoldeInsuffisantException qui hérite de Exception ; dans debit, « throws SoldeInsuffisantException » et un throw si montant > solde ; dans main, l'appel à debit dans un try, et l'affichage du message dans le catch.

*Étape 1 : ta propre classe d'exception*

```java
class SoldeInsuffisantException extends Exception {
    public SoldeInsuffisantException(String message) {
        super(message);
    }
}
```

- `class SoldeInsuffisantException extends Exception {` : extends Exception : ta classe hérite de la classe Exception de Java. C'est ce qui en fait une exception.
- `public SoldeInsuffisantException(String message) {` : Le constructeur reçoit le message d'erreur…
- `super(message);` : …et le confie à la classe mère avec super(…). On le relira avec getMessage().

*Étape 2 : debit annonce, et lance l'exception*

```java
private static int debit(int solde, int montant) throws SoldeInsuffisantException {
    if (montant > solde) {
        throw new SoldeInsuffisantException("Attention Solde insuffisant");
    }
    solde = solde - montant;
    return solde;
}
```

- `private static int debit(int solde, int montant) throws SoldeInsuffisantException {` : throws (avec un s) annonce : « cette méthode peut lancer cette exception ».
- `if (montant > solde) {` : Le cas interdit : retirer plus que le solde.
- `throw new SoldeInsuffisantException("Attention Solde insuffisant");` : throw (sans s) lance l'exception. La méthode s'arrête ici, tout de suite.
- `solde = solde - montant;` : Sinon, le retrait se fait comme avant.

*Étape 3 : dans main, l'appel à debit est surveillé*

```java
try {
    int newsolde = debit(soldeinitial, montant);
    System.out.println("Le nouveau solde est :" + newsolde);
} catch (SoldeInsuffisantException e) {
    System.out.println(e.getMessage());
}
```

- `try {` : try : « essaie ce bloc, il peut lancer une exception ».
- `int newsolde = debit(soldeinitial, montant);` : Si debit lance l'exception, on saute directement au catch…
- `System.out.println("Le nouveau solde est :" + newsolde);` : …et cette ligne n'est pas exécutée : pas de faux solde affiché.
- `} catch (SoldeInsuffisantException e) {` : catch rattrape l'exception ; e est l'objet lancé par debit.
- `System.out.println(e.getMessage());` : getMessage() rend le message donné au moment du throw.

**À retenir :** `throw` lance (dans la méthode), `throws` annonce (dans la signature), `try`/`catch` rattrape (dans `main`).

**Le programme complet, les autres cas et les oublis fréquents**

Voici le programme complet, à copier pour l'essayer. Sur ta copie, garde le nom `TestException` ; ici la classe s'appelle `Main` pour l'essayer en ligne. Le sujet appelle son `Scanner` `input` : on garde son nom. Sur OneCompiler, colle la saisie dans l'onglet STDIN avant de lancer : `150000`.

*Programme complet de l'exercice II*

```java
import java.util.Scanner;

class SoldeInsuffisantException extends Exception {
    public SoldeInsuffisantException(String message) {
        super(message);
    }
}

public class Main {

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
    }//fin main

    //définition de la méthode débit
    private static int debit(int solde, int montant) throws SoldeInsuffisantException {
        if (montant > solde) {
            throw new SoldeInsuffisantException("Attention Solde insuffisant");
        }
        solde = solde - montant;
        return solde;
    }
} //fin classe
```

Ce que l'utilisateur tape au clavier :

```text
150000
```

Ce qui s'affiche :

```text
Saisir le montant à retirer: Attention Solde insuffisant
```

Avec 25000, aucune exception : le programme affiche « Le nouveau solde est :75000 ». Avec 100000 aussi : le sujet dit « supérieur au solde », donc on écrit `montant > solde`, et retirer tout le solde reste permis (nouveau solde : 0).

> **Attention, piège :** Si tu oublies le `try`/`catch` dans `main`, `javac` refuse : « unreported exception SoldeInsuffisantException; must be caught or declared to be thrown ». Traduction : « exception non signalée ; elle doit être rattrapée ou déclarée comme pouvant être lancée ». `debit` annonce qu'elle peut lancer une exception, et personne ne l'rattrape.

Si tu oublies `throws SoldeInsuffisantException` dans la signature de `debit`, ce même message apparaît sur la ligne du `throw`. Il est précédé d'un second, sur la ligne du `catch` : « exception … is never thrown in body of corresponding try statement », c'est-à-dire « cette exception n'est jamais lancée dans le `try` » : sans `throws`, `javac` croit que `debit` ne lance rien.

D'autres écritures correctes : un autre nom de classe, pourvu qu'elle hérite de `Exception` ; le message écrit dans la classe d'exception (`super("Attention Solde insuffisant");` dans un constructeur sans paramètre) ; ou le message écrit directement dans le `catch`.

## Exercice III : Gestion des classes en Java (10 points)

*Méthode :* Lis l'énoncé crayon en main : chaque **nom** (élève, matière, classe, note) est une classe possible, chaque « décrit par » annonce des attributs, chaque « plusieurs » annonce une liste. Écris les classes d'abord : les quatre méthodes ne font qu'utiliser leurs accesseurs. Le programme complet de l'exercice est à la fin de la question 5.

### Question 1

Identifier toutes les classes du système d'information, puis les décrire en Java en prenant le soin d'implémenter les accesseurs (get et set) et le constructeur sans paramètre.

**Réponse :** Quatre classes : Eleve (nom, prenom, dateNaissance, sexe), Matiere (code, nom, coefficient), Classe (nom, effectif) et Note (un élève, une matière, la valeur entre 0 et 20). Chacune a ses attributs privés, un get et un set par attribut, et un constructeur sans paramètre.

> **Énoncé ambigu :** « Identifier toutes les classes » ne dit pas combien il y en a. Trois sont nommées dans l'énoncé (élève, matière, classe). La quatrième, pour la note, n'est pas nommée : c'est à toi de la proposer. Explique ton choix en une phrase sur ta copie (« la note dépend d'un élève et d'une matière »).

Trois classes sont nommées dans l'énoncé : l'**élève**, la **matière** et la **classe** ; ce qui suit « décrit par » donne leurs attributs. La note, elle, dépend d'un élève *et* d'une matière (« pour chaque élève et pour chaque matière ») : il faut une quatrième classe, `Note`, qui relie les deux et porte la valeur. C'est une **classe de liaison** : pense à une ligne de bulletin.

```text
 Classe ────── plusieurs ─────▶ Eleve
 nom, effectif    nom, prenom, dateNaissance,
        ◀── une seule ──        sexe
                                  │
                              plusieurs
                                  ▼
 Matiere ◀──── une seule ─────── Note
 code, nom, coefficient   valeur (0 à 20)
```

*Les quatre classes et leurs liens. Chaque flèche devient un attribut. « Une seule » : un attribut simple (`Classe classe`, une télécommande vers la classe de l'élève). « Plusieurs » : une liste (`ArrayList<Eleve> eleves`), qui grandit toute seule.*

*Les quatre classes (import java.util.ArrayList; en haut du fichier)*

```java
import java.util.ArrayList;

class Eleve {
    private String nom;
    private String prenom;
    private String dateNaissance;
    private String sexe;
    private Classe classe;
    private ArrayList<Note> notes;

    public Eleve() {
        notes = new ArrayList<>();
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

class Matiere {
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

class Note {
    private Eleve eleve;
    private Matiere matiere;
    private double valeur;

    public Note() {
    }

    public Eleve getEleve() { return eleve; }
    public void setEleve(Eleve eleve) { this.eleve = eleve; }
    public Matiere getMatiere() { return matiere; }
    public void setMatiere(Matiere matiere) { this.matiere = matiere; }
    public double getValeur() { return valeur; }

    public void setValeur(double valeur) {
        if (valeur >= 0 && valeur <= 20) {
            this.valeur = valeur;
        }
    }
}

class Classe {
    private String nom;
    private int effectif;
    private ArrayList<Eleve> eleves;

    public Classe() {
        eleves = new ArrayList<>();
    }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getEffectif() { return effectif; }
    public void setEffectif(int effectif) { this.effectif = effectif; }
    public ArrayList<Eleve> getEleves() { return eleves; }
    public void setEleves(ArrayList<Eleve> eleves) { this.eleves = eleves; }
}
```

> **Attention, piège :** Chaque liste doit être créée (`new ArrayList<>()`), ici dans le constructeur sans paramètre ; à la déclaration de l'attribut, comme dans la leçon, c'est aussi correct. Sinon elle n'existe pas, et le premier `add` (ajouter un élément) arrête le programme : `NullPointerException`.

**Ce que le correcteur cherche, et d'autres écritures correctes**

Le correcteur cherche les mots de l'énoncé : toutes les classes, les attributs `private`, les `get` et les `set`, et un constructeur sans paramètre dans **chaque** classe. Le nom `Classe` est permis : avec sa majuscule et son `e`, ce n'est pas le mot-clé `class`.

D'autres écritures sont correctes : un autre nom pour la quatrième classe (`Composition`, par exemple) ; une `Note` sans attribut élève, puisqu'elle est rangée dans la liste de son élève ; un sexe en `char` (`'M'`, `'F'`) ; des tableaux à la place des `ArrayList` ; la liste des notes rangée dans `Matiere` plutôt que dans `Eleve`. Ici, elle est dans `Eleve` à cause de la question 3 : `initialiserNote(Eleve E, Matiere M)` ne renvoie rien, la note doit donc être rangée dans un objet reçu.

Le `set` de la note refuse une valeur hors de 0 à 20 : l'énoncé dit que la note « est comprise entre zéro et vingt ». L'effectif est un attribut, comme le dit l'énoncé (« décrite par son nom et l'effectif »), même si on pourrait le calculer avec la taille de la liste.

### Question 2

Écrire le corps de la méthode `public static void initialiseEleve( Eleve E)` qui permet d'initialiser dynamiquement un élève `E` passé en paramètre.

**Réponse :** La méthode lit au clavier (Scanner) le nom, le prénom, la date de naissance et le sexe, et range chaque valeur dans E avec le set correspondant.

> **Énoncé ambigu :** « Initialiser dynamiquement » n'est pas un terme précis de Java. Interprétation retenue : les valeurs sont saisies au clavier pendant l'exécution, par opposition à des valeurs fixes écrites dans le code. La méthode ne reçoit que `E`, sans aucune valeur en paramètre : elles doivent bien venir de quelque part. Elle ne choisit pas la classe de l'élève : ce lien se fait à part, avec `setClasse`.

« Dynamiquement » veut dire : pendant que le programme tourne. Les valeurs ne sont pas écrites dans le code, elles sont tapées au clavier et lues avec un `Scanner` (appelé `sc`). L'élève `E` existe déjà : la méthode le remplit avec ses `set`. Recopie la signature de l'énoncé telle quelle (`initialiseEleve`, sans r).

```java
public static void initialiseEleve(Eleve E) {
    System.out.print("Nom : ");
    E.setNom(sc.nextLine());
    System.out.print("Prénom : ");
    E.setPrenom(sc.nextLine());
    System.out.print("Date de naissance : ");
    E.setDateNaissance(sc.nextLine());
    System.out.print("Sexe (Masculin ou Féminin) : ");
    E.setSexe(sc.nextLine());
}
```

La même recette de lecture partout : `sc.nextLine()` lit toute la ligne tapée (un prénom peut avoir deux mots). La date est rangée comme un texte : 12/03/2007. Le sexe est ici un `String`, car l'énoncé écrit (Masculin, Féminin). Dans le DS 2021-2022, il écrit (M, F) : c'est un `char`, lu avec `sc.nextLine().charAt(0)`. On suit l'énoncé.

> **Attention, piège :** `sc` est un `Scanner` déclaré une seule fois dans la classe, hors des méthodes, qui le partagent toutes : `static Scanner sc = new Scanner(System.in);`. C'est l'écriture la plus sûre. Si tu le crées dans la méthode, ne le ferme surtout pas : `close()` ferme aussi le clavier, et le deuxième appel de la méthode ne pourrait plus rien lire. Même sans `close()`, un lecteur par méthode échoue quand la saisie est fournie d'un coup (comme dans OneCompiler) : le premier lecteur emporte tout.

**À retenir :** La méthode ne renvoie rien, et pourtant l'élève de `main` est rempli : `E` est une référence, une télécommande vers le même objet, pas une copie.

### Question 3

Écrire le corps de la méthode `public static void initialiserNote( Eleve E, Matiere M)` qui permet d'initialiser dynamiquement la note de composition d'un élève `E` pour une matière `M`.

**Réponse :** La méthode lit la note au clavier (en la redemandant tant qu'elle n'est pas entre 0 et 20), crée un objet Note relié à E et à M, puis l'ajoute à la liste des notes de E.

> **Énoncé ambigu :** La méthode ne renvoie rien (`void`) et ne reçoit que `E` et `M` : l'énoncé ne dit pas où va la note. Interprétation retenue : elle est lue au clavier (« dynamiquement », comme à la question 2), puis rangée dans la liste des notes de `E`. Redemander la note tant qu'elle est hors de 0 à 20 n'est pas exigé mot pour mot, mais l'énoncé précise que la note « est comprise entre zéro et vingt ».

Trois temps. **Lire** la valeur : un `double`, car une note peut avoir une virgule ; le `do … while` la redemande tant qu'elle est hors de 0 à 20. **Créer** la `Note`, puis la relier à l'élève `E`, à la matière `M` et à sa valeur avec les `set`. **Ranger** la note dans la liste des notes de `E` avec `add` : sans ce dernier geste, elle serait perdue à la fin de la méthode.

```java
public static void initialiserNote(Eleve E, Matiere M) {
    double valeur;
    do {
        System.out.print("Note en " + M.getNom() + " (0 à 20) : ");
        valeur = sc.nextDouble();
    } while (valeur < 0 || valeur > 20);
    sc.nextLine();
    Note n = new Note();
    n.setEleve(E);
    n.setMatiere(M);
    n.setValeur(valeur);
    E.getNotes().add(n);
}
```

> **Attention, piège :** Deux pièges du clavier. La fin de ligne : après `nextDouble()` (comme après `nextInt()`), la touche Entrée reste en attente ; sans le `sc.nextLine();` placé après la boucle, le prochain `nextLine()` lirait une ligne vide à la place du nom de l'élève suivant. Le nombre : selon la langue de l'ordinateur, `nextDouble()` attend `14,5` ou `14.5`.

**À retenir :** Initialiser une note, c'est créer l'objet `Note` **et** le ranger dans une liste : un objet que personne ne garde est perdu.

### Question 4

Écrire le corps de la méthode `public static void afficherMatiere( Matiere M)` qui permet d'afficher les données d'une matière `M` passée en paramètre.

**Réponse :** La méthode affiche le code, le nom et le coefficient de M avec System.out.println, en les lisant par les get.

La question la plus simple de l'exercice. Les « données » d'une matière sont ses trois attributs. Ils sont privés : la méthode les lit avec les `get`. Pour la matière du programme complet (question 5), elle affiche trois lignes : « Code : MATH », « Nom : Mathématiques », « Coefficient : 5 ».

```java
public static void afficherMatiere(Matiere M) {
    System.out.println("Code : " + M.getCode());
    System.out.println("Nom : " + M.getNom());
    System.out.println("Coefficient : " + M.getCoefficient());
}
```

- `public static void afficherMatiere(Matiere M) {` : La signature exacte de l'énoncé.
- `System.out.println("Code : " + M.getCode());` : Un texte entre guillemets, puis + pour coller la valeur lue par getCode().
- `System.out.println("Coefficient : " + M.getCoefficient());` : getCoefficient() renvoie un int : + le colle au texte sans problème.

**À retenir :** Hors de la classe, on lit un attribut privé avec son `get` : `M.getNom()`, jamais `M.nom`.

### Question 5

Écrire le corps de la méthode `public static void afficherEleves( Classe C)` qui permet d'afficher les élèves de la Classe `C`.

**Réponse :** La méthode parcourt la liste des élèves de C avec une boucle for-each (for (Eleve e : C.getEleves())) et affiche les informations de chaque élève avec ses get.

> **Énoncé ambigu :** « Afficher les élèves » ne dit pas quelles informations montrer. Interprétation retenue : une ligne par élève, avec son prénom, son nom, son sexe et sa date de naissance. L'énoncé ne l'impose pas : afficher seulement le nom et le prénom répond aussi à la question. Une boucle `for` avec un indice est une autre écriture correcte : `get(i)` rend l'élève numéro `i` de la liste.

Les élèves de la classe sont dans une liste : il faut une boucle. La plus simple est le **for-each** : `for (Eleve e : C.getEleves())` se lit « pour chaque élève `e` de la liste ». À chaque tour, `e` est l'élève suivant.

```java
public static void afficherEleves(Classe C) {
    System.out.println("Classe " + C.getNom() + ", effectif : " + C.getEffectif());
    for (Eleve e : C.getEleves()) {
        System.out.println(e.getPrenom() + " " + e.getNom() + ", " + e.getSexe() + ", " + e.getDateNaissance());
    }
}
```

- `public static void afficherEleves(Classe C) {` : La signature exacte de l'énoncé.
- `System.out.println("Classe " + C.getNom() + ", effectif : " + C.getEffectif());` : Un titre : le nom et l'effectif de la classe.
- `for (Eleve e : C.getEleves()) {` : Pour chaque élève e de la liste des élèves de C…
- `System.out.println(e.getPrenom() + " " + e.getNom() + ", " + e.getSexe() + ", " + e.getDateNaissance());` : …on affiche une ligne avec ses quatre informations.

**À retenir :** Une liste se parcourt avec `for (Type element : liste)` : pas d'indice, pas de risque de dépasser la fin.

**Le programme complet de l'exercice III, à copier pour l'essayer**

Le programme complet, ce sont les quatre classes de la question 1, puis la classe `Main` ci-dessous : son lecteur `sc`, les quatre méthodes, et `main`. `main` crée une matière et une classe, fait saisir deux élèves et leur note, les inscrit dans la classe, puis affiche tout. `size()` donne le nombre d'éléments d'une liste : on s'en sert pour l'effectif. Sur OneCompiler, colle la saisie dans l'onglet STDIN avant de lancer, une valeur par ligne : `FALL ⏎ Awa ⏎ 12/03/2007 ⏎ Féminin ⏎ 25 ⏎ 15 ⏎ SARR ⏎ Ibrahima ⏎ 05/11/2006 ⏎ Masculin ⏎ 12 ⏎`.

*La classe Main du programme complet. Le bouton « Copier pour essayer » copie tout : les import, les quatre classes de la question 1, puis Main.*

```java
public class Main {
    static Scanner sc = new Scanner(System.in);

    public static void initialiseEleve(Eleve E) {
        System.out.print("Nom : ");
        E.setNom(sc.nextLine());
        System.out.print("Prénom : ");
        E.setPrenom(sc.nextLine());
        System.out.print("Date de naissance : ");
        E.setDateNaissance(sc.nextLine());
        System.out.print("Sexe (Masculin ou Féminin) : ");
        E.setSexe(sc.nextLine());
    }

    public static void initialiserNote(Eleve E, Matiere M) {
        double valeur;
        do {
            System.out.print("Note en " + M.getNom() + " (0 à 20) : ");
            valeur = sc.nextDouble();
        } while (valeur < 0 || valeur > 20);
        sc.nextLine();
        Note n = new Note();
        n.setEleve(E);
        n.setMatiere(M);
        n.setValeur(valeur);
        E.getNotes().add(n);
    }

    public static void afficherMatiere(Matiere M) {
        System.out.println("Code : " + M.getCode());
        System.out.println("Nom : " + M.getNom());
        System.out.println("Coefficient : " + M.getCoefficient());
    }

    public static void afficherEleves(Classe C) {
        System.out.println("Classe " + C.getNom() + ", effectif : " + C.getEffectif());
        for (Eleve e : C.getEleves()) {
            System.out.println(e.getPrenom() + " " + e.getNom() + ", " + e.getSexe() + ", " + e.getDateNaissance());
        }
    }

    public static void main(String[] args) {
        Matiere maths = new Matiere();
        maths.setCode("MATH");
        maths.setNom("Mathématiques");
        maths.setCoefficient(5);

        Classe terminale = new Classe();
        terminale.setNom("Terminale S2");

        Eleve e1 = new Eleve();
        initialiseEleve(e1);
        initialiserNote(e1, maths);
        e1.setClasse(terminale);
        terminale.getEleves().add(e1);

        Eleve e2 = new Eleve();
        initialiseEleve(e2);
        initialiserNote(e2, maths);
        e2.setClasse(terminale);
        terminale.getEleves().add(e2);

        terminale.setEffectif(terminale.getEleves().size());

        System.out.println();
        afficherMatiere(maths);
        afficherEleves(terminale);
        for (Eleve e : terminale.getEleves()) {
            for (Note n : e.getNotes()) {
                System.out.println(e.getPrenom() + " : " + n.getValeur() + " en " + n.getMatiere().getNom());
            }
        }
    }
}
```

Ce que l'utilisateur tape au clavier :

```text
FALL
Awa
12/03/2007
Féminin
25
15
SARR
Ibrahima
05/11/2006
Masculin
12
```

Ce qui s'affiche :

```text
Nom : Prénom : Date de naissance : Sexe (Masculin ou Féminin) : Note en Mathématiques (0 à 20) : Note en Mathématiques (0 à 20) : Nom : Prénom : Date de naissance : Sexe (Masculin ou Féminin) : Note en Mathématiques (0 à 20) : 
Code : MATH
Nom : Mathématiques
Coefficient : 5
Classe Terminale S2, effectif : 2
Awa FALL, Féminin, 12/03/2007
Ibrahima SARR, Masculin, 05/11/2006
Awa : 15.0 en Mathématiques
Ibrahima : 12.0 en Mathématiques
```

> **Attention, piège :** Dans la sortie, « Note en Mathématiques » apparaît deux fois pour Awa : la première saisie, 25, est refusée, et la méthode redemande. Les invites sont collées sur une ligne, car ce que tu tapes au clavier ne fait pas partie de la sortie du programme.

