# Correction — Épreuve blanche de POO / Java (Entraînement)

> Correction rédigée pour Java Rookie. Chaque réponse a été vérifiée en compilant et en exécutant le code (Java 21).
> Fichier généré par `tools/khint.mjs` à partir de `khint/ds-blanc-1.js` : ne pas le modifier à la main.

## Exercice I : Lire un programme (4 points)

*Méthode :* Pour chaque programme, pose-toi deux questions, dans cet ordre : est-ce que `javac` l'accepte ? Si oui, que valent les variables, ligne après ligne ? Écris les valeurs au brouillon : ne calcule pas de tête.

### Question 1

Que fait le programme suivant ?

```java
int total = 0;
for (int i = 1; i <= 3; i++) ;
{
    total = total + 10;
}
System.out.println(total);
```

**Réponse :** Le programme affiche 10 (2e proposition) : le ; termine la boucle, le bloc entre accolades n'est exécuté qu'une fois.

Regarde le `;` à la fin de la ligne du `for`. Il est le **corps** de la boucle, c'est-à-dire ce qu'elle répète : ici, rien. La boucle tourne trois fois à vide.

Le bloc entre accolades vient **après** la boucle. Des accolades seules sont permises en Java : c'est un simple bloc, exécuté une fois. Donc `total = 0 + 10`.

*Sans le ; le bloc redevient le corps de la boucle*

```java
int total = 0;
for (int i = 1; i <= 3; i++)
{
    total = total + 10;
}
System.out.println(total);
```

Ce qui s'affiche :

```text
30
```

> **Attention, piège :** Pourquoi pas d'erreur de compilation ? Parce que `i` n'est jamais utilisée après la boucle. Si le bloc contenait `total = total + i;`, `javac` refuserait le programme : `i` n'existe que dans le `for`.

**À retenir :** Un `;` juste après la parenthèse d'un `for` vide la boucle. Ce qui suit n'est fait qu'une fois.

### Question 2

Que fait le programme suivant ?

```java
int n = 3;
if (n > 0) {
    String signe = "positif";
}
System.out.println(signe);
```

**Réponse :** Le compilateur signale une erreur (3e proposition) : la variable signe n'existe qu'entre les accolades du if.

La **portée** d'une variable est l'ensemble des lignes où elle existe. Elle va de sa déclaration jusqu'à l'accolade fermante du bloc où elle est déclarée. `signe` naît dans le bloc du `if` et disparaît à son `}`.

Code refusé par Java :

```java
int n = 3;
if (n > 0) {
    String signe = "positif";
}
System.out.println(signe);
```

Ce que répond Java :

```text
error: cannot find symbol
  symbol:   variable signe
```

**Pourquoi ?** Traduction : « symbole introuvable, symbole : variable signe ». Sur la ligne du `println`, `javac` ne connaît aucune variable `signe`. Le programme n'est pas traduit : rien ne s'affiche.

Version correcte :

```java
int n = 3;
String signe = "nul ou négatif";
if (n > 0) {
    signe = "positif";
}
System.out.println(signe);
```

> **Attention, piège :** Peu importe que la condition soit vraie. `javac` n'exécute rien : il lit seulement où chaque variable est déclarée.

**À retenir :** Une variable dont tu as besoin après un bloc se déclare **avant** ce bloc.

### Question 3

Que fait le programme suivant ?

```java
int i = 9;
while (i != 0) {
    i = i - 2;
}
System.out.println(i);
```

**Réponse :** Le programme fait une boucle infinie (3e proposition) : i saute de 1 à -1 sans jamais valoir 0.

La boucle s'arrête seulement quand `i != 0` devient faux, donc quand `i` vaut **exactement** 0. Suis les valeurs de `i` : il perd 2 à chaque tour.

```text
  9 → 7 → 5 → 3 → 1 → -1 → -3 → -5 → …
                    ╲___╱
               0 est sauté
```

*i part d'un nombre impair et descend de 2 en 2 : il reste impair, il ne vaut jamais 0.*

*Avec i > 0, la boucle s'arrête dès que i devient négatif*

```java
int i = 9;
while (i > 0) {
    i = i - 2;
}
System.out.println(i);
```

Ce qui s'affiche :

```text
-1
```

**À retenir :** Méfie-toi d'une condition avec `!=` quand le compteur avance de plus de 1 : il peut sauter la valeur attendue. Préfère `>` ou `<`.

### Question 4

Que fait le programme suivant ?

```java
int[] t = {4, 8, 15};
int s = 0;
for (int i = 0; i <= t.length; i++)
    s = s + t[i];
System.out.println(s);
```

**Réponse :** Le programme compile, puis s'arrête pendant l'exécution sur une erreur (3e proposition) : avec <=, i atteint 3 et la case t[3] n'existe pas.

Le tableau a 3 cases, numérotées **0, 1 et 2**. `t.length` vaut 3. Avec `i <= t.length`, `i` prend les valeurs 0, 1, 2… et 3. Il n'y a pas de case numéro 3.

