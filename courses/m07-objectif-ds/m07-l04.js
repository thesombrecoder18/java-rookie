JR.lecon({
  id: "m07-l04",
  titre: "Calculer avec byte, short et long : a + b devient un int",
  duree: 7,
  objectif: "Prévoir le type d'un calcul entre entiers, et dire s'il compile.",
  sections: [
    {
      titre: "500 tient, et pourtant…",
      blocs: [
        { type: "pourquoi", html: "<code>short a = 300, b = 200; short s = a + b;</code> La somme, 500, tient dans un <code>short</code>. Pourtant <code>javac</code> refuse." },
        { type: "illus", ascii: " byte  + byte  ─▶ int\n short + short ─▶ int\n int   + long  ─▶ long\n long  + long  ─▶ long\n\n la roue du byte :\n … 126, 127, -128, -127 …", legende: "La table de calcul : jamais plus petite qu'un int." },
        { type: "texte", html: "<code>byte</code> (de −128 à 127) et <code>short</code> (de −32 768 à 32 767) sont deux petits types entiers. Avant un calcul, Java les convertit en <code>int</code>, comme les <code>char</code> : c'est la <strong>promotion</strong>. Si un <code>long</code> participe, le résultat est un <code>long</code>." },
        { type: "simple", html: "<p>À la caisse, on additionne toujours sur la grande calculette, même pour deux petits prix. Pour ranger le total dans une petite boîte, il faut dire « je sais, coupe » : c'est le cast.</p>" }
      ]
    },
    {
      titre: "Java juge le type, pas la valeur",
      blocs: [
        { type: "erreur", code: "short a = 300, b = 200;\nshort s = a + b;", message: "error: incompatible types: possible lossy conversion from int to short", explication: "Traduction : « conversion avec perte possible de int vers short ». <code>int</code>, c'est le type de <code>a + b</code>. Java juge ce type, pas la valeur que contiennent <code>a</code> et <code>b</code> : vers un <code>byte</code> aussi, il faut un cast." },
        { type: "cle", html: "Trois questions : quel est le type du calcul ? Rentre-t-il sans cast à gauche du <code>=</code> (sinon, erreur) ? Avec un cast, la valeur tient-elle ?" }
      ]
    },
    {
      titre: "Le cast, avec des parenthèses",
      blocs: [
        { type: "texte", html: "Le cast porte sur ce qui le suit <strong>immédiatement</strong> : mets le calcul entre parenthèses. Si la valeur ne tient pas, elle fait le tour : c'est un <strong>débordement</strong> (après 127, −128)." },
        { type: "code", code: "byte c = 100, d = 50;\nint s1 = c + d;\nshort s2 = (short) (c + d);\nbyte s3 = (byte) (c + d);\nSystem.out.println(s1 + \" \" + s2 + \" \" + s3);", sortie: "150 150 -106", lignes: [null, "Un int dans un int : aucun cast.", "150 tient dans un short.", "150 ne tient pas dans un byte : un tour de roue, 150 − 256 = −106.", null] },
        { type: "predire", code: "System.out.println((byte) (127 + 2));", reponse: "-127", explication: "Deux crans après 127 : −128, puis −127. Ou bien 129 − 256." }
      ]
    },
    {
      titre: "À toi de juger",
      blocs: [
        { type: "quiz", question: "Que donnent ces lignes ?", run: "erreur", code: "int n = 5;\nbyte b = n;", options: [
          { t: "5", pourquoi: "5 tiendrait dans un <code>byte</code>, mais Java ne regarde pas la valeur d'une variable." },
          { t: "Erreur de compilation", ok: true, pourquoi: "<code>n</code> est une variable <code>int</code> : il faut un cast, même pour 5." }
        ] },
        { type: "quiz", question: "Et celles-ci ?", run: "erreur", code: "int a = 50;\nlong b = 20;\nint s = a + b;", options: [
          { t: "70", pourquoi: "70 tient dans un <code>int</code>, mais c'est le type qui compte." },
          { t: "Erreur de compilation", ok: true, pourquoi: "<code>int + long</code> donne un <code>long</code>. Avec <code>(int) (a + b)</code> : 70." }
        ] },
        { type: "texte", html: "<strong>Ça tombe au DS.</strong> Ce raisonnement est demandé au <a href=\"epreuve.html?e=ds-2022-2023\">DS 2022-2023</a>, exercice I, et au <a href=\"epreuve.html?e=ds-2021-2022\">DS 2021-2022</a>, exercice I, question 4 : essaie-les dans Khint. Une ligne ne compile pas ? Écris-le, et dis pourquoi." },
        { type: "depliable", genre: "examen", titre: "Trois pièges voisins", blocs: [
          { type: "texte", html: "<code>byte b = 100;</code> est accepté : un nombre écrit directement dans le code, qui tient dans la boîte (<code>byte b = 128;</code> serait refusé). Un calcul sur des variables, lui, est refusé. Et sans parenthèses, <code>(byte) c + d</code> ne caste que <code>c</code> : le résultat reste un <code>int</code>." },
          { type: "erreur", code: "byte c = 100, d = 50;\nbyte s = (byte) c + d;", message: "error: incompatible types: possible lossy conversion from int to byte", explication: "Traduction : « conversion avec perte possible de int vers byte ». Seul <code>c</code> est casté, puis l'addition redonne un <code>int</code>.", correction: "byte c = 100, d = 50;\nbyte s = (byte) (c + d);" },
          { type: "texte", html: "<code>+=</code> contient un cast caché (m03-l02) : avec un <code>byte x</code>, <code>x += 1</code> compile, là où <code>x = x + 1</code> est refusé (<code>x + 1</code> est un <code>int</code>)." },
          { type: "code", code: "byte x = 127;\nx += 1;\nSystem.out.println(x);", sortie: "-128" }
        ] }
      ]
    }
  ],
  retenir: [
    "Dans un calcul, <code>byte</code>, <code>short</code> et <code>char</code> deviennent des <code>int</code>. Avec un <code>long</code>, tout devient <code>long</code>.",
    "Java juge le type du résultat, pas sa valeur.",
    "Cast : <code>(type) (a + b)</code>. Si ça ne tient pas, un tour de roue."
  ],
  test: [
    { type: "quiz", question: "<code>byte a = 10; long b = 20;</code> De quel type est <code>a + b</code> ?", options: [
      { t: "<code>byte</code>", pourquoi: "Un calcul ne reste jamais dans un <code>byte</code>." },
      { t: "<code>int</code>", pourquoi: "Ce serait vrai sans le <code>long</code>." },
      { t: "<code>long</code>", ok: true, pourquoi: "Un <code>long</code> participe : le résultat est un <code>long</code>." }
    ] },
    { type: "predire", rappel: "m02-l04", code: "System.out.println((int) 9.99);", reponse: "9", explication: "Le cast tronque : il coupe après la virgule, sans arrondir." }
  ]
});
