JR.lecon({
  id: "m07-l05",
  titre: "Une classe complète, comme au DS",
  duree: 7,
  objectif: "Assembler une classe entière sur une feuille : attributs, constructeurs, accesseurs.",
  sections: [
    {
      titre: "Le problème",
      blocs: [
        { type: "pourquoi", html: "Au DS, on te demande une classe entière : attributs, accesseurs, constructeur avec et sans paramètre. Tu connais chaque morceau. Reste à les <strong>assembler</strong>, sans compilateur." },
        { type: "illus", ascii: "┌ class Livre ────────────────────────┐\n│ 1. attributs      private …         │\n│ 2. constructeurs  Livre()           │\n│                   Livre(…)          │\n│ 3. accesseurs     get… / set…       │\n└─────────────────────────────────────┘", legende: "Trois étages, toujours dans cet ordre." }
      ]
    },
    {
      titre: "Trois étages, trois étapes",
      blocs: [
        { type: "versions", run: "fichier", etapes: [
          { titre: "1. Attributs", ajout: "Étage 1 : les attributs, tous <code>private</code> (état : <code>'N'</code> neuf, <code>'U'</code> usé).", surligne: [2, 3], code: "class Livre {\n    private String titre;\n    private char etat;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        System.out.println(\"Une fiche vierge\");\n    }\n}", sortie: "Une fiche vierge" },
          { titre: "2. Constructeurs", ajout: "Étage 2 : deux constructeurs, l'un vide, l'autre qui remplit tout.", surligne: [5, 7, 8, 9, 10], code: "class Livre {\n    private String titre;\n    private char etat;\n\n    public Livre() { }\n\n    public Livre(String titre, char etat) {\n        this.titre = titre;\n        this.etat = etat;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        Livre livre2 = new Livre(\"Une si longue lettre\", 'N');\n        System.out.println(\"Deux fiches\");\n    }\n}", sortie: "Deux fiches" },
          { titre: "3. Accesseurs", ajout: "Étage 3 : par attribut, un <code>get…</code> qui rend la valeur, un <code>set…</code> qui la remplace. Au DS, « accesseurs » désigne les deux.", surligne: [12, 13, 14, 15], code: "class Livre {\n    private String titre;\n    private char etat;\n\n    public Livre() { }\n\n    public Livre(String titre, char etat) {\n        this.titre = titre;\n        this.etat = etat;\n    }\n\n    public String getTitre() { return titre; }\n    public void setTitre(String titre) { this.titre = titre; }\n    public char getEtat() { return etat; }\n    public void setEtat(char etat) { this.etat = etat; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n        livre1.setTitre(\"Sous l'orage\");\n        livre1.setEtat('U');\n        Livre livre2 = new Livre(\"Une si longue lettre\", 'N');\n        System.out.println(livre1.getTitre() + \" (\" + livre1.getEtat() + \")\");\n        System.out.println(livre2.getTitre() + \" (\" + livre2.getEtat() + \")\");\n    }\n}", sortie: "Sous l'orage (U)\nUne si longue lettre (N)" }
        ] },
        { type: "ordre", run: "fichier", question: "Remets cette classe dans l'ordre du plan (constructeur vide d'abord, <code>get</code> avant <code>set</code>).", lignes: ["class Livre {", "    private String titre;", "    public Livre() { }", "    public Livre(String titre) { this.titre = titre; }", "    public String getTitre() { return titre; }", "    public void setTitre(String titre) { this.titre = titre; }", "}"], explication: "Toujours le même ordre, pour ne rien oublier." }
      ]
    },
    {
      titre: "Le constructeur sans paramètre",
      blocs: [
        { type: "texte", html: "Le <strong>constructeur sans paramètre</strong>, <code>public Livre() { }</code>, fabrique une fiche vierge, à remplir avec <code>set…</code>. Dès que tu écris un autre constructeur, celui que Java offrait disparaît (<a href=\"lecon.html?l=m06-l03\">module 6</a>) : écris-le toi-même." },
        { type: "simple", html: "<p>À la bibliothèque, deux possibilités : on te tend une fiche vierge à remplir (sans paramètre), ou une fiche déjà remplie d'après la couverture du livre (avec paramètres). Les deux sont des fiches valables.</p>" },
        { type: "trous", run: "classe", contexte: "private String auteur;", question: "Complète le <code>get</code> et le <code>set</code>.", code: "public String ___() { return auteur; }\npublic void setAuteur(String auteur) { ___.auteur = auteur; }", reponses: [["getAuteur"], ["this"]], explication: "<code>get</code> ou <code>set</code>, puis le nom de l'attribut avec une majuscule. <code>this.auteur</code> : l'attribut." },
        { type: "depliable", genre: "plus", titre: "L'erreur à reconnaître", blocs: [
          { type: "erreur", run: "erreur-fichier", code: "class Livre {\n    private String titre;\n\n    public Livre(String titre) {\n        this.titre = titre;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Livre livre1 = new Livre();\n    }\n}", message: "error: constructor Livre in class Livre cannot be applied to given types;", explication: "Traduction : « le constructeur Livre ne peut pas être appliqué aux types donnés ». La classe n'a que le constructeur à un paramètre : <code>new Livre()</code> n'en trouve aucun qui convienne. Il manque <code>public Livre() { }</code>." }
        ] }
      ]
    },
    {
      titre: "Et une classe abstraite ?",
      blocs: [
        { type: "texte", html: "Une <strong>classe abstraite</strong> (<code>abstract class</code>) est un modèle : <code>new Document(…)</code> est refusé. Elle a pourtant un constructeur, que ses filles appellent avec <code>super(…)</code>." },
        { type: "code", run: "fichier", copier: false, code: "abstract class Document {\n    protected String titre;\n\n    Document(String titre) { this.titre = titre; }\n}\n\nclass Revue extends Document {\n    Revue(String titre) { super(titre); }\n}", lignes: ["abstract : pas de new Document(…).", null, null, "Un constructeur, écrit pour les filles.", null, null, null, "La fille l'appelle : il remplit titre.", null] }
      ]
    },
    {
      titre: "À toi, sur une feuille",
      blocs: [
        { type: "exo", niveau: "creer", run: "fichier", copier: false, enonce: "Écris d'abord <strong>sur une feuille</strong>, puis compare : une classe <code>Produit</code> avec <code>reference</code> et <code>nom</code> (<code>String</code>), <code>prix</code> (<code>double</code>) et <code>categorie</code> (<code>char</code>), les accesseurs, un constructeur avec et sans paramètre.", indice: "Suis le plan : 4 attributs <code>private</code>, 2 constructeurs, puis 4 <code>get…</code> et 4 <code>set…</code>. Le type de retour d'un <code>get</code> est celui de son attribut.", corrige: { code: "class Produit {\n    private String reference;\n    private String nom;\n    private double prix;\n    private char categorie;\n\n    public Produit() { }\n\n    public Produit(String reference, String nom, double prix, char categorie) {\n        this.reference = reference;\n        this.nom = nom;\n        this.prix = prix;\n        this.categorie = categorie;\n    }\n\n    public String getReference() { return reference; }\n    public void setReference(String reference) { this.reference = reference; }\n    public String getNom() { return nom; }\n    public void setNom(String nom) { this.nom = nom; }\n    public double getPrix() { return prix; }\n    public void setPrix(double prix) { this.prix = prix; }\n    public char getCategorie() { return categorie; }\n    public void setCategorie(char categorie) { this.categorie = categorie; }\n}" } },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2021-2022\">DS 2021-2022</a> (exercice I, questions 8 à 10 ; exercice II, question 1) et au <a href=\"epreuve.html?e=ds-2022-2023\">DS 2022-2023</a> (exercice III, question 1) : essaie-les dans Khint." }
      ]
    }
  ],
  retenir: [
    "Trois étages : attributs <code>private</code>, constructeurs, accesseurs.",
    "Dès qu'il y a un autre constructeur, celui sans paramètre s'écrit à la main.",
    "Une classe abstraite a un constructeur : ses filles l'appellent avec <code>super(…)</code>."
  ],
  test: [
    { type: "quiz", question: "Qui peut appeler le constructeur de <code>abstract class Document</code> ?", options: [
      { t: "<code>main</code>, avec <code>new Document(\"Atlas\")</code>", pourquoi: "Non : la classe est abstraite, <code>new Document(…)</code> est refusé." },
      { t: "Une classe fille, avec <code>super(titre)</code>", ok: true, pourquoi: "« Abstraite » interdit <code>new</code>, pas le constructeur." },
      { t: "Personne : elle n'a pas de constructeur", pourquoi: "Si : « abstraite » veut dire « pas de <code>new</code> », et non « pas de constructeur »." }
    ] },
    { type: "quiz", rappel: "m06-l03", question: "Lequel est un constructeur sans paramètre de <code>Livre</code> ?", options: [
      { t: "<code>public void Livre() { }</code>", pourquoi: "Avec <code>void</code>, c'est une méthode ordinaire, pas un constructeur." },
      { t: "<code>public Livre() { }</code>", ok: true, pourquoi: "Le nom de la classe, aucun type de retour." }
    ] }
  ]
});
