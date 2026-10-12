/* Corrections du devoir surveillé 2022-2023 (format : docs/format-epreuve.md).
   Chaque réponse est démontrée par une « preuve » compilée et exécutée (javac --release 21).
   Les constantes ci-dessous évitent de recopier dix fois les mêmes classes ; la fonction qui entoure le tout
   les garde privées à ce fichier. */
(function () {
  /* décale un morceau de 4 espaces pour le ranger dans une classe */
  const dans = (code) => code.split("\n").map((l) => (l ? "    " + l : l)).join("\n");

  /* ---------- Exercice II : l'exception personnalisée ---------- */
  const EXCEPTION = `class SoldeInsuffisantException extends Exception {
    public SoldeInsuffisantException(String message) {
        super(message);
    }
}`;
  const DEBIT = `private static int debit(int solde, int montant) throws SoldeInsuffisantException {
    if (montant > solde) {
        throw new SoldeInsuffisantException("Attention Solde insuffisant");
    }
    solde = solde - montant;
    return solde;
}`;
  /* le programme du sujet, repris ; nomClasse = « TestException » (sur la copie) ou « Main » (pour l'essayer en ligne) */
  const programmeRetrait = (nomClasse) => `import java.util.Scanner;

${EXCEPTION}

public class ${nomClasse} {

    public static void main(String[] args) {
        int soldeinitial = 100000;
        Scanner input = new Scanner(System.in);
        System.out.print("Saisir le montant à retirer: ");
        int montant = input.nextInt();
        try {
            int newsolde = debit(soldeinitial, montant);
            System.out.println("Le nouveau solde est :" + newsolde);
        } catch (SoldeInsuffisantException e) {
            System.out.println(e.getMessage());
        }
    }//fin main

    //définition de la méthode débit
${dans(DEBIT)}
} //fin classe`;
  const RETRAIT = programmeRetrait("Main");
  /* le try/catch de main, extrait du programme lui-même (sa marge de 8 espaces retirée) : c'est l'étape 3 de la correction */
  const LIGNES_RETRAIT = RETRAIT.split("\n");
  const TRY_CATCH = LIGNES_RETRAIT.slice(LIGNES_RETRAIT.indexOf("        try {"), LIGNES_RETRAIT.indexOf("    }//fin main"))
    .map((l) => l.slice(8)).join("\n");
  /* les deux oublis classiques : pas de try/catch dans main ; pas de throws dans la signature de debit */
  const RETRAIT_SANS_TRY = RETRAIT.replace(/        try \{\n            (.*)\n            (.*)\n        \} catch[\s\S]*?\n        \}\n/, "        $1\n        $2\n");
  const RETRAIT_SANS_THROWS = RETRAIT.replace(" throws SoldeInsuffisantException {", " {");
  const SUJET_RETRAIT = `import java.util.Scanner;
public class TestException {

    public static void main(String[] args) {
        int soldeinitial=100000;
        Scanner input =new Scanner (System.in);
        System.out.print ("Saisir le montant à retirer: ");
        int montant=input.nextInt();
        int newsolde=debit (soldeinitial, montant);
        System.out.println("Le nouveau solde est :"+ newsolde);
    }//fin main

    //définition de la méthode débit
    private static int debit(int solde, int montant) {
        solde=solde-montant;
        return solde;
    }
} //fin classe`;

  /* ---------- Exercice III : les classes ---------- */
  const MATIERE = `class Matiere {
    private String code;
    private String nom;
    private int coefficient;

    public Matiere() {
    }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getCoefficient() { return coefficient; }
    public void setCoefficient(int coefficient) { this.coefficient = coefficient; }
}`;
  const NOTE = `class Note {
    private Eleve eleve;
    private Matiere matiere;
    private double valeur;

    public Note() {
    }

    public Eleve getEleve() { return eleve; }
    public void setEleve(Eleve eleve) { this.eleve = eleve; }
    public Matiere getMatiere() { return matiere; }
    public void setMatiere(Matiere matiere) { this.matiere = matiere; }
    public double getValeur() { return valeur; }

    public void setValeur(double valeur) {
        if (valeur >= 0 && valeur <= 20) {
            this.valeur = valeur;
        }
    }
}`;
  const ELEVE = `class Eleve {
    private String nom;
    private String prenom;
    private String dateNaissance;
    private String sexe;
    private Classe classe;
    private ArrayList<Note> notes;

    public Eleve() {
        notes = new ArrayList<>();
    }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public String getDateNaissance() { return dateNaissance; }
    public void setDateNaissance(String dateNaissance) { this.dateNaissance = dateNaissance; }
    public String getSexe() { return sexe; }
    public void setSexe(String sexe) { this.sexe = sexe; }
    public Classe getClasse() { return classe; }
    public void setClasse(Classe classe) { this.classe = classe; }
    public ArrayList<Note> getNotes() { return notes; }
    public void setNotes(ArrayList<Note> notes) { this.notes = notes; }
}`;
  const CLASSE = `class Classe {
    private String nom;
    private int effectif;
    private ArrayList<Eleve> eleves;

    public Classe() {
        eleves = new ArrayList<>();
    }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getEffectif() { return effectif; }
    public void setEffectif(int effectif) { this.effectif = effectif; }
    public ArrayList<Eleve> getEleves() { return eleves; }
    public void setEleves(ArrayList<Eleve> eleves) { this.eleves = eleves; }
}`;
  const CLASSES = [ELEVE, MATIERE, NOTE, CLASSE].join("\n\n");
  const IMPORTS = "import java.util.ArrayList;\nimport java.util.Scanner;\n\n";

  const INIT_ELEVE = `public static void initialiseEleve(Eleve E) {
    System.out.print("Nom : ");
    E.setNom(sc.nextLine());
    System.out.print("Prénom : ");
    E.setPrenom(sc.nextLine());
    System.out.print("Date de naissance : ");
    E.setDateNaissance(sc.nextLine());
    System.out.print("Sexe (Masculin ou Féminin) : ");
    E.setSexe(sc.nextLine());
}`;
  const INIT_NOTE = `public static void initialiserNote(Eleve E, Matiere M) {
    double valeur;
    do {
        System.out.print("Note en " + M.getNom() + " (0 à 20) : ");
        valeur = sc.nextDouble();
    } while (valeur < 0 || valeur > 20);
    sc.nextLine();
    Note n = new Note();
    n.setEleve(E);
    n.setMatiere(M);
    n.setValeur(valeur);
    E.getNotes().add(n);
}`;
  const AFF_MATIERE = `public static void afficherMatiere(Matiere M) {
    System.out.println("Code : " + M.getCode());
    System.out.println("Nom : " + M.getNom());
    System.out.println("Coefficient : " + M.getCoefficient());
}`;
  const AFF_ELEVES = `public static void afficherEleves(Classe C) {
    System.out.println("Classe " + C.getNom() + ", effectif : " + C.getEffectif());
    for (Eleve e : C.getEleves()) {
        System.out.println(e.getPrenom() + " " + e.getNom() + ", " + e.getSexe() + ", " + e.getDateNaissance());
    }
}`;
  /* la classe Main : le lecteur de clavier, les méthodes choisies et le contenu de main */
  const classeMain = (methodes, corpsMain) => `public class Main {
    static Scanner sc = new Scanner(System.in);

${methodes.map(dans).join("\n\n")}

    public static void main(String[] args) {
${dans(dans(corpsMain))}
    }
}`;
  /* un fichier complet : les import, les quatre classes, puis Main */
  const programme = (methodes, corpsMain) => IMPORTS + CLASSES + "\n\n" + classeMain(methodes, corpsMain);
  /* contexte invisible des extraits « classe » : les classes rangées dans Main, et le lecteur de clavier */
  const CONTEXTE_METHODES = dans(CLASSES.replace(/^class /gm, "static class ")) +
    "\n    static Scanner sc = new Scanner(System.in);\n";

  const MATHS = `Matiere maths = new Matiere();
maths.setCode("MATH");
maths.setNom("Mathématiques");
maths.setCoefficient(5);`;
  const MAIN_COMPLET = `${MATHS}

Classe terminale = new Classe();
terminale.setNom("Terminale S2");

Eleve e1 = new Eleve();
initialiseEleve(e1);
initialiserNote(e1, maths);
e1.setClasse(terminale);
terminale.getEleves().add(e1);

Eleve e2 = new Eleve();
initialiseEleve(e2);
initialiserNote(e2, maths);
e2.setClasse(terminale);
terminale.getEleves().add(e2);

terminale.setEffectif(terminale.getEleves().size());

System.out.println();
afficherMatiere(maths);
afficherEleves(terminale);
for (Eleve e : terminale.getEleves()) {
    for (Note n : e.getNotes()) {
        System.out.println(e.getPrenom() + " : " + n.getValeur() + " en " + n.getMatiere().getNom());
    }
}`;
  /* Le programme complet de l'exercice III. À l'écran, on ne montre que la classe Main (MAIN_GESTION) : les quatre classes
     sont déjà à la question 1. Elles sont dans le « contexte » du bloc : le bouton « Copier pour essayer » et le vérificateur
     les remettent devant, ce qui redonne exactement GESTION. */
  const MAIN_GESTION = classeMain([INIT_ELEVE, INIT_NOTE, AFF_MATIERE, AFF_ELEVES], MAIN_COMPLET);
  const GESTION = IMPORTS + CLASSES + "\n\n" + MAIN_GESTION;
  const SAISIE_GESTION = "FALL\nAwa\n12/03/2007\nFéminin\n25\n15\nSARR\nIbrahima\n05/11/2006\nMasculin\n12\n";
  const SORTIE_GESTION = "Nom : Prénom : Date de naissance : Sexe (Masculin ou Féminin) : Note en Mathématiques (0 à 20) : Note en Mathématiques (0 à 20) : Nom : Prénom : Date de naissance : Sexe (Masculin ou Féminin) : Note en Mathématiques (0 à 20) : \nCode : MATH\nNom : Mathématiques\nCoefficient : 5\nClasse Terminale S2, effectif : 2\nAwa FALL, Féminin, 12/03/2007\nIbrahima SARR, Masculin, 05/11/2006\nAwa : 15.0 en Mathématiques\nIbrahima : 12.0 en Mathématiques";

  /* ---------- Exercice I : une question = une ligne du sujet ---------- */
  /* Chaque ligne du sujet contient deux instructions. sujet(k) : la ligne telle quelle (pour les preuves) ;
     affiche(k) : les deux instructions l'une sous l'autre, pour ne pas être coupées sur un téléphone. */
  const LIGNES = {
    1: ["long a= 50, b= 20 ;", "long s=a+b ;"],
    2: ["long a= 50, b= 20 ;", "int s=a+b ;"],
    3: ["byte a=127, b=1 ;", "byte s=a+b;"],
    4: ["byte a=127, b=1 ;", "short s=a+b ;"],
    5: ["long a= 50, b= 20 ;", "int s=(int) (a+b) ;"],
    6: ["byte a=127, b=1 ;", "byte s=(byte) (a+b);"],
    7: ["byte a=127, b=1 ;", "short s=(short) (a+b) ;"]
  };
  const sujet = (k) => LIGNES[k].join(" ");
  const affiche = (k) => LIGNES[k].join("\n");
  const calcul = (ligne) => ligne + "\nSystem.out.println(s);";
  const QUESTION_ESSAI = "Que se passe-t-il quand on compile, puis qu'on lance ces deux instructions ?";

  JR.epreuve({
    id: "ds-2022-2023",
    exercices: [
      {
        id: "ex1",
        titre: "Exercice I: Conversion de types",
        points: "7 points",
        methode: "Deux règles suffisent. Un : dans un calcul, Java transforme d'abord les <code>byte</code> et les <code>short</code> en <code>int</code> ; s'il y a un <code>long</code>, le résultat est un <code>long</code>. Deux : pour ranger un grand type dans un plus petit, le cast est obligatoire. Une seule exception, et elle est dans chaque ligne du sujet : un nombre entier écrit directement dans le code est accepté sans cast s'il tient dans la boîte (<code>byte a=127</code> compile ; <code>byte a=128</code> serait refusé). Elle ne vaut pas pour un calcul sur des variables comme <code>a+b</code>. « Donner le résultat » peut donc vouloir dire « ne compile pas » : écris-le, et dis pourquoi.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "1 point",
            enonce: [{ type: "code", copier: false, code: affiche(1) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 70", ok: true, pourquoi: "Un <code>long</code> plus un <code>long</code> donne un <code>long</code>, rangé dans un <code>long</code> : aucune conversion." },
              { t: "Ça compile, mais <code>s</code> vaut autre chose que 70", pourquoi: "50 + 20 = 70, et 70 tient largement dans un <code>long</code> : rien ne déborde." },
              { t: "Ça ne compile pas", pourquoi: "Le type est le même des deux côtés du <code>=</code> (<code>long</code>) : <code>javac</code> n'a rien à refuser." }
            ] },
            reponse: "Correct : s vaut 70 (de type long).",
            correction: [
              { type: "texte", html: "<code>a</code> et <code>b</code> sont des <code>long</code> (entiers sur 64 bits). Un <code>long</code> plus un <code>long</code> donne un <code>long</code>. On le range dans <code>s</code>, qui est aussi un <code>long</code> : même type des deux côtés, aucune conversion." },
              { type: "code", code: calcul(affiche(1)), sortie: "70" },
              { type: "cle", html: "Avant de calculer la valeur, regarde les types : celui du calcul à droite du <code>=</code>, et celui de la boîte à gauche." }
            ],
            preuve: { type: "sortie", code: calcul(sujet(1)), sortie: "70" },
            lecons: ["m07-l04", "m02-l04"]
          },
          {
            id: "q2",
            numero: "2",
            points: "1 point",
            enonce: [{ type: "code", run: "aucun", code: affiche(2) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 70", pourquoi: "70 tiendrait dans un <code>int</code>. Mais <code>javac</code> ne calcule pas 50 + 20 : il voit un <code>long</code> à ranger dans un <code>int</code>, et il refuse." },
              { t: "Ça compile, mais <code>s</code> vaut autre chose que 70", pourquoi: "Aucune valeur n'est calculée : le programme est refusé avant de tourner." },
              { t: "Ça ne compile pas", ok: true, pourquoi: "<code>a+b</code> est un <code>long</code> : pour le ranger dans un <code>int</code>, il faut un cast." }
            ] },
            reponse: "Erreur à la compilation : a+b est de type long, on ne peut pas le ranger dans un int sans cast. Aucune valeur n'est calculée.",
            correction: [
              { type: "texte", html: "<code>a+b</code> est un <code>long</code> (64 bits). <code>s</code> est un <code>int</code> (32 bits). Du grand vers le petit, Java refuse : une partie du nombre pourrait se perdre." },
              { type: "erreur", code: affiche(2), message: "error: incompatible types: possible lossy conversion from long to int", explication: "Traduction : « types incompatibles : conversion de long vers int avec perte possible ». Le programme n'est pas traduit : <code>s</code> n'a aucune valeur." },
              { type: "attention", html: "70 tiendrait largement dans un <code>int</code>. Mais <code>javac</code> ne calcule pas 50 + 20 : il regarde seulement les <strong>types</strong>. Pour lui, un <code>long</code> est trop grand pour un <code>int</code>, quelle que soit sa valeur." },
              { type: "cle", html: "<code>long</code> vers <code>int</code> : jamais sans cast. La solution est à la question 5 : <code>int s=(int) (a+b) ;</code>" }
            ],
            preuve: { type: "erreur", code: sujet(2), message: "error: incompatible types: possible lossy conversion from long to int" },
            lecons: ["m07-l04", "m02-l04"],
            ambigu: "Le sujet demande de « donner le résultat », ce qui fait attendre un nombre. Ici, le vrai résultat est une erreur de compilation. Sur ta copie, écris les deux choses : « erreur de compilation, car a+b est un long et s un int », puis « avec un cast, <code>(int) (a+b)</code>, on obtiendrait 70 »."
          },
          {
            id: "q3",
            numero: "3",
            points: "1 point",
            enonce: [{ type: "code", run: "aucun", code: affiche(3) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 128", pourquoi: "Un <code>byte</code> s'arrête à 127 : 128 n'y tient pas. Et surtout, la ligne est refusée avant tout calcul." },
              { t: "Ça compile, et <code>s</code> vaut −128", pourquoi: "C'est ce que donnerait le cast <code>(byte) (a+b)</code> de la question 6. Ici, il n'y a pas de cast." },
              { t: "Ça ne compile pas", ok: true, pourquoi: "<code>a+b</code> est un <code>int</code> : pour le ranger dans un <code>byte</code>, il faut un cast." }
            ] },
            reponse: "Erreur à la compilation : a+b est de type int (les byte sont transformés en int pour le calcul), on ne peut pas le ranger dans un byte sans cast.",
            correction: [
              { type: "texte", html: "Le piège : <code>byte</code> + <code>byte</code> ne donne <strong>pas</strong> un <code>byte</code>. Avant un calcul, Java transforme les <code>byte</code> et les <code>short</code> en <code>int</code>. Cette règle s'appelle la <strong>promotion numérique</strong>." },
              { type: "boites", items: [{ nom: "a", val: "127", type: "byte" }, { nom: "b", val: "1", type: "byte" }, { nom: "a+b", val: "128", type: "int", maj: true }], legende: "Les deux boîtes sont des byte, mais le résultat du calcul est un int." },
              { type: "erreur", code: affiche(3), message: "error: incompatible types: possible lossy conversion from int to byte", explication: "Traduction : « types incompatibles : conversion de int vers byte avec perte possible ». Le message parle de <code>int</code> alors qu'aucun <code>int</code> n'est écrit : c'est le type de <code>a+b</code>." },
              { type: "attention", html: "L'erreur ne vient pas du nombre 128 : même <code>byte a=1, b=1 ; byte s=a+b;</code> est refusé. Et pourquoi <code>byte a=127</code> compile-t-il, alors que 127 est un <code>int</code> ? Parce que c'est un nombre écrit directement dans le code : <code>javac</code> voit qu'il tient dans un <code>byte</code> (<code>byte a=128</code> serait refusé). <code>a+b</code>, lui, est un calcul sur des variables : <code>javac</code> ne regarde que son type." },
              { type: "cle", html: "<code>byte + byte</code> donne un <code>int</code>. Pour le ranger dans un <code>byte</code>, il faut un cast (question 6)." }
            ],
            preuve: [
              { type: "erreur", code: sujet(3), message: "error: incompatible types: possible lossy conversion from int to byte" },
              { type: "erreur", code: "byte a=1, b=1 ; byte s=a+b;", message: "error: incompatible types: possible lossy conversion from int to byte" },
              { type: "sortie", code: "byte a=127, b=1 ;\nSystem.out.println(a + \" \" + b);", sortie: "127 1" },
              { type: "erreur", code: "byte a=128;", message: "error: incompatible types: possible lossy conversion from int to byte" }
            ],
            lecons: ["m07-l04", "m02-l04"],
            notions: ["promotion numérique"],
            ambigu: "Comme à la question 2 : le « résultat » est une erreur de compilation. Écris-le, donne la raison (a+b est un int), et ajoute qu'avec le cast <code>(byte) (a+b)</code> on obtiendrait −128."
          },
          {
            id: "q4",
            numero: "4",
            points: "1 point",
            enonce: [{ type: "code", run: "aucun", code: affiche(4) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 128", pourquoi: "128 tiendrait dans un <code>short</code>. Mais <code>javac</code> ne regarde pas la valeur : il voit un <code>int</code> à ranger dans un <code>short</code>, et il refuse." },
              { t: "Ça compile, et <code>s</code> vaut −128", pourquoi: "−128 est le résultat de la question 6, avec un cast vers <code>byte</code>. Ici, il n'y a pas de cast : la ligne est refusée." },
              { t: "Ça ne compile pas", ok: true, pourquoi: "<code>a+b</code> est un <code>int</code> : pour le ranger dans un <code>short</code>, il faut un cast." }
            ] },
            reponse: "Erreur à la compilation : a+b est de type int, on ne peut pas le ranger dans un short sans cast (même si 128 tiendrait dans un short).",
            correction: [
              { type: "texte", html: "Même calcul qu'à la question 3 : <code>a+b</code> est un <code>int</code> (32 bits). Un <code>short</code> n'a que 16 bits. Du grand vers le petit : refusé." },
              { type: "erreur", code: affiche(4), message: "error: incompatible types: possible lossy conversion from int to short", explication: "Traduction : « types incompatibles : conversion de int vers short avec perte possible »." },
              { type: "attention", html: "C'est la question la plus trompeuse de l'exercice. 128 tient dans un <code>short</code> (qui va de −32768 à 32767), donc on a envie de répondre 128. Mais <code>javac</code> ne regarde pas la valeur de <code>a+b</code> : il voit un <code>int</code> à ranger dans un <code>short</code>, et il refuse." },
              { type: "cle", html: "Le type d'un calcul entre <code>byte</code> ou <code>short</code> est toujours <code>int</code>. Sans cast, seule une boîte <code>int</code> (ou plus grande) peut le recevoir : <code>int s=a+b ;</code> compile, et <code>s</code> vaut 128." }
            ],
            preuve: [
              { type: "erreur", code: sujet(4), message: "error: incompatible types: possible lossy conversion from int to short" },
              { type: "sortie", code: "byte a=127, b=1 ; int s=a+b ;\nSystem.out.println(s);", sortie: "128" }
            ],
            lecons: ["m07-l04", "m02-l04"],
            notions: ["promotion numérique"],
            ambigu: "Si tu réponds seulement « 128 », tu donnes la valeur du calcul, pas le résultat du programme : il ne compile pas. Écris : « erreur de compilation (a+b est un int) ; avec le cast <code>(short) (a+b)</code>, s vaudrait 128 »."
          },
          {
            id: "q5",
            numero: "5",
            points: "1 point",
            enonce: [{ type: "code", copier: false, code: affiche(5) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 70", ok: true, pourquoi: "Le cast <code>(int)</code> autorise la conversion, et 70 tient dans un <code>int</code> : rien n'est perdu." },
              { t: "Ça compile, mais <code>s</code> vaut autre chose que 70", pourquoi: "Un cast ne change la valeur que si elle ne tient pas dans le type d'arrivée. 70 tient dans un <code>int</code>." },
              { t: "Ça ne compile pas", pourquoi: "C'était vrai à la question 2. Ici, le cast <code>(int)</code> devant <code>(a+b)</code> autorise la conversion." }
            ] },
            reponse: "Correct : s vaut 70 (de type int), grâce au cast.",
            correction: [
              { type: "texte", html: "C'est la question 2, réparée. Le <strong>cast</strong> (transtypage) <code>(int)</code> placé devant <code>(a+b)</code> dit à Java : « transforme ce <code>long</code> en <code>int</code>, j'accepte le risque ». 70 tient dans un <code>int</code> : rien n'est perdu." },
              { type: "code", code: calcul(affiche(5)), sortie: "70" },
              { type: "attention", html: "Les parenthèses autour de <code>a+b</code> comptent. Sans elles, <code>(int) a+b</code> ne transforme que <code>a</code> ; on ajoute ensuite <code>b</code>, un <code>long</code>, et le résultat redevient un <code>long</code> : même erreur qu'à la question 2." },
              { type: "cle", html: "Le cast s'applique à ce qui le suit immédiatement. Pour transformer tout un calcul, mets le calcul entre parenthèses." }
            ],
            preuve: [
              { type: "sortie", code: calcul(sujet(5)), sortie: "70" },
              { type: "erreur", code: "long a= 50, b= 20 ; int s=(int) a+b ;", message: "error: incompatible types: possible lossy conversion from long to int" }
            ],
            lecons: ["m07-l04", "m02-l04"]
          },
          {
            id: "q6",
            numero: "6",
            points: "1 point",
            enonce: [{ type: "code", copier: false, code: affiche(6) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 128", pourquoi: "Un <code>byte</code> s'arrête à 127 : 128 n'y tient pas. Le cast compile, mais la valeur change." },
              { t: "Ça compile, et <code>s</code> vaut −128", ok: true, pourquoi: "Le cast <code>(byte)</code> autorise la conversion. Mais 128 dépasse 127 : la valeur repart du minimum, −128." },
              { t: "Ça ne compile pas", pourquoi: "C'était vrai à la question 3. Ici, le cast <code>(byte)</code> autorise la conversion : c'est la valeur qui change." }
            ] },
            reponse: "Compile, et s vaut -128 (et non 128) : 128 dépasse le maximum d'un byte, la valeur repart du minimum.",
            correction: [
              { type: "texte", html: "Le cast <code>(byte)</code> rend la ligne correcte : elle compile. Mais <code>a+b</code> vaut 128, et un <code>byte</code> ne va que de −128 à 127. La valeur ne tient pas." },
              { type: "illus", ascii: "  … 125  126  127 │ -128  -127  -126 …\n                  │\n          le maximum, puis on repart\n          du minimum\n\n  127 + 1  ─▶  -128", legende: "Un byte est une roue de 256 crans, de −128 à 127. Un cran après 127, on retombe sur −128, comme un compteur kilométrique qui repasse à zéro." },
              { type: "code", code: calcul(affiche(6)), sortie: "-128" },
              { type: "cle", html: "Un cast vers un type trop petit compile toujours, mais peut changer la valeur. Pour calculer vite : tant que la valeur dépasse 127, retire 256. Ici 128 − 256 = −128." }
            ],
            preuve: [
              { type: "sortie", code: calcul(sujet(6)), sortie: "-128" },
              { type: "sortie", code: "System.out.println((byte) 400);", sortie: "-112" }
            ],
            lecons: ["m07-l04", "m02-l04"],
            notions: ["promotion numérique"]
          },
          {
            id: "q7",
            numero: "7",
            points: "1 point",
            enonce: [{ type: "code", copier: false, code: affiche(7) }],
            essai: { type: "quiz", question: QUESTION_ESSAI, options: [
              { t: "Ça compile, et <code>s</code> vaut 128", ok: true, pourquoi: "Le cast <code>(short)</code> autorise la conversion, et 128 tient dans un <code>short</code> (jusqu'à 32767) : la valeur ne change pas." },
              { t: "Ça compile, et <code>s</code> vaut −128", pourquoi: "Ce serait vrai avec un <code>byte</code>, qui s'arrête à 127 (question 6). Un <code>short</code> va jusqu'à 32767." },
              { t: "Ça ne compile pas", pourquoi: "C'était vrai à la question 4. Ici, le cast <code>(short)</code> autorise la conversion." }
            ] },
            reponse: "Correct : s vaut 128 (de type short). 128 tient dans un short, rien n'est perdu.",
            correction: [
              { type: "texte", html: "C'est la question 4, réparée par le cast <code>(short)</code>. <code>a+b</code> vaut 128 (un <code>int</code>). Un <code>short</code> va de −32768 à 32767 : 128 y tient sans problème, la valeur ne change pas." },
              { type: "code", code: calcul(affiche(7)), sortie: "128" },
              { type: "compare", gauche: { titre: "Question 6 : (byte) 128", html: "Le maximum d'un <code>byte</code> est 127.<br>128 ne tient pas : <strong>−128</strong>." }, droite: { titre: "Question 7 : (short) 128", html: "Le maximum d'un <code>short</code> est 32767.<br>128 tient : <strong>128</strong>." }, conclusion: "Même calcul, même cast, deux résultats : tout dépend de la taille du type d'arrivée." },
              { type: "cle", html: "Après un cast, vérifie si la valeur tient dans le type d'arrivée. Si oui, elle ne change pas." }
            ],
            preuve: { type: "sortie", code: calcul(sujet(7)), sortie: "128" },
            lecons: ["m07-l04", "m02-l04"],
            notions: ["promotion numérique"]
          }
        ]
      },
      {
        id: "ex2",
        titre: "Exercice II: Gestion des exceptions",
        points: "3 points",
        methode: "Une <strong>exception</strong> est un objet qui signale un problème pendant l'exécution. Le programme du sujet n'en signale aucun : si tu retires 150000, il affiche un solde de −50000. L'indication du sujet donne le plan, en trois ajouts : une classe d'exception, <code>throw</code> et <code>throws</code> dans la méthode <code>debit</code>, <code>try</code>/<code>catch</code> dans <code>main</code>. Garde tout le reste du programme tel quel.",
        questions: [
          {
            id: "q1",
            numero: "unique",
            enonce: [
              { type: "texte", html: "Reprendre le programme <code>TestException</code> (retrait d'un montant sur un solde de 100000) : déclencher une exception si le montant à retirer est supérieur au solde, et afficher « Attention Solde insuffisant », en définissant sa propre classe d'exception qui hérite de <code>Exception</code>. Indication : <code>throws</code>/<code>throw</code> dans la méthode <code>debit</code>, <code>try</code>/<code>catch</code> dans <code>main</code>." }
            ],
            reponse: "Trois ajouts : une classe SoldeInsuffisantException qui hérite de Exception ; dans debit, « throws SoldeInsuffisantException » et un throw si montant &gt; solde ; dans main, l'appel à debit dans un try, et l'affichage du message dans le catch.",
            correction: [
              { type: "code", titre: "Étape 1 : ta propre classe d'exception", run: "fichier", copier: false, code: EXCEPTION, lignes: ["extends Exception : ta classe hérite de la classe Exception de Java. C'est ce qui en fait une exception.", "Le constructeur reçoit le message d'erreur…", "…et le confie à la classe mère avec super(…). On le relira avec getMessage().", null, null] },
              { type: "code", titre: "Étape 2 : debit annonce, et lance l'exception", run: "classe", copier: false, contexte: dans(EXCEPTION.replace(/^class /, "static class ")), code: DEBIT, lignes: ["throws (avec un s) annonce : « cette méthode peut lancer cette exception ».", "Le cas interdit : retirer plus que le solde.", "throw (sans s) lance l'exception. La méthode s'arrête ici, tout de suite.", null, "Sinon, le retrait se fait comme avant.", null, null] },
              { type: "code", titre: "Étape 3 : dans main, l'appel à debit est surveillé", run: "aucun", code: TRY_CATCH, lignes: ["try : « essaie ce bloc, il peut lancer une exception ».", "Si debit lance l'exception, on saute directement au catch…", "…et cette ligne n'est pas exécutée : pas de faux solde affiché.", "catch rattrape l'exception ; e est l'objet lancé par debit.", "getMessage() rend le message donné au moment du throw.", null] },
              { type: "cle", html: "<code>throw</code> lance (dans la méthode), <code>throws</code> annonce (dans la signature), <code>try</code>/<code>catch</code> rattrape (dans <code>main</code>)." },
              { type: "depliable", genre: "examen", titre: "Le programme complet, les autres cas et les oublis fréquents", blocs: [
                { type: "texte", html: "Voici le programme complet, à copier pour l'essayer. Sur ta copie, garde le nom <code>TestException</code> ; ici la classe s'appelle <code>Main</code> pour l'essayer en ligne. Le sujet appelle son <code>Scanner</code> <code>input</code> : on garde son nom. Sur OneCompiler, colle la saisie dans l'onglet STDIN avant de lancer : <code>150000</code>." },
                { type: "code", titre: "Programme complet de l'exercice II", run: "fichier", code: RETRAIT, entree: "150000\n", sortie: "Saisir le montant à retirer: Attention Solde insuffisant" },
                { type: "texte", html: "Avec 25000, aucune exception : le programme affiche « Le nouveau solde est :75000 ». Avec 100000 aussi : le sujet dit « supérieur au solde », donc on écrit <code>montant &gt; solde</code>, et retirer tout le solde reste permis (nouveau solde : 0)." },
                { type: "attention", html: "Si tu oublies le <code>try</code>/<code>catch</code> dans <code>main</code>, <code>javac</code> refuse : « unreported exception SoldeInsuffisantException; must be caught or declared to be thrown ». Traduction : « exception non signalée ; elle doit être rattrapée ou déclarée comme pouvant être lancée ». <code>debit</code> annonce qu'elle peut lancer une exception, et personne ne l'rattrape." },
                { type: "texte", html: "Si tu oublies <code>throws SoldeInsuffisantException</code> dans la signature de <code>debit</code>, ce même message apparaît sur la ligne du <code>throw</code>. Il est précédé d'un second, sur la ligne du <code>catch</code> : « exception … is never thrown in body of corresponding try statement », c'est-à-dire « cette exception n'est jamais lancée dans le <code>try</code> » : sans <code>throws</code>, <code>javac</code> croit que <code>debit</code> ne lance rien." },
                { type: "texte", html: "D'autres écritures correctes : un autre nom de classe, pourvu qu'elle hérite de <code>Exception</code> ; le message écrit dans la classe d'exception (<code>super(\"Attention Solde insuffisant\");</code> dans un constructeur sans paramètre) ; ou le message écrit directement dans le <code>catch</code>." }
              ] }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: RETRAIT, entree: "150000\n", sortie: "Saisir le montant à retirer: Attention Solde insuffisant" },
              { type: "sortie", run: "fichier", code: RETRAIT, entree: "25000\n", sortie: "Saisir le montant à retirer: Le nouveau solde est :75000" },
              { type: "sortie", run: "fichier", code: RETRAIT, entree: "100000\n", sortie: "Saisir le montant à retirer: Le nouveau solde est :0" },
              { type: "sortie", run: "fichier", code: programmeRetrait("TestException"), entree: "150000\n", sortie: "Saisir le montant à retirer: Attention Solde insuffisant" },
              { type: "sortie", run: "fichier", code: SUJET_RETRAIT, entree: "150000\n", sortie: "Saisir le montant à retirer: Le nouveau solde est :-50000" },
              { type: "erreur", run: "fichier", code: RETRAIT_SANS_TRY, message: "error: unreported exception SoldeInsuffisantException; must be caught or declared to be thrown" },
              { type: "erreur", run: "fichier", code: RETRAIT_SANS_THROWS, message: "error: unreported exception SoldeInsuffisantException; must be caught or declared to be thrown" },
              { type: "erreur", run: "fichier", code: RETRAIT_SANS_THROWS, message: "error: exception SoldeInsuffisantException is never thrown in body of corresponding try statement" }
            ],
            lecons: ["m07-l09", "m06-l06"],
            notions: ["throw/throws", "exception personnalisée"]
          }
        ]
      },
      {
        id: "ex3",
        titre: "Exercice III : Gestion des classes en Java",
        points: "10 points",
        methode: "Lis l'énoncé crayon en main : chaque <strong>nom</strong> (élève, matière, classe, note) est une classe possible, chaque « décrit par » annonce des attributs, chaque « plusieurs » annonce une liste. Écris les classes d'abord : les quatre méthodes ne font qu'utiliser leurs accesseurs. Le programme complet de l'exercice est à la fin de la question 5.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "4 points",
            enonce: [
              { type: "texte", html: "Identifier toutes les classes du système d'information, puis les décrire en Java en prenant le soin d'implémenter les accesseurs (get et set) et le constructeur sans paramètre." }
            ],
            reponse: "Quatre classes : Eleve (nom, prenom, dateNaissance, sexe), Matiere (code, nom, coefficient), Classe (nom, effectif) et Note (un élève, une matière, la valeur entre 0 et 20). Chacune a ses attributs privés, un get et un set par attribut, et un constructeur sans paramètre.",
            correction: [
              { type: "texte", html: "Trois classes sont nommées dans l'énoncé : l'<strong>élève</strong>, la <strong>matière</strong> et la <strong>classe</strong> ; ce qui suit « décrit par » donne leurs attributs. La note, elle, dépend d'un élève <em>et</em> d'une matière (« pour chaque élève et pour chaque matière ») : il faut une quatrième classe, <code>Note</code>, qui relie les deux et porte la valeur. C'est une <strong>classe de liaison</strong> : pense à une ligne de bulletin." },
              { type: "illus", ascii: " Classe ────── plusieurs ─────▶ Eleve\n nom, effectif    nom, prenom, dateNaissance,\n        ◀── une seule ──        sexe\n                                  │\n                              plusieurs\n                                  ▼\n Matiere ◀──── une seule ─────── Note\n code, nom, coefficient   valeur (0 à 20)", legende: "Les quatre classes et leurs liens. Chaque flèche devient un attribut. « Une seule » : un attribut simple (<code>Classe classe</code>, une télécommande vers la classe de l'élève). « Plusieurs » : une liste (<code>ArrayList&lt;Eleve&gt; eleves</code>), qui grandit toute seule." },
              { type: "code", titre: "Les quatre classes (import java.util.ArrayList; en haut du fichier)", run: "fichier", copier: false, code: "import java.util.ArrayList;\n\n" + CLASSES },
              { type: "attention", html: "Chaque liste doit être créée (<code>new ArrayList&lt;&gt;()</code>), ici dans le constructeur sans paramètre ; à la déclaration de l'attribut, comme dans la leçon, c'est aussi correct. Sinon elle n'existe pas, et le premier <code>add</code> (ajouter un élément) arrête le programme : <code>NullPointerException</code>." },
              { type: "depliable", genre: "examen", titre: "Ce que le correcteur cherche, et d'autres écritures correctes", blocs: [
                { type: "texte", html: "Le correcteur cherche les mots de l'énoncé : toutes les classes, les attributs <code>private</code>, les <code>get</code> et les <code>set</code>, et un constructeur sans paramètre dans <strong>chaque</strong> classe. Le nom <code>Classe</code> est permis : avec sa majuscule et son <code>e</code>, ce n'est pas le mot-clé <code>class</code>." },
                { type: "texte", html: "D'autres écritures sont correctes : un autre nom pour la quatrième classe (<code>Composition</code>, par exemple) ; une <code>Note</code> sans attribut élève, puisqu'elle est rangée dans la liste de son élève ; un sexe en <code>char</code> (<code>'M'</code>, <code>'F'</code>) ; des tableaux à la place des <code>ArrayList</code> ; la liste des notes rangée dans <code>Matiere</code> plutôt que dans <code>Eleve</code>. Ici, elle est dans <code>Eleve</code> à cause de la question 3 : <code>initialiserNote(Eleve E, Matiere M)</code> ne renvoie rien, la note doit donc être rangée dans un objet reçu." },
                { type: "texte", html: "Le <code>set</code> de la note refuse une valeur hors de 0 à 20 : l'énoncé dit que la note « est comprise entre zéro et vingt ». L'effectif est un attribut, comme le dit l'énoncé (« décrite par son nom et l'effectif »), même si on pourrait le calculer avec la taille de la liste." }
              ] }
            ],
            preuve: [
              { type: "compile", run: "fichier", code: "import java.util.ArrayList;\n\n" + CLASSES },
              { type: "sortie", run: "fichier", code: programme([], `Eleve awa = new Eleve();
awa.setNom("FALL");
Classe terminale = new Classe();
terminale.setNom("Terminale S2");
awa.setClasse(terminale);
terminale.getEleves().add(awa);
Note n = new Note();
n.setValeur(15);
n.setValeur(25);
System.out.println(awa.getNom() + " est en " + awa.getClasse().getNom());
System.out.println(terminale.getEleves().size());
System.out.println(n.getValeur());`), sortie: "FALL est en Terminale S2\n1\n15.0" },
              { type: "erreur-execution", run: "fichier", code: "import java.util.ArrayList;\n\nclass Classe {\n    private ArrayList<String> eleves;\n\n    public Classe() {\n    }\n\n    public ArrayList<String> getEleves() { return eleves; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Classe c = new Classe();\n        c.getEleves().add(\"Awa\");\n    }\n}", message: "Exception in thread \"main\" java.lang.NullPointerException" },
              { type: "sortie", run: "fichier", code: "import java.util.ArrayList;\n\nclass Classe {\n    private ArrayList<String> eleves = new ArrayList<>();\n\n    public Classe() {\n    }\n\n    public ArrayList<String> getEleves() { return eleves; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Classe c = new Classe();\n        c.getEleves().add(\"Awa\");\n        System.out.println(c.getEleves().size());\n    }\n}", sortie: "1" }
            ],
            lecons: ["m07-l07", "m07-l08"],
            notions: ["classes liées", "ArrayList"],
            ambigu: "« Identifier toutes les classes » ne dit pas combien il y en a. Trois sont nommées dans l'énoncé (élève, matière, classe). La quatrième, pour la note, n'est pas nommée : c'est à toi de la proposer. Explique ton choix en une phrase sur ta copie (« la note dépend d'un élève et d'une matière »)."
          },
          {
            id: "q2",
            numero: "2",
            points: "1,5 point",
            enonce: [
              { type: "texte", html: "Écrire le corps de la méthode <code>public static void initialiseEleve( Eleve E)</code> qui permet d'initialiser dynamiquement un élève <code>E</code> passé en paramètre." }
            ],
            reponse: "La méthode lit au clavier (Scanner) le nom, le prénom, la date de naissance et le sexe, et range chaque valeur dans E avec le set correspondant.",
            correction: [
              { type: "texte", html: "« Dynamiquement » veut dire : pendant que le programme tourne. Les valeurs ne sont pas écrites dans le code, elles sont tapées au clavier et lues avec un <code>Scanner</code> (appelé <code>sc</code>). L'élève <code>E</code> existe déjà : la méthode le remplit avec ses <code>set</code>. Recopie la signature de l'énoncé telle quelle (<code>initialiseEleve</code>, sans r)." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: INIT_ELEVE },
              { type: "texte", html: "La même recette de lecture partout : <code>sc.nextLine()</code> lit toute la ligne tapée (un prénom peut avoir deux mots). La date est rangée comme un texte : 12/03/2007. Le sexe est ici un <code>String</code>, car l'énoncé écrit (Masculin, Féminin). Dans le DS 2021-2022, il écrit (M, F) : c'est un <code>char</code>, lu avec <code>sc.nextLine().charAt(0)</code>. On suit l'énoncé." },
              { type: "attention", html: "<code>sc</code> est un <code>Scanner</code> déclaré une seule fois dans la classe, hors des méthodes, qui le partagent toutes : <code>static Scanner sc = new Scanner(System.in);</code>. C'est l'écriture la plus sûre. Si tu le crées dans la méthode, ne le ferme surtout pas : <code>close()</code> ferme aussi le clavier, et le deuxième appel de la méthode ne pourrait plus rien lire. Même sans <code>close()</code>, un lecteur par méthode échoue quand la saisie est fournie d'un coup (comme dans OneCompiler) : le premier lecteur emporte tout." },
              { type: "cle", html: "La méthode ne renvoie rien, et pourtant l'élève de <code>main</code> est rempli : <code>E</code> est une référence, une télécommande vers le même objet, pas une copie." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: programme([INIT_ELEVE], `Eleve e = new Eleve();
initialiseEleve(e);
System.out.println();
System.out.println(e.getPrenom() + " " + e.getNom() + ", " + e.getSexe() + ", " + e.getDateNaissance());`), entree: "FALL\nAwa\n12/03/2007\nFéminin\n", sortie: "Nom : Prénom : Date de naissance : Sexe (Masculin ou Féminin) : \nAwa FALL, Féminin, 12/03/2007" },
              { type: "erreur-execution", run: "fichier", code: "import java.util.Scanner;\n\npublic class Main {\n    static void lireNom() {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nom lu : \" + sc.nextLine());\n    }\n\n    public static void main(String[] args) {\n        lireNom();\n        lireNom();\n    }\n}", entree: "FALL\nSARR\n", message: "Exception in thread \"main\" java.util.NoSuchElementException" },
              { type: "erreur-execution", run: "fichier", code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner premier = new Scanner(System.in);\n        premier.close();\n        Scanner second = new Scanner(System.in);\n        System.out.println(\"Nom lu : \" + second.nextLine());\n    }\n}", entree: "FALL\n", message: "Exception in thread \"main\" java.util.NoSuchElementException" },
              { type: "sortie", run: "fichier", code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner premier = new Scanner(System.in);\n        Scanner second = new Scanner(System.in);\n        System.out.println(\"Nom lu : \" + second.nextLine());\n    }\n}", entree: "FALL\n", sortie: "Nom lu : FALL" }
            ],
            lecons: ["m07-l06", "m03-l03"],
            ambigu: "« Initialiser dynamiquement » n'est pas un terme précis de Java. Interprétation retenue : les valeurs sont saisies au clavier pendant l'exécution, par opposition à des valeurs fixes écrites dans le code. La méthode ne reçoit que <code>E</code>, sans aucune valeur en paramètre : elles doivent bien venir de quelque part. Elle ne choisit pas la classe de l'élève : ce lien se fait à part, avec <code>setClasse</code>."
          },
          {
            id: "q3",
            numero: "3",
            points: "1,5 point",
            enonce: [
              { type: "texte", html: "Écrire le corps de la méthode <code>public static void initialiserNote( Eleve E, Matiere M)</code> qui permet d'initialiser dynamiquement la note de composition d'un élève <code>E</code> pour une matière <code>M</code>." }
            ],
            reponse: "La méthode lit la note au clavier (en la redemandant tant qu'elle n'est pas entre 0 et 20), crée un objet Note relié à E et à M, puis l'ajoute à la liste des notes de E.",
            correction: [
              { type: "texte", html: "Trois temps. <strong>Lire</strong> la valeur : un <code>double</code>, car une note peut avoir une virgule ; le <code>do … while</code> la redemande tant qu'elle est hors de 0 à 20. <strong>Créer</strong> la <code>Note</code>, puis la relier à l'élève <code>E</code>, à la matière <code>M</code> et à sa valeur avec les <code>set</code>. <strong>Ranger</strong> la note dans la liste des notes de <code>E</code> avec <code>add</code> : sans ce dernier geste, elle serait perdue à la fin de la méthode." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: INIT_NOTE },
              { type: "attention", html: "Deux pièges du clavier. La fin de ligne : après <code>nextDouble()</code> (comme après <code>nextInt()</code>), la touche Entrée reste en attente ; sans le <code>sc.nextLine();</code> placé après la boucle, le prochain <code>nextLine()</code> lirait une ligne vide à la place du nom de l'élève suivant. Le nombre : selon la langue de l'ordinateur, <code>nextDouble()</code> attend <code>14,5</code> ou <code>14.5</code>." },
              { type: "cle", html: "Initialiser une note, c'est créer l'objet <code>Note</code> <strong>et</strong> le ranger dans une liste : un objet que personne ne garde est perdu." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: programme([INIT_NOTE], `${MATHS}
Eleve awa = new Eleve();
awa.setPrenom("Awa");
initialiserNote(awa, maths);
System.out.println();
System.out.println(awa.getNotes().size());
Note n = awa.getNotes().get(0);
System.out.println(n.getEleve().getPrenom() + " : " + n.getValeur() + " en " + n.getMatiere().getNom());`), entree: "25\n-3\n15\n", sortie: "Note en Mathématiques (0 à 20) : Note en Mathématiques (0 à 20) : Note en Mathématiques (0 à 20) : \n1\nAwa : 15.0 en Mathématiques" },
              { type: "sortie", run: "fichier", code: programme([INIT_ELEVE, INIT_NOTE.replace("    sc.nextLine();\n", "")], `${MATHS}
Eleve e1 = new Eleve();
initialiserNote(e1, maths);
Eleve e2 = new Eleve();
initialiseEleve(e2);
System.out.println();
System.out.println("Nom lu : [" + e2.getNom() + "]");`), entree: "15\nSARR\nIbrahima\n05/11/2006\nMasculin\n", sortie: "Note en Mathématiques (0 à 20) : Nom : Prénom : Date de naissance : Sexe (Masculin ou Féminin) : \nNom lu : []" }
            ],
            lecons: ["m07-l08", "m04-l05"],
            notions: ["ArrayList", "classes liées"],
            ambigu: "La méthode ne renvoie rien (<code>void</code>) et ne reçoit que <code>E</code> et <code>M</code> : l'énoncé ne dit pas où va la note. Interprétation retenue : elle est lue au clavier (« dynamiquement », comme à la question 2), puis rangée dans la liste des notes de <code>E</code>. Redemander la note tant qu'elle est hors de 0 à 20 n'est pas exigé mot pour mot, mais l'énoncé précise que la note « est comprise entre zéro et vingt »."
          },
          {
            id: "q4",
            numero: "4",
            points: "1,5 point",
            enonce: [
              { type: "texte", html: "Écrire le corps de la méthode <code>public static void afficherMatiere( Matiere M)</code> qui permet d'afficher les données d'une matière <code>M</code> passée en paramètre." }
            ],
            reponse: "La méthode affiche le code, le nom et le coefficient de M avec System.out.println, en les lisant par les get.",
            correction: [
              { type: "texte", html: "La question la plus simple de l'exercice. Les « données » d'une matière sont ses trois attributs. Ils sont privés : la méthode les lit avec les <code>get</code>. Pour la matière du programme complet (question 5), elle affiche trois lignes : « Code : MATH », « Nom : Mathématiques », « Coefficient : 5 »." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: AFF_MATIERE, lignes: ["La signature exacte de l'énoncé.", "Un texte entre guillemets, puis + pour coller la valeur lue par getCode().", null, "getCoefficient() renvoie un int : + le colle au texte sans problème.", null] },
              { type: "cle", html: "Hors de la classe, on lit un attribut privé avec son <code>get</code> : <code>M.getNom()</code>, jamais <code>M.nom</code>." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: programme([AFF_MATIERE], `${MATHS}
afficherMatiere(maths);`), sortie: "Code : MATH\nNom : Mathématiques\nCoefficient : 5" },
              { type: "erreur", run: "fichier", code: MATIERE + "\n\npublic class Main {\n    public static void afficherMatiere(Matiere M) {\n        System.out.println(\"Nom : \" + M.nom);\n    }\n}", message: "error: nom has private access in Matiere" }
            ],
            lecons: ["m07-l06", "m06-l04"]
          },
          {
            id: "q5",
            numero: "5",
            points: "1,5 point",
            enonce: [
              { type: "texte", html: "Écrire le corps de la méthode <code>public static void afficherEleves( Classe C)</code> qui permet d'afficher les élèves de la Classe <code>C</code>." }
            ],
            reponse: "La méthode parcourt la liste des élèves de C avec une boucle for-each (for (Eleve e : C.getEleves())) et affiche les informations de chaque élève avec ses get.",
            correction: [
              { type: "texte", html: "Les élèves de la classe sont dans une liste : il faut une boucle. La plus simple est le <strong>for-each</strong> : <code>for (Eleve e : C.getEleves())</code> se lit « pour chaque élève <code>e</code> de la liste ». À chaque tour, <code>e</code> est l'élève suivant." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: AFF_ELEVES, lignes: ["La signature exacte de l'énoncé.", "Un titre : le nom et l'effectif de la classe.", "Pour chaque élève e de la liste des élèves de C…", "…on affiche une ligne avec ses quatre informations.", null, null] },
              { type: "cle", html: "Une liste se parcourt avec <code>for (Type element : liste)</code> : pas d'indice, pas de risque de dépasser la fin." },
              { type: "depliable", genre: "outil", titre: "Le programme complet de l'exercice III, à copier pour l'essayer", blocs: [
                { type: "texte", html: "Le programme complet, ce sont les quatre classes de la question 1, puis la classe <code>Main</code> ci-dessous : son lecteur <code>sc</code>, les quatre méthodes, et <code>main</code>. <code>main</code> crée une matière et une classe, fait saisir deux élèves et leur note, les inscrit dans la classe, puis affiche tout. <code>size()</code> donne le nombre d'éléments d'une liste : on s'en sert pour l'effectif. Sur OneCompiler, colle la saisie dans l'onglet STDIN avant de lancer, une valeur par ligne : <code>FALL ⏎ Awa ⏎ 12/03/2007 ⏎ Féminin ⏎ 25 ⏎ 15 ⏎ SARR ⏎ Ibrahima ⏎ 05/11/2006 ⏎ Masculin ⏎ 12 ⏎</code>." },
                { type: "code", titre: "La classe Main du programme complet. Le bouton « Copier pour essayer » copie tout : les import, les quatre classes de la question 1, puis Main.", run: "fichier", contexte: IMPORTS + CLASSES + "\n", code: MAIN_GESTION, entree: SAISIE_GESTION, sortie: SORTIE_GESTION },
                { type: "attention", html: "Dans la sortie, « Note en Mathématiques » apparaît deux fois pour Awa : la première saisie, 25, est refusée, et la méthode redemande. Les invites sont collées sur une ligne, car ce que tu tapes au clavier ne fait pas partie de la sortie du programme." }
              ] }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: GESTION, entree: SAISIE_GESTION, sortie: SORTIE_GESTION },
              { type: "sortie", run: "fichier", code: programme([AFF_ELEVES], `Classe vide = new Classe();
vide.setNom("Seconde L");
afficherEleves(vide);`), sortie: "Classe Seconde L, effectif : 0" },
              { type: "sortie", run: "fichier", code: programme([], `Classe c = new Classe();
Eleve awa = new Eleve();
awa.setNom("FALL");
c.getEleves().add(awa);
for (int i = 0; i < c.getEleves().size(); i++) {
    System.out.println(c.getEleves().get(i).getNom());
}`), sortie: "FALL" }
            ],
            lecons: ["m07-l07"],
            notions: ["ArrayList", "classes liées"],
            ambigu: "« Afficher les élèves » ne dit pas quelles informations montrer. Interprétation retenue : une ligne par élève, avec son prénom, son nom, son sexe et sa date de naissance. L'énoncé ne l'impose pas : afficher seulement le nom et le prénom répond aussi à la question. Une boucle <code>for</code> avec un indice est une autre écriture correcte : <code>get(i)</code> rend l'élève numéro <code>i</code> de la liste."
          }
        ]
      }
    ]
  });
})();
