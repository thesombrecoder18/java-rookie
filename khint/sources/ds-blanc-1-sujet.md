---
id: ds-blanc-1
titre: Épreuve blanche de POO / Java
annee: Entraînement
duree: 2 heures
auteur: Java Rookie
type: blanc
pied: Java Rookie · Épreuve blanche n° 1 · sujet non officiel
---

::: entete
Épreuve blanche n° 1
Sujet d'entraînement créé par Java Rookie (non officiel)
Programmation orientée objet / Java
Durée conseillée : 2 heures
Barème sur 20 points
:::

## Exercice I : Lire un programme (4 points)

Pour chaque question, une seule proposition est juste : cochez-la. (0,5 point par question, pas de malus)

Sauf à la question 8, les instructions sont placées dans la méthode **main** d'une classe **Main** ; le reste de la classe ne contient aucune erreur.

1. Que fait le programme suivant ?

```java
int total = 0;
for (int i = 1; i <= 3; i++) ;
{
    total = total + 10;
}
System.out.println(total);
```

- [ ] Le programme affiche 30
- [ ] Le programme affiche 10
- [ ] Le compilateur signale une erreur

2. Que fait le programme suivant ?

```java
int n = 3;
if (n > 0) {
    String signe = "positif";
}
System.out.println(signe);
```

- [ ] Le programme affiche positif
- [ ] Le programme affiche null
- [ ] Le compilateur signale une erreur

3. Que fait le programme suivant ?

```java
int i = 9;
while (i != 0) {
    i = i - 2;
}
System.out.println(i);
```

- [ ] Le programme affiche 0
- [ ] Le programme affiche -1
- [ ] Le programme fait une boucle infinie

<!-- page -->

4. Que fait le programme suivant ?

```java
int[] t = {4, 8, 15};
int s = 0;
for (int i = 0; i <= t.length; i++)
    s = s + t[i];
System.out.println(s);
```

- [ ] Le programme affiche 27
- [ ] Le compilateur signale une erreur
- [ ] Le programme compile, puis s'arrête pendant l'exécution sur une erreur, sans afficher la somme

5. Que fait le programme suivant ?

```java
int n = 5;
do {
    System.out.print(n + " ");
    n--;
} while (n > 5);
```

- [ ] Le programme n'affiche rien
- [ ] Le programme affiche 5 une seule fois, puis s'arrête
- [ ] Le programme fait une boucle infinie

6. Qu'affiche le programme suivant ?

```java
int jour = 2;
switch (jour) {
    case 1: System.out.print("lundi ");
    case 2: System.out.print("mardi ");
    case 3: System.out.print("mercredi ");
    default: System.out.print("autre ");
}
```

- [ ] mardi
- [ ] mardi mercredi autre
- [ ] lundi mardi mercredi autre

<!-- page -->

7. Qu'affiche le programme suivant ?

```java
int i = 5;
int a = i++;
int b = ++i;
System.out.println(a + " " + b + " " + i);
```

- [ ] 5 7 7
- [ ] 6 7 7
- [ ] 5 6 7

8. Que fait le programme suivant ? (ici, le fichier **Main.java** est donné en entier)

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

- [ ] Le programme affiche null
- [ ] Le programme affiche une ligne vide
- [ ] Le compilateur signale une erreur

## Exercice II : Conversions de types (5 points)

Pour chacune des cinq lignes suivantes, dire si elle est acceptée par le compilateur. Si oui, donner la valeur de la dernière variable déclarée sur la ligne. Si non, expliquer pourquoi en une phrase. Chaque ligne est indépendante des autres : elle est placée seule dans la méthode **main** d'une classe **Main**. (1 point par ligne)

Rappels : le caractère **'A'** a pour code le nombre 65 ; un **byte** va de -128 à 127.

1. `int a = 2000000000; long b = 2000000000; long s = a + b;`

2. `short a = 10; byte b = 5; short s = a + b;`

3. `int a = 200; byte s = (byte) a;`

4. `char c = 'A'; int n = 2; char d = c + n;`

5. `double x = 7.9; int n = (int) x;`

<!-- page -->