Code refusé par Java :

```java
int[] t = {4, 8, 15};
int s = 0;
for (int i = 0; i <= t.length; i++)
    s = s + t[i];
System.out.println(s);
```

Ce que répond Java :

```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
```

**Pourquoi ?** Traduction : « indice 3 hors limites pour une longueur de 3 ». Le programme compile : `javac` ne voit rien. C'est pendant l'exécution que Java s'arrête, avant le `println` : la somme n'est jamais affichée.

Version correcte :

```java
int[] t = {4, 8, 15};
int s = 0;
for (int i = 0; i < t.length; i++)
    s = s + t[i];
System.out.println(s);
```

**À retenir :** Pour parcourir un tableau : `i < t.length`, jamais `<=`. La dernière case porte le numéro `t.length - 1`.

### Question 5

Que fait le programme suivant ?

```java
int n = 5;
do {
    System.out.print(n + " ");
    n--;
} while (n > 5);
```

**Réponse :** Le programme affiche 5 une seule fois, puis s'arrête (2e proposition) : un do…while exécute toujours son bloc au moins une fois.

Dans un `do…while`, la condition est écrite **à la fin**, et elle est testée à la fin. Le bloc est donc exécuté une première fois sans aucun test : il affiche 5, puis `n` passe à 4.

Vient alors le test : `4 > 5` est faux. La boucle s'arrête après un seul tour.

*La même condition avec un while : le bloc n'est jamais exécuté*

```java
int n = 5;
while (n > 5) {
    System.out.print(n + " ");
    n--;
}
System.out.println("fin");
```

Ce qui s'affiche :

```text
fin
```

**À retenir :** `while` teste avant : zéro tour possible. `do…while` teste après : toujours au moins un tour.

### Question 6

Qu'affiche le programme suivant ?

```java
int jour = 2;
switch (jour) {
    case 1: System.out.print("lundi ");
    case 2: System.out.print("mardi ");
    case 3: System.out.print("mercredi ");
    default: System.out.print("autre ");
}
```

**Réponse :** Le programme affiche « mardi mercredi autre » (2e proposition) : sans break, l'exécution continue dans les cas suivants.

Un `switch` saute au `case` qui correspond à la valeur : ici `case 2`. Le `case 1` est donc ignoré.

Ensuite, Java continue **vers le bas**, ligne après ligne, jusqu'à rencontrer un `break` ou la fin du `switch`. Ici, aucun `break` : il exécute aussi le `case 3` et le `default`.

*Avec un break à la fin de chaque cas*

```java
int jour = 2;
switch (jour) {
    case 1: System.out.print("lundi "); break;
    case 2: System.out.print("mardi "); break;
    case 3: System.out.print("mercredi "); break;
    default: System.out.print("autre ");
}
```

Ce qui s'affiche :

```text
mardi
```

**À retenir :** Un `case` est une porte d'entrée, pas une pièce fermée. C'est `break;` qui fait sortir du `switch`.

### Question 7

Qu'affiche le programme suivant ?

```java
int i = 5;
int a = i++;
int b = ++i;
System.out.println(a + " " + b + " " + i);
```

**Réponse :** Le programme affiche « 5 7 7 » (1re proposition) : a reçoit la valeur d'avant le ++, b la valeur d'après.

`i++` et `++i` ajoutent tous les deux 1 à `i`. La différence est la valeur qu'ils **donnent** au reste de la ligne : `i++` donne l'ancienne valeur, `++i` donne la nouvelle.

Exécution pas à pas :

```java
int i = 5;
int a = i++;
int b = ++i;
System.out.println(a + " " + b + " " + i);
```

1. i vaut 5.
2. i++ : a reçoit l'ancienne valeur, 5. Puis i passe à 6.
3. ++i : i passe d'abord à 7. Puis b reçoit la nouvelle valeur, 7.
4. Le programme affiche 5 7 7.

**À retenir :** Le `++` placé **après** : on utilise la valeur, puis on augmente. Placé **avant** : on augmente, puis on utilise.

### Question 8

Que fait le programme suivant ? La classe `Produit` a un seul constructeur, à deux paramètres ; `main` écrit `new Produit()`.

```java
class Produit {
    private String nom;
    private int prix;

    public Produit(String nom, int prix) {
        this.nom = nom;
        this.prix = prix;
    }

    public String getNom() { return nom; }
}

public class Main {
    public static void main(String[] args) {
        Produit p = new Produit();
        System.out.println(p.getNom());
    }
}
```

**Réponse :** Le compilateur signale une erreur (3e proposition) : Produit n'a pas de constructeur sans paramètre.

Tant que tu n'écris **aucun** constructeur, Java en fournit un, sans paramètre. Dès que tu en écris un, ce cadeau disparaît. Ici, `Produit` a un constructeur à deux paramètres, et rien d'autre.

