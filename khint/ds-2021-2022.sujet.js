/* Généré par tools/khint.mjs à partir de khint/sources/ds-2021-2022-sujet.md — ne pas modifier à la main. */
JR.sujet({
  "id": "ds-2021-2022",
  "meta": {
    "id": "ds-2021-2022",
    "titre": "Devoir surveillé de POO / Java",
    "annee": "2021-2022",
    "duree": "2 heures",
    "auteur": "M. DIAW",
    "pied": "M. DIAW · POO-JAVA · 2021-2022"
  },
  "blocs": [
    {
      "type": "entete",
      "lignes": [
        "Département Génie Informatique",
        "DUT/DST 2 INFORMATIQUE - DUT 2 Télécoms-Réseaux",
        "Devoir Surveillé",
        "Durée : 2 heures"
      ]
    },
    {
      "type": "titre",
      "html": "Exercice I : Quizz (15 points)"
    },
    {
      "type": "p",
      "html": "<strong>Ce QUIZZ permet de tester vos connaissances en programmation Java</strong>  (1,5 points par question avec un malus de 0,5 point par question en cas de mauvaise réponse)"
    },
    {
      "type": "question",
      "numero": "1",
      "html": "Que  fait le  programme  suivant ?"
    },
    {
      "type": "code",
      "code": "int S=0 ;\nfor (int i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme calcule la somme des 5 premiers entiers et affiche 15"
        },
        {
          "html": "Le programme signale une erreur de syntaxe à la compilation"
        },
        {
          "html": "Le programme affiche 6 au sortir de la boucle"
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
      "code": "int S=0 ;\nint i ;\nfor (i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme calcule la somme des 5 premiers entiers et affiche 15"
        },
        {
          "html": "Le programme signale une erreur de syntaxe à la compilation"
        },
        {
          "html": "Le programme affiche 6 au sortir de la boucle"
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
      "code": "int S = 0 ;\nint i = 1;\nwhile (i<=5) ;\n{\nS=S+i ;\ni++ ;\n}\nSystem.out.println (S) ;"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "Le programme affiche S qui est égale à 15"
        },
        {
          "html": "Le programme signale une erreur de syntaxe à la compilation"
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
      "html": "Les instructions suivantes sont correctes"
    },
    {
      "type": "p",
      "html": "Vous répondez par VRAI ou FAUX"
    },
    {
      "type": "code",
      "code": "int X= 2;\nshort Y=X;"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "VRAI"
        },
        {
          "html": "FAUX"
        }
      ]
    },
    {
      "type": "question",
      "numero": "5",
      "html": "Lequel de ces programmes calcule puis affiche le factoriel du nombre 4 ?"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "",
          "code": "public class Factoriel {\npublic static void main (String [] args)\n{\nint fact =1;\nint i;\nfor (i= 1; i<=4; i++)\nfact = fact * i;\nSystem.out.println(\"Le Factoriel de 4 est : \"+ fact);\n}\n}"
        },
        {
          "html": "",
          "code": "public class Factoriel {\npublic static void main (String [] args)\n{\nint fact =1;\nint i;\nfor (i= 1; i<4; i++)\nfact = fact * i;\nSystem.out.println(\"Le Factoriel de 4 est : \"+ fact);\n}\n}"
        }
      ]
    },
    {
      "type": "question",
      "numero": "6",
      "html": "Lequel de ces programmes affiche horizontalement le tableau T ?"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "",
          "code": "for (int i=0; i<T.length; i++)\nSystem.out.print (T[i]+ \"\\t\");"
        },
        {
          "html": "",
          "code": "for (int i=0; i<T1.length; i++)\nSystem.out.println (T1 [i]);"
        }
      ]
    },
    {
      "type": "page"
    },
    {
      "type": "question",
      "numero": "7",
      "html": "Lequel de ces programmes affiche verticalement la matrice m ?"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "",
          "code": "for (int i=0; i < m.length; i++)\n{\nfor (int j=0; j<m[i].length; j++)\nSystem.out.print (m [i][j]+ \"\\t\");\nSystem.out.println();\n}"
        },
        {
          "html": "",
          "code": "int jmax= max (m); //jmax est la taille du plus grand vecteur\nfor (int j=0; j< jmax; j++)\n{\nfor (int i=0; i < m.length; i++)\nif (j< m[i].length )\nSystem.out.print (m[i][j]+ \"\\t\");\nelse\nSystem.out.print (\"\\t\");\nSystem.out.println ();\n}"
        }
      ]
    },
    {
      "type": "question",
      "numero": "8",
      "html": "Un attribut privé est :"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "visible dans toutes les classes"
        },
        {
          "html": "visible dans toutes les classes appartenant au même paquetage que sa classe."
        },
        {
          "html": "visible uniquement dans sa classe"
        }
      ]
    },
    {
      "type": "question",
      "numero": "9",
      "html": "Dans une classe Java, la fonction get est un accesseur en lecture. Elle permet de lire la valeur d'un attribut d'un objet."
    },
    {
      "type": "p",
      "html": "Répondez par VRAI ou FAUX"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "VRAI"
        },
        {
          "html": "FAUX"
        }
      ]
    },
    {
      "type": "question",
      "numero": "10",
      "html": "Une classe Java abstraite peut avoir un constructeur dans sa définition."
    },
    {
      "type": "p",
      "html": "Répondez par Vrai ou Faux"
    },
    {
      "type": "cases",
      "items": [
        {
          "html": "VRAI"
        },
        {
          "html": "FAUX"
        }
      ]
    },
    {
      "type": "page"
    },
    {
      "type": "titre",
      "html": "Exercice II Classe (5 points)"
    },
    {
      "type": "question",
      "numero": "1",
      "html": "Ecrire en Java une classe Etudiant ayant les caractéristiques  suivantes : le numéro INE, le nom, le prénom, le sexe (M, F), les  accesseurs, un constructeur avec et sans paramètre (3 points)"
    },
    {
      "type": "question",
      "numero": "2",
      "html": "Ecrire une fonction <code>public static void initialiserEtudiant (Etudiant E)</code> qui permet d’initialiser les attributs d’un étudiant E passé en paramètre  (1 point)"
    },
    {
      "type": "question",
      "numero": "3",
      "html": "Ecrire une fonction <code>public static void affichage (Etudiant E)</code> permettant  d’afficher les attributs d’un étudiant E passé en paramètre (1 point)"
    }
  ]
});
