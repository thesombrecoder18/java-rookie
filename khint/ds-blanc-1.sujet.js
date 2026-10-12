/* Généré par tools/khint.mjs à partir de khint/sources/ds-blanc-1-sujet.md — ne pas modifier à la main. */
JR.sujet({
  "id": "ds-blanc-1",
  "meta": {
    "id": "ds-blanc-1",
    "titre": "Épreuve blanche de POO / Java",
    "annee": "Entraînement",
    "duree": "2 heures",
    "auteur": "Java Rookie",
    "type": "blanc",
    "pied": "Java Rookie · Épreuve blanche n° 1 · sujet non officiel"
  },
  "blocs": [
    {
      "type": "entete",
      "lignes": [
        "Épreuve blanche n° 1",
        "Sujet d'entraînement créé par Java Rookie (non officiel)",
        "Programmation orientée objet / Java",
        "Durée conseillée : 2 heures",
        "Barème sur 20 points"
      ]
    },
    {
      "type": "titre",
      "html": "Exercice I : Lire un programme (4 points)"
    },
    {
      "type": "p",
      "html": "Pour chaque question, une seule proposition est juste : cochez-la. (0,5 point par question, pas de malus)"
    },
    {
      "type": "p",
      "html": "Sauf à la question 8, les instructions sont placées dans la méthode <strong>main</strong> d'une classe <strong>Main</strong> ; le reste de la classe ne contient aucune erreur."
    },
    {
      "type": "question",
      "numero": "1",
      "html": "Que fait le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int total = 0;\nfor (int i = 1; i <= 3; i++) ;\n{\n    total = total + 10;\n}\nSystem.out.println(total);"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme affiche 30"
        },
        {
          "html": "Le programme affiche 10"
        },
        {
          "html": "Le compilateur signale une erreur"
        }
      ]
    },
    {
      "type": "question",
      "numero": "2",
      "html": "Que fait le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int n = 3;\nif (n > 0) {\n    String signe = \"positif\";\n}\nSystem.out.println(signe);"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme affiche positif"
        },
        {
          "html": "Le programme affiche null"
        },
        {
          "html": "Le compilateur signale une erreur"
        }
      ]
    },
    {
      "type": "question",
      "numero": "3",
      "html": "Que fait le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int i = 9;\nwhile (i != 0) {\n    i = i - 2;\n}\nSystem.out.println(i);"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme affiche 0"
        },
        {
          "html": "Le programme affiche -1"
        },
        {
          "html": "Le programme fait une boucle infinie"
        }
      ]
    },
    {
      "type": "page"
    },
    {
      "type": "question",
      "numero": "4",
      "html": "Que fait le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int[] t = {4, 8, 15};\nint s = 0;\nfor (int i = 0; i <= t.length; i++)\n    s = s + t[i];\nSystem.out.println(s);"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme affiche 27"
        },
        {
          "html": "Le compilateur signale une erreur"
        },
        {
          "html": "Le programme compile, puis s'arrête pendant l'exécution sur une erreur, sans afficher la somme"
        }
      ]
    },
    {
      "type": "question",
      "numero": "5",
      "html": "Que fait le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int n = 5;\ndo {\n    System.out.print(n + \" \");\n    n--;\n} while (n > 5);"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme n'affiche rien"
        },
        {
          "html": "Le programme affiche 5 une seule fois, puis s'arrête"
        },
        {
          "html": "Le programme fait une boucle infinie"
        }
      ]
    },
    {
      "type": "question",
      "numero": "6",
      "html": "Qu'affiche le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int jour = 2;\nswitch (jour) {\n    case 1: System.out.print(\"lundi \");\n    case 2: System.out.print(\"mardi \");\n    case 3: System.out.print(\"mercredi \");\n    default: System.out.print(\"autre \");\n}"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "mardi"
        },
        {
          "html": "mardi mercredi autre"
        },
        {
          "html": "lundi mardi mercredi autre"
        }
      ]
    },
    {
      "type": "page"
    },
    {
      "type": "question",
      "numero": "7",
      "html": "Qu'affiche le programme suivant ?"
    },
    {
      "type": "code",
      "code": "int i = 5;\nint a = i++;\nint b = ++i;\nSystem.out.println(a + \" \" + b + \" \" + i);"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "5 7 7"
        },
        {
          "html": "6 7 7"
        },
        {
          "html": "5 6 7"
        }
      ]
    },
    {
      "type": "question",
      "numero": "8",
      "html": "Que fait le programme suivant ? (ici, le fichier <strong>Main.java</strong> est donné en entier)"
    },
    {
      "type": "code",
      "code": "class Produit {\n    private String nom;\n    private int prix;\n\n    public Produit(String nom, int prix) {\n        this.nom = nom;\n        this.prix = prix;\n    }\n\n    public String getNom() { return nom; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Produit p = new Produit();\n        System.out.println(p.getNom());\n    }\n}"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme affiche null"
        },
        {
          "html": "Le programme affiche une ligne vide"
        },
        {
          "html": "Le compilateur signale une erreur"
        }
      ]
    },
    {
      "type": "titre",
      "html": "Exercice II : Conversions de types (5 points)"
    },
    {
      "type": "p",
      "html": "Pour chacune des cinq lignes suivantes, dire si elle est acceptée par le compilateur. Si oui, donner la valeur de la dernière variable déclarée sur la ligne. Si non, expliquer pourquoi en une phrase. Chaque ligne est indépendante des autres : elle est placée seule dans la méthode <strong>main</strong> d'une classe <strong>Main</strong>. (1 point par ligne)"
    },
    {
      "type": "p",
      "html": "Rappels : le caractère <strong>'A'</strong> a pour code le nombre 65 ; un <strong>byte</strong> va de -128 à 127."
    },
    {
      "type": "question",
      "numero": "1",
      "html": "<code>int a = 2000000000; long b = 2000000000; long s = a + b;</code>"
    },
    {
      "type": "question",
      "numero": "2",
      "html": "<code>short a = 10; byte b = 5; short s = a + b;</code>"
    },
    {
      "type": "question",
      "numero": "3",
      "html": "<code>int a = 200; byte s = (byte) a;</code>"
    },
    {
      "type": "question",
      "numero": "4",
      "html": "<code>char c = 'A'; int n = 2; char d = c + n;</code>"
    },
    {
      "type": "question",
      "numero": "5",
      "html": "<code>double x = 7.9; int n = (int) x;</code>"
    },
    {
      "type": "page"
    },
    {
      "type": "titre",
      "html": "Exercice III : Gestion des exceptions (3 points)"
    },
    {
      "type": "p",
      "html": "Considérons le programme Java suivant. Il lit la note d'une étudiante (un nombre entier) et affiche sa décision de fin de semestre."
    },
    {
      "type": "code",
      "code": "import java.util.Scanner;\n\npublic class Main {\n    static Scanner sc = new Scanner(System.in);\n\n    public static void main(String[] args) {\n        System.out.print(\"Saisir la note de Fatou : \");\n        int note = sc.nextInt();\n        sc.nextLine();\n        String resultat = decision(note);\n        System.out.println(\"Résultat : \" + resultat);\n    }\n\n    static String decision(int note) {\n        if (note >= 10) {\n            return \"Admis\";\n        }\n        return \"Ajourné\";\n    }\n}"
    },
    {
      "type": "p",
      "html": "Ce programme a un défaut : il accepte n'importe quel nombre. Avec la saisie 25, il affiche « Résultat : Admis »."
    },
    {
      "type": "question",
      "numero": "1",
      "html": "Reprendre le programme ci-dessus pour qu'il déclenche une exception quand la note n'est pas comprise entre 0 et 20 (0 et 20 sont des notes valides), et qu'il affiche alors le message « <strong>Attention : note invalide</strong> » à la place de la ligne « Résultat : … ». Vous devez définir votre propre classe d'exception <strong>NoteInvalideException</strong>, qui hérite de la classe <strong>Exception</strong>, utiliser la propagation (throws / throw) dans la méthode <strong>decision</strong> et l'interception (try / catch) dans la méthode <strong>main</strong>. (2 points)"
    },
    {
      "type": "question",
      "numero": "2",
      "html": "On lance votre programme trois fois : avec la saisie 14, puis avec la saisie 25, puis avec la saisie 0. Pour chacune de ces trois exécutions, donner la ligne affichée après le texte « Saisir la note de Fatou : ». (1 point)"
    },
    {
      "type": "page"
    },
    {
      "type": "titre",
      "html": "Exercice IV : Gestion des classes en Java (8 points)"
    },
    {
      "type": "p",
      "html": "Un club de sport de Dakar veut gérer ses inscriptions."
    },
    {
      "type": "p",
      "html": "Chaque adhérent est décrit par son numéro (un entier), son nom et son prénom. Le club propose des activités : natation, basket, karaté… Chaque activité est décrite par son code (un texte), son nom et son tarif par mois, un nombre entier de francs CFA."
    },
    {
      "type": "p",
      "html": "Un adhérent peut s'inscrire à plusieurs activités. Pour chaque inscription, on enregistre l'adhérent, l'activité et le nombre de mois payés, un entier compris entre 1 et 12 (1 et 12 sont acceptés). Chaque adhérent garde la liste de ses inscriptions, dans une <code>ArrayList&lt;Inscription&gt;</code>."
    },
    {
      "type": "p",
      "html": "Dans les questions 2 à 5, les méthodes sont écrites dans la classe <strong>Main</strong>. La lecture au clavier se fait avec <code>static Scanner sc = new Scanner(System.in);</code>, que l'on suppose déjà déclaré dans cette classe."
    },
    {
      "type": "question",
      "numero": "1",
      "html": "Identifier les trois classes du système et leurs attributs, puis les écrire en Java : attributs privés, accesseurs (get et set) pour chaque attribut, et constructeur sans paramètre dans chaque classe. (3 points)"
    },
    {
      "type": "question",
      "numero": "2",
      "html": "Écrire la méthode <code>public static void initialiserActivite(Activite act)</code> qui lit au clavier, dans cet ordre, le code, le nom puis le tarif par mois d'une activité, et les range dans l'activité <strong>act</strong> passée en paramètre. (1 point)"
    },
    {
      "type": "question",
      "numero": "3",
      "html": "Écrire la méthode <code>public static void inscrire(Adherent ad, Activite act)</code> qui lit au clavier le nombre de mois payés, le redemande tant qu'il n'est pas compris entre 1 et 12, puis crée l'inscription de l'adhérent <strong>ad</strong> à l'activité <strong>act</strong> et l'ajoute à la liste des inscriptions de <strong>ad</strong>. (1,5 point)"
    },
    {
      "type": "question",
      "numero": "4",
      "html": "Écrire la méthode <code>public static void afficherInscriptions(Adherent ad)</code> qui affiche le prénom et le nom de l'adhérent <strong>ad</strong>, puis une ligne par inscription, sous la forme suivante. Les noms sont affichés tels qu'ils ont été saisis, sans transformation : dans cet exemple, l'adhérente a pour prénom « Aminata » et pour nom « SOW », et ses deux activités ont pour noms « Natation » et « Basket ». (1 point)"
    },
    {
      "type": "code",
      "code": "Inscriptions de Aminata SOW :\nNatation : 3 mois\nBasket : 12 mois"
    },
    {
      "type": "question",
      "numero": "5",
      "html": "Écrire la méthode <code>public static int montantTotal(Adherent ad)</code> qui calcule et retourne le montant total que doit payer l'adhérent <strong>ad</strong> : pour chaque inscription, le tarif par mois de l'activité multiplié par le nombre de mois payés, et la somme de tous ces produits. Exemple : 3 mois de natation à 5000 francs par mois et 12 mois de basket à 3000 francs par mois donnent 3 × 5000 + 12 × 3000 = 51000. (1,5 point)"
    }
  ]
});
