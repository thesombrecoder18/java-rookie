# Correction — Devoir surveillé de POO / Java (2021-2022)

> Correction rédigée pour Java Rookie. Chaque réponse a été vérifiée en compilant et en exécutant le code (Java 21).
> Fichier généré par `tools/khint.mjs` à partir de `khint/ds-2021-2022.js` : ne pas le modifier à la main.

## Exercice I : Quizz (15 points)

*Méthode :* Pour chaque programme, pose-toi deux questions, dans cet ordre : est-ce que `javac` l'accepte ? Si oui, que valent les variables, ligne après ligne ? Le sujet retire 0,5 point par mauvaise réponse : lis chaque `;` avant de cocher.

### Question 1

Que fait le programme suivant ?

```java
int S=0 ;
for (int i=1 ; i<=5 ; i++) ;
S=S+i ;
System.out.println(S) ;
```

**Réponse :** Le programme signale une erreur à la compilation (2e proposition) : la variable i n'existe plus après la boucle.

> **Énoncé ambigu :** Le sujet parle d'« erreur de syntaxe ». Pour `javac`, c'est plutôt une variable introuvable. Mais c'est bien une erreur signalée à la compilation, et c'est la seule proposition qui dit que le programme est refusé : coche-la.

Regarde le `;` à la fin de la ligne du `for` : il termine la boucle tout de suite. La ligne `S=S+i ;` est donc **après** la boucle. Or `i` est déclarée dans le `for` : sa **portée** (les lignes où elle existe) s'arrête à la fin de la boucle.

Code refusé par Java :

```java
int S=0 ;
for (int i=1 ; i<=5 ; i++) ;
S=S+i ;
System.out.println(S) ;
```

Ce que répond Java :

```text
error: cannot find symbol
  symbol:   variable i
```

**Pourquoi ?** Traduction : « symbole introuvable, symbole : variable i ». `javac` ne connaît plus de variable `i` sur la ligne `S=S+i ;`. Le programme n'est pas traduit : rien ne s'affiche.

Version correcte :

```java
int S=0 ;
for (int i=1 ; i<=5 ; i++)
    S=S+i ;
System.out.println(S) ;
```

**À retenir :** Une variable déclarée dans le `for` meurt à la fin du `for`. Et un `;` juste après la parenthèse met fin à la boucle.

### Question 2

Que fait le programme suivant ?

```java
int S=0 ;
int i ;
for (i=1 ; i<=5 ; i++) ;
S=S+i ;
System.out.println(S) ;
```

**Réponse :** Le programme affiche 6 au sortir de la boucle (3e proposition).

Une seule différence avec la question 1 : `i` est déclarée **avant** la boucle. Elle existe encore après : le programme compile. Le `;` est toujours là : la boucle tourne à vide, jusqu'à ce que `i` vaille 6. L'addition n'est faite qu'une fois, après la boucle.

Exécution pas à pas :

```java
int S=0 ;
int i ;
for (i=1 ; i<=5 ; i++) ;
S=S+i ;
System.out.println(S) ;
```

1. S vaut 0.
2. La boîte i est créée, encore vide. Elle existera jusqu'à la fin du programme.
3. La boucle commence : i vaut 1. Elle ne fait rien d'autre que compter.
4. i passe à 2, 3, 4, 5. S ne bouge pas : la boucle est vide.
5. i passe à 6. La condition « i inférieur ou égal à 5 » est fausse : la boucle s'arrête.
6. Une seule addition : S = 0 + 6.
7. Le programme affiche 6.

**À retenir :** Après `for (i=1 ; i<=5 ; i++)`, `i` ne vaut pas 5 mais 6 : la première valeur qui rend la condition fausse.

### Question 3

Que fait le programme suivant ?

```java
int S = 0 ;
int i = 1;
while (i<=5) ;
{
S=S+i ;
i++ ;
}
System.out.println (S) ;
```

**Réponse :** Le programme fait une boucle infinie (3e proposition) : il compile, mais n'affiche jamais rien.

Le `;` après `while (i<=5)` est le **corps** de la boucle, ce qu'elle répète : ici, rien. Le bloc entre accolades vient après. Dans cette boucle vide, `i` reste à 1 : la condition `1<=5` est vraie pour toujours, et le programme n'arrive jamais au `println`.

