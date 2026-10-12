JR.lecon({
  id: "m07-l07",
  titre: "Des classes qui se connaissent",
  duree: 7,
  objectif: "Traduire « appartient à » et « contient plusieurs » en Java.",
  sections: [
    {
      titre: "De l'énoncé aux classes",
      blocs: [
        { type: "pourquoi", html: "« Chaque livre est rangé dans un et un seul rayon. À l'inverse, un rayon contient plusieurs livres. » Comment écrire ces liens ?" },
        { type: "illus", ascii: " L'énoncé dit…                 Tu écris…\n ───────────────────────────   ────────────────\n « un livre décrit par… »      class Livre\n « son titre, son auteur »     des attributs\n « rangé dans un rayon »       Rayon rayon;\n « contient plusieurs livres » une liste\n                               de Livre", legende: "« Décrit par » : une classe. Ses caractéristiques et ses liens : des attributs." }
      ]
    },
    {
      titre: "« Appartient à » : un attribut objet",
      blocs: [
        { type: "texte", html: "Un <strong>attribut objet</strong> est un attribut dont le type est une de tes classes : dans <code>Livre</code>, <code>private Rayon rayon;</code> est une télécommande vers <em>son</em> rayon. C'est « a un », et non « est un » (<code>extends</code>)." },
        { type: "code", run: "fichier", code: "class Rayon {\n    private String nom;\n\n    public Rayon(String nom) { this.nom = nom; }\n    public String getNom() { return nom; }\n}\n\nclass Livre {\n    private Rayon rayon;\n\n    public Rayon getRayon() { return rayon; }\n    public void setRayon(Rayon rayon) { this.rayon = rayon; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        livre1.setRayon(new Rayon(\"Romans\"));\n        System.out.println(livre1.getRayon().getNom());\n    }\n}", sortie: "Romans", surligne: [9, 19], lignes: [null, null, null, null, null, null, null, null, "L'attribut objet : « un livre est rangé dans un rayon ».", null, "Son get et son set, comme pour tout attribut.", null, null, null, null, null, null, "On relie le livre à son rayon.", "Du livre, on suit la télécommande jusqu'à son rayon, puis on lit son nom.", null, null] }
      ]
    },
    {
      titre: "« Plusieurs » : une liste",
      blocs: [
        { type: "texte", html: "Une <strong><code>ArrayList&lt;Livre&gt;</code></strong> est une liste d'objets qui grandit : entre <code>&lt; &gt;</code>, le type des éléments ; <code>add(…)</code> ajoute, <code>size()</code> compte. Le <strong>for-each</strong>, <code>for (Livre livre : liste)</code>, se lit « pour chaque livre de la liste »." },
        { type: "versions", run: "fichier", contexte: "import java.util.ArrayList;\n\nclass Livre {\n    private String titre;\n\n    public Livre(String titre) { this.titre = titre; }\n    public String getTitre() { return titre; }\n}\n", etapes: [
          { titre: "1. La liste", ajout: "« Copier » ajoute <code>import java.util.ArrayList;</code> et la classe <code>Livre</code>.", surligne: [2, 4], code: "class Rayon {\n    private ArrayList<Livre> livres = new ArrayList<>();\n\n    public ArrayList<Livre> getLivres() { return livres; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Rayon romans = new Rayon();\n        romans.getLivres().add(new Livre(\"Sous l'orage\"));\n        romans.getLivres().add(new Livre(\"Une si longue lettre\"));\n        System.out.println(romans.getLivres().size() + \" livres\");\n    }\n}", sortie: "2 livres" },
          { titre: "2. Afficher la liste", ajout: "Une méthode <code>static</code> parcourt la liste avec un for-each.", surligne: [8, 9, 10, 11, 12], code: "class Rayon {\n    private ArrayList<Livre> livres = new ArrayList<>();\n\n    public ArrayList<Livre> getLivres() { return livres; }\n}\n\npublic class Main {\n    public static void afficherLivres(Rayon R) {\n        for (Livre livre : R.getLivres()) {\n            System.out.println(livre.getTitre());\n        }\n    }\n\n    public static void main(String[] args) {\n        Rayon romans = new Rayon();\n        romans.getLivres().add(new Livre(\"Sous l'orage\"));\n        romans.getLivres().add(new Livre(\"Une si longue lettre\"));\n        afficherLivres(romans);\n    }\n}", sortie: "Sous l'orage\nUne si longue lettre" }
        ] },
        { type: "simple", html: "<p>Pense à l'étiquette collée au dos d'un livre : elle dit dans quel rayon il se range (l'attribut objet). Et le rayon ne « contient » pas les livres dans sa boîte : il tient une <em>liste</em> qui dit lesquels sont chez lui.</p>" },
        { type: "attention", html: "Sans <code>= new ArrayList&lt;&gt;()</code>, ça compile, mais le premier <code>add</code> s'arrête avec <code>NullPointerException</code> : la télécommande ne désigne aucune liste (<code>null</code>)." },
        { type: "trous", run: "fichier", contexte: "import java.util.ArrayList;\n\nclass Livre {\n    private String titre;\n    public String getTitre() { return titre; }\n}\n\nclass Rayon {\n    private ArrayList<Livre> livres = new ArrayList<>();\n    public ArrayList<Livre> getLivres() { return livres; }\n}\n", question: "Complète le for-each de <code>afficherLivres</code>.", code: "public class Main {\n    public static void afficherLivres(Rayon R) {\n        for (___ livre : R.___()) {\n            System.out.println(livre.getTitre());\n        }\n    }\n}", reponses: [["Livre"], ["getLivres"]], explication: "À gauche des deux-points, le type et le nom d'un élément ; à droite, la liste." },
        { type: "depliable", genre: "plus", titre: "Tableau ou ArrayList ?", blocs: [
          { type: "compare", gauche: { titre: "Tableau", html: "Taille fixée à la création : <code>T[i]</code>, <code>T.length</code>." }, droite: { titre: "ArrayList", html: "Grandit à chaque <code>add</code> : <code>get(i)</code>, <code>size()</code>." }, conclusion: "Quand l'énoncé ne dit pas combien il y a d'éléments, la liste convient mieux." }
        ] }
      ]
    },
    {
      titre: "À toi, sur une feuille",
      blocs: [
        { type: "exo", niveau: "creer", run: "fichier", copier: false, enonce: "<strong>Sur une feuille</strong>, écris les deux classes en entier, avec leurs liens : <code>Livre</code> (<code>titre</code>, <code>rayon</code>) et <code>Rayon</code> (<code>nom</code>, <code>livres</code>). Pour chacune : constructeur sans paramètre, <code>get</code> et <code>set</code> de chaque attribut. Puis compare.", indice: "Le plan en trois étages. Un lien est un attribut comme un autre : il a son <code>get</code> et son <code>set</code>. N'oublie ni l'<code>import</code>, ni <code>new ArrayList&lt;&gt;()</code>.", corrige: { code: "import java.util.ArrayList;\n\nclass Livre {\n    private String titre;\n    private Rayon rayon;\n\n    public Livre() { }\n\n    public String getTitre() { return titre; }\n    public void setTitre(String titre) { this.titre = titre; }\n    public Rayon getRayon() { return rayon; }\n    public void setRayon(Rayon rayon) { this.rayon = rayon; }\n}\n\nclass Rayon {\n    private String nom;\n    private ArrayList<Livre> livres = new ArrayList<>();\n\n    public Rayon() { }\n\n    public String getNom() { return nom; }\n    public void setNom(String nom) { this.nom = nom; }\n    public ArrayList<Livre> getLivres() { return livres; }\n    public void setLivres(ArrayList<Livre> livres) { this.livres = livres; }\n}" } },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2022-2023\">DS 2022-2023</a>, exercice III, questions 1 et 5 : essaie-les dans Khint après la <a href=\"lecon.html?l=m07-l08\">leçon suivante</a>." }
      ]
    }
  ],
  retenir: [
    "« Appartient à un » : un attribut dont le type est une de tes classes.",
    "« Plusieurs » : une <code>ArrayList</code>, créée avec <code>new</code>, parcourue avec un for-each.",
    "Un lien est un attribut : il a son <code>get</code> et son <code>set</code>."
  ],
  test: [
    { type: "quiz", question: "« Un club compte plusieurs joueurs. » Quel attribut dans <code>Club</code> ?", options: [
      { t: "<code>private Joueur joueur;</code>", pourquoi: "Cet attribut ne désigne qu'un seul joueur." },
      { t: "<code>private ArrayList&lt;Joueur&gt; joueurs = new ArrayList&lt;&gt;();</code>", ok: true, pourquoi: "Exact : « plusieurs », c'est une liste." }
    ] },
    { type: "quiz", rappel: "m06-l05", question: "Laquelle de ces phrases se traduit par <code>extends</code> ?", options: [
      { t: "Une revue est un document", ok: true, pourquoi: "Exact : « est un », c'est l'héritage." },
      { t: "Un livre est rangé dans un rayon", pourquoi: "« Rangé dans » : un attribut objet (« a un »), pas un héritage." }
    ] }
  ]
});
