JR.lecon({
  id: "m07-l03",
  titre: "Afficher un tableau et une matrice",
  duree: 7,
  objectif: "Afficher un tableau en ligne ou en colonne, puis une grille de valeurs.",
  sections: [
    {
      titre: "En ligne, ou en colonne ?",
      blocs: [
        { type: "pourquoi", html: "Comment afficher un tableau sur <strong>une seule ligne</strong> ? Et des notes rangées par élève <em>et</em> par matière, en lignes et en colonnes ?" },
        { type: "compare", gauche: { titre: "print : horizontal", html: "<code>12&nbsp;&nbsp;&nbsp;15&nbsp;&nbsp;&nbsp;9</code>" }, droite: { titre: "println : vertical", html: "<code>12</code><br><code>15</code><br><code>9</code>" }, conclusion: "<code>print</code> reste sur la ligne, <code>println</code> va à la ligne." },
        { type: "code", code: "int[] T = {12, 15, 9};\nfor (int i = 0; i < T.length; i++) {\n    System.out.print(T[i] + \"\\t\");\n}", sortie: "12\t15\t9" },
        { type: "texte", html: "<code>\"\\t\"</code> est la <strong>tabulation</strong>. <code>\\t</code> ne s'affiche pas : il fait sauter le curseur à la colonne suivante, pour aligner." },
        { type: "attention", html: "Des guillemets, pas des apostrophes : <code>T[i] + '\\t'</code> additionne le code de la tabulation (9), sans aucun message." },
        { type: "depliable", genre: "plus", titre: "La preuve, avec des apostrophes", blocs: [
          { type: "texte", html: "<code>'\\t'</code> est un caractère, donc un nombre dans un calcul (m02-l04). 12 + 9 = 21, 15 + 9 = 24, 9 + 9 = 18, collés sans séparation." },
          { type: "code", code: "int[] T = {12, 15, 9};\nfor (int i = 0; i < T.length; i++) {\n    System.out.print(T[i] + '\\t');\n}", sortie: "212418" }
        ] }
      ]
    },
    {
      titre: "La matrice : un tableau de tableaux",
      blocs: [
        { type: "illus", ascii: "         j=0  j=1  j=2\n        ┌────┬────┬────┐\nm[0] ─▶ │  1 │  2 │  3 │\n        ├────┼────┼────┤\nm[1] ─▶ │  4 │  5 │  6 │\n        └────┴────┴────┘\n\n   m[1][2] vaut 6", legende: "m[i] est la ligne i ; m[i][j], sa case de la colonne j." },
        { type: "texte", html: "Une <strong>matrice</strong> est un tableau de tableaux : <code>int[][] m = {{1, 2, 3}, {4, 5, 6}};</code>. <code>m.length</code> compte les lignes (2) ; <code>m[i].length</code>, les cases de la ligne <code>i</code> (3)." },
        { type: "simple", html: "<p>Tu lis une page ligne après ligne (la boucle <code>i</code>) et, dans chaque ligne, mot après mot (la boucle <code>j</code>). Arrivé au bout d'une ligne, tu passes à la suivante : c'est le <code>println()</code> vide.</p>" }
      ]
    },
    {
      titre: "Deux boucles, l'une dans l'autre",
      blocs: [
        { type: "texte", html: "<strong>Boucles imbriquées</strong> : une boucle dans une autre. À <em>chaque</em> tour de l'extérieure, l'intérieure fait <em>tous</em> ses tours." },
        { type: "code", code: "int[][] m = {{1, 2, 3}, {4, 5, 6}};\nfor (int i = 0; i < m.length; i++) {\n    for (int j = 0; j < m[i].length; j++) {\n        System.out.print(m[i][j] + \"\\t\");\n    }\n    System.out.println();\n}", sortie: "1\t2\t3\n4\t5\t6", lignes: [null, "Boucle extérieure : une ligne de la matrice après l'autre.", "Boucle intérieure : toutes les cases de la ligne i.", "print : on reste sur la ligne.", null, "println() vide : le retour à la ligne, une fois la ligne i finie.", null] },
        { type: "predire", question: "Les deux boucles sont échangées. Que s'affiche-t-il ?", code: "int[][] m = {{1, 2, 3}, {4, 5, 6}};\nfor (int j = 0; j < m[0].length; j++) {\n    for (int i = 0; i < m.length; i++) {\n        System.out.print(m[i][j]);\n    }\n    System.out.println();\n}", reponse: "14\n25\n36", explication: "<code>j</code> est à l'extérieur : on avance colonne par colonne : chaque ligne de la matrice se lit de haut en bas." },
        { type: "cle", html: "Trois questions : <code>print</code> ou <code>println</code> ? Quelle boucle est à l'extérieur, <code>i</code> (lignes) ou <code>j</code> (colonnes) ? Où est le retour à la ligne ?" }
      ]
    },
    {
      titre: "À toi de lire",
      blocs: [
        { type: "quiz", question: "Qu'affiche ce programme ?", code: "String[] jours = {\"lun\", \"mar\", \"mer\"};\nfor (int i = 0; i < jours.length; i++)\n    System.out.print(jours[i] + \" \");\nSystem.out.println(\"fin\");", options: [
          { t: "<code>lun mar mer fin</code>, sur une ligne", ok: true, pourquoi: "<code>print</code> reste sur la ligne ; <code>println(\"fin\")</code> vient après la boucle." },
          { t: "Un mot par ligne", pourquoi: "Il faudrait <code>println</code> dans la boucle : <code>print</code> ne va pas à la ligne." },
          { t: "<code>lun fin mar fin mer fin</code>", pourquoi: "Sans accolades, le corps est une seule instruction : le <code>print</code>." }
        ] },
        { type: "quiz", question: "Que s'affiche-t-il (<code>/</code> = retour à la ligne) ?", code: "int[][] g = {{7, 8}, {9, 10}, {11, 12}};\nfor (int j = 0; j < 2; j++) {\n    for (int i = 0; i < g.length; i++) {\n        System.out.print(g[i][j] + \" \");\n    }\n    System.out.println();\n}", options: [
          { t: "<code>7 8</code> / <code>9 10</code> / <code>11 12</code>", pourquoi: "Regarde la boucle extérieure : c'est celle des colonnes, <code>j</code>." },
          { t: "<code>7 9 11</code> / <code>8 10 12</code>", ok: true, pourquoi: "<code>j</code> est à l'extérieur : on avance colonne par colonne." }
        ] },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2021-2022\">DS 2021-2022</a>, exercice I, questions 6 et 7 : essaie-les dans Khint." },
        { type: "depliable", genre: "examen", titre: "Des lignes de longueurs différentes", blocs: [
          { type: "texte", html: "Les lignes d'une matrice n'ont pas forcément la même longueur (le DS appelle « vecteur » chaque ligne). Ici, quand la ligne <code>i</code> n'a pas de case <code>j</code>, on affiche un tiret. Un <code>if … else</code> entier compte pour une seule instruction : c'est lui, le corps du <code>for</code> intérieur, écrit sans accolades." },
          { type: "code", code: "int[][] h = {{1, 2, 3}, {4, 5}};\nfor (int j = 0; j < 3; j++) {\n    for (int i = 0; i < h.length; i++)\n        if (j < h[i].length)\n            System.out.print(h[i][j] + \"\\t\");\n        else\n            System.out.print(\"-\\t\");\n    System.out.println();\n}", sortie: "1\t4\n2\t5\n3\t-" }
        ] }
      ]
    }
  ],
  retenir: [
    "<code>print</code> reste sur la ligne, <code>println</code> va à la ligne, <code>\"\\t\"</code> aligne.",
    "<code>m[i][j]</code> : ligne <code>i</code>, colonne <code>j</code>.",
    "La boucle extérieure choisit le sens : lignes dehors, affichage ligne par ligne."
  ],
  test: [
    { type: "predire", code: "int[][] m = {{1, 2, 3}, {4, 5, 6}};\nSystem.out.println(m[1][0] + m[0][2]);", reponse: "7", explication: "<code>m[1][0]</code> : ligne 1, colonne 0, soit 4. <code>m[0][2]</code> : ligne 0, colonne 2, soit 3." },
    { type: "predire", rappel: "m03-l03", code: "System.out.print(\"A\");\nSystem.out.println(\"B\");\nSystem.out.print(\"C\");", reponse: "AB\nC", explication: "<code>print</code> laisse le curseur après A ; <code>println</code> écrit B puis va à la ligne." }
  ]
});