Code refusé par Java :

```java
class Produit {
    private String nom;
    private int prix;

    public Produit(String nom, int prix) {
        this.nom = nom;
        this.prix = prix;
    }

    public String getNom() { return nom; }
}

public class Main {
    public static void main(String[] args) {
        Produit p = new Produit();
        System.out.println(p.getNom());
    }
}
```

Ce que répond Java :

```text
error: constructor Produit in class Produit cannot be applied to given types;
```

**Pourquoi ?** Traduction : « le constructeur Produit de la classe Produit ne peut pas être appliqué aux types donnés ». `javac` précise : attendu `String,int`, trouvé aucun argument.

Version correcte :

```java
class Produit {
    private String nom;
    private int prix;

    public Produit() {
    }

    public Produit(String nom, int prix) {
        this.nom = nom;
        this.prix = prix;
    }

    public String getNom() { return nom; }
}

public class Main {
    public static void main(String[] args) {
        Produit p = new Produit();
        System.out.println(p.getNom());
    }
}
```

Dans la version corrigée, on a ajouté le constructeur sans paramètre. Le programme affiche alors `null` : personne n'a donné de nom au produit, et `null` est la valeur de départ d'un attribut `String`.

**À retenir :** Quand un sujet demande « un constructeur avec et sans paramètre », écris les **deux** : le premier ne remplace pas le second.

## Exercice II : Conversions de types (5 points)

*Méthode :* Regarde les **types** avant les valeurs. Un : dans un calcul, Java transforme d'abord les `byte`, les `short` et les `char` en `int` ; s'il y a un `long`, le résultat est un `long`. Deux : pour ranger un grand type dans un plus petit, le cast est obligatoire, et il peut changer la valeur.

### Question 1

```java
int a = 2000000000; long b = 2000000000; long s = a + b;
```

**Réponse :** Acceptée : s vaut 4000000000. Dans a + b, l'int est transformé en long, et le calcul se fait en long.

`a` est un `int` (32 bits), `b` est un `long` (64 bits). Dans un calcul qui mélange les deux, Java transforme d'abord l'`int` en `long`. Le résultat est un `long`, rangé dans un `long` : aucune perte.

- `a` = 2000000000 (int)
- `b` = 2000000000 (long)
- `a + b` = 4000000000 (long)

*Un int plus un long donne un long.*

```java
int a = 2000000000; long b = 2000000000; long s = a + b;
System.out.println(s);
```

Ce qui s'affiche :

```text
4000000000
```

> **Attention, piège :** 4 milliards ne tient pas dans un `int`, dont le maximum est 2147483647. Si `b` était aussi un `int`, le calcul se ferait en `int` et déborderait **avant** d'être rangé dans `s` : on obtiendrait −294967296.

**À retenir :** Le type d'un calcul dépend de ce qu'il y a à **droite** du `=`, pas de la boîte qui reçoit le résultat.

### Question 2

```java
short a = 10; byte b = 5; short s = a + b;
```

**Réponse :** Refusée : a + b est de type int (le short et le byte sont transformés en int pour le calcul), on ne peut pas le ranger dans un short sans cast.

Avant un calcul, Java transforme les `short` et les `byte` en `int` : c'est la **promotion numérique**. `a + b` est donc un `int` (32 bits), et un `short` n'a que 16 bits. Du grand vers le petit : refusé.

Code refusé par Java :

```java
short a = 10; byte b = 5; short s = a + b;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from int to short
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de int vers short avec perte possible ». Le message parle de `int` alors qu'aucun `int` n'est écrit : c'est le type de `a + b`.

*Deux façons de réparer : un cast, ou une boîte int*

```java
short a = 10; byte b = 5;
short s = (short) (a + b);
int u = a + b;
System.out.println(s + " " + u);
```

Ce qui s'affiche :

```text
15 15
```

**À retenir :** `short + byte`, `byte + byte`, `short + short` : le résultat est toujours un `int`.

### Question 3

```java
int a = 200; byte s = (byte) a;
```

**Réponse :** Acceptée grâce au cast, mais s vaut -56 (et non 200) : 200 dépasse le maximum d'un byte (127), et 200 − 256 = −56.

Le **cast** (transtypage) `(byte)` rend la ligne correcte : elle compile. Mais un `byte` ne va que de −128 à 127. La valeur 200 n'y tient pas : elle est transformée.

```text
  … 126  127 │ -128  -127  …  -57  -56
             │
   127 ─▶ 128 devient -128
   …
   200 devient 200 − 256 = -56
```

*Un byte est une roue de 256 crans, de −128 à 127. Quand la valeur dépasse 127, retire 256.*

```java
int a = 200; byte s = (byte) a;
System.out.println(s);
```

Ce qui s'affiche :

```text
-56
```

Code refusé par Java :

```java
int a = 200; byte s = a;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from int to byte
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de int vers byte avec perte possible ». Sans le cast, la ligne est refusée.