## Exercice III : Gestion des exceptions (3 points)

Considérons le programme Java suivant. Il lit la note d'une étudiante (un nombre entier) et affiche sa décision de fin de semestre.

```java
import java.util.Scanner;

public class Main {
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        System.out.print("Saisir la note de Fatou : ");
        int note = sc.nextInt();
        sc.nextLine();
        String resultat = decision(note);
        System.out.println("Résultat : " + resultat);
    }

    static String decision(int note) {
        if (note >= 10) {
            return "Admis";
        }
        return "Ajourné";
    }
}
```

Ce programme a un défaut : il accepte n'importe quel nombre. Avec la saisie 25, il affiche « Résultat : Admis ».

1. Reprendre le programme ci-dessus pour qu'il déclenche une exception quand la note n'est pas comprise entre 0 et 20 (0 et 20 sont des notes valides), et qu'il affiche alors le message « **Attention : note invalide** » à la place de la ligne « Résultat : … ». Vous devez définir votre propre classe d'exception **NoteInvalideException**, qui hérite de la classe **Exception**, utiliser la propagation (throws / throw) dans la méthode **decision** et l'interception (try / catch) dans la méthode **main**. (2 points)

2. On lance votre programme trois fois : avec la saisie 14, puis avec la saisie 25, puis avec la saisie 0. Pour chacune de ces trois exécutions, donner la ligne affichée après le texte « Saisir la note de Fatou : ». (1 point)

<!-- page -->

## Exercice IV : Gestion des classes en Java (8 points)

Un club de sport de Dakar veut gérer ses inscriptions.

Chaque adhérent est décrit par son numéro (un entier), son nom et son prénom. Le club propose des activités : natation, basket, karaté… Chaque activité est décrite par son code (un texte), son nom et son tarif par mois, un nombre entier de francs CFA.

Un adhérent peut s'inscrire à plusieurs activités. Pour chaque inscription, on enregistre l'adhérent, l'activité et le nombre de mois payés, un entier compris entre 1 et 12 (1 et 12 sont acceptés). Chaque adhérent garde la liste de ses inscriptions, dans une `ArrayList<Inscription>`.

Dans les questions 2 à 5, les méthodes sont écrites dans la classe **Main**. La lecture au clavier se fait avec `static Scanner sc = new Scanner(System.in);`, que l'on suppose déjà déclaré dans cette classe.

1. Identifier les trois classes du système et leurs attributs, puis les écrire en Java : attributs privés, accesseurs (get et set) pour chaque attribut, et constructeur sans paramètre dans chaque classe. (3 points)

2. Écrire la méthode `public static void initialiserActivite(Activite act)` qui lit au clavier, dans cet ordre, le code, le nom puis le tarif par mois d'une activité, et les range dans l'activité **act** passée en paramètre. (1 point)

3. Écrire la méthode `public static void inscrire(Adherent ad, Activite act)` qui lit au clavier le nombre de mois payés, le redemande tant qu'il n'est pas compris entre 1 et 12, puis crée l'inscription de l'adhérent **ad** à l'activité **act** et l'ajoute à la liste des inscriptions de **ad**. (1,5 point)

4. Écrire la méthode `public static void afficherInscriptions(Adherent ad)` qui affiche le prénom et le nom de l'adhérent **ad**, puis une ligne par inscription, sous la forme suivante. Les noms sont affichés tels qu'ils ont été saisis, sans transformation : dans cet exemple, l'adhérente a pour prénom « Aminata » et pour nom « SOW », et ses deux activités ont pour noms « Natation » et « Basket ». (1 point)

```text
Inscriptions de Aminata SOW :
Natation : 3 mois
Basket : 12 mois
```

5. Écrire la méthode `public static int montantTotal(Adherent ad)` qui calcule et retourne le montant total que doit payer l'adhérent **ad** : pour chaque inscription, le tarif par mois de l'activité multiplié par le nombre de mois payés, et la somme de tous ces produits. Exemple : 3 mois de natation à 5000 francs par mois et 12 mois de basket à 3000 francs par mois donnent 3 × 5000 + 12 × 3000 = 51000. (1,5 point)
