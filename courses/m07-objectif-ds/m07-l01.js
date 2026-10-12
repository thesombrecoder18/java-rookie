JR.lecon({
  id: "m07-l01",
  titre: "Lire un programme comme le correcteur : le point-virgule et les accolades",
  duree: 7,
  objectif: "Lire lentement une boucle piégée : où finit-elle, que vaut son compteur à la sortie ?",
  sections: [
    {
      titre: "Un seul point-virgule",
      blocs: [
        { type: "pourquoi", html: "Trois programmes de devoir presque identiques donnent une erreur, un résultat inattendu, une boucle sans fin. Tout tient à un <code>;</code> : lis <strong>lentement</strong>." },
        { type: "illus", ascii: "for (k = 1; k <= 4; k++) ;\n                         ▲\n      le corps, c'est ce « ; » :\n      4 tours à vide\n\ntotal = total + k;\n▲\naprès la boucle : 1 seule fois", legende: "Le manège fait 4 tours à vide : le passager ne monte qu'après l'arrêt." },
        { type: "texte", html: "Le <strong>corps</strong> d'une boucle est l'instruction (ou le bloc) qui suit la parenthèse : lui seul est répété. Un <code>;</code> tout seul est une <strong>instruction vide</strong> : après <code>for (…)</code>, il devient le corps." },
        { type: "simple", html: "<p>Une recette dit : « Remue 4 fois. » avec un point, puis « Ajoute le sel. » Tu remues 4 fois sans rien ajouter, et tu sales une seule fois, à la fin. Le point a terminé la phrase : le sel n'est pas dans la répétition.</p>" }
      ]
    },
    {
      titre: "La boucle à vide, pas à pas",
      blocs: [
        { type: "trace", lignes: ["int total = 0;", "int k;", "for (k = 1; k <= 4; k++) ;", "total = total + k;", "System.out.println(total);"], etapes: [
          { ligne: 0, mem: { total: { val: "0", maj: true } }, note: "" },
          { ligne: 1, mem: { total: { val: "0" }, k: { vide: true, maj: true } }, note: "k naît avant la boucle : elle vivra après." },
          { ligne: 2, mem: { total: { val: "0" }, k: { val: "1", maj: true } }, note: "Test vrai. Le corps : rien." },
          { ligne: 2, mem: { total: { val: "0" }, k: { val: "4", maj: true } }, note: "Encore 3 tours à vide." },
          { ligne: 2, mem: { total: { val: "0" }, k: { val: "5", maj: true } }, note: "5 <= 4 est faux : on sort." },
          { ligne: 3, mem: { total: { val: "5", maj: true }, k: { val: "5" } }, note: "Une seule fois, après la boucle." },
          { ligne: 4, mem: { total: { val: "5" }, k: { val: "5" } }, sortie: "5", note: "Pas 10." }
        ] },
        { type: "code", titre: "Sans le « ; » : le calcul est dans la boucle", code: "int total = 0;\nfor (int k = 1; k <= 4; k++) {\n    total = total + k;\n}\nSystem.out.println(total);", sortie: "10" }
      ]
    },
    {
      titre: "Où la variable est-elle née ?",
      blocs: [
        { type: "erreur", code: "int total = 0;\nfor (int k = 1; k <= 4; k++) ;\ntotal = total + k;\nSystem.out.println(total);", message: "error: cannot find symbol\n  symbol:   variable k", explication: "Traduction : « symbole introuvable ». Ici, <code>k</code> est née <em>dans</em> le <code>for</code> : le <code>;</code> termine la boucle, et la boîte <code>k</code> disparaît avec elle." }
      ]
    },
    {
      titre: "Sans accolades",
      blocs: [
        { type: "texte", html: "Sans accolades, le corps est <strong>une seule</strong> instruction (un <code>if … else</code> entier compte pour une seule). L'indentation ne compte pas." },
        { type: "code", titre: "1 × 2 × 3 × 4 × 5, sans accolades", code: "int produit = 1;\nfor (int k = 1; k <= 5; k++)\n    produit = produit * k;\nSystem.out.println(produit);", sortie: "120", lignes: [null, "Pas d'accolade, pas de « ; » : le corps est l'instruction qui suit. Avec k < 5, la boucle s'arrêterait à 4 : 24.", "Le corps : répété 5 fois.", "Après la boucle : affiché une seule fois."] },
        { type: "predire", code: "for (int k = 0; k < 3; k++)\n    System.out.println(\"A\");\n    System.out.println(\"B\");", reponse: "A\nA\nA\nB", explication: "Seul le premier <code>println</code> est le corps. Le second, décalé pour tromper, vient après." }
      ]
    },
    {
      titre: "La méthode du correcteur",
      blocs: [
        { type: "cle", html: "Trois questions : où finit le corps ? Où chaque variable est-elle née ? Que vaut le compteur à la sortie ?" },
        { type: "quiz", question: "Applique-les. Que fait ce programme ?", run: "aucun", code: "int n = 3;\nwhile (n > 0) ;\n{\n    System.out.println(n);\n    n--;\n}\nSystem.out.println(\"Fin\");", options: [
          { t: "Il affiche 3, 2, 1, Fin", pourquoi: "Ce serait vrai sans le <code>;</code> après <code>while (n &gt; 0)</code>." },
          { t: "Erreur à la compilation", pourquoi: "Tout est permis ici : une instruction vide, puis un bloc. Il compile." },
          { t: "Rien : boucle infinie", ok: true, pourquoi: "Le corps du <code>while</code> est le <code>;</code> : <code>n</code> reste à 3." }
        ] },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2021-2022\">DS 2021-2022</a>, exercice I, questions 1, 2, 3 et 5 : essaie-les dans Khint." }
      ]
    }
  ],
  retenir: [
    "Un <code>;</code> juste après <code>for (…)</code> ou <code>while (…)</code> : la boucle tourne à vide.",
    "Sans accolades, le corps est une seule instruction.",
    "À la sortie, le compteur vaut la première valeur qui rend le test faux."
  ],
  test: [
    { type: "predire", code: "int n = 0;\nint j;\nfor (j = 10; j > 7; j--) ;\nn = n + j;\nSystem.out.println(n);", reponse: "7", explication: "Boucle à vide : <code>j</code> s'arrête à 7. Puis 0 + 7." },
    { type: "quiz", rappel: "m04-l04", question: "Une variable est déclarée dans les parenthèses d'un <code>for</code>. Où s'arrête sa portée ?", options: [
      { t: "À la fin du programme", pourquoi: "Non : elle disparaît avec sa boucle." },
      { t: "À la fin de la boucle <code>for</code>", ok: true, pourquoi: "Parenthèses et corps de la boucle, avec ou sans accolades : pas plus loin." },
      { t: "Jamais : il n'y a pas de <code>}</code>", pourquoi: "Même sans accolades, la variable disparaît avec la boucle : c'est l'erreur vue dans cette leçon." }
    ] }
  ]
});
