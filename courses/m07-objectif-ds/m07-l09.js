JR.lecon({
  id: "m07-l09",
  titre: "Lancer et rattraper une exception",
  duree: 7,
  objectif: "Signaler un problème depuis une méthode, et le traiter chez celui qui l'appelle.",
  sections: [
    {
      titre: "Le problème",
      blocs: [
        { type: "code", run: "classe", titre: "Une méthode qui retire des articles du stock", code: "static int retirer(int stock, int quantite) {\n    return stock - quantite;\n}\n\npublic static void main(String[] args) {\n    System.out.println(retirer(20, 30));\n}", sortie: "-10" },
        { type: "pourquoi", html: "Retirer 30 articles d'un stock de 20 : <code>retirer</code> rend −10 sans broncher. Elle <em>voit</em> le problème, mais c'est à celui qui l'appelle de décider quoi faire. Il lui faut un moyen de le <strong>signaler</strong>." }
      ]
    },
    {
      titre: "Lancer, annoncer, rattraper",
      blocs: [
        { type: "illus", ascii: " main                     retirer\n try {                    if (quantite > stock)\n   retirer(…) ────────▶     throw new …(…) ─┐\n   println(…)  ✗ sauté                      │\n } catch (… e) { ◀──────────────────────────┘\n   println(e.getMessage());\n }", legende: "L'exception est lancée dans retirer, rattrapée dans main. La fin du try est sautée." },
        { type: "texte", html: "<code>throw new …(…);</code> <strong>lance</strong> une exception : la méthode s'arrête aussitôt. <code>throws</code>, dans la signature, l'<strong>annonce</strong> : la méthode laisse l'exception remonter vers celui qui l'appelle. C'est la <strong>propagation</strong>. Là, <code>try</code> / <code>catch</code> la <strong>rattrape</strong> (<a href=\"lecon.html?l=m06-l06\">module 6</a>) : c'est l'<strong>interception</strong>." },
        { type: "simple", html: "<p>L'alarme incendie. Celui qui voit la fumée tire l'alarme (<code>throw</code>). L'affichette « local équipé d'une alarme » l'annonce aux visiteurs (<code>throws</code>). Les pompiers interviennent (<code>catch</code>).</p>" }
      ]
    },
    {
      titre: "Ta propre exception",
      blocs: [
        { type: "versions", run: "fichier", etapes: [
          { titre: "1. La classe", ajout: "Ta propre exception : une classe qui hérite de <code>Exception</code>. Son constructeur transmet le message à la mère avec <code>super(message)</code> ; <code>getMessage()</code> le rend.", surligne: [1, 3], code: "class StockInsuffisantException extends Exception {\n    public StockInsuffisantException(String message) {\n        super(message);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        StockInsuffisantException e = new StockInsuffisantException(\"Stock insuffisant\");\n        System.out.println(e.getMessage());\n    }\n}", sortie: "Stock insuffisant" },
          { titre: "2. throw, throws, try/catch", ajout: "<code>retirer</code> annonce (<code>throws</code>) et lance (<code>throw</code>) ; <code>main</code> rattrape.", surligne: [8, 10, 16, 19], code: "class StockInsuffisantException extends Exception {\n    public StockInsuffisantException(String message) {\n        super(message);\n    }\n}\n\npublic class Main {\n    static int retirer(int stock, int quantite) throws StockInsuffisantException {\n        if (quantite > stock) {\n            throw new StockInsuffisantException(\"Stock insuffisant\");\n        }\n        return stock - quantite;\n    }\n\n    public static void main(String[] args) {\n        try {\n            int reste = retirer(20, 30);\n            System.out.println(\"Il reste \" + reste);\n        } catch (StockInsuffisantException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}", sortie: "Stock insuffisant" }
        ] },
        { type: "predire", run: "fichier", contexte: "class StockInsuffisantException extends Exception {\n    public StockInsuffisantException(String message) {\n        super(message);\n    }\n}\n", question: "Que va afficher ce programme ?", code: "public class Main {\n    static int retirer(int stock, int quantite) throws StockInsuffisantException {\n        if (quantite > stock) {\n            throw new StockInsuffisantException(\"Stock insuffisant\");\n        }\n        return stock - quantite;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println(retirer(20, 5));\n            System.out.println(retirer(15, 30));\n            System.out.println(\"Fin\");\n        } catch (StockInsuffisantException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}", reponse: "15\nStock insuffisant", explication: "Le premier retrait passe. Le second lance l'exception : on saute dans le <code>catch</code>, sans afficher « Fin »." }
      ]
    },
    {
      titre: "L'erreur à reconnaître",
      blocs: [
        { type: "erreur", run: "erreur-classe", contexte: "static class StockInsuffisantException extends Exception {\n    public StockInsuffisantException(String message) {\n        super(message);\n    }\n}\n", code: "static int retirer(int stock, int quantite) throws StockInsuffisantException {\n    if (quantite > stock) {\n        throw new StockInsuffisantException(\"Stock insuffisant\");\n    }\n    return stock - quantite;\n}\n\npublic static void main(String[] args) {\n    int reste = retirer(20, 30);\n}", message: "error: unreported exception StockInsuffisantException; must be caught or declared to be thrown", explication: "Traduction : « exception non signalée : elle doit être rattrapée, ou annoncée ». Ton exception, qui hérite directement de <code>Exception</code>, est une <strong>exception vérifiée</strong> : le compilateur oblige celui qui appelle à choisir, <code>try</code> / <code>catch</code> ou <code>throws</code>." },
        { type: "trous", run: "classe", contexte: "static class StockInsuffisantException extends Exception {\n    public StockInsuffisantException(String message) {\n        super(message);\n    }\n}\n", question: "<code>throw</code> ou <code>throws</code> ?", code: "static int retirer(int stock, int quantite) ___ StockInsuffisantException {\n    if (quantite > stock) {\n        ___ new StockInsuffisantException(\"Stock insuffisant\");\n    }\n    return stock - quantite;\n}", reponses: [["throws"], ["throw"]], explication: "<code>throws</code> annonce : dans la signature, suivi d'un <em>type</em>. <code>throw</code> lance : dans le corps, suivi d'un <em>objet</em>." }
      ]
    },
    {
      titre: "À toi, sur une feuille",
      blocs: [
        { type: "exo", niveau: "modifier", run: "fichier", entree: "30\n5\n", enonce: "Ce programme sert deux clients. <strong>Sur une feuille</strong>, reprends-le : <code>retirer</code> lance ta propre exception si la quantité dépasse le stock ; <code>main</code> la rattrape et affiche « Stock insuffisant ». Puis compare.", code: "import java.util.Scanner;\n\npublic class Main {\n    static Scanner sc = new Scanner(System.in);\n\n    public static void main(String[] args) {\n        int stock = 20;\n        for (int client = 1; client <= 2; client++) {\n            System.out.println(\"Quantité à retirer ?\");\n            int quantite = sc.nextInt();\n            sc.nextLine();\n            stock = retirer(stock, quantite);\n            System.out.println(\"Il reste \" + stock);\n        }\n    }\n\n    static int retirer(int stock, int quantite) {\n        return stock - quantite;\n    }\n}", indice: "Trois morceaux : la classe d'exception, <code>throws</code> et <code>throw</code> dans <code>retirer</code>, <code>try</code> / <code>catch</code> dans <code>main</code>, autour de l'appel.", corrige: { code: "import java.util.Scanner;\n\nclass StockInsuffisantException extends Exception {\n    public StockInsuffisantException(String message) {\n        super(message);\n    }\n}\n\npublic class Main {\n    static Scanner sc = new Scanner(System.in);\n\n    public static void main(String[] args) {\n        int stock = 20;\n        for (int client = 1; client <= 2; client++) {\n            System.out.println(\"Quantité à retirer ?\");\n            int quantite = sc.nextInt();\n            sc.nextLine();\n            try {\n                stock = retirer(stock, quantite);\n                System.out.println(\"Il reste \" + stock);\n            } catch (StockInsuffisantException e) {\n                System.out.println(e.getMessage());\n            }\n        }\n    }\n\n    static int retirer(int stock, int quantite) throws StockInsuffisantException {\n        if (quantite > stock) {\n            throw new StockInsuffisantException(\"Stock insuffisant\");\n        }\n        return stock - quantite;\n    }\n}", sortie: "Quantité à retirer ?\nStock insuffisant\nQuantité à retirer ?\nIl reste 15", html: "Sortie obtenue en tapant <code>30 ⏎ 5 ⏎</code> : le premier retrait est refusé, le stock reste à 20, et le programme continue avec le client suivant." } },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2022-2023\">DS 2022-2023</a>, exercice II : essaie-le dans Khint." },
        { type: "depliable", genre: "examen", titre: "Deux précisions pour l'examen", blocs: [
          { type: "texte", html: "Oublier <code>throws</code> dans la signature de <code>retirer</code> donne le même message « unreported exception », sur la ligne du <code>throw</code>, accompagné d'un second sur la ligne du <code>catch</code> (« is never thrown » : « jamais lancée »)." },
          { type: "attention", html: "Et <code>ArithmeticException</code>, au module 6 ? Elle appartient à une famille à part (<code>RuntimeException</code>), que Java n'oblige ni à rattraper ni à annoncer." }
        ] }
      ]
    }
  ],
  retenir: [
    "<code>throw new …</code> lance ; <code>throws</code>, dans la signature, annonce.",
    "Sa propre exception : une classe qui <code>extends Exception</code>, avec <code>super(message)</code>.",
    "Celui qui appelle rattrape avec <code>try</code> / <code>catch</code>."
  ],
  test: [
    { type: "quiz", question: "Dans une signature, quel mot annonce une exception possible ?", options: [
      { t: "<code>throw</code>", pourquoi: "<code>throw</code>, sans s, lance l'exception dans le corps de la méthode." },
      { t: "<code>throws</code>", ok: true, pourquoi: "Exact : <code>throws</code>, suivi du type de l'exception." },
      { t: "<code>catch</code>", pourquoi: "<code>catch</code> rattrape, chez celui qui appelle." }
    ] },
    { type: "predire", rappel: "m06-l06", code: "int zero = 0;\ntry {\n    System.out.println(\"A\");\n    System.out.println(10 / zero);\n    System.out.println(\"B\");\n} catch (ArithmeticException ex) {\n    System.out.println(\"C\");\n}\nSystem.out.println(\"D\");", reponse: "A\nC\nD", explication: "La division par zéro saute dans le <code>catch</code> : pas de B. Après le <code>try</code> / <code>catch</code>, le programme continue : D." }
  ]
});
