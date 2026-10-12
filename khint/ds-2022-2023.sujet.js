/* Généré par tools/khint.mjs à partir de khint/sources/ds-2022-2023-sujet.md — ne pas modifier à la main. */
JR.sujet({
  "id": "ds-2022-2023",
  "meta": {
    "id": "ds-2022-2023",
    "titre": "Devoir surveillé de POO / Java",
    "annee": "2022-2023",
    "duree": "2 heures",
    "auteur": "M. DIAW",
    "pied": "M. DIAW · POO/Java · Année 2022/2023"
  },
  "blocs": [
    {
      "type": "entete",
      "lignes": [
        "Département Génie Informatique",
        "DUT II INFO / DST II INFO / DUT 2 TR",
        "Devoir Surveillé",
        "Programmation Orientée-Objet/JAVA",
        "Durée 2 Heures"
      ]
    },
    {
      "type": "titre",
      "html": "Exercice I: Conversion de types (7 points)"
    },
    {
      "type": "p",
      "html": "Evaluer les expressions suivantes et donner le résultat (1 point par question) :"
    },
    {
      "type": "question",
      "numero": "1",
      "html": "<strong>long</strong> a= 50, b= 20 ;  <strong>long</strong>  s=a+b ;"
    },
    {
      "type": "question",
      "numero": "2",
      "html": "<strong>long</strong> a= 50, b= 20 ;   <strong>int</strong>  s=a+b ;"
    },
    {
      "type": "question",
      "numero": "3",
      "html": "<strong>byte</strong> a=127, b=1 ;   <strong>byte</strong>  s=a+b;"
    },
    {
      "type": "question",
      "numero": "4",
      "html": "<strong>byte</strong> a=127, b=1 ;   <strong>short</strong>  s=a+b ;"
    },
    {
      "type": "question",
      "numero": "5",
      "html": "<strong>long</strong> a= 50, b= 20 ;   <strong>int</strong>  s=(int) (a+b) ;"
    },
    {
      "type": "question",
      "numero": "6",
      "html": "<strong>byte</strong> a=127, b=1 ;   <strong>byte</strong>  s=(byte) (a+b);"
    },
    {
      "type": "question",
      "numero": "7",
      "html": "<strong>byte</strong> a=127, b=1 ;   <strong>short</strong>  s=(short) (a+b) ;"
    },
    {
      "type": "titre",
      "html": "Exercice II: Gestion des exceptions (3 points)"
    },
    {
      "type": "p",
      "html": "Considérons le programme Java suivant"
    },
    {
      "type": "code",
      "code": "import java.util.Scanner;\npublic class TestException {\n\n    public static void main(String[] args) {\n    int soldeinitial=100000;\n    Scanner  input =new  Scanner (System.in);\nSystem.out.print (\"Saisir le montant à retirer: \");\n        int montant=input.nextInt();"
    },
    {
      "type": "page"
    },
    {
      "type": "code",
      "code": "     int newsolde=debit (soldeinitial, montant);\nSystem.out.println(\"Le nouveau solde est :\"+ newsolde);\n    }//fin main\n\n//définition de la méthode débit\nprivate static  int debit(int solde, int montant) {\n           solde=solde-montant;\n       return solde;\n    }\n} //fin classe"
    },
    {
      "type": "p",
      "html": "<strong>Travail demandé :</strong>"
    },
    {
      "type": "p",
      "html": "Reprendre  le programme ci-dessus en prenant le soin de déclencher une exception si le montant à retirer est supérieur au solde et d’afficher le message  d’erreur « <strong>Attention Solde insuffisant</strong> » en définissant votre propre classe d’exception qui hérite de la classe  <strong>Exception</strong> prédéfinie en Java"
    },
    {
      "type": "p",
      "html": "<strong>Indication :</strong> Utiliser la propagation (throws/throw) dans la méthode <strong>débit</strong> et  l’interception (try/catch)  dans la méthode <strong>main.</strong>"
    },
    {
      "type": "titre",
      "html": "Exercice III : Gestion des classes en Java (10 points)"
    },
    {
      "type": "p",
      "html": "On considéré un système d’information pour la gestion des notes des élèves dans un établissement scolaire.  Dans ce système chaque élève décrit  par son nom, prénom,  date de naissance et sexe (Masculin, Féminin) compose dans plusieurs matières  décrites par  leur code, nom et coefficient.  On veut aussi stocker pour chaque élève et pour chaque  matière la note  obtenue en composition qui est comprise entre zéro et  vingt."
    },
    {
      "type": "p",
      "html": "Chaque élève appartient à une  et une seule classe décrite par  son nom et l’effectif de la classe. A  l’inverse une  classe   contient plusieurs élèves."
    },
    {
      "type": "page"
    },
    {
      "type": "question",
      "numero": "1",
      "html": "Identifier  toutes les classes du système d’information puis les décrire en Java en prenant le soin d’implémenter les accesseurs (get et set) et le constructeur sans paramètre  (4 points)"
    },
    {
      "type": "question",
      "numero": "2",
      "html": "Ecrire le corps de la méthode <code>public static void  initialiseEleve( Eleve  E)</code> qui permet d’initialiser dynamiquement  un élève E passé en paramètre (1,5 point)"
    },
    {
      "type": "question",
      "numero": "3",
      "html": "Ecrire le corps de la méthode  <code>public static void  initialiserNote( Eleve E, Matiere M)</code> qui permet d’initialiser dynamiquement la note  de composition  d’un élève E  pour une matière M  (1,5  point)"
    },
    {
      "type": "question",
      "numero": "4",
      "html": "Ecrire le corps de la méthode <code>public static void  afficherMatiere( Matiere M)</code> qui permet d’afficher  les données d’une matière M passée en  paramètre (1,5 point)"
    },
    {
      "type": "question",
      "numero": "5",
      "html": "Ecrire le corps de la méthode  <code>public static void  afficherEleves( Classe C)</code> qui permet d’afficher  les élèves de la Classe  C (1,5  point)"
    }
  ]
});