> **Explique-moi simplement :** C'est comme la consigne « tant que la porte est fermée, ne fais rien ». Si tu ne fais rien, personne n'ouvre la porte : tu attends pour toujours.

*Sans le ; la boucle fait son travail*

```java
int S = 0 ;
int i = 1;
while (i<=5)
{
S=S+i ;
i++ ;
}
System.out.println (S) ;
```

Ce qui s'affiche :

```text
15
```

**À retenir :** Jamais de `;` juste après la parenthèse d'un `while` ou d'un `for`. `javac` ne dit rien : c'est à toi de le voir.

### Question 4

Les instructions suivantes sont correctes. Vous répondez par VRAI ou FAUX.

```java
int X= 2;
short Y=X;
```

**Réponse :** FAUX : la deuxième ligne ne compile pas. Il faut un cast : short Y = (short) X;

Un `int` occupe 32 bits, un `short` seulement 16. Ranger un `int` dans un `short`, c'est verser une grande boîte dans une petite : Java refuse, car une partie pourrait se perdre.

Code refusé par Java :

```java
int X= 2;
short Y=X;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from int to short
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de int vers short avec perte possible ». Java ne regarde pas la valeur 2 : il regarde le type de `X`, qui est `int`. Pour forcer, on écrit un **cast** (ou transtypage) : le type voulu entre parenthèses, `(short) X`.

Version correcte :

```java
int X= 2;
short Y=(short) X;
```

> **Attention, piège :** Ne confonds pas avec `short Y = 2;`, qui compile. Là, 2 est un nombre écrit directement dans le code : Java voit bien qu'il tient dans un `short`. Avec une variable `int` ordinaire (sans le mot `final`, qui en ferait une constante), il ne regarde plus la valeur.

**À retenir :** Du grand type vers le petit (`int` vers `short`), le cast est obligatoire dès que la valeur vient d'une variable, même si elle est toute petite.

### Question 5

Lequel de ces programmes calcule puis affiche le factoriel du nombre 4 ? Voici le cœur du premier. Le deuxième est identique, sauf la condition de la boucle : `i<4`.

```java
int fact =1;
int i;
for (i= 1; i<=4; i++)
fact = fact * i;
System.out.println(
"Le Factoriel de 4 est : "+ fact);
```

**Réponse :** Le premier programme, celui dont la boucle est `for (i= 1; i<=4; i++)` : il affiche 24.

> **Énoncé ambigu :** Le sujet ne numérote pas les deux programmes : sur ta copie, coche la case de celui qui contient `i<=4`.

La **factorielle** de 4 (le sujet écrit « le factoriel ») est le produit 1 × 2 × 3 × 4 = 24. Il faut donc que `i` aille jusqu'à 4 **compris**.

**Premier programme : 4 compris**

Condition `i<=4` : `i` vaut 1, 2, 3, 4.
`fact` vaut 1, 2, 6, puis **24**.

**Deuxième programme : 4 exclu**

Condition `i<4` : `i` vaut 1, 2, 3.
`fact` vaut 1, 2, puis **6**.

Un seul caractère change, `=`, et la boucle fait un tour de moins. Les deux programmes compilent : le deuxième affiche « Le Factoriel de 4 est : 6 ». La phrase rassure, mais le nombre est faux.

*Le premier programme (la classe s'appelle ici Main pour que tu puisses l'essayer)*

```java
public class Main {
public static void main (String [] args)
{
int fact =1;
int i;
for (i= 1; i<=4; i++)
fact = fact * i;
System.out.println("Le Factoriel de 4 est : "+ fact);
}
}
```

Ce qui s'affiche :

```text
Le Factoriel de 4 est : 24
```

**À retenir :** `<=` inclut la borne, `<` l'exclut. Compte toujours le dernier tour de boucle.

### Question 6

Lequel de ces programmes affiche horizontalement le tableau T ? Le premier utilise `System.out.print` avec `"\t"`, le deuxième `System.out.println`.

**Réponse :** Le premier programme, celui qui utilise `System.out.print` : toutes les valeurs sont sur la même ligne.

> **Énoncé ambigu :** Le deuxième programme parle de `T1` et non de `T` : c'est sans doute une coquille du sujet. Cela ne change rien à la réponse : avec `println`, il affiche de toute façon une valeur par ligne.

Un **tableau** est une rangée de cases numérotées à partir de 0 : `T[i]` est la case numéro `i`, `T.length` le nombre de cases. Les deux boucles visitent chaque case : tout se joue sur un mot. `print` affiche et **reste sur la ligne** ; `println` affiche puis **va à la ligne**. `"\t"` est une tabulation : un grand espace.

```text
 T = {12, 15, 9}

 print + "\t"        println
 ─────────────       ───────
 12    15    9       12
                     15
                     9
 horizontal          vertical
