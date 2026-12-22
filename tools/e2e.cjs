/* Tests de bout en bout du moteur (navigateur headless).
   Prérequis : Playwright (npm i playwright). Usage : node tools/e2e.cjs [dossier-captures]
   Ouvre les pages en file://, joue avec chaque type d'interaction et vérifie les comportements clés. */
const { chromium } = require("playwright");
const path = require("path");

const RACINE = require("node:url").pathToFileURL(path.resolve(__dirname, "..") + path.sep).href;
const CAPTURES = process.argv[2];
const echecs = [];
function verifier(cond, msg) { if (!cond) echecs.push(msg); console.log((cond ? "  ✔ " : "  ✘ ") + msg); }

async function nouvellePage(nav, largeur) {
  const p = await nav.newPage({ viewport: { width: largeur, height: 860 } });
  p.erreurs = [];
  p.on("pageerror", (e) => p.erreurs.push(e.message));
  p.on("console", (m) => m.type() === "error" && p.erreurs.push(m.text()));
  return p;
}
async function toutDevoiler(p) {
  for (let k = 0; k < 10; k++) {
    const c = await p.$(".bouton.continuer");
    if (!c) break;
    await c.click();
    await p.waitForTimeout(80);
  }
}

(async () => {
  const nav = await chromium.launch({ channel: process.env.PW_CHANNEL });
  const ctx = await nav.newContext({ permissions: ["clipboard-read", "clipboard-write"] });

  console.log("Accueil");
  let p = await ctx.newPage();
  p.erreurs = []; p.on("pageerror", (e) => p.erreurs.push(e.message));
  await p.goto(RACINE + "index.html");
  verifier(await p.$$eval("details.module", (d) => d.length) === await p.evaluate(() => JR.modules.length), "le parcours liste tous les modules du manifeste");
  verifier((await p.textContent("#reprendre")).includes("Commencer"), "bouton « Commencer » pour un nouveau venu");
  verifier(p.erreurs.length === 0, "aucune erreur JavaScript (accueil) " + p.erreurs.join(" | "));

  console.log("Leçon modèle figée (tools/fixture) : toutes les interactions");
  const FIXTURE = RACINE + "tools/fixture/lecon.html?l=m02-l01";
  await p.goto(FIXTURE);
  await p.waitForSelector("section.etape");
  verifier(await p.$$eval("section.etape", (s) => s.filter((x) => !x.hidden).length) === 1, "une seule section visible au départ");
  await p.click(".bouton.continuer");
  await p.click(".bouton.continuer");
  await p.reload();
  await p.waitForSelector("section.etape");
  verifier(await p.$$eval("section.etape", (s) => s.filter((x) => !x.hidden).length) === 3, "la position est mémorisée après rechargement");
  verifier((await p.textContent(".reprise")).includes("arrêté"), "message « Tu t'étais arrêté »");
  await toutDevoiler(p);
  verifier(await p.$eval(".fin-lecon", (f) => !f.hidden), "la fin de leçon apparaît après la dernière section");

  // quiz : mauvaise puis bonne réponse
  const quiz = (await p.$$(".etape .quiz"))[0];
  const opts = await quiz.$$(".opt");
  await opts[0].click();
  verifier((await (await quiz.$(".verdict")).textContent()).includes("Pas encore"), "quiz : mauvaise réponse → nouvel essai proposé");
  await opts[1].click();
  verifier((await (await quiz.$(".verdict")).textContent()).includes("Bravo"), "quiz : bonne réponse reconnue");

  // predire : erreur de majuscule puis bonne réponse
  const pred = (await p.$$(".etape .predire"))[0];
  await (await pred.$("textarea")).fill("O");
  await (await pred.$(".bouton")).click();
  verifier((await (await pred.$(".predire-res")).textContent()).length > 0, "predire : retour affiché");
  await (await pred.$("textarea")).fill("0");
  await (await pred.$(".bouton")).click();
  verifier((await (await pred.$(".predire-res")).textContent()).includes("Exactement"), "predire : bonne réponse reconnue");

  // trous
  const trous = await p.$(".trous");
  const champs = await trous.$$("input.trou");
  await champs[0].fill("int");
  await champs[1].fill("\"prix\"");
  await (await trous.$(".bouton")).click();
  verifier((await (await trous.$(".verdict")).textContent()).includes("1 trou sur 2"), "trous : erreur détectée (guillemets)");
  await champs[1].fill("prix");
  await champs[1].press("Enter");
  verifier((await (await trous.$(".verdict")).textContent()).includes("Parfait"), "trous : réponse juste reconnue");

  // copier pour essayer
  await (await p.$(".code-copier")).click();
  const copie = await p.evaluate(() => navigator.clipboard.readText()).catch(() => "");
  verifier(copie.includes("public class Main") && copie.includes("int age = 20;"), "copier : programme complet avec le cadre Main");

  // exo : à revoir
  const exo = await p.$(".exo");
  await (await exo.$("details.correction summary")).click();
  await (await exo.$(".exo-bilan .fantome")).click();
  verifier((await (await exo.$(".exo-msg")).textContent()).includes("À revoir"), "exo : ajouté à « À revoir »");

  // décomposition + explique-moi simplement
  await p.click("details.simple summary");
  verifier(await p.$eval("details.simple", (d) => d.open), "« Explique-moi simplement » s'ouvre");

  // test final → leçon terminée automatiquement
  const zone = await p.$(".zone-test");
  for (const pr of await zone.$$(".predire")) await (await pr.$(".fantome")).click();
  for (const q of await zone.$$(".quiz")) for (const o of await q.$$(".opt")) { if (!(await o.isDisabled())) await o.click(); }
  verifier(await p.$eval(".valider .bouton", (b) => b.disabled), "leçon marquée terminée quand le petit test est fait");
  if (CAPTURES) await p.screenshot({ path: CAPTURES + "/lecon-complete.png", fullPage: true });
  verifier(p.erreurs.length === 0, "aucune erreur JavaScript (leçon) " + p.erreurs.join(" | "));

  console.log("Accueil après progression");
  await p.goto(RACINE + "index.html");
  verifier(!(await p.$eval("#a-revoir", (z) => z.hidden)), "la liste « À revoir » apparaît");
  verifier((await p.locator("#progres-global strong").allTextContents()).join("|") === "4%|1 / 27|0 / 9", "progression globale mise à jour");

  console.log("Fiche de module, lexique, mobile");
  await p.goto(RACINE + "module.html?m=m02-variables");
  await p.waitForSelector(".fiche-lecon");
  verifier((await p.textContent("#fiche")).includes("boîte nommée"), "la fiche rassemble les « À retenir »");
  await p.goto(RACINE + "lexique.html");
  verifier(p.erreurs.length === 0, "aucune erreur JavaScript (fiche, lexique) " + p.erreurs.join(" | "));

  const mob = await nouvellePage(nav, 375);
  await mob.goto(RACINE + "lecon.html?l=m02-l01");
  await mob.waitForSelector("section.etape");
  await toutDevoiler(mob);
  const deborde = await mob.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  verifier(!deborde, "mobile 375 px : pas de défilement horizontal de la page");
  if (CAPTURES) await mob.screenshot({ path: CAPTURES + "/lecon-mobile.png", fullPage: true });

  console.log("Navigation mobile first : onglets en bas sur téléphone, menu latéral sur ordinateur");
  const barre = await mob.evaluate(() => {
    const n = document.querySelector(".nav-liens"), r = n.getBoundingClientRect();
    const liens = [...n.querySelectorAll("a")].filter((a) => a.getBoundingClientRect().height > 0);
    return {
      fixe: getComputedStyle(n).position === "fixed", enBas: Math.abs(r.bottom - window.innerHeight) <= 1,
      libelles: liens.map((a) => a.textContent.trim()).join(","),
      hauteurMin: Math.min(...liens.map((a) => a.getBoundingClientRect().height)),
      reserve: parseFloat(getComputedStyle(document.body).paddingBottom) >= r.height,
      menu: !!document.querySelector(".menu-btn"),
    };
  });
  verifier(barre.fixe && barre.enBas, "téléphone : la barre d'onglets est fixée en bas de l'écran");
  verifier(barre.libelles === "Parcours,Khint,Lexique", "téléphone : 3 onglets (Parcours, Khint, Lexique) " + barre.libelles);
  verifier(barre.hauteurMin >= 44, "téléphone : onglets d'au moins 44 px de haut (" + Math.round(barre.hauteurMin) + ")");
  verifier(barre.reserve, "téléphone : la place de la barre est réservée en bas de page (rien n'est masqué)");
  verifier(!barre.menu, "plus de bouton « Menu »");
  const etroit = await nouvellePage(nav, 360);
  const debordent360 = [];
  for (const url of ["index.html", "lexique.html", "module.html?m=m02-variables", "lecon.html?l=m04-l04"]) {
    await etroit.goto(RACINE + url);
    await etroit.waitForTimeout(150);
    if (await etroit.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) debordent360.push(url);
  }
  verifier(debordent360.length === 0, "360 px : accueil, lexique, fiche et leçon sans défilement horizontal " + debordent360.join(" "));
  await etroit.goto(RACINE + "lexique.html");
  verifier(await etroit.$eval(".nav-liens a[aria-current]", (a) => a.textContent.trim()) === "Lexique", "l'onglet de la page courante est marqué (aria-current)");
  await etroit.close();
  const large = await nouvellePage(nav, 1280);
  await large.goto(RACINE + "index.html");
  const haut = await large.evaluate(() => {
    const n = document.querySelector(".nav-liens"), r = n.getBoundingClientRect();
    return { fixe: getComputedStyle(n).position === "fixed", lateral: r.right <= document.querySelector("main").getBoundingClientRect().left,
      liens: [...n.querySelectorAll("a")].filter((a) => a.getBoundingClientRect().height > 0).length,
      icones: [...n.querySelectorAll("svg")].filter((x) => x.getBoundingClientRect().height > 0).length };
  });
  verifier(!haut.fixe && haut.lateral && haut.liens === 3 && haut.icones === 3, "ordinateur : 3 liens avec icônes à gauche");
  await large.getByRole("link", { name: "À propos", exact: true }).click();
  verifier(large.url().endsWith("#le-cours") && await large.isVisible("h2#le-cours"), "À propos ouvre la présentation depuis le pied de page");
  await large.selectOption(".theme", "dark");
  await large.reload();
  verifier(await large.getAttribute("html", "data-theme") === "dark", "thème conservé après rechargement");
  await large.setViewportSize({ width: 360, height: 720 });
  const derniere = await large.evaluate(() => JR.toutesLecons().at(-1).id);
  await large.goto(RACINE + "lecon.html?l=" + derniere);
  await toutDevoiler(large);
  await large.click(".valider .bouton");
  verifier(!await large.isVisible(".bilan") && !(await large.textContent(".valider-etat")).includes("tout le parcours"), "la dernière leçon seule ne suffit pas");
  await large.evaluate(() => JR.toutesLecons().slice(1).forEach(l => JR.Progres.finir(l.id)));
  await large.goto(RACINE + "index.html");
  verifier(await large.isVisible("a#reprendre"), "35 leçons sur 36 : reprise disponible");
  await large.click("#reprendre");
  await large.waitForSelector(".fin-lecon", { state: "attached" });
  await toutDevoiler(large);
  await large.click(".valider .bouton");
  await large.waitForSelector(".bilan[open]");
  verifier(await large.locator(".pluie i").count() > 0 && (await large.textContent(".resultats")).includes("36 leçons"), "bilan et confettis à la dernière validation hors ordre");
  if (CAPTURES) await large.screenshot({ path: CAPTURES + "/bilan.png" });
  await large.click(".bilan a.bouton:not(.fantome)");
  await large.waitForURL("**/index.html#parcours-titre");
  await large.emulateMedia({ reducedMotion: "reduce" });
  await large.click("button#reprendre");
  verifier(await large.isVisible(".bilan") && !await large.locator(".pluie i").count(), "bilan consultable sans animation");
  await large.click(".bilan .fantome");
  await large.waitForURL("**/khint.html");
  await large.close();

  console.log("Toutes les leçons à 375 px");
  const ids = await mob.evaluate(() => JR.toutesLecons().map((l) => l.id));
  const debordent = [], absentes = [];
  for (const id of ids) {
    await mob.goto(RACINE + "lecon.html?l=" + id);
    await mob.waitForSelector("section.etape, .encadre.piege");
    if (!(await mob.$("section.etape"))) { absentes.push(id); continue; }   // leçon déclarée mais pas encore écrite
    await toutDevoiler(mob);
    if (await mob.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) debordent.push(id);
  }
  verifier(debordent.length === 0, "aucune des " + ids.length + " leçons ne déborde à 375 px " + debordent.join(" "));
  verifier(absentes.length === 0, "toutes les leçons du parcours sont écrites " + absentes.join(" "));
  verifier(mob.erreurs.length === 0, "aucune erreur JavaScript sur les leçons " + mob.erreurs.join(" | "));

  console.log("Khint : épreuves, sujet, correction, PDF reconstruit");
  const kh = await nouvellePage(nav, 375);
  await kh.goto(RACINE + "khint.html");
  await kh.waitForSelector(".epreuve-carte");
  const nbEpreuves = await kh.evaluate(() => JR.epreuves.length);
  verifier(nbEpreuves > 0 && await kh.$$eval(".epreuve-carte", (c) => c.length) === nbEpreuves, "Khint liste les " + nbEpreuves + " épreuves");
  verifier(await kh.$eval('.nav-liens a[href="khint.html"]', (a) => a.getAttribute("aria-current")) === "page", "l'onglet Khint est marqué comme page courante");
  const idsEpreuves = await kh.evaluate(() => JR.epreuves.map((e) => e.id));
  const debordeKhint = [];
  for (const largeur of [360, 375]) {
    await kh.setViewportSize({ width: largeur, height: 760 });
    for (const url of ["khint.html"].concat(idsEpreuves.map((i) => "epreuve.html?e=" + i), idsEpreuves.map((i) => "epreuve.html?e=" + i + "#correction"))) {
      await kh.goto(RACINE + url);
      await kh.waitForSelector(url === "khint.html" ? ".epreuve-carte" : ".onglets");
      await kh.$$eval("details", (ds) => ds.forEach((d) => { d.open = true; }));
      if (await kh.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) debordeKhint.push(url + "@" + largeur);
    }
  }
  verifier(debordeKhint.length === 0, "Khint et les épreuves ne débordent ni à 360 ni à 375 px " + debordeKhint.join(" "));

  await kh.goto(RACINE + "epreuve.html?e=" + idsEpreuves[0]);
  await kh.waitForSelector(".feuille");
  verifier(await kh.$eval("#panneau-sujet", (x) => !x.hidden) && await kh.$eval("#panneau-correction", (x) => x.hidden), "l'épreuve s'ouvre sur le sujet");
  verifier((await kh.textContent(".feuille")).includes("Exercice"), "la feuille du sujet affiche les exercices");
  await kh.focus("#onglet-sujet");
  await kh.keyboard.press("ArrowRight");
  verifier(await kh.$eval("#panneau-correction", (x) => !x.hidden), "onglets utilisables au clavier (flèche droite → correction)");
  const nbQuestions = await kh.$$eval(".question", (q) => q.length);
  verifier(nbQuestions > 0, "la correction affiche ses questions (" + nbQuestions + ")");
  const q1 = await kh.$(".question");
  verifier(!(await q1.$eval(".voir-correction", (d) => d.open)), "la réponse est cachée tant qu'on ne l'a pas demandée");
  const essai = await q1.$(".question-essai .quiz");
  if (essai) {
    for (const o of await essai.$$(".opt")) { if (!(await o.isDisabled())) await o.click(); }
    verifier((await (await essai.$(".verdict")).textContent()).includes("Bravo"), "le QCM de l'épreuve est rejouable");
  }
  await (await q1.$(".voir-correction summary")).click();
  verifier((await (await q1.$(".reponse")).textContent()).length > 10, "la réponse s'affiche à la demande");
  await (await q1.$(".question-solution > .bouton")).click();
  await kh.goto(RACINE + "khint.html");
  await kh.waitForSelector(".epreuve-carte");
  verifier((await kh.textContent("#khint-liste")).includes("1 / "), "la question comprise est comptée sur la liste");
  verifier(kh.erreurs.length === 0, "aucune erreur JavaScript (Khint) " + kh.erreurs.join(" | "));

  /* Aucun PDF n'est stocké : il est reconstruit par imprimer.html + l'impression du navigateur. */
  for (const doc of ["sujet", "correction"]) {
    const imp = await nouvellePage(nav, 794);
    await imp.goto(RACINE + "imprimer.html?e=" + idsEpreuves[0] + "&doc=" + doc + "&auto=0");
    await imp.waitForSelector("body[data-pret]");
    await imp.emulateMedia({ media: "print" });
    const aideCachee = await imp.$eval(".impression-aide", (x) => getComputedStyle(x).display === "none");
    const interactifs = await imp.$$eval("#impression button, #impression textarea, #impression input", (x) => x.filter((e) => getComputedStyle(e).display !== "none").length);
    const pdf = await imp.pdf({ format: "A4" });
    verifier(pdf.length > 15000 && pdf.slice(0, 5).toString() === "%PDF-", "PDF du " + doc + " reconstruit (" + Math.round(pdf.length / 1024) + " Ko)");
    verifier(aideCachee && interactifs === 0, "PDF du " + doc + " : ni aide ni élément interactif imprimé");
    await imp.close();
  }

  await nav.close();
  console.log(echecs.length ? `\n✘ ${echecs.length} échec(s)` : "\n✔ Tous les tests passent");
  process.exit(echecs.length ? 1 : 0);
})();
