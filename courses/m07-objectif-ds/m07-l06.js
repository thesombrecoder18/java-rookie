JR.lecon({
  id: "m07-l06",
  titre: "Des méthodes static qui reçoivent un objet : initialiser et afficher",
  duree: 7,
  objectif: "Comprendre comment une méthode void remplit un objet reçu en paramètre.",
  sections: [
    {
      titre: "Le problème",
      blocs: [
        { type: "pourquoi", html: "Au DS, la signature est imposée, par exemple <code>public static void initialiserLivre(Livre L)</code>. <code>void</code> : elle ne rend rien. Comment le livre créé dans <code>main</code> se retrouve-t-il rempli ?" },
        { type: "illus", ascii: "main :              livre1 ══╗\n                             ╠══▶ ┌────────────────┐\ninitialiserLivre :  L ═══════╝    │ titre : \"…\"    │\n                                  └────────────────┘", legende: "Deux télécommandes, un seul objet." },
        { type: "texte", html: "Un paramètre de type classe reçoit une <strong>copie de la télécommande</strong> (la référence), pas une copie de l'objet : comme <code>e2 = e</code> au <a href=\"lecon.html?l=m06-l02\">module 6</a>." }
      ]
    },
    {
      titre: "Une valeur ou une télécommande ?",
      blocs: [
        { type: "predire", run: "fichier", contexte: "class Livre {\n    private int pages;\n\n    public int getPages() { return pages; }\n    public void setPages(int pages) { this.pages = pages; }\n}\n", question: "Que va afficher ce programme ?", code: "public class Main {\n    public static void ajouter(int pages) {\n        pages = pages + 10;\n    }\n\n    public static void ajouter(Livre L) {\n        L.setPages(L.getPages() + 10);\n    }\n\n    public static void main(String[] args) {\n        int pages = 200;\n        ajouter(pages);\n        System.out.println(pages);\n\n        Livre livre1 = new Livre();\n        livre1.setPages(200);\n        ajouter(livre1);\n        System.out.println(livre1.getPages());\n    }\n}", reponse: "200\n210", explication: "Un <code>int</code> : la méthode reçoit une copie de la valeur, la boîte de <code>main</code> ne change pas. Un objet : une copie de la télécommande, le vrai objet change." },
        { type: "simple", html: "<p>Tu prêtes un double de la clé de ta chambre : la personne entre et range, et c'est bien <em>ta</em> chambre qui est rangée. Si tu lui donnes la photocopie d'une note, elle peut gribouiller dessus : ton original ne change pas.</p>" }
      ]
    },
    {
      titre: "Afficher, puis initialiser",
      blocs: [
        { type: "texte", html: "Ces méthodes sont <code>static</code>, dans <code>Main</code> : l'objet leur arrive <strong>en paramètre</strong> (<code>afficherLivre(livre1)</code>, pas <code>livre1.afficher()</code>). Les attributs <code>private</code> leur sont interdits : elles passent par <code>get…</code> et <code>set…</code>." },
        { type: "code", run: "fichier", titre: "Afficher (la classe Livre de la leçon précédente est ajoutée par « Copier »)", contexte: "class Livre {\n    private String titre;\n    private char etat;\n\n    public Livre() { }\n\n    public Livre(String titre, char etat) {\n        this.titre = titre;\n        this.etat = etat;\n    }\n\n    public String getTitre() { return titre; }\n    public void setTitre(String titre) { this.titre = titre; }\n    public char getEtat() { return etat; }\n    public void setEtat(char etat) { this.etat = etat; }\n}\n", surligne: [2, 3, 4, 5], code: "public class Main {\n    public static void afficherLivre(Livre L) {\n        System.out.println(\"Titre : \" + L.getTitre());\n        System.out.println(\"État : \" + L.getEtat());\n    }\n\n    public static void main(String[] args) {\n        Livre livre1 = new Livre(\"Sous l'orage\", 'U');\n        afficherLivre(livre1);\n    }\n}", sortie: "Titre : Sous l'orage\nÉtat : U" },
        { type: "code", run: "fichier", titre: "Initialiser deux livres · saisie : Sous l'orage ⏎ U ⏎ Une si longue lettre ⏎ N ⏎", entree: "Sous l'orage\nU\nUne si longue lettre\nN\n", contexte: "import java.util.Scanner;\n\nclass Livre {\n    private String titre;\n    private char etat;\n\n    public Livre() { }\n\n    public String getTitre() { return titre; }\n    public void setTitre(String titre) { this.titre = titre; }\n    public char getEtat() { return etat; }\n    public void setEtat(char etat) { this.etat = etat; }\n}\n", surligne: [2, 6, 8], code: "public class Main {\n    static Scanner sc = new Scanner(System.in);\n\n    public static void initialiserLivre(Livre L) {\n        System.out.println(\"Titre ?\");\n        L.setTitre(sc.nextLine());\n        System.out.println(\"État (N/U) ?\");\n        L.setEtat(sc.nextLine().charAt(0));\n    }\n\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        Livre livre2 = new Livre();\n        initialiserLivre(livre1);\n        initialiserLivre(livre2);\n        System.out.println(livre1.getTitre() + \" (\" + livre1.getEtat() + \")\");\n        System.out.println(livre2.getTitre() + \" (\" + livre2.getEtat() + \")\");\n    }\n}", sortie: "Titre ?\nÉtat (N/U) ?\nTitre ?\nÉtat (N/U) ?\nSous l'orage (U)\nUne si longue lettre (N)" },
        { type: "texte", html: "<code>sc</code>, déclaré dans la classe, hors des méthodes, est partagé par toutes. <code>sc.nextLine().charAt(0)</code> lit un <code>char</code> : le premier caractère de la ligne. Jamais <code>next()</code> : il laisserait le ⏎ en attente, et le titre suivant serait lu vide (<a href=\"lecon.html?l=m03-l04\">module 3</a>)." },
        { type: "depliable", genre: "outil", titre: "Pourquoi un seul Scanner ?", blocs: [
          { type: "attention", html: "Ne crée pas un <code>new Scanner(System.in)</code> dans chaque méthode. Quand la saisie est fournie d'un coup (onglet STDIN de OneCompiler), le premier lecteur emporte tout, et le second s'arrête avec <code>NoSuchElementException</code> (« aucun élément à lire »). Et ne le ferme pas dans la méthode : <code>close()</code> ferme aussi le clavier, et l'appel suivant ne pourrait plus rien lire. (La correction du DS appelle ce lecteur <code>clavier</code>.)" }
        ] }
      ]
    },
    {
      titre: "Le piège : new dans la méthode",
      blocs: [
        { type: "attention", html: "N'écris pas <code>L = new Livre();</code> dans la méthode : <code>L</code> désignerait un <strong>nouvel</strong> objet, et celui de <code>main</code> resterait vide." },
        { type: "trous", run: "fichier", contexte: "import java.util.Scanner;\n\nclass Livre {\n    private String auteur;\n    private char etat;\n\n    public void setAuteur(String auteur) { this.auteur = auteur; }\n    public void setEtat(char etat) { this.etat = etat; }\n}\n", question: "Complète la saisie.", code: "public class Main {\n    static Scanner sc = new Scanner(System.in);\n\n    public static void initialiserLivre(Livre L) {\n        L.___(sc.nextLine());\n        L.setEtat(sc.nextLine().___(0));\n    }\n}", reponses: [["setAuteur"], ["charAt"]], explication: "<code>L.auteur = …</code> serait refusé (<code>private</code>). <code>charAt(0)</code> garde le premier caractère." }
      ]
    },
    {
      titre: "À toi, sur une feuille",
      blocs: [
        { type: "exo", niveau: "creer", run: "fichier", entree: "Sous l'orage\nSeydou Badian\nU\nUne si longue lettre\nMariama Bâ\nN\n", contexte: "import java.util.Scanner;\n\nclass Livre {\n    private String titre;\n    private String auteur;\n    private char etat;\n\n    public String getTitre() { return titre; }\n    public void setTitre(String titre) { this.titre = titre; }\n    public String getAuteur() { return auteur; }\n    public void setAuteur(String auteur) { this.auteur = auteur; }\n    public char getEtat() { return etat; }\n    public void setEtat(char etat) { this.etat = etat; }\n}\n", enonce: "Le livre a aussi un <code>auteur</code>. <strong>Sur une feuille</strong>, récris <code>initialiserLivre</code> et <code>afficherLivre</code> avec l'auteur, puis compare.", indice: "L'auteur se lit comme le titre, avec <code>sc.nextLine()</code>, avant l'état.", corrige: { code: "public class Main {\n    static Scanner sc = new Scanner(System.in);\n\n    public static void initialiserLivre(Livre L) {\n        System.out.println(\"Titre ?\");\n        L.setTitre(sc.nextLine());\n        System.out.println(\"Auteur ?\");\n        L.setAuteur(sc.nextLine());\n        System.out.println(\"État (N/U) ?\");\n        L.setEtat(sc.nextLine().charAt(0));\n    }\n\n    public static void afficherLivre(Livre L) {\n        System.out.println(\"Titre : \" + L.getTitre());\n        System.out.println(\"Auteur : \" + L.getAuteur());\n        System.out.println(\"État : \" + L.getEtat());\n    }\n\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        Livre livre2 = new Livre();\n        initialiserLivre(livre1);\n        initialiserLivre(livre2);\n        afficherLivre(livre1);\n        afficherLivre(livre2);\n    }\n}", sortie: "Titre ?\nAuteur ?\nÉtat (N/U) ?\nTitre ?\nAuteur ?\nÉtat (N/U) ?\nTitre : Sous l'orage\nAuteur : Seydou Badian\nÉtat : U\nTitre : Une si longue lettre\nAuteur : Mariama Bâ\nÉtat : N", html: "Le <code>main</code> prouve que la méthode sert deux fois de suite. Saisie : <code>Sous l'orage ⏎ Seydou Badian ⏎ U ⏎ Une si longue lettre ⏎ Mariama Bâ ⏎ N ⏎</code>." } },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2021-2022\">DS 2021-2022</a> (exercice II, questions 2 et 3) et au <a href=\"epreuve.html?e=ds-2022-2023\">DS 2022-2023</a> (exercice III, questions 2 et 4) : essaie-les dans Khint." },
        { type: "depliable", genre: "examen", titre: "Deux conseils pour lire le sujet", blocs: [
          { type: "texte", html: "Recopie la signature du sujet telle quelle : même nom, même paramètre. Et « initialiser dynamiquement » n'est pas un terme précis de Java : on le comprend comme « pendant l'exécution », donc au clavier, avec <code>Scanner</code>." }
        ] }
      ]
    }
  ],
  retenir: [
    "Une méthode qui reçoit un objet reçoit sa télécommande : elle modifie le vrai objet.",
    "Méthode <code>static</code> : l'objet arrive en paramètre, et on passe par <code>get…</code> et <code>set…</code>.",
    "Un seul <code>static Scanner sc</code> ; tout se lit avec <code>sc.nextLine()</code>."
  ],
  test: [
    { type: "quiz", run: "fichier", contexte: "class Livre {\n    private String titre;\n\n    public String getTitre() { return titre; }\n    public void setTitre(String titre) { this.titre = titre; }\n}\n", question: "Qu'affiche ce programme ?", code: "public class Main {\n    public static void initialiserLivre(Livre L) {\n        L = new Livre();\n        L.setTitre(\"Sous l'orage\");\n    }\n\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        initialiserLivre(livre1);\n        System.out.println(livre1.getTitre());\n    }\n}", options: [
      { t: "Sous l'orage", pourquoi: "Non : le titre a été rangé dans un autre objet, créé dans la méthode." },
      { t: "null", ok: true, pourquoi: "Exact : <code>L</code> désigne un nouvel objet ; celui de <code>main</code> reste vide." }
    ] },
    { type: "quiz", rappel: "m05-l02", question: "Dans <code>afficherLivre(livre1);</code>, que sont <code>livre1</code> et le <code>L</code> de la définition ?", options: [
      { t: "<code>livre1</code> est l'argument, <code>L</code> le paramètre", ok: true, pourquoi: "Exact : l'argument à l'appel, le paramètre dans la définition." },
      { t: "<code>livre1</code> est le paramètre, <code>L</code> l'argument", pourquoi: "C'est l'inverse : le paramètre est la variable de la définition." }
    ] }
  ]
});