```

*Le même tableau, affiché par les deux programmes.*

*Le premier programme, avec un tableau d'exemple*

```java
int[] T = {12, 15, 9};
for (int i=0; i<T.length; i++)
System.out.print (T[i]+ "\t");
```

Ce qui s'affiche :

```text
12	15	9
```

**À retenir :** `print` = même ligne (horizontal). `println` = une valeur par ligne (vertical).

### Question 7

Lequel de ces programmes affiche verticalement la matrice m ? Le premier parcourt d'abord `i` puis `j` ; le deuxième calcule `jmax`, puis parcourt d'abord `j` puis `i`.

**Réponse :** Le deuxième programme (celui avec jmax) : chaque vecteur de m est affiché en colonne, de haut en bas.

> **Énoncé ambigu :** « Afficher verticalement » n'est pas un terme de Java : le premier programme affiche lui aussi la matrice sur plusieurs lignes. Interprétation retenue : comme à la question 6, « verticalement » veut dire que les valeurs d'un même vecteur sont l'une sous l'autre. C'est ce que fait le deuxième programme. La fonction `max` n'est pas donnée par le sujet : pour la preuve, on l'a écrite d'après le commentaire (la taille du plus grand vecteur).

Une **matrice** est un tableau de tableaux. `m[i]` est le vecteur (le petit tableau) numéro `i`, `m.length` le nombre de vecteurs, et `m[i][j]` la case `j` du vecteur `i`. Les vecteurs peuvent avoir des tailles différentes.

```text
 m = { {1,2,3}, {4,5}, {6,7,8,9} }

 Programme 1         Programme 2
 ───────────         ───────────
 1   2   3           1   4   6
 4   5               2   5   7
 6   7   8   9       3       8
                             9
```

*Les deux programmes du sujet, exécutés sur la même matrice. À gauche, chaque vecteur est couché sur une ligne. À droite, chaque vecteur est debout dans une colonne.*

**Programme 1 : dehors, la boucle sur i**

Pour chaque vecteur, il écrit toutes ses cases sur la même ligne (`print`), puis va à la ligne.
**Un vecteur par ligne.**

**Programme 2 : dehors, la boucle sur j**

La ligne numéro `j` de l'écran reçoit la case `j` de **chaque** vecteur.
**Un vecteur par colonne** : il se lit de haut en bas.

Dans le programme 2, le `if … else` entier compte pour une seule instruction : c'est lui que répète la boucle sur `i`. Le test `j< m[i].length` évite de lire une case qui n'existe pas dans un vecteur trop court : il affiche alors un vide.

**À retenir :** La boucle de dehors décide de ce qu'il y a sur une ligne de l'écran. Dehors `i` : un vecteur par ligne. Dehors `j` : un vecteur par colonne.

**Essayer le deuxième programme**

*Le deuxième programme, complété pour pouvoir l'essayer (la fonction max n'est pas dans le sujet)*

```java
static int max(int[][] m) {
    int plusGrand = 0;
    for (int i = 0; i < m.length; i++)
        if (m[i].length > plusGrand)
            plusGrand = m[i].length;
    return plusGrand;
}

public static void main(String[] args) {
    int[][] m = { {1, 2, 3}, {4, 5}, {6, 7, 8, 9} };
    int jmax= max (m); //jmax est la taille du plus grand vecteur
    for (int j=0; j< jmax; j++)
    {
    for (int i=0; i < m.length; i++)
    if (j< m[i].length )
    System.out.print (m[i][j]+ "\t");
    else
    System.out.print ("\t");
    System.out.println ();
    }
}
```

Ce qui s'affiche :

```text
1	4	6
2	5	7
3		8
		9
