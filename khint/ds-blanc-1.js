/* Corrections de l'épreuve blanche n° 1 (format : docs/format-epreuve.md).
   Sujet d'entraînement créé par Java Rookie : ce n'est PAS un sujet officiel.
   Chaque réponse est démontrée par une « preuve » compilée et exécutée (javac --release 21).
   Les constantes ci-dessous évitent de recopier dix fois les mêmes classes ; la fonction qui entoure le tout
   les garde privées à ce fichier. */
(function () {
  /* décale un morceau de 4 espaces pour le ranger dans une classe */
  const dans = (code) => code.split("\n").map((l) => (l ? "    " + l : l)).join("\n");

  /* une explication par ligne de code : celle dont le repère est dans la ligne, sinon rien (null) */
  const expliquer = (code, notes) => code.split("\n").map((l) => {
    const repere = Object.keys(notes).find((r) => l.includes(r));
    return repere ? notes[repere] : null;
  });

  /* ---------- Exercice I : les programmes du sujet ---------- */
  const Q1 = "int total = 0;\nfor (int i = 1; i <= 3; i++) ;\n{\n    total = total + 10;\n}\nSystem.out.println(total);";
  const Q1_SANS = "int total = 0;\nfor (int i = 1; i <= 3; i++)\n{\n    total = total + 10;\n}\nSystem.out.println(total);";
  const Q2 = "int n = 3;\nif (n > 0) {\n    String signe = \"positif\";\n}\nSystem.out.println(signe);";
  const Q2_OK = "int n = 3;\nString signe = \"nul ou négatif\";\nif (n > 0) {\n    signe = \"positif\";\n}\nSystem.out.println(signe);";
  const Q3 = "int i = 9;\nwhile (i != 0) {\n    i = i - 2;\n}\nSystem.out.println(i);";
  const Q3_OK = "int i = 9;\nwhile (i > 0) {\n    i = i - 2;\n}\nSystem.out.println(i);";
  const Q4 = "int[] t = {4, 8, 15};\nint s = 0;\nfor (int i = 0; i <= t.length; i++)\n    s = s + t[i];\nSystem.out.println(s);";
  const Q4_OK = "int[] t = {4, 8, 15};\nint s = 0;\nfor (int i = 0; i < t.length; i++)\n    s = s + t[i];\nSystem.out.println(s);";
  const Q5 = "int n = 5;\ndo {\n    System.out.print(n + \" \");\n    n--;\n} while (n > 5);";
  const Q5_WHILE = "int n = 5;\nwhile (n > 5) {\n    System.out.print(n + \" \");\n    n--;\n}\nSystem.out.println(\"fin\");";
  const Q6 = "int jour = 2;\nswitch (jour) {\n    case 1: System.out.print(\"lundi \");\n    case 2: System.out.print(\"mardi \");\n    case 3: System.out.print(\"mercredi \");\n    default: System.out.print(\"autre \");\n}";
  const Q6_BREAK = "int jour = 2;\nswitch (jour) {\n    case 1: System.out.print(\"lundi \"); break;\n    case 2: System.out.print(\"mardi \"); break;\n    case 3: System.out.print(\"mercredi \"); break;\n    default: System.out.print(\"autre \");\n}";
  const Q7 = "int i = 5;\nint a = i++;\nint b = ++i;\nSystem.out.println(a + \" \" + b + \" \" + i);";
  const produit = (constructeurVide) => `class Produit {
    private String nom;
    private int prix;
${constructeurVide ? "\n    public Produit() {\n    }\n" : ""}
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
}`;
  const Q8 = produit(false);
  const Q8_OK = produit(true);

  /* ---------- Exercice II : une question = une ligne du sujet ---------- */
  const C1 = "int a = 2000000000; long b = 2000000000; long s = a + b;";
  const C2 = "short a = 10; byte b = 5; short s = a + b;";
  const C3 = "int a = 200; byte s = (byte) a;";
  const C4 = "char c = 'A'; int n = 2; char d = c + n;";
  const C5 = "double x = 7.9; int n = (int) x;";
  const afficher = (ligne, nom) => ligne + "\nSystem.out.println(" + nom + ");";

  /* ---------- Exercice III : l'exception personnalisée ---------- */
  const EXCEPTION = `class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
}`;
  const DECISION = `static String decision(int note) throws NoteInvalideException {
    if (note < 0 || note > 20) {
        throw new NoteInvalideException("Attention : note invalide");
    }
    if (note >= 10) {
        return "Admis";
    }
    return "Ajourné";
}`;
  const MAIN_NOTE = `public static void main(String[] args) {
    System.out.print("Saisir la note de Fatou : ");
    int note = sc.nextInt();
    sc.nextLine();
    try {
        String resultat = decision(note);
        System.out.println("Résultat : " + resultat);
    } catch (NoteInvalideException e) {
        System.out.println(e.getMessage());
    }
}`;
  const NOTE = `import java.util.Scanner;

${EXCEPTION}

public class Main {
    static Scanner sc = new Scanner(System.in);

${dans(MAIN_NOTE)}

${dans(DECISION)}
}`;
  /* les deux oublis classiques : pas de try/catch dans main ; pas de throws dans la signature de decision */
  const NOTE_SANS_TRY = NOTE.replace(/        try \{\n            (.*)\n            (.*)\n        \} catch[\s\S]*?\n        \}\n/, "        $1\n        $2\n");
  const NOTE_SANS_THROWS = NOTE.replace(" throws NoteInvalideException {", " {");
  const SUJET_NOTE = `import java.util.Scanner;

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
}`;
  const INVITE = "Saisir la note de Fatou : ";
  const noteSaisie = (saisie, ligne) => ({ type: "sortie", run: "fichier", code: NOTE, entree: saisie + "\n", sortie: INVITE + ligne });

  /* ---------- Exercice IV : le club de sport ---------- */
  const ADHERENT = `class Adherent {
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
}`;
  const ACTIVITE = `class Activite {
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
}`;
  const INSCRIPTION = `class Inscription {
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
}`;
  const CLASSES = [ADHERENT, ACTIVITE, INSCRIPTION].join("\n\n");
  const IMPORTS = "import java.util.ArrayList;\nimport java.util.Scanner;\n\n";

  const INIT_ACTIVITE = `public static void initialiserActivite(Activite act) {
    System.out.print("Code : ");
    act.setCode(sc.nextLine());
    System.out.print("Nom : ");
    act.setNom(sc.nextLine());
    System.out.print("Tarif par mois : ");
    act.setTarif(sc.nextInt());
    sc.nextLine();
}`;
  const INSCRIRE = `public static void inscrire(Adherent ad, Activite act) {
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
}`;
  const AFFICHER = `public static void afficherInscriptions(Adherent ad) {
    System.out.println("Inscriptions de " + ad.getPrenom() + " " + ad.getNom() + " :");
    for (Inscription ins : ad.getInscriptions()) {
        System.out.println(ins.getActivite().getNom() + " : " + ins.getNbMois() + " mois");
    }
}`;
  const MONTANT = `public static int montantTotal(Adherent ad) {
    int total = 0;
    for (Inscription ins : ad.getInscriptions()) {
        total = total + ins.getActivite().getTarif() * ins.getNbMois();
    }
    return total;
}`;
  /* un fichier complet : les classes, puis Main avec les méthodes choisies et le contenu de main */
  const programme = (methodes, corpsMain) => IMPORTS + CLASSES + `

public class Main {
    static Scanner sc = new Scanner(System.in);
${methodes.length ? "\n" + methodes.map(dans).join("\n\n") + "\n" : ""}
    public static void main(String[] args) {
${dans(dans(corpsMain))}
    }
}`;
  /* contexte invisible des extraits « classe » : les classes rangées dans Main, et le lecteur de clavier */
  const CONTEXTE_METHODES = dans(CLASSES.replace(/^class /gm, "static class ")) +
    "\n    static Scanner sc = new Scanner(System.in);\n";

  const AMINATA = `Adherent aminata = new Adherent();
aminata.setNumero(17);
aminata.setNom("SOW");
aminata.setPrenom("Aminata");`;
  /* une activité et une inscription écrites « en dur », pour tester l'affichage et le calcul sans clavier */
  const activiteFixe = (variable, code, nom, tarif) => `Activite ${variable} = new Activite();
${variable}.setCode("${code}");
${variable}.setNom("${nom}");
${variable}.setTarif(${tarif});`;
  const inscriptionFixe = (variable, activite, nbMois) => `Inscription ${variable} = new Inscription();
${variable}.setAdherent(aminata);
${variable}.setActivite(${activite});
${variable}.setNbMois(${nbMois});
aminata.getInscriptions().add(${variable});`;
  const DEUX_INSCRIPTIONS = [AMINATA, activiteFixe("natation", "NAT", "Natation", 5000), activiteFixe("basket", "BASK", "Basket", 3000),
    inscriptionFixe("i1", "natation", 3), inscriptionFixe("i2", "basket", 12)].join("\n");

  const MAIN_CLUB = `${AMINATA}

Activite natation = new Activite();
initialiserActivite(natation);
Activite basket = new Activite();
initialiserActivite(basket);

inscrire(aminata, natation);
inscrire(aminata, basket);

System.out.println();
afficherInscriptions(aminata);
System.out.println("Total à payer : " + montantTotal(aminata) + " FCFA");`;
  const CLUB = programme([INIT_ACTIVITE, INSCRIRE, AFFICHER, MONTANT], MAIN_CLUB);
  const SAISIE_CLUB = "NAT\nNatation\n5000\nBASK\nBasket\n3000\n15\n3\n12\n";
  const SORTIE_CLUB = "Code : Nom : Tarif par mois : Code : Nom : Tarif par mois : Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : Nombre de mois en Basket (1 à 12) : \nInscriptions de Aminata SOW :\nNatation : 3 mois\nBasket : 12 mois\nTotal à payer : 51000 FCFA";

  JR.epreuve({
    id: "ds-blanc-1",
    exercices: [
      {
        id: "ex1",
        titre: "Exercice I : Lire un programme",
        points: "4 points",
        methode: "Pour chaque programme, pose-toi deux questions, dans cet ordre : est-ce que <code>javac</code> l'accepte ? Si oui, que valent les variables, ligne après ligne ? Écris les valeurs au brouillon : ne calcule pas de tête.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", code: Q1 }
            ],
            essai: { type: "quiz", question: "Que fait le programme suivant ?", code: Q1, options: [
              { t: "Le programme affiche 30", pourquoi: "Ce serait vrai sans le <code>;</code> au bout de la ligne du <code>for</code>. Avec lui, le bloc entre accolades n'est plus dans la boucle." },
              { t: "Le programme affiche 10", ok: true, pourquoi: "La boucle tourne trois fois à vide. Le bloc entre accolades vient après : il est exécuté une seule fois." },
              { t: "Le compilateur signale une erreur", pourquoi: "Rien n'est interdit ici : une boucle vide est permise, et <code>i</code> n'est pas utilisée après la boucle." }
            ] },
            reponse: "Le programme affiche 10 (2e proposition) : le ; termine la boucle, le bloc entre accolades n'est exécuté qu'une fois.",
            correction: [
              { type: "texte", html: "Regarde le <code>;</code> à la fin de la ligne du <code>for</code>. Il est le <strong>corps</strong> de la boucle, c'est-à-dire ce qu'elle répète : ici, rien. La boucle tourne trois fois à vide." },
              { type: "texte", html: "Le bloc entre accolades vient <strong>après</strong> la boucle. Des accolades seules sont permises en Java : c'est un simple bloc, exécuté une fois. Donc <code>total = 0 + 10</code>." },
              { type: "code", titre: "Sans le ; le bloc redevient le corps de la boucle", code: Q1_SANS, sortie: "30" },
              { type: "attention", html: "Pourquoi pas d'erreur de compilation ? Parce que <code>i</code> n'est jamais utilisée après la boucle. Si le bloc contenait <code>total = total + i;</code>, <code>javac</code> refuserait le programme : <code>i</code> n'existe que dans le <code>for</code>." },
              { type: "cle", html: "Un <code>;</code> juste après la parenthèse d'un <code>for</code> vide la boucle. Ce qui suit n'est fait qu'une fois." }
            ],
            preuve: [
              { type: "sortie", code: Q1, sortie: "10" },
              { type: "sortie", code: Q1_SANS, sortie: "30" },
              { type: "erreur", code: Q1.replace("total + 10", "total + i"), message: "error: cannot find symbol" }
            ],
            lecons: ["m07-l01", "m04-l04"]
          },
          {
            id: "q2",
            numero: "2",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", run: "aucun", code: Q2 }
            ],
            essai: { type: "quiz", question: "Que fait le programme suivant ?", run: "aucun", code: Q2, options: [
              { t: "Le programme affiche positif", pourquoi: "Il faudrait que <code>signe</code> existe encore sur la dernière ligne. Elle est déclarée entre les accolades du <code>if</code> : elle disparaît à l'accolade fermante." },
              { t: "Le programme affiche null", pourquoi: "<code>null</code> est une valeur. Ici, la variable elle-même n'existe plus : <code>javac</code> ne sait pas de quoi on parle." },
              { t: "Le compilateur signale une erreur", ok: true, pourquoi: "<code>signe</code> est déclarée dans le bloc du <code>if</code>. Après l'accolade fermante, elle n'existe plus." }
            ] },
            reponse: "Le compilateur signale une erreur (3e proposition) : la variable signe n'existe qu'entre les accolades du if.",
            correction: [
              { type: "texte", html: "La <strong>portée</strong> d'une variable est l'ensemble des lignes où elle existe. Elle va de sa déclaration jusqu'à l'accolade fermante du bloc où elle est déclarée. <code>signe</code> naît dans le bloc du <code>if</code> et disparaît à son <code>}</code>." },
              { type: "erreur", code: Q2, message: "error: cannot find symbol\n  symbol:   variable signe", explication: "Traduction : « symbole introuvable, symbole : variable signe ». Sur la ligne du <code>println</code>, <code>javac</code> ne connaît aucune variable <code>signe</code>. Le programme n'est pas traduit : rien ne s'affiche.", correction: Q2_OK },
              { type: "attention", html: "Peu importe que la condition soit vraie. <code>javac</code> n'exécute rien : il lit seulement où chaque variable est déclarée." },
              { type: "cle", html: "Une variable dont tu as besoin après un bloc se déclare <strong>avant</strong> ce bloc." }
            ],
            preuve: [
              { type: "erreur", code: Q2, message: "error: cannot find symbol" },
              { type: "sortie", code: Q2_OK, sortie: "positif" }
            ],
            lecons: ["m07-l01", "m04-l01"]
          },
          {
            id: "q3",
            numero: "3",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", run: "aucun", code: Q3 }
            ],
            essai: { type: "quiz", question: "Que fait le programme suivant ?", run: "aucun", code: Q3, options: [
              { t: "Le programme affiche 0", pourquoi: "<code>i</code> ne vaut jamais 0 : il passe de 1 à −1 en sautant par-dessus." },
              { t: "Le programme affiche -1", pourquoi: "Ce serait vrai avec la condition <code>i &gt; 0</code>. Mais <code>-1 != 0</code> est vrai : la boucle continue." },
              { t: "Le programme fait une boucle infinie", ok: true, pourquoi: "<code>i</code> vaut 9, 7, 5, 3, 1, −1, −3… Toujours impair, donc jamais 0 : la condition reste vraie." }
            ] },
            reponse: "Le programme fait une boucle infinie (3e proposition) : i saute de 1 à -1 sans jamais valoir 0.",
            correction: [
              { type: "texte", html: "La boucle s'arrête seulement quand <code>i != 0</code> devient faux, donc quand <code>i</code> vaut <strong>exactement</strong> 0. Suis les valeurs de <code>i</code> : il perd 2 à chaque tour." },
              { type: "illus", ascii: "  9 → 7 → 5 → 3 → 1 → -1 → -3 → -5 → …\n                    ╲___╱\n               0 est sauté", legende: "i part d'un nombre impair et descend de 2 en 2 : il reste impair, il ne vaut jamais 0." },
              { type: "code", titre: "Avec i > 0, la boucle s'arrête dès que i devient négatif", code: Q3_OK, sortie: "-1" },
              { type: "cle", html: "Méfie-toi d'une condition avec <code>!=</code> quand le compteur avance de plus de 1 : il peut sauter la valeur attendue. Préfère <code>&gt;</code> ou <code>&lt;</code>." }
            ],
            preuve: [
              { type: "boucle-infinie", code: Q3 },
              { type: "sortie", code: Q3_OK, sortie: "-1" }
            ],
            lecons: ["m04-l05", "m07-l01"]
          },
          {
            id: "q4",
            numero: "4",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", run: "aucun", code: Q4 }
            ],
            essai: { type: "quiz", question: "Que fait le programme suivant ?", run: "aucun", code: Q4, options: [
              { t: "Le programme affiche 27", pourquoi: "Ce serait vrai avec <code>i &lt; t.length</code>. Avec <code>&lt;=</code>, la boucle fait un tour de trop et lit une case qui n'existe pas." },
              { t: "Le compilateur signale une erreur", pourquoi: "<code>javac</code> ne calcule pas les indices : pour lui, <code>t[i]</code> est correct. L'erreur n'arrive que pendant l'exécution." },
              { t: "Le programme compile, puis s'arrête pendant l'exécution sur une erreur, sans afficher la somme", ok: true, pourquoi: "Au quatrième tour, <code>i</code> vaut 3. La case <code>t[3]</code> n'existe pas : Java arrête le programme." }
            ] },
            reponse: "Le programme compile, puis s'arrête pendant l'exécution sur une erreur (3e proposition) : avec &lt;=, i atteint 3 et la case t[3] n'existe pas.",
            correction: [
              { type: "texte", html: "Le tableau a 3 cases, numérotées <strong>0, 1 et 2</strong>. <code>t.length</code> vaut 3. Avec <code>i &lt;= t.length</code>, <code>i</code> prend les valeurs 0, 1, 2… et 3. Il n'y a pas de case numéro 3." },
              { type: "erreur", run: "erreur-execution", code: Q4, message: "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3", explication: "Traduction : « indice 3 hors limites pour une longueur de 3 ». Le programme compile : <code>javac</code> ne voit rien. C'est pendant l'exécution que Java s'arrête, avant le <code>println</code> : la somme n'est jamais affichée.", correction: Q4_OK },
              { type: "cle", html: "Pour parcourir un tableau : <code>i &lt; t.length</code>, jamais <code>&lt;=</code>. La dernière case porte le numéro <code>t.length - 1</code>." }
            ],
            preuve: [
              { type: "erreur-execution", code: Q4, message: "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException" },
              { type: "sortie", code: Q4_OK, sortie: "27" }
            ],
            lecons: ["m07-l02", "m04-l04"]
          },
          {
            id: "q5",
            numero: "5",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", code: Q5 }
            ],
            essai: { type: "quiz", question: "Que fait le programme suivant ?", code: Q5, options: [
              { t: "Le programme n'affiche rien", pourquoi: "Ce serait vrai avec un <code>while</code>, qui teste avant d'entrer. Un <code>do…while</code> exécute son bloc une première fois sans rien tester." },
              { t: "Le programme affiche 5 une seule fois, puis s'arrête", ok: true, pourquoi: "Le bloc est exécuté une fois : il affiche 5, puis <code>n</code> passe à 4. Ensuite <code>4 &gt; 5</code> est faux : la boucle s'arrête." },
              { t: "Le programme fait une boucle infinie", pourquoi: "<code>n</code> diminue : après le premier tour il vaut 4, et la condition <code>n &gt; 5</code> est fausse." }
            ] },
            reponse: "Le programme affiche 5 une seule fois, puis s'arrête (2e proposition) : un do…while exécute toujours son bloc au moins une fois.",
            correction: [
              { type: "texte", html: "Dans un <code>do…while</code>, la condition est écrite <strong>à la fin</strong>, et elle est testée à la fin. Le bloc est donc exécuté une première fois sans aucun test : il affiche 5, puis <code>n</code> passe à 4." },
              { type: "texte", html: "Vient alors le test : <code>4 &gt; 5</code> est faux. La boucle s'arrête après un seul tour." },
              { type: "code", titre: "La même condition avec un while : le bloc n'est jamais exécuté", code: Q5_WHILE, sortie: "fin" },
              { type: "cle", html: "<code>while</code> teste avant : zéro tour possible. <code>do…while</code> teste après : toujours au moins un tour." }
            ],
            preuve: [
              { type: "sortie", code: Q5, sortie: "5" },
              { type: "sortie", code: Q5_WHILE, sortie: "fin" }
            ],
            lecons: ["m04-l05"]
          },
          {
            id: "q6",
            numero: "6",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Qu'affiche le programme suivant ?" },
              { type: "code", code: Q6 }
            ],
            essai: { type: "quiz", question: "Qu'affiche le programme suivant ?", code: Q6, options: [
              { t: "mardi", pourquoi: "Ce serait vrai avec un <code>break;</code> à la fin de chaque <code>case</code>. Sans lui, l'exécution continue dans les cas suivants." },
              { t: "mardi mercredi autre", ok: true, pourquoi: "Java entre au <code>case 2</code>, puis continue vers le bas sans s'arrêter : <code>case 3</code>, puis <code>default</code>." },
              { t: "lundi mardi mercredi autre", pourquoi: "Java ne commence pas en haut : il saute directement au <code>case 2</code>. Le <code>case 1</code> n'est pas exécuté." }
            ] },
            reponse: "Le programme affiche « mardi mercredi autre » (2e proposition) : sans break, l'exécution continue dans les cas suivants.",
            correction: [
              { type: "texte", html: "Un <code>switch</code> saute au <code>case</code> qui correspond à la valeur : ici <code>case 2</code>. Le <code>case 1</code> est donc ignoré." },
              { type: "texte", html: "Ensuite, Java continue <strong>vers le bas</strong>, ligne après ligne, jusqu'à rencontrer un <code>break</code> ou la fin du <code>switch</code>. Ici, aucun <code>break</code> : il exécute aussi le <code>case 3</code> et le <code>default</code>." },
              { type: "code", titre: "Avec un break à la fin de chaque cas", code: Q6_BREAK, sortie: "mardi" },
              { type: "cle", html: "Un <code>case</code> est une porte d'entrée, pas une pièce fermée. C'est <code>break;</code> qui fait sortir du <code>switch</code>." }
            ],
            preuve: [
              { type: "sortie", code: Q6, sortie: "mardi mercredi autre" },
              { type: "sortie", code: Q6_BREAK, sortie: "mardi" }
            ],
            lecons: ["m04-l03"]
          },
          {
            id: "q7",
            numero: "7",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Qu'affiche le programme suivant ?" },
              { type: "code", code: Q7 }
            ],
            essai: { type: "quiz", question: "Qu'affiche le programme suivant ?", code: Q7, options: [
              { t: "5 7 7", ok: true, pourquoi: "<code>i++</code> donne l'ancienne valeur (5) puis ajoute 1 : <code>i</code> vaut 6. <code>++i</code> ajoute 1 d'abord (7) puis donne cette valeur." },
              { t: "6 7 7", pourquoi: "<code>a = i++</code> range dans <code>a</code> la valeur d'<strong>avant</strong> l'augmentation : 5, pas 6." },
              { t: "5 6 7", pourquoi: "<code>b = ++i</code> augmente <code>i</code> <strong>avant</strong> de donner sa valeur : <code>b</code> reçoit 7, pas 6." }
            ] },
            reponse: "Le programme affiche « 5 7 7 » (1re proposition) : a reçoit la valeur d'avant le ++, b la valeur d'après.",
            correction: [
              { type: "texte", html: "<code>i++</code> et <code>++i</code> ajoutent tous les deux 1 à <code>i</code>. La différence est la valeur qu'ils <strong>donnent</strong> au reste de la ligne : <code>i++</code> donne l'ancienne valeur, <code>++i</code> donne la nouvelle." },
              { type: "trace", lignes: ["int i = 5;", "int a = i++;", "int b = ++i;", "System.out.println(a + \" \" + b + \" \" + i);"], etapes: [
                { ligne: 0, mem: { i: { val: "5", maj: true } }, note: "i vaut 5." },
                { ligne: 1, mem: { i: { val: "6", maj: true }, a: { val: "5", maj: true } }, note: "i++ : a reçoit l'ancienne valeur, 5. Puis i passe à 6." },
                { ligne: 2, mem: { i: { val: "7", maj: true }, a: { val: "5" }, b: { val: "7", maj: true } }, note: "++i : i passe d'abord à 7. Puis b reçoit la nouvelle valeur, 7." },
                { ligne: 3, mem: { i: { val: "7" }, a: { val: "5" }, b: { val: "7" } }, note: "Le programme affiche 5 7 7.", sortie: "5 7 7" }
              ] },
              { type: "cle", html: "Le <code>++</code> placé <strong>après</strong> : on utilise la valeur, puis on augmente. Placé <strong>avant</strong> : on augmente, puis on utilise." }
            ],
            preuve: { type: "sortie", code: Q7, sortie: "5 7 7" },
            lecons: ["m03-l02"]
          },
          {
            id: "q8",
            numero: "8",
            points: "0,5 point",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ? La classe <code>Produit</code> a un seul constructeur, à deux paramètres ; <code>main</code> écrit <code>new Produit()</code>." },
              { type: "code", run: "aucun", code: Q8 }
            ],
            essai: { type: "quiz", question: "Que fait le programme suivant ?", run: "aucun", code: Q8, options: [
              { t: "Le programme affiche null", pourquoi: "Ce serait vrai si la classe avait aussi un constructeur sans paramètre. Elle n'en a pas : <code>new Produit()</code> est refusé." },
              { t: "Le programme affiche une ligne vide", pourquoi: "Le programme ne démarre même pas : il est refusé à la compilation." },
              { t: "Le compilateur signale une erreur", ok: true, pourquoi: "Le seul constructeur de <code>Produit</code> demande un nom et un prix. <code>new Produit()</code>, sans rien, ne correspond à aucun constructeur." }
            ] },
            reponse: "Le compilateur signale une erreur (3e proposition) : Produit n'a pas de constructeur sans paramètre.",
            correction: [
              { type: "texte", html: "Tant que tu n'écris <strong>aucun</strong> constructeur, Java en fournit un, sans paramètre. Dès que tu en écris un, ce cadeau disparaît. Ici, <code>Produit</code> a un constructeur à deux paramètres, et rien d'autre." },
              { type: "erreur", run: "erreur-fichier", code: Q8, message: "error: constructor Produit in class Produit cannot be applied to given types;", explication: "Traduction : « le constructeur Produit de la classe Produit ne peut pas être appliqué aux types donnés ». <code>javac</code> précise : attendu <code>String,int</code>, trouvé aucun argument.", correction: Q8_OK },
              { type: "texte", html: "Dans la version corrigée, on a ajouté le constructeur sans paramètre. Le programme affiche alors <code>null</code> : personne n'a donné de nom au produit, et <code>null</code> est la valeur de départ d'un attribut <code>String</code>." },
              { type: "cle", html: "Quand un sujet demande « un constructeur avec et sans paramètre », écris les <strong>deux</strong> : le premier ne remplace pas le second." }
            ],
            preuve: [
              { type: "erreur", run: "fichier", code: Q8, message: "error: constructor Produit in class Produit cannot be applied to given types;" },
              { type: "sortie", run: "fichier", code: Q8_OK, sortie: "null" }
            ],
            lecons: ["m06-l03", "m07-l05"]
          }
        ]
      },
      {
        id: "ex2",
        titre: "Exercice II : Conversions de types",
        points: "5 points",
        methode: "Regarde les <strong>types</strong> avant les valeurs. Un : dans un calcul, Java transforme d'abord les <code>byte</code>, les <code>short</code> et les <code>char</code> en <code>int</code> ; s'il y a un <code>long</code>, le résultat est un <code>long</code>. Deux : pour ranger un grand type dans un plus petit, le cast est obligatoire, et il peut changer la valeur.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "1 point",
            enonce: [{ type: "code", code: C1 }],
            essai: { type: "quiz", question: "Cette ligne est-elle acceptée par le compilateur ? Si oui, que vaut <code>s</code> ?", code: C1, options: [
              { t: "Acceptée : s vaut 4000000000", ok: true, pourquoi: "<code>b</code> est un <code>long</code> : le calcul se fait en <code>long</code>, assez grand pour 4 milliards." },
              { t: "Acceptée : s vaut -294967296", pourquoi: "Ce serait le résultat si <code>a</code> et <code>b</code> étaient deux <code>int</code> : le calcul déborderait. Ici, <code>b</code> est un <code>long</code>." },
              { t: "Refusée par le compilateur", pourquoi: "Aucune conversion du grand vers le petit : le résultat est un <code>long</code>, rangé dans un <code>long</code>." }
            ] },
            reponse: "Acceptée : s vaut 4000000000. Dans a + b, l'int est transformé en long, et le calcul se fait en long.",
            correction: [
              { type: "texte", html: "<code>a</code> est un <code>int</code> (32 bits), <code>b</code> est un <code>long</code> (64 bits). Dans un calcul qui mélange les deux, Java transforme d'abord l'<code>int</code> en <code>long</code>. Le résultat est un <code>long</code>, rangé dans un <code>long</code> : aucune perte." },
              { type: "boites", items: [{ nom: "a", val: "2000000000", type: "int" }, { nom: "b", val: "2000000000", type: "long" }, { nom: "a + b", val: "4000000000", type: "long", maj: true }], legende: "Un int plus un long donne un long." },
              { type: "code", code: afficher(C1, "s"), sortie: "4000000000" },
              { type: "attention", html: "4 milliards ne tient pas dans un <code>int</code>, dont le maximum est 2147483647. Si <code>b</code> était aussi un <code>int</code>, le calcul se ferait en <code>int</code> et déborderait <strong>avant</strong> d'être rangé dans <code>s</code> : on obtiendrait −294967296." },
              { type: "cle", html: "Le type d'un calcul dépend de ce qu'il y a à <strong>droite</strong> du <code>=</code>, pas de la boîte qui reçoit le résultat." }
            ],
            preuve: [
              { type: "sortie", code: afficher(C1, "s"), sortie: "4000000000" },
              { type: "sortie", code: afficher("int a = 2000000000; int b = 2000000000; long s = a + b;", "s"), sortie: "-294967296" }
            ],
            lecons: ["m07-l04", "m02-l03"]
          },
          {
            id: "q2",
            numero: "2",
            points: "1 point",
            enonce: [{ type: "code", run: "aucun", code: C2 }],
            essai: { type: "quiz", question: "Cette ligne est-elle acceptée par le compilateur ? Si oui, que vaut <code>s</code> ?", run: "aucun", code: C2, options: [
              { t: "Acceptée : s vaut 15", pourquoi: "15 tiendrait dans un <code>short</code>, mais <code>javac</code> ne regarde pas la valeur : il regarde le type de <code>a + b</code>, qui est <code>int</code>." },
              { t: "Refusée : a + b est de type int, trop grand pour un short sans cast", ok: true, pourquoi: "Avant un calcul, le <code>short</code> et le <code>byte</code> sont transformés en <code>int</code>. Le résultat est un <code>int</code>." },
              { t: "Refusée : on ne peut pas additionner un short et un byte", pourquoi: "L'addition est permise. C'est le rangement du résultat dans un <code>short</code> qui est refusé." }
            ] },
            reponse: "Refusée : a + b est de type int (le short et le byte sont transformés en int pour le calcul), on ne peut pas le ranger dans un short sans cast.",
            correction: [
              { type: "texte", html: "Avant un calcul, Java transforme les <code>short</code> et les <code>byte</code> en <code>int</code> : c'est la <strong>promotion numérique</strong>. <code>a + b</code> est donc un <code>int</code> (32 bits), et un <code>short</code> n'a que 16 bits. Du grand vers le petit : refusé." },
              { type: "erreur", code: C2, message: "error: incompatible types: possible lossy conversion from int to short", explication: "Traduction : « types incompatibles : conversion de int vers short avec perte possible ». Le message parle de <code>int</code> alors qu'aucun <code>int</code> n'est écrit : c'est le type de <code>a + b</code>." },
              { type: "code", titre: "Deux façons de réparer : un cast, ou une boîte int", code: "short a = 10; byte b = 5;\nshort s = (short) (a + b);\nint u = a + b;\nSystem.out.println(s + \" \" + u);", sortie: "15 15" },
              { type: "cle", html: "<code>short + byte</code>, <code>byte + byte</code>, <code>short + short</code> : le résultat est toujours un <code>int</code>." }
            ],
            preuve: [
              { type: "erreur", code: C2, message: "error: incompatible types: possible lossy conversion from int to short" },
              { type: "sortie", code: "short a = 10; byte b = 5;\nshort s = (short) (a + b);\nint u = a + b;\nSystem.out.println(s + \" \" + u);", sortie: "15 15" }
            ],
            lecons: ["m07-l04", "m02-l04"]
          },
          {
            id: "q3",
            numero: "3",
            points: "1 point",
            enonce: [{ type: "code", code: C3 }],
            essai: { type: "quiz", question: "Cette ligne est-elle acceptée par le compilateur ? Si oui, que vaut <code>s</code> ?", code: C3, options: [
              { t: "Acceptée : s vaut 200", pourquoi: "Un <code>byte</code> va de −128 à 127 : 200 n'y tient pas. Le cast compile, mais la valeur change." },
              { t: "Acceptée : s vaut -56", ok: true, pourquoi: "200 dépasse 127 : on retire 256, la taille de la roue d'un <code>byte</code>. 200 − 256 = −56." },
              { t: "Refusée par le compilateur", pourquoi: "Ce serait vrai sans le cast. Avec <code>(byte)</code>, tu dis à Java que tu acceptes le risque : la ligne compile." }
            ] },
            reponse: "Acceptée grâce au cast, mais s vaut -56 (et non 200) : 200 dépasse le maximum d'un byte (127), et 200 − 256 = −56.",
            correction: [
              { type: "texte", html: "Le <strong>cast</strong> (transtypage) <code>(byte)</code> rend la ligne correcte : elle compile. Mais un <code>byte</code> ne va que de −128 à 127. La valeur 200 n'y tient pas : elle est transformée." },
              { type: "illus", ascii: "  … 126  127 │ -128  -127  …  -57  -56\n             │\n   127 ─▶ 128 devient -128\n   …\n   200 devient 200 − 256 = -56", legende: "Un byte est une roue de 256 crans, de −128 à 127. Quand la valeur dépasse 127, retire 256." },
              { type: "code", code: afficher(C3, "s"), sortie: "-56" },
              { type: "erreur", code: "int a = 200; byte s = a;", message: "error: incompatible types: possible lossy conversion from int to byte", explication: "Traduction : « types incompatibles : conversion de int vers byte avec perte possible ». Sans le cast, la ligne est refusée." },
              { type: "cle", html: "Un cast vers un type trop petit compile toujours, mais peut changer la valeur. Vérifie si elle tient dans le type d'arrivée." }
            ],
            preuve: [
              { type: "sortie", code: afficher(C3, "s"), sortie: "-56" },
              { type: "erreur", code: "int a = 200; byte s = a;", message: "error: incompatible types: possible lossy conversion from int to byte" }
            ],
            lecons: ["m07-l04", "m02-l04"]
          },
          {
            id: "q4",
            numero: "4",
            points: "1 point",
            enonce: [{ type: "code", run: "aucun", code: C4 }],
            essai: { type: "quiz", question: "Cette ligne est-elle acceptée par le compilateur ? Si oui, que vaut <code>d</code> ?", run: "aucun", code: C4, options: [
              { t: "Acceptée : d vaut 'C'", pourquoi: "C'est ce qu'on obtiendrait avec un cast : <code>(char) (c + n)</code>. Sans lui, la ligne est refusée." },
              { t: "Acceptée : d vaut 67", pourquoi: "67 est bien la valeur du calcul <code>c + n</code>, mais c'est un <code>int</code> : il ne se range pas dans un <code>char</code> sans cast." },
              { t: "Refusée : c + n est de type int, on ne peut pas le ranger dans un char sans cast", ok: true, pourquoi: "Dans un calcul, le <code>char</code> est transformé en <code>int</code> (son code, 65). Le résultat, 67, est un <code>int</code>." }
            ] },
            reponse: "Refusée : c + n est de type int (le char est transformé en int, son code 65), on ne peut pas le ranger dans un char sans cast.",
            correction: [
              { type: "texte", html: "Pour Java, un <code>char</code> est un petit nombre : le <strong>code</strong> du caractère (65 pour <code>'A'</code>). Dans un calcul, il est transformé en <code>int</code>, comme un <code>byte</code> ou un <code>short</code>. <code>c + n</code> est donc un <code>int</code>, qui vaut 65 + 2 = 67." },
              { type: "erreur", code: C4, message: "error: incompatible types: possible lossy conversion from int to char", explication: "Traduction : « types incompatibles : conversion de int vers char avec perte possible ». Un <code>int</code> est plus grand qu'un <code>char</code> : sans cast, c'est refusé." },
              { type: "code", titre: "Avec un cast, on obtient le caractère ; dans un int, on obtient son code", code: "char c = 'A'; int n = 2;\nchar d = (char) (c + n);\nint e = c + n;\nSystem.out.println(d + \" \" + e);", sortie: "C 67" },
              { type: "cle", html: "<code>char + int</code> donne un <code>int</code>. Pour retrouver une lettre, il faut un cast : <code>(char) (c + n)</code>." }
            ],
            preuve: [
              { type: "erreur", code: C4, message: "error: incompatible types: possible lossy conversion from int to char" },
              { type: "sortie", code: "char c = 'A'; int n = 2;\nchar d = (char) (c + n);\nint e = c + n;\nSystem.out.println(d + \" \" + e);", sortie: "C 67" }
            ],
            lecons: ["m07-l04", "m02-l04"]
          },
          {
            id: "q5",
            numero: "5",
            points: "1 point",
            enonce: [{ type: "code", code: C5 }],
            essai: { type: "quiz", question: "Cette ligne est-elle acceptée par le compilateur ? Si oui, que vaut <code>n</code> ?", code: C5, options: [
              { t: "Acceptée : n vaut 8", pourquoi: "Le cast n'arrondit pas : il coupe. Tout ce qui est après la virgule est jeté, même ,9." },
              { t: "Acceptée : n vaut 7", ok: true, pourquoi: "<code>(int)</code> garde la partie entière et jette la partie après la virgule : 7,9 devient 7." },
              { t: "Refusée par le compilateur", pourquoi: "Ce serait vrai sans le cast : <code>int n = x;</code> est refusé. Avec <code>(int)</code>, la ligne compile." }
            ] },
            reponse: "Acceptée grâce au cast : n vaut 7. Le cast vers int coupe la partie après la virgule, il n'arrondit pas.",
            correction: [
              { type: "texte", html: "Un <code>double</code> est un nombre à virgule ; un <code>int</code> est un entier. Le cast <code>(int)</code> garde la <strong>partie entière</strong> et jette le reste. Il ne cherche pas l'entier le plus proche : 7,9 devient 7, pas 8." },
              { type: "code", code: afficher(C5, "n"), sortie: "7" },
              { type: "erreur", code: "double x = 7.9; int n = x;", message: "error: incompatible types: possible lossy conversion from double to int", explication: "Traduction : « types incompatibles : conversion de double vers int avec perte possible ». Sans le cast, Java refuse : la partie après la virgule serait perdue sans que tu l'aies demandé." },
              { type: "cle", html: "<code>(int)</code> coupe, il n'arrondit pas. Pour arrondir à l'entier le plus proche, Java a <code>Math.round</code>." }
            ],
            preuve: [
              { type: "sortie", code: afficher(C5, "n"), sortie: "7" },
              { type: "erreur", code: "double x = 7.9; int n = x;", message: "error: incompatible types: possible lossy conversion from double to int" },
              { type: "sortie", code: "System.out.println(Math.round(7.9));", sortie: "8" }
            ],
            lecons: ["m02-l04", "m07-l04"]
          }
        ]
      },
      {
        id: "ex3",
        titre: "Exercice III : Gestion des exceptions",
        points: "3 points",
        methode: "L'énoncé donne le plan : une classe d'exception, <code>throw</code> et <code>throws</code> dans la méthode <code>decision</code>, <code>try</code>/<code>catch</code> dans <code>main</code>. Garde tout le reste du programme tel quel.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "2 points",
            enonce: [
              { type: "texte", html: "Reprendre le programme (il lit une note entière et affiche « Résultat : Admis » ou « Résultat : Ajourné ») : déclencher une exception quand la note n'est pas comprise entre 0 et 20, et afficher alors « Attention : note invalide ». Définir sa propre classe <code>NoteInvalideException</code>, qui hérite de <code>Exception</code> ; <code>throws</code>/<code>throw</code> dans <code>decision</code>, <code>try</code>/<code>catch</code> dans <code>main</code>." }
            ],
            reponse: "Trois ajouts : une classe NoteInvalideException qui hérite de Exception ; dans decision, « throws NoteInvalideException » et un throw si note &lt; 0 || note &gt; 20 ; dans main, l'appel à decision dans un try, et l'affichage du message dans le catch.",
            correction: [
              { type: "texte", html: "Une <strong>exception</strong> est un objet qui signale un problème pendant l'exécution. Il faut trois ajouts, un par mot de l'énoncé. Le programme complet, à copier et à essayer, est à la question 2." },
              { type: "code", titre: "Étape 1 : ta propre classe d'exception", run: "fichier", copier: false, code: EXCEPTION, lignes: ["extends Exception : ta classe hérite de la classe Exception de Java. C'est ce qui en fait une exception.", "Le constructeur reçoit le message d'erreur…", "…et le confie à la classe mère avec super(…). On le relira avec getMessage().", null, null] },
              { type: "code", titre: "Étape 2 : decision lance l'exception", run: "classe", copier: false, contexte: dans(EXCEPTION.replace(/^class /, "static class ")), code: DECISION, lignes: expliquer(DECISION, {
                "throws": "throws (avec un s) annonce : « cette méthode peut lancer cette exception ».",
                "note < 0 || note > 20": "Le cas interdit : en dessous de 0 OU au-dessus de 20. Le « ou » s'écrit ||.",
                "throw new": "throw (sans s) lance l'exception. La méthode s'arrête ici, tout de suite.",
                "note >= 10": "Sinon, la suite ne change pas."
              }) },
              { type: "code", titre: "Étape 3 : main surveille l'appel (saisie : 25 ⏎)", run: "classe", copier: false, contexte: dans(EXCEPTION.replace(/^class /, "static class ")) + "\n    static Scanner sc = new Scanner(System.in);\n" + dans(DECISION), code: MAIN_NOTE, entree: "25\n", sortie: INVITE + "Attention : note invalide", lignes: expliquer(MAIN_NOTE, {
                "try {": "try : « essaie ce bloc, il peut lancer une exception ».",
                "String resultat": "Si decision lance l'exception, on saute directement au catch…",
                "Résultat": "…et cette ligne n'est pas exécutée : pas de faux résultat affiché.",
                "} catch (": "catch rattrape l'exception ; e est l'objet lancé par decision.",
                "e.getMessage()": "getMessage() rend le message donné au moment du throw."
              }) },
              { type: "cle", html: "<code>throw</code> lance (dans la méthode), <code>throws</code> annonce (dans la signature), <code>try</code>/<code>catch</code> rattrape (dans <code>main</code>)." }
            ],
            preuve: [
              noteSaisie("25", "Attention : note invalide"),
              noteSaisie("-3", "Attention : note invalide"),
              noteSaisie("12", "Résultat : Admis"),
              { type: "sortie", run: "fichier", code: SUJET_NOTE, entree: "25\n", sortie: INVITE + "Résultat : Admis" },
              { type: "erreur", run: "fichier", code: NOTE_SANS_TRY, message: "error: unreported exception NoteInvalideException; must be caught or declared to be thrown" },
              { type: "erreur", run: "fichier", code: NOTE_SANS_THROWS, message: "error: unreported exception NoteInvalideException; must be caught or declared to be thrown" }
            ],
            lecons: ["m07-l09", "m06-l06"]
          },
          {
            id: "q2",
            numero: "2",
            points: "1 point",
            enonce: [
              { type: "texte", html: "On lance ton programme trois fois : avec la saisie 14, puis 25, puis 0. Pour chacune de ces trois exécutions, donner la ligne affichée après le texte « Saisir la note de Fatou : »." }
            ],
            essai: { type: "quiz", question: "Avec la saisie 0, qu'affiche le programme corrigé après « Saisir la note de Fatou : » ?", options: [
              { t: "Attention : note invalide", pourquoi: "0 est une note valide : l'énoncé le dit, et la condition <code>note &lt; 0</code> est fausse quand la note vaut 0." },
              { t: "Résultat : Ajourné", ok: true, pourquoi: "0 n'est ni plus petit que 0, ni plus grand que 20 : pas d'exception. Et <code>0 &gt;= 10</code> est faux : Ajourné." },
              { t: "Résultat : Admis", pourquoi: "Il faudrait une note d'au moins 10." }
            ] },
            reponse: "Avec 14 : « Résultat : Admis ». Avec 25 : « Attention : note invalide ». Avec 0 : « Résultat : Ajourné » (0 est une note valide).",
            correction: [
              { type: "texte", html: "Le programme ne lit qu'une note : on le lance donc trois fois. Pour chaque saisie, pose-toi la question dans l'ordre du programme : la note est-elle hors de 0 à 20 ? Si oui, l'exception part, et le <code>catch</code> affiche le message. Sinon, <code>decision</code> répond normalement." },
              { type: "compare", gauche: { titre: "Saisie 14, puis saisie 0", html: "Aucune exception : les deux notes sont entre 0 et 20.<br>14 : <strong>Résultat : Admis</strong><br>0 : <strong>Résultat : Ajourné</strong>" }, droite: { titre: "Saisie 25", html: "<code>25 &gt; 20</code> : <code>decision</code> lance l'exception.<br>Le <code>catch</code> affiche <strong>Attention : note invalide</strong>." }, conclusion: "Avec 25, la ligne « Résultat : … » n'apparaît pas : le <code>throw</code> a fait sauter la fin du bloc <code>try</code>." },
              { type: "code", titre: "Programme complet de l'exercice (saisie : 25 ⏎)", run: "fichier", code: NOTE, entree: "25\n", sortie: INVITE + "Attention : note invalide" },
              { type: "attention", html: "Les bornes font partie des notes valides : 0 et 20 ne lancent pas l'exception. C'est pour cela que la condition s'écrit <code>note &lt; 0 || note &gt; 20</code>, avec <code>&lt;</code> et <code>&gt;</code>, et non <code>&lt;=</code> et <code>&gt;=</code>. La première note refusée vers le haut est 21." },
              { type: "cle", html: "Pour tester un programme, essaie toujours les valeurs du bord : ici 0, 20, puis −1 et 21." }
            ],
            preuve: [
              noteSaisie("14", "Résultat : Admis"),
              noteSaisie("25", "Attention : note invalide"),
              noteSaisie("0", "Résultat : Ajourné"),
              noteSaisie("20", "Résultat : Admis"),
              noteSaisie("21", "Attention : note invalide"),
              noteSaisie("-1", "Attention : note invalide")
            ],
            lecons: ["m07-l09", "m04-l02"]
          }
        ]
      },
      {
        id: "ex4",
        titre: "Exercice IV : Gestion des classes en Java",
        points: "8 points",
        methode: "Lis l'énoncé crayon en main : chaque <strong>nom</strong> (adhérent, activité, inscription) est une classe, chaque « décrit par » annonce des attributs, chaque « plusieurs » annonce une liste. Écris les classes d'abord : les quatre méthodes ne font qu'utiliser leurs accesseurs.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "3 points",
            enonce: [
              { type: "texte", html: "Identifier les trois classes du système et leurs attributs, puis les écrire en Java : attributs privés, accesseurs (get et set) pour chaque attribut, et constructeur sans paramètre dans chaque classe." }
            ],
            reponse: "Trois classes : Adherent (numero, nom, prenom, et la liste de ses inscriptions), Activite (code, nom, tarif) et Inscription (un adhérent, une activité, le nombre de mois). Chacune a ses attributs privés, un get et un set par attribut, et un constructeur sans paramètre.",
            correction: [
              { type: "texte", html: "Deux classes se lisent tout de suite : « chaque <strong>adhérent</strong> est décrit par son numéro, son nom et son prénom », « chaque <strong>activité</strong> est décrite par son code, son nom et son tarif par mois ». Ce qui suit « décrit par » donne les attributs." },
              { type: "texte", html: "Où ranger le nombre de mois ? Pas dans <code>Adherent</code> : il change d'une activité à l'autre. Pas dans <code>Activite</code> : il change d'un adhérent à l'autre. Il dépend des deux à la fois. D'où la troisième classe, <code>Inscription</code>, qui relie un adhérent, une activité et un nombre de mois : une <strong>classe de liaison</strong>. Pense à un reçu du club." },
              { type: "illus", ascii: " Adherent ───── plusieurs ────▶ Inscription\n numero, nom,                   nbMois (1 à 12)\n prenom       ◀── un seul ───        │\n                                  une seule\n                                     ▼\n                                 Activite\n                                 code, nom, tarif", legende: "Les trois classes et leurs liens. « Un seul » devient un attribut simple, « plusieurs » devient une liste." },
              { type: "code", titre: "Les trois classes (import java.util.ArrayList; en haut du fichier)", run: "fichier", copier: false, code: "import java.util.ArrayList;\n\n" + CLASSES },
              { type: "attention", html: "Le piège de l'exercice : le constructeur sans paramètre de <code>Adherent</code> ne reste pas vide. Il doit <strong>créer</strong> la liste : <code>inscriptions = new ArrayList&lt;&gt;();</code>. Sinon l'attribut vaut <code>null</code> : la liste n'existe pas, et à la question 3 le premier <code>add</code> arrête le programme avec une <code>NullPointerException</code> (« référence nulle »). D'autres noms d'attributs que ceux-ci sont acceptés." }
            ],
            preuve: [
              { type: "compile", run: "fichier", code: "import java.util.ArrayList;\n\n" + CLASSES },
              { type: "sortie", run: "fichier", code: programme([], `${DEUX_INSCRIPTIONS}
System.out.println(aminata.getNumero() + " " + aminata.getPrenom() + " " + aminata.getNom());
System.out.println(aminata.getInscriptions().size());
System.out.println(i2.getAdherent().getPrenom() + " " + i2.getActivite().getCode() + " " + i2.getActivite().getTarif() + " " + i2.getNbMois());`), sortie: "17 Aminata SOW\n2\nAminata BASK 3000 12" },
              { type: "erreur-execution", run: "fichier", code: "import java.util.ArrayList;\n\nclass Adherent {\n    private ArrayList<String> inscriptions;\n\n    public Adherent() {\n    }\n\n    public ArrayList<String> getInscriptions() { return inscriptions; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Adherent ad = new Adherent();\n        ad.getInscriptions().add(\"Natation\");\n    }\n}", message: "Exception in thread \"main\" java.lang.NullPointerException" }
            ],
            lecons: ["m07-l08", "m07-l07"]
          },
          {
            id: "q2",
            numero: "2",
            points: "1 point",
            enonce: [
              { type: "texte", html: "Écrire la méthode <code>public static void initialiserActivite(Activite act)</code> qui lit au clavier, dans cet ordre, le code, le nom puis le tarif par mois, et les range dans l'activité <code>act</code>." }
            ],
            reponse: "La méthode lit le code et le nom avec sc.nextLine(), le tarif avec sc.nextInt() suivi d'un sc.nextLine(), et range chaque valeur dans act avec le set correspondant.",
            correction: [
              { type: "texte", html: "L'activité <code>act</code> existe déjà : elle a été créée avant l'appel, avec le constructeur sans paramètre. La méthode la <strong>remplit</strong> : pour chaque attribut, un message, une lecture au clavier, un <code>set</code>." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: INIT_ACTIVITE, lignes: expliquer(INIT_ACTIVITE, {
                "public static": "La signature exacte de l'énoncé.",
                "\"Code : \"": "L'invite : le message qui dit quoi taper.",
                "setCode": "nextLine() lit la ligne tapée ; setCode la range dans act.",
                "setNom": "nextLine() et non next() : un nom d'activité peut avoir deux mots.",
                "setTarif": "Le tarif est un entier : nextInt().",
                "    sc.nextLine();": "On vide la fin de la ligne (la touche Entrée) qui reste après le nombre."
              }) },
              { type: "attention", html: "Après <code>nextInt()</code>, la touche Entrée reste en attente : c'est pour cela que le programme de l'exercice III écrit déjà <code>sc.nextLine();</code> après son <code>nextInt()</code>. Sans cette ligne ici, tout se décale d'un cran à l'activité suivante : son code reçoit une ligne vide, son nom reçoit le code, et <code>nextInt()</code> tombe sur un texte. Le programme s'arrête avec une <code>InputMismatchException</code> (« la saisie ne correspond pas »)." },
              { type: "cle", html: "La méthode ne renvoie rien, et pourtant l'activité de <code>main</code> est remplie : <code>act</code> est une référence, une flèche vers le même objet, pas une copie." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: programme([INIT_ACTIVITE], `Activite a = new Activite();
initialiserActivite(a);
System.out.println();
System.out.println(a.getCode() + " | " + a.getNom() + " | " + a.getTarif());`), entree: "KAR\nKaraté enfants\n4000\n", sortie: "Code : Nom : Tarif par mois : \nKAR | Karaté enfants | 4000" },
              { type: "sortie", run: "fichier", code: programme([INIT_ACTIVITE.replace("\n    sc.nextLine();", "")], `Activite a = new Activite();
initialiserActivite(a);
System.out.println();
System.out.println("Ligne suivante lue : [" + sc.nextLine() + "]");`), entree: "NAT\nNatation\n5000\nBasket\n", sortie: "Code : Nom : Tarif par mois : \nLigne suivante lue : []" },
              { type: "erreur-execution", run: "fichier", code: programme([INIT_ACTIVITE.replace("\n    sc.nextLine();", "")], `Activite natation = new Activite();
initialiserActivite(natation);
Activite basket = new Activite();
initialiserActivite(basket);`), entree: "NAT\nNatation\n5000\nBASK\nBasket\n3000\n", message: "Exception in thread \"main\" java.util.InputMismatchException" }
            ],
            lecons: ["m07-l06", "m03-l03"]
          },
          {
            id: "q3",
            numero: "3",
            points: "1,5 point",
            enonce: [
              { type: "texte", html: "Écrire la méthode <code>public static void inscrire(Adherent ad, Activite act)</code> qui lit le nombre de mois payés, le redemande tant qu'il n'est pas compris entre 1 et 12, puis crée l'inscription de <code>ad</code> à <code>act</code> et l'ajoute à la liste des inscriptions de <code>ad</code>." }
            ],
            reponse: "La méthode lit le nombre de mois dans une boucle do…while (tant que nbMois &lt; 1 || nbMois &gt; 12), crée un objet Inscription relié à ad et à act, puis l'ajoute à la liste avec ad.getInscriptions().add(…).",
            correction: [
              { type: "texte", html: "Trois temps : <strong>lire</strong> le nombre de mois en le contrôlant, <strong>créer</strong> l'<code>Inscription</code> qui relie l'adhérent, l'activité et ce nombre, puis la <strong>ranger</strong> dans la liste de l'adhérent. Sans ce dernier geste, l'inscription serait perdue à la fin de la méthode." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: INSCRIRE, lignes: expliquer(INSCRIRE, {
                "public static": "La signature exacte de l'énoncé.",
                "int nbMois;": "Déclarée AVANT le do : elle doit encore exister dans la condition du while, et après.",
                "do {": "do…while : on demande au moins une fois…",
                "nextInt": "Le nombre de mois est un entier.",
                "        sc.nextLine();": "On vide la fin de la ligne après le nombre.",
                "} while": "…et on redemande tant que la valeur est en dessous de 1 OU au-dessus de 12.",
                "new Inscription": "La nouvelle inscription, créée avec le constructeur sans paramètre.",
                "setAdherent": "Elle est reliée à l'adhérent…",
                "setActivite": "…à l'activité…",
                "setNbMois": "…et reçoit le nombre de mois, déjà contrôlé.",
                ".add(ins)": "add : l'inscription est ajoutée à la liste de l'adhérent."
              }) },
              { type: "attention", html: "La condition du <code>while</code> dit quand on <strong>recommence</strong>, pas quand on accepte. « Entre 1 et 12 » s'écrit <code>nbMois &gt;= 1 &amp;&amp; nbMois &lt;= 12</code> ; son contraire, à mettre ici, est <code>nbMois &lt; 1 || nbMois &gt; 12</code>. Avec <code>&amp;&amp;</code> à la place de <code>||</code>, la condition ne serait jamais vraie : toute valeur serait acceptée." },
              { type: "cle", html: "Créer un lien entre deux objets, c'est créer l'objet de liaison <strong>et</strong> le ranger dans une liste : un objet que personne ne garde est perdu." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: programme([INSCRIRE], `${AMINATA}
${activiteFixe("natation", "NAT", "Natation", 5000)}
inscrire(aminata, natation);
System.out.println();
System.out.println(aminata.getInscriptions().size());
Inscription ins = aminata.getInscriptions().get(0);
System.out.println(ins.getAdherent().getPrenom() + " : " + ins.getNbMois() + " mois de " + ins.getActivite().getNom());`), entree: "15\n0\n-2\n13\n3\n", sortie: "Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : \n1\nAminata : 3 mois de Natation" },
              { type: "sortie", run: "fichier", code: programme([INSCRIRE], `${AMINATA}
${activiteFixe("natation", "NAT", "Natation", 5000)}
inscrire(aminata, natation);
inscrire(aminata, natation);
System.out.println();
System.out.println(aminata.getInscriptions().get(0).getNbMois() + " " + aminata.getInscriptions().get(1).getNbMois());`), entree: "1\n12\n", sortie: "Nombre de mois en Natation (1 à 12) : Nombre de mois en Natation (1 à 12) : \n1 12" },
              { type: "sortie", run: "fichier", code: programme([INSCRIRE.replace("nbMois < 1 || nbMois > 12", "nbMois < 1 && nbMois > 12")], `${AMINATA}
${activiteFixe("natation", "NAT", "Natation", 5000)}
inscrire(aminata, natation);
System.out.println();
System.out.println(aminata.getInscriptions().get(0).getNbMois());`), entree: "15\n", sortie: "Nombre de mois en Natation (1 à 12) : \n15" }
            ],
            lecons: ["m07-l08", "m04-l05"]
          },
          {
            id: "q4",
            numero: "4",
            points: "1 point",
            enonce: [
              { type: "texte", html: "Écrire la méthode <code>public static void afficherInscriptions(Adherent ad)</code> qui affiche le prénom et le nom de l'adhérent, puis une ligne par inscription (« Natation : 3 mois »). Les noms sont affichés tels qu'ils ont été saisis." }
            ],
            reponse: "La méthode affiche d'abord la ligne de titre avec le prénom et le nom, puis parcourt la liste avec une boucle for-each (for (Inscription ins : ad.getInscriptions())) et affiche le nom de l'activité et le nombre de mois de chaque inscription.",
            correction: [
              { type: "texte", html: "Les inscriptions sont dans une liste : il faut une boucle. La plus simple est le <strong>for-each</strong> : <code>for (Inscription ins : ad.getInscriptions())</code> se lit « pour chaque inscription <code>ins</code> de la liste ». À chaque tour, <code>ins</code> est l'inscription suivante." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: AFFICHER, lignes: expliquer(AFFICHER, {
                "public static": "La signature exacte de l'énoncé.",
                "Inscriptions de": "La ligne de titre : le prénom, puis le nom, lus avec les get.",
                "for (": "Pour chaque inscription ins de la liste de l'adhérent…",
                "getActivite().getNom()": "…on affiche le nom de son activité et son nombre de mois."
              }) },
              { type: "texte", html: "Regarde <code>ins.getActivite().getNom()</code> : deux <code>get</code> à la suite. Le nom « Natation » n'est pas dans l'inscription. L'inscription connaît son <strong>activité</strong> (premier <code>get</code>), et c'est l'activité qui connaît son nom (second <code>get</code>). L'essai est à la question 5, dans le programme complet." },
              { type: "cle", html: "Pour atteindre une information rangée dans un objet lié, on enchaîne les <code>get</code> : on suit les flèches, une par une." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: programme([AFFICHER], `${DEUX_INSCRIPTIONS}
afficherInscriptions(aminata);`), sortie: "Inscriptions de Aminata SOW :\nNatation : 3 mois\nBasket : 12 mois" },
              { type: "sortie", run: "fichier", code: programme([AFFICHER], `Adherent moussa = new Adherent();
moussa.setNom("NDIAYE");
moussa.setPrenom("Moussa");
afficherInscriptions(moussa);`), sortie: "Inscriptions de Moussa NDIAYE :" }
            ],
            lecons: ["m07-l07", "m04-l04"]
          },
          {
            id: "q5",
            numero: "5",
            points: "1,5 point",
            enonce: [
              { type: "texte", html: "Écrire la méthode <code>public static int montantTotal(Adherent ad)</code> qui retourne le montant total à payer : pour chaque inscription, le tarif par mois de l'activité multiplié par le nombre de mois, et la somme de ces produits." }
            ],
            essai: { type: "quiz", question: "Aminata a deux inscriptions : 3 mois de natation à 5000 francs par mois, et 12 mois de basket à 3000 francs par mois. Que doit retourner <code>montantTotal</code> ?", options: [
              { t: "120000", pourquoi: "C'est (5000 + 3000) × (3 + 12) : on a mélangé les deux inscriptions. Chaque tarif ne se multiplie que par <strong>ses</strong> mois." },
              { t: "51000", ok: true, pourquoi: "3 × 5000 = 15000 pour la natation, 12 × 3000 = 36000 pour le basket, et 15000 + 36000 = 51000." },
              { t: "8000", pourquoi: "C'est la somme des deux tarifs, pour un seul mois de chaque activité. Il manque les nombres de mois." }
            ] },
            reponse: "La méthode part d'un total à 0, parcourt les inscriptions de ad, ajoute à chaque tour ins.getActivite().getTarif() * ins.getNbMois(), puis retourne le total avec return.",
            correction: [
              { type: "texte", html: "C'est une somme : il faut un <strong>accumulateur</strong>, une variable qui part de 0 et grossit à chaque tour de boucle. À chaque inscription, on lui ajoute un produit : le tarif (rangé dans l'activité) multiplié par le nombre de mois (rangé dans l'inscription)." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: MONTANT, lignes: expliquer(MONTANT, {
                "public static int": "int et non void : la méthode rend un nombre.",
                "int total = 0;": "L'accumulateur, déclaré AVANT la boucle et mis à 0.",
                "for (": "Pour chaque inscription de l'adhérent…",
                "total = total +": "…on ajoute tarif × mois. La multiplication est faite avant l'addition.",
                "return total;": "APRÈS la boucle : on rend le total, une fois toutes les inscriptions comptées."
              }) },
              { type: "attention", html: "La méthode <strong>retourne</strong> le total, elle ne l'affiche pas : pas de <code>println</code> dedans. C'est <code>main</code> qui décide quoi faire du résultat. Et le <code>return</code> se place après l'accolade de la boucle : dans la boucle, la méthode s'arrêterait dès la première inscription." },
              { type: "code", titre: "Programme complet de l'exercice (saisie : NAT ⏎ Natation ⏎ 5000 ⏎ BASK ⏎ Basket ⏎ 3000 ⏎ 15 ⏎ 3 ⏎ 12 ⏎). Le 15 est refusé : le nombre de mois de natation est redemandé.", run: "fichier", code: CLUB, entree: SAISIE_CLUB, sortie: SORTIE_CLUB },
              { type: "cle", html: "Calculer sur un modèle, c'est une boucle sur la liste, un accumulateur, et des <code>get</code> pour aller chercher chaque valeur là où elle est rangée." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: CLUB, entree: SAISIE_CLUB, sortie: SORTIE_CLUB },
              { type: "sortie", run: "fichier", code: programme([MONTANT], `${DEUX_INSCRIPTIONS}
System.out.println(montantTotal(aminata));
System.out.println(montantTotal(new Adherent()));`), sortie: "51000\n0" },
              { type: "sortie", run: "fichier", code: programme([MONTANT.replace("        total = total + ins.getActivite().getTarif() * ins.getNbMois();\n    }\n    return total;", "        total = total + ins.getActivite().getTarif() * ins.getNbMois();\n        return total;\n    }\n    return total;")], `${DEUX_INSCRIPTIONS}
System.out.println(montantTotal(aminata));`), sortie: "15000" }
            ],
            lecons: ["m07-l08", "m05-l02"]
          }
        ]
      }
    ]
  });
})();
