# Format d'une épreuve Khint (anciens DS corrigés)

Règle du projet : **aucun PDF dans le dépôt**. Les documents sont des `.md`. Le PDF est reconstruit par l'application (page `imprimer.html`, puis impression du navigateur).
Enjeu : des étudiants révisent leur examen avec ces pages. **Fidélité au sujet et exactitude des réponses passent avant tout.**

## Fichiers d'une épreuve (`<id>` = `ds-2021-2022`, `ds-2022-2023`…)
| Fichier | Rôle | Écrit par |
|---|---|---|
| `khint/sources/<id>-sujet.md` | Retranscription FIDÈLE du sujet officiel | à la main (source) |
| `khint/<id>.sujet.js` | Le sujet en données, pour l'affichage | **généré** par `tools/khint.mjs` |
| `khint/<id>.js` | Corrections structurées : `JR.epreuve({...})` | à la main (source) |
| `khint/sources/<id>-correction.md` | La correction en Markdown | **généré** par `tools/khint.mjs` |
| `khint/index.js` | Liste des épreuves : `JR.khint({...})` | **généré** par `tools/khint.mjs` |

## 1. Le sujet : `khint/sources/<id>-sujet.md`
Mot pour mot, y compris les fautes d'orthographe ou de casse du document (« Quizz », « factoriel », `int S=0 ;` avec son espace). On ne corrige RIEN dans un sujet : c'est un document officiel. Si le sujet contient une coquille qui gêne la compréhension, on la signale dans la **correction**, pas dans le sujet.

Sous-ensemble de Markdown reconnu par `tools/khint.mjs` :
```markdown
---
id: ds-2021-2022
titre: Devoir surveillé de POO / Java
annee: 2021-2022
duree: 2 heures
auteur: M. DIAW
pied: M. DIAW · POO-JAVA · 2021-2022
---

::: entete
Département Génie Informatique
DUT/DST 2 INFORMATIQUE - DUT 2 Télécoms-Réseaux
Devoir Surveillé
Durée : 2 heures
:::

## Exercice I : Quizz (15 points)

Texte de la consigne, tel quel.

1. Que fait le programme suivant ?

```java
int S=0 ;
for (int i=1 ; i<=5 ; i++) ;
```

- [ ] Première proposition, telle quelle
- [ ] Deuxième proposition

<!-- page -->
```
- `::: entete … :::` : les lignes centrées du haut de la feuille.
- `## ` : titre d'exercice. `1.` : question numérotée (le numéro du document est conservé).
- Bloc de code : le code exactement comme dans le document (espaces et retours à la ligne compris).
- `- [ ]` : une case à cocher du QCM (jamais cochée dans le sujet).
- `<!-- page -->` : saut de page du document d'origine.
- Paragraphe ordinaire : texte de l'énoncé. `**gras**` et `` `code` `` sont permis s'ils existent dans le document.

## 2. Les corrections : `khint/<id>.js`
```js
JR.epreuve({
  id: "ds-2021-2022",
  exercices: [
    {
      id: "ex1",
      titre: "Exercice I : Quizz",          // même titre que dans le sujet
      points: "15 points",                   // barème officiel, tel quel (ne pas inventer de sous-barème)
      methode: "…",                          // facultatif : 1 à 2 phrases, comment aborder l'exercice
      questions: [
        {
          id: "q1",
          numero: "1",                       // numéro dans le sujet
          enonce: [ /* blocs texte/code : rappel court de la question (peut résumer, le sujet complet est à côté) */ ],
          essai: { type: "quiz", … },        // facultatif : la question rejouable AVANT de voir la réponse
          reponse: "Le programme signale une erreur à la compilation.",   // ce qu'on écrit sur sa copie, 1 phrase
          correction: [ /* blocs : le POURQUOI, simple et court */ ],
          preuve: { … },                     // OBLIGATOIRE pour toute réponse vérifiable par la machine
          lecons: ["m04-l04"],               // leçons du parcours à revoir (ids du manifeste)
          ambigu: "…"                        // facultatif : si l'énoncé est ambigu, le dire et expliquer l'interprétation retenue
        }
      ]
    }
  ]
});
```

### `preuve` : chaque réponse est démontrée par la machine
Le vérificateur (`tools/verifier.mjs`) exécute la preuve à chaque passage. Une réponse sans preuve doit être justifiée par `preuve: { type: "aucune", raison: "question de cours : définition de l'attribut privé (slide 12)" }`.

| `type` | Champs | Ce que le vérificateur contrôle |
|---|---|---|
| `"sortie"` | `code`, `sortie`, `run?`, `contexte?`, `entree?` | compile, s'exécute, affiche exactement `sortie` |
| `"compile"` | `code`, `run?`, `contexte?` | compile sans erreur |
| `"erreur"` | `code`, `message`, `run?`, `contexte?` | **refusé** par `javac`, pour la raison annoncée (`message` = début du vrai message) |
| `"erreur-execution"` | `code`, `message`, `entree?` | compile, puis lève l'exception annoncée |
| `"boucle-infinie"` | `code`, `run?`, `contexte?` | compile, et ne se termine pas (arrêté après 3 secondes) |
| `"aucune"` | `raison` | rien (question de cours) ; à utiliser le moins possible |

Une question peut avoir plusieurs preuves : `preuve: [ {...}, {...} ]`.
`run`, `contexte`, `entree` ont le même sens que dans `docs/format-lecon.md` (`main` par défaut, `classe`, `fichier`). Compilation avec `javac --release 21`.

### `correction` : simple à comprendre
Mêmes blocs que les leçons (`docs/format-lecon.md`) : `texte`, `code` (+ `sortie`, `lignes`), `erreur`, `trace`, `boites`, `illus`, `compare`, `attention`, `simple`, `cle`, `depliable`. Pas d'`exo` ni de `test`.
- 2 à 6 blocs par question ; phrases courtes ; tutoiement ; aucun terme sans explication.
- D'abord l'idée (« le `;` termine la boucle : elle tourne à vide »), puis la preuve visible (code + sortie, ou message de javac avec sa traduction), puis le piège à retenir (`cle`).
- Pour un exercice de rédaction (écrire une classe) : construire la réponse en étapes (`texte` + `code` court), puis donner le **programme complet** dans un dernier bloc `code` (mode `fichier`) : c'est lui que l'étudiant peut copier et essayer.
- Dire ce que le correcteur attend (les mots de l'énoncé : « accesseurs », « constructeur avec et sans paramètre »…), sans inventer de barème.
- Si plusieurs réponses sont acceptables, le dire, et montrer la plus simple.

## 3. Génération et contrôles
```bash
node tools/khint.mjs            # sujets .md → khint/*.sujet.js ; corrections → sources/*-correction.md ; index
node tools/khint-fidelite.mjs   # (local, si le dossier « DS JAVA/ » est présent) sujet .md comparé mot à mot au PDF d'origine
npm run verifier                # exécute toutes les preuves et compile tous les codes des corrections
```