```

### Question 8

Un attribut privé est : visible dans toutes les classes ; visible dans toutes les classes du même paquetage ; ou visible uniquement dans sa classe ?

**Réponse :** Visible uniquement dans sa classe (3e proposition).

`private` est le niveau le plus fermé. Seul le code écrit **dans la classe** peut lire ou modifier l'attribut. Les autres classes doivent passer par les méthodes `get` et `set`.

```text
 Mot-clé      Visible par…
 ─────────    ─────────────────────
 public       toutes les classes
 (rien)       le même paquetage
 private      sa classe seulement
```

*Les trois propositions du sujet correspondent à ces trois niveaux. Un paquetage est un groupe de classes rangées ensemble.*

Code refusé par Java :

```java
class Etudiant {
    private String nom = "FALL";
}

public class Main {
    public static void main(String[] args) {
        Etudiant e = new Etudiant();
        System.out.println(e.nom);
    }
}
```

Ce que répond Java :

```text
error: nom has private access in Etudiant
```

**Pourquoi ?** Traduction : « nom est d'accès privé dans Etudiant ». La classe `Main` n'a pas le droit de toucher à `nom`, même pour le lire.

**À retenir :** `private` = dans la classe seulement. C'est la base de l'encapsulation : on cache les attributs, on offre des méthodes.

### Question 9

Dans une classe Java, la fonction get est un accesseur en lecture. Elle permet de lire la valeur d'un attribut d'un objet. VRAI ou FAUX ?

**Réponse :** VRAI.

Un attribut `private` est invisible hors de sa classe. Pour le **lire** depuis l'extérieur, la classe offre une méthode publique dont le nom commence par `get` : c'est l'**accesseur en lecture**. Elle renvoie la valeur avec `return`.

```java
class Etudiant {
    private String nom = "FALL";

    public String getNom() {
        return nom;
    }
}

public class Main {
    public static void main(String[] args) {
        Etudiant e = new Etudiant();
        System.out.println(e.getNom());
    }
}
```

Ce qui s'affiche :

```text
FALL
```

> **Attention, piège :** `get` n'est pas un mot-clé de Java : c'est une habitude de nommage. On écrit `getNom()` pour l'attribut `nom`, `getAge()` pour `age`. Son jumeau `set` est l'accesseur en écriture : il modifie l'attribut.

**À retenir :** `get` lit, `set` modifie.

### Question 10

Une classe Java abstraite peut avoir un constructeur dans sa définition. Vrai ou Faux ?

**Réponse :** VRAI : une classe abstraite peut avoir un constructeur. Il est appelé par ses classes filles avec super(…).

Une **classe abstraite** (mot-clé `abstract`) est un modèle : on ne peut pas créer d'objet avec `new` directement à partir d'elle. Elle sert de base à des classes filles. Mais elle a des attributs, et il faut bien les remplir : elle a donc un constructeur, comme toute classe. C'est la classe fille qui l'appelle, avec `super(…)`, en première ligne de son propre constructeur.

```java
abstract class Personne {
    private String nom;

    public Personne(String nom) {
        this.nom = nom;
    }

    public String getNom() { return nom; }
}

class Etudiant extends Personne {
    public Etudiant(String nom) {
        super(nom);
    }
}

public class Main {
    public static void main(String[] args) {
        Etudiant e = new Etudiant("Awa FALL");
        System.out.println(e.getNom());
    }
}
```

Ce qui s'affiche :

```text
Awa FALL
```

**À retenir :** Classe abstraite : pas de `new`, mais un constructeur est permis. Il sert aux classes filles.

**La preuve que new reste interdit**

Code refusé par Java :

```java
abstract class Personne {
    private String nom;

    public Personne(String nom) {
        this.nom = nom;
    }
}