**À retenir :** Un cast vers un type trop petit compile toujours, mais peut changer la valeur. Vérifie si elle tient dans le type d'arrivée.

### Question 4

```java
char c = 'A'; int n = 2; char d = c + n;
```

**Réponse :** Refusée : c + n est de type int (le char est transformé en int, son code 65), on ne peut pas le ranger dans un char sans cast.

Pour Java, un `char` est un petit nombre : le **code** du caractère (65 pour `'A'`). Dans un calcul, il est transformé en `int`, comme un `byte` ou un `short`. `c + n` est donc un `int`, qui vaut 65 + 2 = 67.

Code refusé par Java :

```java
char c = 'A'; int n = 2; char d = c + n;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from int to char
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de int vers char avec perte possible ». Un `int` est plus grand qu'un `char` : sans cast, c'est refusé.

*Avec un cast, on obtient le caractère ; dans un int, on obtient son code*

```java
char c = 'A'; int n = 2;
char d = (char) (c + n);
int e = c + n;
System.out.println(d + " " + e);
```

Ce qui s'affiche :

```text
C 67
```

**À retenir :** `char + int` donne un `int`. Pour retrouver une lettre, il faut un cast : `(char) (c + n)`.

### Question 5

```java
double x = 7.9; int n = (int) x;
```

**Réponse :** Acceptée grâce au cast : n vaut 7. Le cast vers int coupe la partie après la virgule, il n'arrondit pas.

Un `double` est un nombre à virgule ; un `int` est un entier. Le cast `(int)` garde la **partie entière** et jette le reste. Il ne cherche pas l'entier le plus proche : 7,9 devient 7, pas 8.

```java
double x = 7.9; int n = (int) x;
System.out.println(n);
```

Ce qui s'affiche :

```text
7
```

Code refusé par Java :

```java
double x = 7.9; int n = x;
```

Ce que répond Java :

```text
error: incompatible types: possible lossy conversion from double to int
```

**Pourquoi ?** Traduction : « types incompatibles : conversion de double vers int avec perte possible ». Sans le cast, Java refuse : la partie après la virgule serait perdue sans que tu l'aies demandé.

**À retenir :** `(int)` coupe, il n'arrondit pas. Pour arrondir à l'entier le plus proche, Java a `Math.round`.

## Exercice III : Gestion des exceptions (3 points)

*Méthode :* L'énoncé donne le plan : une classe d'exception, `throw` et `throws` dans la méthode `decision`, `try`/`catch` dans `main`. Garde tout le reste du programme tel quel.

### Question 1

Reprendre le programme (il lit une note entière et affiche « Résultat : Admis » ou « Résultat : Ajourné ») : déclencher une exception quand la note n'est pas comprise entre 0 et 20, et afficher alors « Attention : note invalide ». Définir sa propre classe `NoteInvalideException`, qui hérite de `Exception` ; `throws`/`throw` dans `decision`, `try`/`catch` dans `main`.

**Réponse :** Trois ajouts : une classe NoteInvalideException qui hérite de Exception ; dans decision, « throws NoteInvalideException » et un throw si note < 0 || note > 20 ; dans main, l'appel à decision dans un try, et l'affichage du message dans le catch.

Une **exception** est un objet qui signale un problème pendant l'exécution. Il faut trois ajouts, un par mot de l'énoncé. Le programme complet, à copier et à essayer, est à la question 2.

*Étape 1 : ta propre classe d'exception*

```java
class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
}
```

- `class NoteInvalideException extends Exception {` : extends Exception : ta classe hérite de la classe Exception de Java. C'est ce qui en fait une exception.
- `public NoteInvalideException(String message) {` : Le constructeur reçoit le message d'erreur…
- `super(message);` : …et le confie à la classe mère avec super(…). On le relira avec getMessage().

*Étape 2 : decision lance l'exception*

```java
static String decision(int note) throws NoteInvalideException {
    if (note < 0 || note > 20) {
        throw new NoteInvalideException("Attention : note invalide");
    }
    if (note >= 10) {
        return "Admis";
    }
    return "Ajourné";
}
```

- `static String decision(int note) throws NoteInvalideException {` : throws (avec un s) annonce : « cette méthode peut lancer cette exception ».
- `if (note < 0 || note > 20) {` : Le cas interdit : en dessous de 0 OU au-dessus de 20. Le « ou » s'écrit ||.
- `throw new NoteInvalideException("Attention : note invalide");` : throw (sans s) lance l'exception. La méthode s'arrête ici, tout de suite.
- `if (note >= 10) {` : Sinon, la suite ne change pas.

*Étape 3 : main surveille l'appel (saisie : 25 ⏎)*

```java
public static void main(String[] args) {
    System.out.print("Saisir la note de Fatou : ");
    int note = sc.nextInt();
    sc.nextLine();
    try {
        String resultat = decision(note);
        System.out.println("Résultat : " + resultat);
    } catch (NoteInvalideException e) {
        System.out.println(e.getMessage());
    }
}
```

Ce que l'utilisateur tape au clavier :

```text
25
```

Ce qui s'affiche :

```text
Saisir la note de Fatou : Attention : note invalide
```

- `try {` : try : « essaie ce bloc, il peut lancer une exception ».
- `String resultat = decision(note);` : Si decision lance l'exception, on saute directement au catch…
- `System.out.println("Résultat : " + resultat);` : …et cette ligne n'est pas exécutée : pas de faux résultat affiché.
- `} catch (NoteInvalideException e) {` : catch rattrape l'exception ; e est l'objet lancé par decision.
- `System.out.println(e.getMessage());` : getMessage() rend le message donné au moment du throw.

**À retenir :** `throw` lance (dans la méthode), `throws` annonce (dans la signature), `try`/`catch` rattrape (dans `main`).

### Question 2

On lance ton programme trois fois : avec la saisie 14, puis 25, puis 0. Pour chacune de ces trois exécutions, donner la ligne affichée après le texte « Saisir la note de Fatou : ».

**Réponse :** Avec 14 : « Résultat : Admis ». Avec 25 : « Attention : note invalide ». Avec 0 : « Résultat : Ajourné » (0 est une note valide).

Le programme ne lit qu'une note : on le lance donc trois fois. Pour chaque saisie, pose-toi la question dans l'ordre du programme : la note est-elle hors de 0 à 20 ? Si oui, l'exception part, et le `catch` affiche le message. Sinon, `decision` répond normalement.

**Saisie 14, puis saisie 0**

Aucune exception : les deux notes sont entre 0 et 20.
14 : **Résultat : Admis**
0 : **Résultat : Ajourné**

**Saisie 25**

`25 > 20` : `decision` lance l'exception.
Le `catch` affiche **Attention : note invalide**.

Avec 25, la ligne « Résultat : … » n'apparaît pas : le `throw` a fait sauter la fin du bloc `try`.

*Programme complet de l'exercice (saisie : 25 ⏎)*

```java
import java.util.Scanner;

class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
}

public class Main {
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        System.out.print("Saisir la note de Fatou : ");
        int note = sc.nextInt();
        sc.nextLine();
        try {
            String resultat = decision(note);
            System.out.println("Résultat : " + resultat);
        } catch (NoteInvalideException e) {
            System.out.println(e.getMessage());
        }
    }

    static String decision(int note) throws NoteInvalideException {
        if (note < 0 || note > 20) {
            throw new NoteInvalideException("Attention : note invalide");
        }
        if (note >= 10) {
            return "Admis";
        }
        return "Ajourné";
    }
}
```

Ce que l'utilisateur tape au clavier :

```text
25
```

Ce qui s'affiche :

```text
Saisir la note de Fatou : Attention : note invalide
```

> **Attention, piège :** Les bornes font partie des notes valides : 0 et 20 ne lancent pas l'exception. C'est pour cela que la condition s'écrit `note < 0 || note > 20`, avec `<` et `>`, et non `<=` et `>=`. La première note refusée vers le haut est 21.

**À retenir :** Pour tester un programme, essaie toujours les valeurs du bord : ici 0, 20, puis −1 et 21.

## Exercice IV : Gestion des classes en Java (8 points)

*Méthode :* Lis l'énoncé crayon en main : chaque **nom** (adhérent, activité, inscription) est une classe, chaque « décrit par » annonce des attributs, chaque « plusieurs » annonce une liste. Écris les classes d'abord : les quatre méthodes ne font qu'utiliser leurs accesseurs.

### Question 1

Identifier les trois classes du système et leurs attributs, puis les écrire en Java : attributs privés, accesseurs (get et set) pour chaque attribut, et constructeur sans paramètre dans chaque classe.

**Réponse :** Trois classes : Adherent (numero, nom, prenom, et la liste de ses inscriptions), Activite (code, nom, tarif) et Inscription (un adhérent, une activité, le nombre de mois). Chacune a ses attributs privés, un get et un set par attribut, et un constructeur sans paramètre.

Deux classes se lisent tout de suite : « chaque **adhérent** est décrit par son numéro, son nom et son prénom », « chaque **activité** est décrite par son code, son nom et son tarif par mois ». Ce qui suit « décrit par » donne les attributs.

Où ranger le nombre de mois ? Pas dans `Adherent` : il change d'une activité à l'autre. Pas dans `Activite` : il change d'un adhérent à l'autre. Il dépend des deux à la fois. D'où la troisième classe, `Inscription`, qui relie un adhérent, une activité et un nombre de mois : une **classe de liaison**. Pense à un reçu du club.

```text
 Adherent ───── plusieurs ────▶ Inscription
 numero, nom,                   nbMois (1 à 12)
 prenom       ◀── un seul ───        │
                                  une seule
                                     ▼
                                 Activite
                                 code, nom, tarif
```

*Les trois classes et leurs liens. « Un seul » devient un attribut simple, « plusieurs » devient une liste.*

*Les trois classes (import java.util.ArrayList; en haut du fichier)*

```java
import java.util.ArrayList;

class Adherent {
    private int numero;
    private String nom;
    private String prenom;
    private ArrayList<Inscription> inscriptions;

    public Adherent() {
        inscriptions = new ArrayList<>();
    }

    public int getNumero() { return numero; }
    public void setNumero(int numero) { this.numero = numero; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public ArrayList<Inscription> getInscriptions() { return inscriptions; }
    public void setInscriptions(ArrayList<Inscription> inscriptions) { this.inscriptions = inscriptions; }
}

class Activite {
    private String code;
    private String nom;
    private int tarif;

    public Activite() {
    }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getTarif() { return tarif; }
    public void setTarif(int tarif) { this.tarif = tarif; }
}

class Inscription {
    private Adherent adherent;
    private Activite activite;
    private int nbMois;

    public Inscription() {
    }

    public Adherent getAdherent() { return adherent; }
    public void setAdherent(Adherent adherent) { this.adherent = adherent; }
    public Activite getActivite() { return activite; }
    public void setActivite(Activite activite) { this.activite = activite; }
    public int getNbMois() { return nbMois; }
    public void setNbMois(int nbMois) { this.nbMois = nbMois; }
}
```

> **Attention, piège :** Le piège de l'exercice : le constructeur sans paramètre de `Adherent` ne reste pas vide. Il doit **créer** la liste : `inscriptions = new ArrayList<>();`. Sinon l'attribut vaut `null` : la liste n'existe pas, et à la question 3 le premier `add` arrête le programme avec une `NullPointerException` (« référence nulle »). D'autres noms d'attributs que ceux-ci sont acceptés.

### Question 2

Écrire la méthode `public static void initialiserActivite(Activite act)` qui lit au clavier, dans cet ordre, le code, le nom puis le tarif par mois, et les range dans l'activité `act`.

**Réponse :** La méthode lit le code et le nom avec sc.nextLine(), le tarif avec sc.nextInt() suivi d'un sc.nextLine(), et range chaque valeur dans act avec le set correspondant.

L'activité `act` existe déjà : elle a été créée avant l'appel, avec le constructeur sans paramètre. La méthode la **remplit** : pour chaque attribut, un message, une lecture au clavier, un `set`.

```java
public static void initialiserActivite(Activite act) {
    System.out.print("Code : ");
    act.setCode(sc.nextLine());
    System.out.print("Nom : ");
    act.setNom(sc.nextLine());
    System.out.print("Tarif par mois : ");
    act.setTarif(sc.nextInt());
    sc.nextLine();
}
```

- `public static void initialiserActivite(Activite act) {` : La signature exacte de l'énoncé.
- `System.out.print("Code : ");` : L'invite : le message qui dit quoi taper.
- `act.setCode(sc.nextLine());` : nextLine() lit la ligne tapée ; setCode la range dans act.
- `act.setNom(sc.nextLine());` : nextLine() et non next() : un nom d'activité peut avoir deux mots.
- `act.setTarif(sc.nextInt());` : Le tarif est un entier : nextInt().
- `sc.nextLine();` : On vide la fin de la ligne (la touche Entrée) qui reste après le nombre.

> **Attention, piège :** Après `nextInt()`, la touche Entrée reste en attente : c'est pour cela que le programme de l'exercice III écrit déjà `sc.nextLine();` après son `nextInt()`. Sans cette ligne ici, tout se décale d'un cran à l'activité suivante : son code reçoit une ligne vide, son nom reçoit le code, et `nextInt()` tombe sur un texte. Le programme s'arrête avec une `InputMismatchException` (« la saisie ne correspond pas »).

**À retenir :** La méthode ne renvoie rien, et pourtant l'activité de `main` est remplie : `act` est une référence, une flèche vers le même objet, pas une copie.

### Question 3

Écrire la méthode `public static void inscrire(Adherent ad, Activite act)` qui lit le nombre de mois payés, le redemande tant qu'il n'est pas compris entre 1 et 12, puis crée l'inscription de `ad` à `act` et l'ajoute à la liste des inscriptions de `ad`.

**Réponse :** La méthode lit le nombre de mois dans une boucle do…while (tant que nbMois < 1 || nbMois > 12), crée un objet Inscription relié à ad et à act, puis l'ajoute à la liste avec ad.getInscriptions().add(…).

Trois temps : **lire** le nombre de mois en le contrôlant, **créer** l'`Inscription` qui relie l'adhérent, l'activité et ce nombre, puis la **ranger** dans la liste de l'adhérent. Sans ce dernier geste, l'inscription serait perdue à la fin de la méthode.

```java
public static void inscrire(Adherent ad, Activite act) {
    int nbMois;
    do {
        System.out.print("Nombre de mois en " + act.getNom() + " (1 à 12) : ");
        nbMois = sc.nextInt();
        sc.nextLine();
    } while (nbMois < 1 || nbMois > 12);
    Inscription ins = new Inscription();
    ins.setAdherent(ad);
    ins.setActivite(act);
    ins.setNbMois(nbMois);
    ad.getInscriptions().add(ins);
}
```

- `public static void inscrire(Adherent ad, Activite act) {` : La signature exacte de l'énoncé.
- `int nbMois;` : Déclarée AVANT le do : elle doit encore exister dans la condition du while, et après.
- `do {` : do…while : on demande au moins une fois…
- `nbMois = sc.nextInt();` : Le nombre de mois est un entier.
- `sc.nextLine();` : On vide la fin de la ligne après le nombre.
- `} while (nbMois < 1 || nbMois > 12);` : …et on redemande tant que la valeur est en dessous de 1 OU au-dessus de 12.
- `Inscription ins = new Inscription();` : La nouvelle inscription, créée avec le constructeur sans paramètre.
- `ins.setAdherent(ad);` : Elle est reliée à l'adhérent…
- `ins.setActivite(act);` : …à l'activité…
- `ins.setNbMois(nbMois);` : …et reçoit le nombre de mois, déjà contrôlé.
- `ad.getInscriptions().add(ins);` : add : l'inscription est ajoutée à la liste de l'adhérent.

> **Attention, piège :** La condition du `while` dit quand on **recommence**, pas quand on accepte. « Entre 1 et 12 » s'écrit `nbMois >= 1 && nbMois <= 12` ; son contraire, à mettre ici, est `nbMois < 1 || nbMois > 12`. Avec `&&` à la place de `||`, la condition ne serait jamais vraie : toute valeur serait acceptée.

**À retenir :** Créer un lien entre deux objets, c'est créer l'objet de liaison **et** le ranger dans une liste : un objet que personne ne garde est perdu.

### Question 4

Écrire la méthode `public static void afficherInscriptions(Adherent ad)` qui affiche le prénom et le nom de l'adhérent, puis une ligne par inscription (« Natation : 3 mois »). Les noms sont affichés tels qu'ils ont été saisis.

**Réponse :** La méthode affiche d'abord la ligne de titre avec le prénom et le nom, puis parcourt la liste avec une boucle for-each (for (Inscription ins : ad.getInscriptions())) et affiche le nom de l'activité et le nombre de mois de chaque inscription.

Les inscriptions sont dans une liste : il faut une boucle. La plus simple est le **for-each** : `for (Inscription ins : ad.getInscriptions())` se lit « pour chaque inscription `ins` de la liste ». À chaque tour, `ins` est l'inscription suivante.

```java
public static void afficherInscriptions(Adherent ad) {
    System.out.println("Inscriptions de " + ad.getPrenom() + " " + ad.getNom() + " :");
    for (Inscription ins : ad.getInscriptions()) {
        System.out.println(ins.getActivite().getNom() + " : " + ins.getNbMois() + " mois");
    }
}
```

- `public static void afficherInscriptions(Adherent ad) {` : La signature exacte de l'énoncé.
- `System.out.println("Inscriptions de " + ad.getPrenom() + " " + ad.getNom() + " :");` : La ligne de titre : le prénom, puis le nom, lus avec les get.
- `for (Inscription ins : ad.getInscriptions()) {` : Pour chaque inscription ins de la liste de l'adhérent…
- `System.out.println(ins.getActivite().getNom() + " : " + ins.getNbMois() + " mois");` : …on affiche le nom de son activité et son nombre de mois.

Regarde `ins.getActivite().getNom()` : deux `get` à la suite. Le nom « Natation » n'est pas dans l'inscription. L'inscription connaît son **activité** (premier `get`), et c'est l'activité qui connaît son nom (second `get`). L'essai est à la question 5, dans le programme complet.

**À retenir :** Pour atteindre une information rangée dans un objet lié, on enchaîne les `get` : on suit les flèches, une par une.

### Question 5

Écrire la méthode `public static int montantTotal(Adherent ad)` qui retourne le montant total à payer : pour chaque inscription, le tarif par mois de l'activité multiplié par le nombre de mois, et la somme de ces produits.

**Réponse :** La méthode part d'un total à 0, parcourt les inscriptions de ad, ajoute à chaque tour ins.getActivite().getTarif() * ins.getNbMois(), puis retourne le total avec return.

C'est une somme : il faut un **accumulateur**, une variable qui part de 0 et grossit à chaque tour de boucle. À chaque inscription, on lui ajoute un produit : le tarif (rangé dans l'activité) multiplié par le nombre de mois (rangé dans l'inscription).

```java
public static int montantTotal(Adherent ad) {
    int total = 0;
    for (Inscription ins : ad.getInscriptions()) {
        total = total + ins.getActivite().getTarif() * ins.getNbMois();
    }
    return total;
}
```

- `public static int montantTotal(Adherent ad) {` : int et non void : la méthode rend un nombre.
- `int total = 0;` : L'accumulateur, déclaré AVANT la boucle et mis à 0.
- `for (Inscription ins : ad.getInscriptions()) {` : Pour chaque inscription de l'adhérent…
- `total = total + ins.getActivite().getTarif() * ins.getNbMois();` : …on ajoute tarif × mois. La multiplication est faite avant l'addition.
- `return total;` : APRÈS la boucle : on rend le total, une fois toutes les inscriptions comptées.

> **Attention, piège :** La méthode **retourne** le total, elle ne l'affiche pas : pas de `println` dedans. C'est `main` qui décide quoi faire du résultat. Et le `return` se place après l'accolade de la boucle : dans la boucle, la méthode s'arrêterait dès la première inscription.

*Programme complet de l'exercice (saisie : NAT ⏎ Natation ⏎ 5000 ⏎ BASK ⏎ Basket ⏎ 3000 ⏎ 15 ⏎ 3 ⏎ 12 ⏎). Le 15 est refusé : le nombre de mois de natation est redemandé.*

```java
import java.util.ArrayList;
import java.util.Scanner;

class Adherent {
    private int numero;
    private String nom;
    private String prenom;
    private ArrayList<Inscription> inscriptions;

    public Adherent() {
        inscriptions = new ArrayList<>();
    }

    public int getNumero() { return numero; }
    public void setNumero(int numero) { this.numero = numero; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public ArrayList<Inscription> getInscriptions() { return inscriptions; }
    public void setInscriptions(ArrayList<Inscription> inscriptions) { this.inscriptions = inscriptions; }
}

class Activite {
    private String code;
    private String nom;
    private int tarif;

    public Activite() {
    }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getTarif() { return tarif; }
    public void setTarif(int tarif) { this.tarif = tarif; }
}

class Inscription {
    private Adherent adherent;
    private Activite activite;
    private int nbMois;

    public Inscription() {
    }

    public Adherent getAdherent() { return adherent; }
    public void setAdherent(Adherent adherent) { this.adherent = adherent; }
    public Activite getActivite() { return activite; }
    public void setActivite(Activite activite) { this.activite = activite; }
    public int getNbMois() { return nbMois; }
    public void setNbMois(int nbMois) { this.nbMois = nbMois; }
}

public class Main {
    static Scanner sc = new Scanner(System.in);

    public static void initialiserActivite(Activite act) {
        System.out.print("Code : ");
        act.setCode(sc.nextLine());
        System.out.print("Nom : ");
        act.setNom(sc.nextLine());
        System.out.print("Tarif par mois : ");
        act.setTarif(sc.nextInt());
        sc.nextLine();
    }

    public static void inscrire(Adherent ad, Activite act) {
        int nbMois;
        do {
            System.out.print("Nombre de mois en " + act.getNom() + " (1 à 12) : ");
            nbMois = sc.nextInt();
            sc.nextLine();
        } while (nbMois < 1 || nbMois > 12);
        Inscription ins = new Inscription();
        ins.setAdherent(ad);
        ins.setActivite(act);
        ins.setNbMois(nbMois);
        ad.getInscriptions().add(ins);
    }

    public static void afficherInscriptions(Adherent ad) {
        System.out.println("Inscriptions de " + ad.getPrenom() + " " + ad.getNom() + " :");
        for (Inscription ins : ad.getInscriptions()) {
            System.out.println(ins.getActivite().getNom() + " : " + ins.getNbMois() + " mois");
        }
    }

    public static int montantTotal(Adherent ad) {
        int total = 0;
        for (Inscription ins : ad.getInscriptions()) {
            total = total + ins.getActivite().getTarif() * ins.getNbMois();
        }
        return total;
    }

    public static void main(String[] args) {
        Adherent aminata = new Adherent();
        aminata.setNumero(17);
        aminata.setNom("SOW");
        aminata.setPrenom("Aminata");

        Activite natation = new Activite();
        initialiserActivite(natation);
        Activite basket = new Activite();
        initialiserActivite(basket);

        inscrire(aminata, natation);
        inscrire(aminata, basket);

        System.out.println();
        afficherInscriptions(aminata);
        System.out.println("Total à payer : " + montantTotal(aminata) + " FCFA");
    }
}
```

Ce que l'utilisateur tape au clavier :

```text
NAT
Natation
5000
BASK
Basket
3000
15
3
12
```

Ce qui s'affiche :

```text
Code : Nom : Tarif par mois : Code : Nom : Tarif par mois : Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : Nombre de mois en Basket (1 à 12) : 
Inscriptions de Aminata SOW :
Natation : 3 mois
Basket : 12 mois
Total à payer : 51000 FCFA
```

**À retenir :** Calculer sur un modèle, c'est une boucle sur la liste, un accumulateur, et des `get` pour aller chercher chaque valeur là où elle est rangée.

