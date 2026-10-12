JR.lecon({
  id: "m07-l02",
  titre: "Le tableau : une rangée de cases numérotées",
  duree: 7,
  objectif: "Ranger plusieurs valeurs sous un seul nom, et les retrouver par leur numéro.",
  sections: [
    {
      titre: "Le problème",
      blocs: [
        { type: "pourquoi", html: "Pour 30 notes, il faudrait <code>note1</code>, <code>note2</code>… jusqu'à <code>note30</code>, et aucune boucle ne pourrait les parcourir. Il faut <strong>un seul nom</strong>, et un <strong>numéro</strong>." },
        { type: "illus", ascii: " T ──▶ ┌────┬────┬────┬────┐\n       │ 12 │ 15 │  9 │ 14 │\n       └────┴────┴────┴────┘\nindice   0    1    2    3\n\n         T.length = 4", legende: "Quatre cases, numérotées à partir de 0. T est une télécommande vers la rangée." },
        { type: "texte", html: "Un <strong>tableau</strong> est une rangée de cases du même type, sous un seul nom. Le numéro d'une case s'appelle son <strong>indice</strong> : on compte à partir de 0." },
        { type: "simple", html: "<p>Pense aux boîtes aux lettres d'un immeuble : une seule adresse, et un numéro de boîte. L'adresse, c'est le nom du tableau ; le numéro, c'est l'indice. Seule différence : ici, la première boîte porte le numéro 0.</p>" },
        { type: "depliable", genre: "culture", titre: "D'où vient ce module ?", blocs: [
          { type: "texte", html: "Les tableaux, comme tout ce module, ne sont pas dans les slides fournies (on y voit seulement <code>String[] args</code>, slide 22) : compare avec tes notes de cours." }
        ] }
      ]
    },
    {
      titre: "Lire et changer une case",
      blocs: [
        { type: "code", code: "int[] T = {12, 15, 9, 14};\nSystem.out.println(T[0]);\nSystem.out.println(T.length);\nT[2] = 10;\nSystem.out.println(T[2]);", sortie: "12\n4\n10", lignes: ["int[] : un tableau d'int. Les valeurs entre accolades remplissent les cases 0, 1, 2 et 3.", "T[0] : la case d'indice 0, la première.", "T.length : le nombre de cases. Pas de parenthèses.", "Une case se modifie comme une variable.", null] },
        { type: "boites", items: [{ nom: "T[0]", val: "12" }, { nom: "T[1]", val: "15" }, { nom: "T[2]", val: "10", maj: true }, { nom: "T[3]", val: "14" }], legende: "Après T[2] = 10 : seule la case d'indice 2 a changé." },
        { type: "predire", code: "int[] T = {12, 15, 9, 14};\nSystem.out.println(T[T.length - 1]);\nSystem.out.println(T[1] + T[2]);", reponse: "14\n24", explication: "<code>T.length</code> vaut 4 : la dernière case est <code>T[3]</code>. Puis 15 + 9." },
        { type: "texte", html: "Valeurs pas encore connues ? <code>int[] T = new int[4];</code> crée 4 cases, qui valent 0. La taille est fixée à la création. Et <code>String[] args</code> s'éclaire : un tableau de textes." }
      ]
    },
    {
      titre: "Parcourir avec for",
      blocs: [
        { type: "texte", html: "Le <strong>parcours</strong> visite chaque case, de l'indice 0 au dernier, <code>T.length - 1</code>. D'où la condition <code>i &lt; T.length</code>." },
        { type: "code", code: "int[] T = {12, 15, 9, 14};\nint somme = 0;\nfor (int i = 0; i < T.length; i++) {\n    somme += T[i];\n}\nSystem.out.println(somme);", sortie: "50", lignes: [null, null, "i prend les valeurs 0, 1, 2, 3 : tous les indices.", "T[i] : la case du tour en cours.", null, null] },
        { type: "trous", question: "Complète pour compter les notes supérieures ou égales à 10.", code: "int[] T = {12, 15, 9, 14};\nint nb = 0;\nfor (int i = ___; i < T.___; i++) {\n    if (T[i] >= 10) {\n        nb++;\n    }\n}\nSystem.out.println(nb);", reponses: [["0"], ["length"]], explication: "On part de l'indice 0, et on s'arrête avant <code>T.length</code>.", sortie: "3" },
        { type: "erreur", run: "erreur-execution", code: "int[] T = {12, 15, 9, 14};\nfor (int i = 0; i <= T.length; i++) {\n    System.out.println(T[i]);\n}", message: "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4", explication: "Traduction : « indice 4 hors limites pour une longueur de 4 ». Avec <code>&lt;=</code>, <code>i</code> atteint 4 : la case <code>T[4]</code> n'existe pas. <code>javac</code> ne voit rien : c'est une erreur d'exécution." }
      ]
    },
    {
      titre: "Un parcours sans accolades",
      blocs: [
        { type: "predire", code: "int[] ages = {18, 21, 19};\nfor (int i = 0; i < ages.length; i++)\n    System.out.println(ages[i] + 1);", reponse: "19\n22\n20", explication: "Un parcours, sans accolades : le corps est le seul <code>println</code>. Une valeur par ligne ; le tableau, lui, n'a pas changé." },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Lire <code>T[i]</code> et <code>T.length</code> dans une boucle est demandé au <a href=\"epreuve.html?e=ds-2021-2022\">DS 2021-2022</a>, exercice I, question 6. Termine d'abord la leçon suivante, puis essaie-la dans Khint." }
      ]
    }
  ],
  retenir: [
    "Un tableau : des cases de même type, numérotées à partir de 0.",
    "<code>T[i]</code> désigne une case, <code>T.length</code> donne leur nombre.",
    "Le parcours va de 0 à <code>T.length - 1</code> : <code>i &lt; T.length</code>."
  ],
  test: [
    { type: "quiz", question: "<code>int[] T = new int[5];</code> Quelle est la dernière case ?", options: [
      { t: "<code>T[5]</code>", pourquoi: "On compte à partir de 0 : <code>T[5]</code> serait une sixième case, qui n'existe pas." },
      { t: "<code>T[4]</code>", ok: true, pourquoi: "5 cases, d'indices 0 à 4 : la dernière est <code>T[T.length - 1]</code>." },
      { t: "<code>T[0]</code>", pourquoi: "C'est la première." }
    ] },
    { type: "predire", rappel: "m06-l02", code: "int[] A = {1, 2, 3};\nint[] B = A;\nB[0] = 9;\nSystem.out.println(A[0]);", reponse: "9", explication: "Comme <code>e2 = e</code> : <code>B = A</code> copie la télécommande, pas le tableau. <code>A</code> et <code>B</code> désignent la même rangée." }
  ]
});