public class Main {
    public static void main(String[] args) {
        Personne p = new Personne("Awa FALL");
    }
}
```

Ce que répond Java :

```text
error: Personne is abstract; cannot be instantiated
```

**Pourquoi ?** Traduction : « Personne est abstraite : elle ne peut pas être instanciée ». Instancier, c'est créer un objet avec `new`. Le constructeur existe, mais `new Personne(…)` reste interdit.

## Exercice II Classe (5 points)

*Méthode :* Souligne les mots de l'énoncé : chaque mot est une chose à écrire (un attribut, un accesseur, un constructeur). Écris la classe d'abord, puis les deux fonctions, qui se servent de ses accesseurs. Le programme complet des trois questions est à la fin de la question 3.

### Question 1

Écrire en Java une classe `Etudiant` ayant les caractéristiques suivantes : le numéro INE, le nom, le prénom, le sexe (M, F), les accesseurs, un constructeur avec et sans paramètre.

**Réponse :** Une classe Etudiant avec 4 attributs privés (ine, nom, prenom, sexe), un constructeur sans paramètre, un constructeur à 4 paramètres, et un get et un set par attribut.

Le correcteur cherche les mots de l'énoncé : **quatre attributs**, **les accesseurs** (un `get` pour lire et un `set` pour modifier chaque attribut), **un constructeur sans paramètre** et **un constructeur avec paramètres**. Les attributs sont `private` : c'est pour cela qu'il faut des accesseurs.

*La classe demandée : attributs, constructeurs, accesseurs*

```java
class Etudiant {
    private String ine;
    private String nom;
    private String prenom;
    private char sexe;

    public Etudiant() {
    }

    public Etudiant(String ine, String nom, String prenom, char sexe) {
        this.ine = ine;
        this.nom = nom;
        this.prenom = prenom;
        this.sexe = sexe;
    }

