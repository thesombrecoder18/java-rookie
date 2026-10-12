/* Corrections du devoir surveillé 2021-2022 (format : docs/format-epreuve.md).
   Chaque réponse est démontrée par une « preuve » compilée et exécutée (javac --release 21).
   Les constantes ci-dessous évitent de recopier dix fois la même classe ; la fonction qui entoure le tout
   les garde privées à ce fichier. */
(function () {
  /* ---------- Exercice II : les morceaux du programme ---------- */
  const ETUDIANT = `class Etudiant {
    private String ine;
    private String nom;
    private String prenom;
    private char sexe;

    public Etudiant() {
    }

    public Etudiant(String ine, String nom, String prenom, char sexe) {
        this.ine = ine;
        this.nom = nom;
        this.prenom = prenom;
        this.sexe = sexe;
    }

    public String getIne() { return ine; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public char getSexe() { return sexe; }

    public void setIne(String ine) { this.ine = ine; }
    public void setNom(String nom) { this.nom = nom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public void setSexe(char sexe) { this.sexe = sexe; }
}`;

  const INITIALISER = `public static void initialiserEtudiant(Etudiant E) {
    System.out.print("Numéro INE : ");
    E.setIne(sc.nextLine());
    System.out.print("Nom : ");
    E.setNom(sc.nextLine());
    System.out.print("Prénom : ");
    E.setPrenom(sc.nextLine());
    System.out.print("Sexe (M ou F) : ");
    E.setSexe(sc.nextLine().charAt(0));
}`;

  const AFFICHAGE = `public static void affichage(Etudiant E) {
    System.out.println("INE : " + E.getIne());
    System.out.println("Nom : " + E.getNom());
    System.out.println("Prénom : " + E.getPrenom());
    System.out.println("Sexe : " + E.getSexe());
}`;

  /* décale un morceau de 4 espaces pour le ranger dans la classe Main */
  const dans = (code) => code.split("\n").map((l) => (l ? "    " + l : l)).join("\n");
  /* contexte invisible des extraits « classe » : la classe Etudiant rangée dans Main, et le lecteur de clavier */
  const CONTEXTE_METHODES = dans(ETUDIANT.replace(/^class /, "static class ")) +
    "\n    static Scanner sc = new Scanner(System.in);\n";

  /* Le programme complet de l'exercice II. À l'écran, on ne montre que la classe Main (MAIN_COMPLET) : la classe Etudiant
     est déjà à la question 1. Elle est dans le « contexte » du bloc : le bouton « Copier pour essayer » et le vérificateur
     la remettent devant, ce qui redonne exactement PROGRAMME_COMPLET. */
  const AVANT_MAIN = `import java.util.Scanner;

${ETUDIANT}
`;
  const MAIN_COMPLET = `public class Main {
    static Scanner sc = new Scanner(System.in);

${dans(INITIALISER)}

${dans(AFFICHAGE)}

    public static void main(String[] args) {
        Etudiant e1 = new Etudiant();
        initialiserEtudiant(e1);
        System.out.println();
        affichage(e1);

        Etudiant e2 = new Etudiant("N00812345", "DIOP", "Moussa", 'M');
        affichage(e2);
    }
}`;
  const PROGRAMME_COMPLET = AVANT_MAIN + "\n" + MAIN_COMPLET;
  const SAISIE = "N00456789\nNDIAYE\nMame Diarra\nF\n";
  const SORTIE_COMPLETE = "Numéro INE : Nom : Prénom : Sexe (M ou F) : \nINE : N00456789\nNom : NDIAYE\nPrénom : Mame Diarra\nSexe : F\nINE : N00812345\nNom : DIOP\nPrénom : Moussa\nSexe : M";

  /* ---------- Question 7 : les deux programmes du sujet, testés sur la même matrice ---------- */
  const MATRICE = `static int max(int[][] m) {
    int plusGrand = 0;
    for (int i = 0; i < m.length; i++)
        if (m[i].length > plusGrand)
            plusGrand = m[i].length;
    return plusGrand;
}

public static void main(String[] args) {
    int[][] m = { {1, 2, 3}, {4, 5}, {6, 7, 8, 9} };
`;
  const MATRICE_P1 = `    for (int i=0; i < m.length; i++)
    {
    for (int j=0; j<m[i].length; j++)
    System.out.print (m [i][j]+ "\\t");
    System.out.println();
    }
}`;
  const MATRICE_P2 = `    int jmax= max (m); //jmax est la taille du plus grand vecteur
    for (int j=0; j< jmax; j++)
    {
    for (int i=0; i < m.length; i++)
    if (j< m[i].length )
    System.out.print (m[i][j]+ "\\t");
    else
    System.out.print ("\\t");
    System.out.println ();
    }
}`;

  JR.epreuve({
    id: "ds-2021-2022",
    exercices: [
      {
        id: "ex1",
        titre: "Exercice I : Quizz",
        points: "15 points",
        methode: "Pour chaque programme, pose-toi deux questions, dans cet ordre : est-ce que <code>javac</code> l'accepte ? Si oui, que valent les variables, ligne après ligne ? Le sujet retire 0,5 point par mauvaise réponse : lis chaque <code>;</code> avant de cocher.",
        questions: [
          {
            id: "q1",
            numero: "1",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", run: "aucun", code: "int S=0 ;\nfor (int i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;" }
            ],
            essai: { type: "quiz", question: "Que fait ce programme ?", options: [
              { t: "Le programme calcule la somme des 5 premiers entiers et affiche 15", pourquoi: "Ce serait vrai sans le <code>;</code> au bout de la ligne du <code>for</code>. Avec lui, <code>S=S+i</code> n'est plus dans la boucle." },
              { t: "Le programme signale une erreur de syntaxe à la compilation", ok: true, pourquoi: "<code>javac</code> refuse le programme : sur la ligne <code>S=S+i</code>, la variable <code>i</code> n'existe plus." },
              { t: "Le programme affiche 6 au sortir de la boucle", pourquoi: "C'est la réponse de la question 2, où <code>i</code> est déclarée avant la boucle. Ici, <code>i</code> est déclarée dans le <code>for</code> : elle disparaît à la fin de la boucle." }
            ] },
            reponse: "Le programme signale une erreur à la compilation (2e proposition) : la variable i n'existe plus après la boucle.",
            correction: [
              { type: "texte", html: "Regarde le <code>;</code> à la fin de la ligne du <code>for</code> : il termine la boucle tout de suite. La ligne <code>S=S+i ;</code> est donc <strong>après</strong> la boucle. Or <code>i</code> est déclarée dans le <code>for</code> : sa <strong>portée</strong> (les lignes où elle existe) s'arrête à la fin de la boucle." },
              { type: "erreur", code: "int S=0 ;\nfor (int i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;", message: "error: cannot find symbol\n  symbol:   variable i", explication: "Traduction : « symbole introuvable, symbole : variable i ». <code>javac</code> ne connaît plus de variable <code>i</code> sur la ligne <code>S=S+i ;</code>. Le programme n'est pas traduit : rien ne s'affiche.", correction: "int S=0 ;\nfor (int i=1 ; i<=5 ; i++)\n    S=S+i ;\nSystem.out.println(S) ;" },
              { type: "cle", html: "Une variable déclarée dans le <code>for</code> meurt à la fin du <code>for</code>. Et un <code>;</code> juste après la parenthèse met fin à la boucle." }
            ],
            preuve: [
              { type: "erreur", code: "int S=0 ;\nfor (int i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;", message: "error: cannot find symbol" },
              { type: "sortie", code: "int S=0 ;\nfor (int i=1 ; i<=5 ; i++)\n    S=S+i ;\nSystem.out.println(S) ;", sortie: "15" }
            ],
            lecons: ["m07-l01", "m04-l04"],
            ambigu: "Le sujet parle d'« erreur de syntaxe ». Pour <code>javac</code>, c'est plutôt une variable introuvable. Mais c'est bien une erreur signalée à la compilation, et c'est la seule proposition qui dit que le programme est refusé : coche-la."
          },
          {
            id: "q2",
            numero: "2",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", code: "int S=0 ;\nint i ;\nfor (i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;" }
            ],
            essai: { type: "quiz", question: "Que fait ce programme ?", options: [
              { t: "Le programme calcule la somme des 5 premiers entiers et affiche 15", pourquoi: "Le <code>;</code> au bout de la ligne du <code>for</code> vide la boucle : l'addition n'est faite qu'une seule fois, après la boucle." },
              { t: "Le programme signale une erreur de syntaxe à la compilation", pourquoi: "Cette fois, <code>i</code> est déclarée avant la boucle : elle existe encore après. Le programme compile." },
              { t: "Le programme affiche 6 au sortir de la boucle", ok: true, pourquoi: "La boucle s'arrête quand <code>i</code> vaut 6. Ensuite <code>S = 0 + 6</code>." }
            ] },
            reponse: "Le programme affiche 6 au sortir de la boucle (3e proposition).",
            correction: [
              { type: "texte", html: "Une seule différence avec la question 1 : <code>i</code> est déclarée <strong>avant</strong> la boucle. Elle existe encore après : le programme compile. Le <code>;</code> est toujours là : la boucle tourne à vide, jusqu'à ce que <code>i</code> vaille 6. L'addition n'est faite qu'une fois, après la boucle." },
              { type: "trace", lignes: ["int S=0 ;", "int i ;", "for (i=1 ; i<=5 ; i++) ;", "S=S+i ;", "System.out.println(S) ;"], etapes: [
                { ligne: 0, mem: { S: { val: "0", maj: true } }, note: "S vaut 0." },
                { ligne: 1, mem: { S: { val: "0" }, i: { vide: true } }, note: "La boîte i est créée, encore vide. Elle existera jusqu'à la fin du programme." },
                { ligne: 2, mem: { S: { val: "0" }, i: { val: "1", maj: true } }, note: "La boucle commence : i vaut 1. Elle ne fait rien d'autre que compter." },
                { ligne: 2, mem: { S: { val: "0" }, i: { val: "5", maj: true } }, note: "i passe à 2, 3, 4, 5. S ne bouge pas : la boucle est vide." },
                { ligne: 2, mem: { S: { val: "0" }, i: { val: "6", maj: true } }, note: "i passe à 6. La condition « i inférieur ou égal à 5 » est fausse : la boucle s'arrête." },
                { ligne: 3, mem: { S: { val: "6", maj: true }, i: { val: "6" } }, note: "Une seule addition : S = 0 + 6." },
                { ligne: 4, mem: { S: { val: "6" }, i: { val: "6" } }, note: "Le programme affiche 6.", sortie: "6" }
              ] },
              { type: "cle", html: "Après <code>for (i=1 ; i&lt;=5 ; i++)</code>, <code>i</code> ne vaut pas 5 mais 6 : la première valeur qui rend la condition fausse." }
            ],
            preuve: { type: "sortie", code: "int S=0 ;\nint i ;\nfor (i=1 ; i<=5 ; i++) ;\nS=S+i ;\nSystem.out.println(S) ;", sortie: "6" },
            lecons: ["m07-l01", "m04-l04"]
          },
          {
            id: "q3",
            numero: "3",
            enonce: [
              { type: "texte", html: "Que fait le programme suivant ?" },
              { type: "code", run: "aucun", code: "int S = 0 ;\nint i = 1;\nwhile (i<=5) ;\n{\nS=S+i ;\ni++ ;\n}\nSystem.out.println (S) ;" }
            ],
            essai: { type: "quiz", question: "Que fait ce programme ?", options: [
              { t: "Le programme affiche S qui est égale à 15", pourquoi: "Ce serait vrai sans le <code>;</code> après <code>while (i&lt;=5)</code>. Avec lui, le bloc entre accolades n'est jamais atteint." },
              { t: "Le programme signale une erreur de syntaxe à la compilation", pourquoi: "<code>javac</code> accepte ce programme : une boucle dont le corps est vide est permise." },
              { t: "Le programme fait une boucle infinie", ok: true, pourquoi: "Le <code>;</code> est le corps de la boucle : elle ne fait rien, <code>i</code> reste à 1, la condition reste vraie pour toujours." }
            ] },
            reponse: "Le programme fait une boucle infinie (3e proposition) : il compile, mais n'affiche jamais rien.",
            correction: [
              { type: "texte", html: "Le <code>;</code> après <code>while (i&lt;=5)</code> est le <strong>corps</strong> de la boucle, ce qu'elle répète : ici, rien. Le bloc entre accolades vient après. Dans cette boucle vide, <code>i</code> reste à 1 : la condition <code>1&lt;=5</code> est vraie pour toujours, et le programme n'arrive jamais au <code>println</code>." },
              { type: "simple", html: "<p>C'est comme la consigne « tant que la porte est fermée, ne fais rien ». Si tu ne fais rien, personne n'ouvre la porte : tu attends pour toujours.</p>" },
              { type: "code", titre: "Sans le ; la boucle fait son travail", code: "int S = 0 ;\nint i = 1;\nwhile (i<=5)\n{\nS=S+i ;\ni++ ;\n}\nSystem.out.println (S) ;", sortie: "15" },
              { type: "cle", html: "Jamais de <code>;</code> juste après la parenthèse d'un <code>while</code> ou d'un <code>for</code>. <code>javac</code> ne dit rien : c'est à toi de le voir." }
            ],
            preuve: [
              { type: "boucle-infinie", code: "int S = 0 ;\nint i = 1;\nwhile (i<=5) ;\n{\nS=S+i ;\ni++ ;\n}\nSystem.out.println (S) ;" },
              { type: "sortie", code: "int S = 0 ;\nint i = 1;\nwhile (i<=5)\n{\nS=S+i ;\ni++ ;\n}\nSystem.out.println (S) ;", sortie: "15" }
            ],
            lecons: ["m07-l01", "m04-l05"]
          },
          {
            id: "q4",
            numero: "4",
            enonce: [
              { type: "texte", html: "Les instructions suivantes sont correctes. Vous répondez par VRAI ou FAUX." },
              { type: "code", run: "aucun", code: "int X= 2;\nshort Y=X;" }
            ],
            essai: { type: "quiz", question: "Ces deux instructions sont correctes :", options: [
              { t: "VRAI", pourquoi: "La valeur 2 tiendrait dans un <code>short</code>. Mais Java regarde le <strong>type</strong> de <code>X</code> (<code>int</code>), pas sa valeur : il refuse." },
              { t: "FAUX", ok: true, pourquoi: "Un <code>int</code> ne se range pas dans un <code>short</code> sans cast : <code>javac</code> refuse la deuxième ligne." }
            ] },
            reponse: "FAUX : la deuxième ligne ne compile pas. Il faut un cast : short Y = (short) X;",
            correction: [
              { type: "texte", html: "Un <code>int</code> occupe 32 bits, un <code>short</code> seulement 16. Ranger un <code>int</code> dans un <code>short</code>, c'est verser une grande boîte dans une petite : Java refuse, car une partie pourrait se perdre." },
              { type: "erreur", code: "int X= 2;\nshort Y=X;", message: "error: incompatible types: possible lossy conversion from int to short", explication: "Traduction : « types incompatibles : conversion de int vers short avec perte possible ». Java ne regarde pas la valeur 2 : il regarde le type de <code>X</code>, qui est <code>int</code>. Pour forcer, on écrit un <strong>cast</strong> (ou transtypage) : le type voulu entre parenthèses, <code>(short) X</code>.", correction: "int X= 2;\nshort Y=(short) X;" },
              { type: "attention", html: "Ne confonds pas avec <code>short Y = 2;</code>, qui compile. Là, 2 est un nombre écrit directement dans le code : Java voit bien qu'il tient dans un <code>short</code>. Avec une variable <code>int</code> ordinaire (sans le mot <code>final</code>, qui en ferait une constante), il ne regarde plus la valeur." },
              { type: "cle", html: "Du grand type vers le petit (<code>int</code> vers <code>short</code>), le cast est obligatoire dès que la valeur vient d'une variable, même si elle est toute petite." }
            ],
            preuve: [
              { type: "erreur", code: "int X= 2;\nshort Y=X;", message: "error: incompatible types: possible lossy conversion from int to short" },
              { type: "sortie", code: "int X= 2;\nshort Y=(short) X;\nSystem.out.println(Y);", sortie: "2" },
              { type: "sortie", code: "short Y = 2;\nSystem.out.println(Y);", sortie: "2" },
              { type: "sortie", code: "final int X = 2;\nshort Y = X;\nSystem.out.println(Y);", sortie: "2" }
            ],
            lecons: ["m07-l04", "m02-l04"]
          },
          {
            id: "q5",
            numero: "5",
            enonce: [
              { type: "texte", html: "Lequel de ces programmes calcule puis affiche le factoriel du nombre 4 ? Voici le cœur du premier. Le deuxième est identique, sauf la condition de la boucle : <code>i&lt;4</code>." },
              { type: "code", run: "aucun", code: "int fact =1;\nint i;\nfor (i= 1; i<=4; i++)\nfact = fact * i;\nSystem.out.println(\n\"Le Factoriel de 4 est : \"+ fact);" }
            ],
            essai: { type: "quiz", question: "Lequel de ces programmes calcule puis affiche le factoriel du nombre 4 ?", options: [
              { t: "Le premier programme : <code>for (i= 1; i&lt;=4; i++)</code>", ok: true, pourquoi: "<code>i</code> prend les valeurs 1, 2, 3 et 4 : 1 × 2 × 3 × 4 = 24." },
              { t: "Le deuxième programme : <code>for (i= 1; i&lt;4; i++)</code>", pourquoi: "Avec <code>i&lt;4</code>, la boucle s'arrête à 3 : 1 × 2 × 3 = 6. C'est la factorielle de 3, pas de 4." }
            ] },
            reponse: "Le premier programme, celui dont la boucle est <code>for (i= 1; i&lt;=4; i++)</code> : il affiche 24.",
            correction: [
              { type: "texte", html: "La <strong>factorielle</strong> de 4 (le sujet écrit « le factoriel ») est le produit 1 × 2 × 3 × 4 = 24. Il faut donc que <code>i</code> aille jusqu'à 4 <strong>compris</strong>." },
              { type: "compare", gauche: { titre: "Premier programme : 4 compris", html: "Condition <code>i&lt;=4</code> : <code>i</code> vaut 1, 2, 3, 4.<br><code>fact</code> vaut 1, 2, 6, puis <strong>24</strong>." }, droite: { titre: "Deuxième programme : 4 exclu", html: "Condition <code>i&lt;4</code> : <code>i</code> vaut 1, 2, 3.<br><code>fact</code> vaut 1, 2, puis <strong>6</strong>." }, conclusion: "Un seul caractère change, <code>=</code>, et la boucle fait un tour de moins. Les deux programmes compilent : le deuxième affiche « Le Factoriel de 4 est : 6 ». La phrase rassure, mais le nombre est faux." },
              { type: "code", titre: "Le premier programme (la classe s'appelle ici Main pour que tu puisses l'essayer)", run: "fichier", code: "public class Main {\npublic static void main (String [] args)\n{\nint fact =1;\nint i;\nfor (i= 1; i<=4; i++)\nfact = fact * i;\nSystem.out.println(\"Le Factoriel de 4 est : \"+ fact);\n}\n}", sortie: "Le Factoriel de 4 est : 24" },
              { type: "cle", html: "<code>&lt;=</code> inclut la borne, <code>&lt;</code> l'exclut. Compte toujours le dernier tour de boucle." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: "public class Factoriel {\npublic static void main (String [] args)\n{\nint fact =1;\nint i;\nfor (i= 1; i<=4; i++)\nfact = fact * i;\nSystem.out.println(\"Le Factoriel de 4 est : \"+ fact);\n}\n}", sortie: "Le Factoriel de 4 est : 24" },
              { type: "sortie", run: "fichier", code: "public class Factoriel {\npublic static void main (String [] args)\n{\nint fact =1;\nint i;\nfor (i= 1; i<4; i++)\nfact = fact * i;\nSystem.out.println(\"Le Factoriel de 4 est : \"+ fact);\n}\n}", sortie: "Le Factoriel de 4 est : 6" }
            ],
            lecons: ["m07-l01", "m04-l04"],
            ambigu: "Le sujet ne numérote pas les deux programmes : sur ta copie, coche la case de celui qui contient <code>i&lt;=4</code>."
          },
          {
            id: "q6",
            numero: "6",
            enonce: [
              { type: "texte", html: "Lequel de ces programmes affiche horizontalement le tableau T ? Le premier utilise <code>System.out.print</code> avec <code>\"\\t\"</code>, le deuxième <code>System.out.println</code>." }
            ],
            essai: { type: "quiz", question: "Lequel de ces programmes affiche horizontalement le tableau T ?", options: [
              { t: "<code>for (int i=0; i&lt;T.length; i++)<br>System.out.print (T[i]+ \"\\t\");</code>", ok: true, pourquoi: "<code>print</code> ne va pas à la ligne : toutes les valeurs restent sur la même ligne, séparées par une tabulation." },
              { t: "<code>for (int i=0; i&lt;T1.length; i++)<br>System.out.println (T1 [i]);</code>", pourquoi: "<code>println</code> va à la ligne après chaque valeur : elles sont affichées l'une sous l'autre, verticalement." }
            ] },
            reponse: "Le premier programme, celui qui utilise <code>System.out.print</code> : toutes les valeurs sont sur la même ligne.",
            correction: [
              { type: "texte", html: "Un <strong>tableau</strong> est une rangée de cases numérotées à partir de 0 : <code>T[i]</code> est la case numéro <code>i</code>, <code>T.length</code> le nombre de cases. Les deux boucles visitent chaque case : tout se joue sur un mot. <code>print</code> affiche et <strong>reste sur la ligne</strong> ; <code>println</code> affiche puis <strong>va à la ligne</strong>. <code>\"\\t\"</code> est une tabulation : un grand espace." },
              { type: "illus", ascii: " T = {12, 15, 9}\n\n print + \"\\t\"        println\n ─────────────       ───────\n 12    15    9       12\n                     15\n                     9\n horizontal          vertical", legende: "Le même tableau, affiché par les deux programmes." },
              { type: "code", titre: "Le premier programme, avec un tableau d'exemple", code: "int[] T = {12, 15, 9};\nfor (int i=0; i<T.length; i++)\nSystem.out.print (T[i]+ \"\\t\");", sortie: "12\t15\t9" },
              { type: "cle", html: "<code>print</code> = même ligne (horizontal). <code>println</code> = une valeur par ligne (vertical)." }
            ],
            preuve: [
              { type: "sortie", code: "int[] T = {12, 15, 9};\nfor (int i=0; i<T.length; i++)\nSystem.out.print (T[i]+ \"\\t\");", sortie: "12\t15\t9" },
              { type: "sortie", code: "int[] T1 = {12, 15, 9};\nfor (int i=0; i<T1.length; i++)\nSystem.out.println (T1 [i]);", sortie: "12\n15\n9" }
            ],
            lecons: ["m07-l03", "m07-l02"],
            notions: ["tableaux"],
            ambigu: "Le deuxième programme parle de <code>T1</code> et non de <code>T</code> : c'est sans doute une coquille du sujet. Cela ne change rien à la réponse : avec <code>println</code>, il affiche de toute façon une valeur par ligne."
          },
          {
            id: "q7",
            numero: "7",
            enonce: [
              { type: "texte", html: "Lequel de ces programmes affiche verticalement la matrice m ? Le premier parcourt d'abord <code>i</code> puis <code>j</code> ; le deuxième calcule <code>jmax</code>, puis parcourt d'abord <code>j</code> puis <code>i</code>." }
            ],
            essai: { type: "quiz", question: "Lequel de ces programmes affiche verticalement la matrice m ?", run: "aucun", code: "// Premier programme\nfor (int i=0; i < m.length; i++)\n{\nfor (int j=0; j<m[i].length; j++)\nSystem.out.print (m [i][j]+ \"\\t\");\nSystem.out.println();\n}\n\n// Deuxième programme\nint jmax= max (m);\n//jmax est la taille\n//du plus grand vecteur\nfor (int j=0; j< jmax; j++)\n{\nfor (int i=0; i < m.length; i++)\nif (j< m[i].length )\nSystem.out.print (m[i][j]+ \"\\t\");\nelse\nSystem.out.print (\"\\t\");\nSystem.out.println ();\n}", options: [
              { t: "Le premier programme (boucle sur <code>i</code>, puis sur <code>j</code>)", pourquoi: "Il écrit chaque vecteur <code>m[i]</code> sur une ligne : les vecteurs sont affichés horizontalement, l'un sous l'autre." },
              { t: "Le deuxième programme (avec <code>jmax</code>, boucle sur <code>j</code>, puis sur <code>i</code>)", ok: true, pourquoi: "Il écrit chaque vecteur <code>m[i]</code> dans une colonne, de haut en bas : c'est l'affichage vertical." }
            ] },
            reponse: "Le deuxième programme (celui avec jmax) : chaque vecteur de m est affiché en colonne, de haut en bas.",
            correction: [
              { type: "texte", html: "Une <strong>matrice</strong> est un tableau de tableaux. <code>m[i]</code> est le vecteur (le petit tableau) numéro <code>i</code>, <code>m.length</code> le nombre de vecteurs, et <code>m[i][j]</code> la case <code>j</code> du vecteur <code>i</code>. Les vecteurs peuvent avoir des tailles différentes." },
              { type: "illus", ascii: " m = { {1,2,3}, {4,5}, {6,7,8,9} }\n\n Programme 1         Programme 2\n ───────────         ───────────\n 1   2   3           1   4   6\n 4   5               2   5   7\n 6   7   8   9       3       8\n                             9", legende: "Les deux programmes du sujet, exécutés sur la même matrice. À gauche, chaque vecteur est couché sur une ligne. À droite, chaque vecteur est debout dans une colonne." },
              { type: "compare", gauche: { titre: "Programme 1 : dehors, la boucle sur i", html: "Pour chaque vecteur, il écrit toutes ses cases sur la même ligne (<code>print</code>), puis va à la ligne.<br><strong>Un vecteur par ligne.</strong>" }, droite: { titre: "Programme 2 : dehors, la boucle sur j", html: "La ligne numéro <code>j</code> de l'écran reçoit la case <code>j</code> de <strong>chaque</strong> vecteur.<br><strong>Un vecteur par colonne</strong> : il se lit de haut en bas." }, conclusion: "Dans le programme 2, le <code>if … else</code> entier compte pour une seule instruction : c'est lui que répète la boucle sur <code>i</code>. Le test <code>j&lt; m[i].length</code> évite de lire une case qui n'existe pas dans un vecteur trop court : il affiche alors un vide." },
              { type: "cle", html: "La boucle de dehors décide de ce qu'il y a sur une ligne de l'écran. Dehors <code>i</code> : un vecteur par ligne. Dehors <code>j</code> : un vecteur par colonne." },
              { type: "depliable", genre: "outil", titre: "Essayer le deuxième programme", blocs: [
                { type: "code", titre: "Le deuxième programme, complété pour pouvoir l'essayer (la fonction max n'est pas dans le sujet)", run: "classe", code: MATRICE + MATRICE_P2, sortie: "1\t4\t6\n2\t5\t7\n3\t\t8\n\t\t9" }
              ] }
            ],
            preuve: [
              { type: "sortie", run: "classe", code: MATRICE + MATRICE_P1, sortie: "1\t2\t3\n4\t5\n6\t7\t8\t9" },
              { type: "sortie", run: "classe", code: MATRICE + MATRICE_P2, sortie: "1\t4\t6\n2\t5\t7\n3\t\t8\n\t\t9" }
            ],
            lecons: ["m07-l03"],
            notions: ["tableaux", "matrices"],
            ambigu: "« Afficher verticalement » n'est pas un terme de Java : le premier programme affiche lui aussi la matrice sur plusieurs lignes. Interprétation retenue : comme à la question 6, « verticalement » veut dire que les valeurs d'un même vecteur sont l'une sous l'autre. C'est ce que fait le deuxième programme. La fonction <code>max</code> n'est pas donnée par le sujet : pour la preuve, on l'a écrite d'après le commentaire (la taille du plus grand vecteur)."
          },
          {
            id: "q8",
            numero: "8",
            enonce: [
              { type: "texte", html: "Un attribut privé est : visible dans toutes les classes ; visible dans toutes les classes du même paquetage ; ou visible uniquement dans sa classe ?" }
            ],
            essai: { type: "quiz", question: "Un attribut privé est :", options: [
              { t: "visible dans toutes les classes", pourquoi: "C'est la définition d'un attribut <code>public</code>." },
              { t: "visible dans toutes les classes appartenant au même paquetage que sa classe.", pourquoi: "C'est ce qui se passe quand on n'écrit aucun mot-clé devant l'attribut." },
              { t: "visible uniquement dans sa classe", ok: true, pourquoi: "<code>private</code> : seul le code écrit dans la classe (ses méthodes, ses constructeurs) peut lire ou modifier l'attribut." }
            ] },
            reponse: "Visible uniquement dans sa classe (3e proposition).",
            correction: [
              { type: "texte", html: "<code>private</code> est le niveau le plus fermé. Seul le code écrit <strong>dans la classe</strong> peut lire ou modifier l'attribut. Les autres classes doivent passer par les méthodes <code>get</code> et <code>set</code>." },
              { type: "illus", ascii: " Mot-clé      Visible par…\n ─────────    ─────────────────────\n public       toutes les classes\n (rien)       le même paquetage\n private      sa classe seulement", legende: "Les trois propositions du sujet correspondent à ces trois niveaux. Un paquetage est un groupe de classes rangées ensemble." },
              { type: "erreur", run: "erreur-fichier", code: "class Etudiant {\n    private String nom = \"FALL\";\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant();\n        System.out.println(e.nom);\n    }\n}", message: "error: nom has private access in Etudiant", explication: "Traduction : « nom est d'accès privé dans Etudiant ». La classe <code>Main</code> n'a pas le droit de toucher à <code>nom</code>, même pour le lire." },
              { type: "cle", html: "<code>private</code> = dans la classe seulement. C'est la base de l'encapsulation : on cache les attributs, on offre des méthodes." }
            ],
            preuve: [
              { type: "erreur", run: "fichier", code: "class Etudiant {\n    private String nom = \"FALL\";\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant();\n        System.out.println(e.nom);\n    }\n}", message: "error: nom has private access in Etudiant" },
              { type: "sortie", run: "fichier", code: "class Etudiant {\n    private String nom = \"FALL\";\n\n    void afficher() {\n        System.out.println(nom);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant();\n        e.afficher();\n    }\n}", sortie: "FALL" }
            ],
            lecons: ["m06-l04", "m07-l05"]
          },
          {
            id: "q9",
            numero: "9",
            enonce: [
              { type: "texte", html: "Dans une classe Java, la fonction get est un accesseur en lecture. Elle permet de lire la valeur d'un attribut d'un objet. VRAI ou FAUX ?" }
            ],
            essai: { type: "quiz", question: "Dans une classe Java, la fonction get est un accesseur en lecture. Elle permet de lire la valeur d'un attribut d'un objet.", options: [
              { t: "VRAI", ok: true, pourquoi: "Une méthode comme <code>getNom()</code> renvoie la valeur de l'attribut : elle sert à lire, pas à ranger une nouvelle valeur." },
              { t: "FAUX", pourquoi: "Ce serait faux pour <code>set</code>, qui sert à modifier. <code>get</code> sert bien à lire." }
            ] },
            reponse: "VRAI.",
            correction: [
              { type: "texte", html: "Un attribut <code>private</code> est invisible hors de sa classe. Pour le <strong>lire</strong> depuis l'extérieur, la classe offre une méthode publique dont le nom commence par <code>get</code> : c'est l'<strong>accesseur en lecture</strong>. Elle renvoie la valeur avec <code>return</code>." },
              { type: "code", run: "fichier", code: "class Etudiant {\n    private String nom = \"FALL\";\n\n    public String getNom() {\n        return nom;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant();\n        System.out.println(e.getNom());\n    }\n}", sortie: "FALL" },
              { type: "attention", html: "<code>get</code> n'est pas un mot-clé de Java : c'est une habitude de nommage. On écrit <code>getNom()</code> pour l'attribut <code>nom</code>, <code>getAge()</code> pour <code>age</code>. Son jumeau <code>set</code> est l'accesseur en écriture : il modifie l'attribut." },
              { type: "cle", html: "<code>get</code> lit, <code>set</code> modifie." }
            ],
            preuve: { type: "sortie", run: "fichier", code: "class Etudiant {\n    private String nom = \"FALL\";\n\n    public String getNom() {\n        return nom;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant();\n        System.out.println(e.getNom());\n    }\n}", sortie: "FALL" },
            lecons: ["m06-l04", "m07-l05"]
          },
          {
            id: "q10",
            numero: "10",
            enonce: [
              { type: "texte", html: "Une classe Java abstraite peut avoir un constructeur dans sa définition. Vrai ou Faux ?" }
            ],
            essai: { type: "quiz", question: "Une classe Java abstraite peut avoir un constructeur dans sa définition.", options: [
              { t: "VRAI", ok: true, pourquoi: "On ne peut pas faire <code>new</code> sur une classe abstraite, mais son constructeur est appelé par ses classes filles, avec <code>super(…)</code>." },
              { t: "FAUX", pourquoi: "Piège : « pas de <code>new</code> » ne veut pas dire « pas de constructeur ». Le constructeur sert à préparer les attributs dont les classes filles héritent." }
            ] },
            reponse: "VRAI : une classe abstraite peut avoir un constructeur. Il est appelé par ses classes filles avec super(…).",
            correction: [
              { type: "texte", html: "Une <strong>classe abstraite</strong> (mot-clé <code>abstract</code>) est un modèle : on ne peut pas créer d'objet avec <code>new</code> directement à partir d'elle. Elle sert de base à des classes filles. Mais elle a des attributs, et il faut bien les remplir : elle a donc un constructeur, comme toute classe. C'est la classe fille qui l'appelle, avec <code>super(…)</code>, en première ligne de son propre constructeur." },
              { type: "code", run: "fichier", code: "abstract class Personne {\n    private String nom;\n\n    public Personne(String nom) {\n        this.nom = nom;\n    }\n\n    public String getNom() { return nom; }\n}\n\nclass Etudiant extends Personne {\n    public Etudiant(String nom) {\n        super(nom);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant(\"Awa FALL\");\n        System.out.println(e.getNom());\n    }\n}", sortie: "Awa FALL" },
              { type: "cle", html: "Classe abstraite : pas de <code>new</code>, mais un constructeur est permis. Il sert aux classes filles." },
              { type: "depliable", genre: "plus", titre: "La preuve que new reste interdit", blocs: [
                { type: "erreur", run: "erreur-fichier", code: "abstract class Personne {\n    private String nom;\n\n    public Personne(String nom) {\n        this.nom = nom;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Personne p = new Personne(\"Awa FALL\");\n    }\n}", message: "error: Personne is abstract; cannot be instantiated", explication: "Traduction : « Personne est abstraite : elle ne peut pas être instanciée ». Instancier, c'est créer un objet avec <code>new</code>. Le constructeur existe, mais <code>new Personne(…)</code> reste interdit." }
              ] }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: "abstract class Personne {\n    private String nom;\n\n    public Personne(String nom) {\n        this.nom = nom;\n    }\n\n    public String getNom() { return nom; }\n}\n\nclass Etudiant extends Personne {\n    public Etudiant(String nom) {\n        super(nom);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant(\"Awa FALL\");\n        System.out.println(e.getNom());\n    }\n}", sortie: "Awa FALL" },
              { type: "erreur", run: "fichier", code: "abstract class Personne {\n    private String nom;\n\n    public Personne(String nom) {\n        this.nom = nom;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Personne p = new Personne(\"Awa FALL\");\n    }\n}", message: "error: Personne is abstract; cannot be instantiated" },
              { type: "sortie", run: "fichier", code: "abstract class Personne {\n    protected String nom = \"FALL\";\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Personne.class.getDeclaredConstructors().length);\n    }\n}", sortie: "1" }
            ],
            lecons: ["m07-l05", "m06-l05"],
            notions: ["classe abstraite"]
          }
        ]
      },
      {
        id: "ex2",
        titre: "Exercice II Classe",
        points: "5 points",
        methode: "Souligne les mots de l'énoncé : chaque mot est une chose à écrire (un attribut, un accesseur, un constructeur). Écris la classe d'abord, puis les deux fonctions, qui se servent de ses accesseurs. Le programme complet des trois questions est à la fin de la question 3.",
        questions: [
          {
            id: "q1",
            numero: "1",
            points: "3 points",
            enonce: [
              { type: "texte", html: "Écrire en Java une classe <code>Etudiant</code> ayant les caractéristiques suivantes : le numéro INE, le nom, le prénom, le sexe (M, F), les accesseurs, un constructeur avec et sans paramètre." }
            ],
            reponse: "Une classe Etudiant avec 4 attributs privés (ine, nom, prenom, sexe), un constructeur sans paramètre, un constructeur à 4 paramètres, et un get et un set par attribut.",
            correction: [
              { type: "texte", html: "Le correcteur cherche les mots de l'énoncé : <strong>quatre attributs</strong>, <strong>les accesseurs</strong> (un <code>get</code> pour lire et un <code>set</code> pour modifier chaque attribut), <strong>un constructeur sans paramètre</strong> et <strong>un constructeur avec paramètres</strong>. Les attributs sont <code>private</code> : c'est pour cela qu'il faut des accesseurs." },
              { type: "code", titre: "La classe demandée : attributs, constructeurs, accesseurs", run: "fichier", copier: false, code: ETUDIANT },
              { type: "texte", html: "Les types suivent l'énoncé. L'INE mêle lettres et chiffres : <code>String</code>. Le sexe est un <code>char</code>, car l'énoncé donne deux lettres : (M, F). Dans le DS 2022-2023, il écrit (Masculin, Féminin) : là, c'est un <code>String</code>. Dans le second constructeur, <code>this.nom = nom;</code> range le paramètre dans l'attribut de l'objet." },
              { type: "attention", html: "N'oublie pas le constructeur sans paramètre. Dès que tu écris un constructeur avec paramètres, Java n'offre plus de constructeur vide : sans lui, <code>new Etudiant()</code> ne compile plus, et la question 2 en a besoin." },
              { type: "depliable", genre: "examen", titre: "D'autres écritures correctes", blocs: [
                { type: "texte", html: "Le sexe peut aussi être un <code>String</code> (<code>\"M\"</code>, <code>\"F\"</code>). Les noms d'attributs sont libres (<code>numeroINE</code>, <code>numIne</code>…). Tu peux écrire chaque accesseur sur trois lignes ou sur une seule : c'est le même code." },
                { type: "texte", html: "Pour n'accepter que M ou F, le <code>set</code> peut vérifier la valeur. Ce n'est pas demandé, mais c'est le rôle d'un accesseur en écriture." },
                { type: "code", run: "classe", copier: false, contexte: "private char sexe;", code: "public void setSexe(char sexe) {\n    if (sexe == 'M' || sexe == 'F') {\n        this.sexe = sexe;\n    }\n}" }
              ] }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: ETUDIANT + "\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e1 = new Etudiant(\"N00812345\", \"DIOP\", \"Moussa\", 'M');\n        System.out.println(e1.getPrenom() + \" \" + e1.getNom());\n\n        Etudiant e2 = new Etudiant();\n        e2.setNom(\"NDIAYE\");\n        e2.setSexe('F');\n        System.out.println(e2.getNom() + \" \" + e2.getSexe());\n    }\n}", sortie: "Moussa DIOP\nNDIAYE F" },
              { type: "erreur", run: "fichier", code: "class Etudiant {\n    private String nom;\n\n    public Etudiant(String nom) {\n        this.nom = nom;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Etudiant e = new Etudiant();\n    }\n}", message: "error: constructor Etudiant in class Etudiant cannot be applied to given types;" }
            ],
            lecons: ["m07-l05", "m06-l03"]
          },
          {
            id: "q2",
            numero: "2",
            points: "1 point",
            enonce: [
              { type: "texte", html: "Écrire une fonction <code>public static void initialiserEtudiant (Etudiant E)</code> qui permet d'initialiser les attributs d'un étudiant <code>E</code> passé en paramètre." }
            ],
            reponse: "La fonction lit les quatre valeurs au clavier avec un Scanner et les range dans E avec ses accesseurs set (E.setNom(…), etc.).",
            correction: [
              { type: "texte", html: "<strong>Initialiser</strong>, c'est donner une première valeur. L'étudiant <code>E</code> existe déjà, mais il est vide. La fonction demande chaque valeur avec un <code>Scanner</code> (le lecteur de clavier, appelé <code>sc</code>), puis la range avec le <code>set</code> correspondant : les attributs sont privés, on ne peut pas écrire <code>E.nom = …</code>. Recopie la signature de l'énoncé telle quelle." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: INITIALISER },
              { type: "texte", html: "La même recette de lecture partout : <code>sc.nextLine()</code> lit toute la ligne tapée (un prénom peut avoir deux mots : Mame Diarra). Pour un seul caractère, <code>sc.nextLine().charAt(0)</code> : le premier caractère de la ligne (il faut taper au moins une lettre)." },
              { type: "attention", html: "Ici, <code>sc</code> est un <code>Scanner</code> déclaré une seule fois dans la classe, hors des fonctions, qui le partagent toutes : <code>static Scanner sc = new Scanner(System.in);</code>. C'est l'écriture la plus sûre. Si tu le crées dans la fonction, ne le ferme surtout pas : <code>close()</code> ferme aussi le clavier, et le deuxième appel de la fonction ne pourrait plus rien lire. Même sans <code>close()</code>, un lecteur par fonction échoue quand la saisie est fournie d'un coup (comme dans OneCompiler) : le premier lecteur emporte tout." },
              { type: "cle", html: "La fonction ne renvoie rien (<code>void</code>), et pourtant l'étudiant de <code>main</code> est rempli : <code>E</code> est une <strong>référence</strong>, une télécommande vers le même objet, pas une copie. Ses <code>set</code> modifient l'objet d'origine." }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: PROGRAMME_COMPLET, entree: SAISIE, sortie: SORTIE_COMPLETE },
              { type: "erreur-execution", run: "fichier", code: "import java.util.Scanner;\n\npublic class Main {\n    static void lireNom() {\n        Scanner sc = new Scanner(System.in);\n        System.out.println(\"Nom lu : \" + sc.nextLine());\n    }\n\n    public static void main(String[] args) {\n        lireNom();\n        lireNom();\n    }\n}", entree: "DIOP\nNDIAYE\n", message: "Exception in thread \"main\" java.util.NoSuchElementException" },
              { type: "erreur-execution", run: "fichier", code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner premier = new Scanner(System.in);\n        premier.close();\n        Scanner second = new Scanner(System.in);\n        System.out.println(\"Nom lu : \" + second.nextLine());\n    }\n}", entree: "DIOP\n", message: "Exception in thread \"main\" java.util.NoSuchElementException" },
              { type: "sortie", run: "fichier", code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner premier = new Scanner(System.in);\n        Scanner second = new Scanner(System.in);\n        System.out.println(\"Nom lu : \" + second.nextLine());\n    }\n}", entree: "DIOP\n", sortie: "Nom lu : DIOP" },
              { type: "erreur-execution", code: "String ligne = \"\";\nchar sexe = ligne.charAt(0);", message: "Exception in thread \"main\" java.lang.StringIndexOutOfBoundsException" }
            ],
            lecons: ["m07-l06", "m03-l03"],
            ambigu: "« Initialiser » ne dit pas d'où viennent les valeurs. Interprétation retenue : elles sont lues au clavier. La fonction ne reçoit que <code>E</code>, sans aucune valeur en paramètre, et donner des valeurs fixes est déjà le rôle du constructeur avec paramètres de la question 1."
          },
          {
            id: "q3",
            numero: "3",
            points: "1 point",
            enonce: [
              { type: "texte", html: "Écrire une fonction <code>public static void affichage (Etudiant E)</code> permettant d'afficher les attributs d'un étudiant <code>E</code> passé en paramètre." }
            ],
            reponse: "La fonction affiche chaque attribut avec System.out.println, en le lisant par son accesseur get (E.getNom(), etc.).",
            correction: [
              { type: "texte", html: "Même idée qu'à la question 2, dans l'autre sens. Les attributs sont privés : pour les <strong>lire</strong>, la fonction passe par les <code>get</code>. Écrire <code>E.nom</code> est l'erreur la plus fréquente : <code>javac</code> répond « nom has private access in Etudiant » (« nom est d'accès privé »), comme à la question 8 du quizz." },
              { type: "code", run: "classe", copier: false, contexte: CONTEXTE_METHODES, code: AFFICHAGE, lignes: ["La signature exacte de l'énoncé.", "Un texte entre guillemets, puis + pour coller la valeur lue par getIne().", null, null, "getSexe() renvoie un char : il s'affiche comme une lettre, M ou F.", null] },
              { type: "cle", html: "Hors de la classe : <code>E.getNom()</code> pour lire, <code>E.setNom(…)</code> pour écrire, jamais <code>E.nom</code>." },
              { type: "depliable", genre: "outil", titre: "Le programme complet des trois questions, à copier pour l'essayer", blocs: [
                { type: "texte", html: "Le programme complet, c'est la classe <code>Etudiant</code> de la question 1, puis la classe <code>Main</code> ci-dessous : son lecteur <code>sc</code>, les deux fonctions, et <code>main</code>. <code>main</code> crée un étudiant vide, le fait remplir au clavier, l'affiche, puis affiche un second étudiant créé avec le constructeur à paramètres. Sur OneCompiler, colle la saisie dans l'onglet STDIN avant de lancer, une valeur par ligne : <code>N00456789 ⏎ NDIAYE ⏎ Mame Diarra ⏎ F ⏎</code>." },
                { type: "code", titre: "La classe Main du programme complet. Le bouton « Copier pour essayer » copie tout : l'import, la classe Etudiant de la question 1, puis Main.", run: "fichier", contexte: AVANT_MAIN, code: MAIN_COMPLET, entree: SAISIE, sortie: SORTIE_COMPLETE },
                { type: "texte", html: "Les quatre invites sont collées sur la première ligne : ce que tu tapes au clavier ne fait pas partie de la sortie du programme." }
              ] }
            ],
            preuve: [
              { type: "sortie", run: "fichier", code: PROGRAMME_COMPLET, entree: SAISIE, sortie: SORTIE_COMPLETE },
              { type: "erreur", run: "fichier", code: "class Etudiant {\n    private String nom;\n}\n\npublic class Main {\n    public static void affichage(Etudiant E) {\n        System.out.println(\"Nom : \" + E.nom);\n    }\n}", message: "error: nom has private access in Etudiant" }
            ],
            lecons: ["m07-l06", "m06-l04"]
          }
        ]
      }
    ]
  });
})();