    public String getIne() { return ine; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public char getSexe() { return sexe; }

    public void setIne(String ine) { this.ine = ine; }
    public void setNom(String nom) { this.nom = nom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public void setSexe(char sexe) { this.sexe = sexe; }
}
```

Les types suivent l'énoncé. L'INE mêle lettres et chiffres : `String`. Le sexe est un `char`, car l'énoncé donne deux lettres : (M, F). Dans le DS 2022-2023, il écrit (Masculin, Féminin) : là, c'est un `String`. Dans le second constructeur, `this.nom = nom;` range le paramètre dans l'attribut de l'objet.

> **Attention, piège :** N'oublie pas le constructeur sans paramètre. Dès que tu écris un constructeur avec paramètres, Java n'offre plus de constructeur vide : sans lui, `new Etudiant()` ne compile plus, et la question 2 en a besoin.

**D'autres écritures correctes**

Le sexe peut aussi être un `String` (`"M"`, `"F"`). Les noms d'attributs sont libres (`numeroINE`, `numIne`…). Tu peux écrire chaque accesseur sur trois lignes ou sur une seule : c'est le même code.

Pour n'accepter que M ou F, le `set` peut vérifier la valeur. Ce n'est pas demandé, mais c'est le rôle d'un accesseur en écriture.

```java
public void setSexe(char sexe) {
    if (sexe == 'M' || sexe == 'F') {
        this.sexe = sexe;
    }
}
```

### Question 2

Écrire une fonction `public static void initialiserEtudiant (Etudiant E)` qui permet d'initialiser les attributs d'un étudiant `E` passé en paramètre.

**Réponse :** La fonction lit les quatre valeurs au clavier avec un Scanner et les range dans E avec ses accesseurs set (E.setNom(…), etc.).

> **Énoncé ambigu :** « Initialiser » ne dit pas d'où viennent les valeurs. Interprétation retenue : elles sont lues au clavier. La fonction ne reçoit que `E`, sans aucune valeur en paramètre, et donner des valeurs fixes est déjà le rôle du constructeur avec paramètres de la question 1.

**Initialiser**, c'est donner une première valeur. L'étudiant `E` existe déjà, mais il est vide. La fonction demande chaque valeur avec un `Scanner` (le lecteur de clavier, appelé `sc`), puis la range avec le `set` correspondant : les attributs sont privés, on ne peut pas écrire `E.nom = …`. Recopie la signature de l'énoncé telle quelle.

```java
public static void initialiserEtudiant(Etudiant E) {
    System.out.print("Numéro INE : ");
    E.setIne(sc.nextLine());
    System.out.print("Nom : ");
    E.setNom(sc.nextLine());
    System.out.print("Prénom : ");
    E.setPrenom(sc.nextLine());
    System.out.print("Sexe (M ou F) : ");
    E.setSexe(sc.nextLine().charAt(0));
}
```

La même recette de lecture partout : `sc.nextLine()` lit toute la ligne tapée (un prénom peut avoir deux mots : Mame Diarra). Pour un seul caractère, `sc.nextLine().charAt(0)` : le premier caractère de la ligne (il faut taper au moins une lettre).

> **Attention, piège :** Ici, `sc` est un `Scanner` déclaré une seule fois dans la classe, hors des fonctions, qui le partagent toutes : `static Scanner sc = new Scanner(System.in);`. C'est l'écriture la plus sûre. Si tu le crées dans la fonction, ne le ferme surtout pas : `close()` ferme aussi le clavier, et le deuxième appel de la fonction ne pourrait plus rien lire. Même sans `close()`, un lecteur par fonction échoue quand la saisie est fournie d'un coup (comme dans OneCompiler) : le premier lecteur emporte tout.

**À retenir :** La fonction ne renvoie rien (`void`), et pourtant l'étudiant de `main` est rempli : `E` est une **référence**, une télécommande vers le même objet, pas une copie. Ses `set` modifient l'objet d'origine.

### Question 3

Écrire une fonction `public static void affichage (Etudiant E)` permettant d'afficher les attributs d'un étudiant `E` passé en paramètre.

**Réponse :** La fonction affiche chaque attribut avec System.out.println, en le lisant par son accesseur get (E.getNom(), etc.).

Même idée qu'à la question 2, dans l'autre sens. Les attributs sont privés : pour les **lire**, la fonction passe par les `get`. Écrire `E.nom` est l'erreur la plus fréquente : `javac` répond « nom has private access in Etudiant » (« nom est d'accès privé »), comme à la question 8 du quizz.

```java
public static void affichage(Etudiant E) {
    System.out.println("INE : " + E.getIne());
    System.out.println("Nom : " + E.getNom());
    System.out.println("Prénom : " + E.getPrenom());
    System.out.println("Sexe : " + E.getSexe());
}
```

- `public static void affichage(Etudiant E) {` : La signature exacte de l'énoncé.
- `System.out.println("INE : " + E.getIne());` : Un texte entre guillemets, puis + pour coller la valeur lue par getIne().
- `System.out.println("Sexe : " + E.getSexe());` : getSexe() renvoie un char : il s'affiche comme une lettre, M ou F.

**À retenir :** Hors de la classe : `E.getNom()` pour lire, `E.setNom(…)` pour écrire, jamais `E.nom`.

**Le programme complet des trois questions, à copier pour l'essayer**

Le programme complet, c'est la classe `Etudiant` de la question 1, puis la classe `Main` ci-dessous : son lecteur `sc`, les deux fonctions, et `main`. `main` crée un étudiant vide, le fait remplir au clavier, l'affiche, puis affiche un second étudiant créé avec le constructeur à paramètres. Sur OneCompiler, colle la saisie dans l'onglet STDIN avant de lancer, une valeur par ligne : `N00456789 ⏎ NDIAYE ⏎ Mame Diarra ⏎ F ⏎`.

*La classe Main du programme complet. Le bouton « Copier pour essayer » copie tout : l'import, la classe Etudiant de la question 1, puis Main.*

```java
public class Main {
    static Scanner sc = new Scanner(System.in);

    public static void initialiserEtudiant(Etudiant E) {
        System.out.print("Numéro INE : ");
        E.setIne(sc.nextLine());
        System.out.print("Nom : ");
        E.setNom(sc.nextLine());
        System.out.print("Prénom : ");
        E.setPrenom(sc.nextLine());
        System.out.print("Sexe (M ou F) : ");
        E.setSexe(sc.nextLine().charAt(0));
    }

    public static void affichage(Etudiant E) {
        System.out.println("INE : " + E.getIne());
        System.out.println("Nom : " + E.getNom());
        System.out.println("Prénom : " + E.getPrenom());
        System.out.println("Sexe : " + E.getSexe());
    }

    public static void main(String[] args) {
        Etudiant e1 = new Etudiant();
        initialiserEtudiant(e1);
        System.out.println();
        affichage(e1);

        Etudiant e2 = new Etudiant("N00812345", "DIOP", "Moussa", 'M');
        affichage(e2);
    }
}
```

Ce que l'utilisateur tape au clavier :

```text
N00456789
NDIAYE
Mame Diarra
F
```

Ce qui s'affiche :

```text
Numéro INE : Nom : Prénom : Sexe (M ou F) : 
INE : N00456789
Nom : NDIAYE
Prénom : Mame Diarra
Sexe : F
INE : N00812345
Nom : DIOP
Prénom : Moussa
Sexe : M
```

Les quatre invites sont collées sur la première ligne : ce que tu tapes au clavier ne fait pas partie de la sortie du programme.

