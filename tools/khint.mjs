#!/usr/bin/env node
/* Khint (anciens DS) : génération des fichiers dérivés. Voir docs/format-epreuve.md.
   1. khint/sources/<id>-sujet.md   →  khint/<id>.sujet.js          (le sujet en données, pour l'affichage)
   2. khint/<id>.js (corrections)    →  khint/sources/<id>-correction.md
   3. tous                           →  khint/index.js               (liste des épreuves)
   Usage : node tools/khint.mjs [--verifier]   (--verifier : n'écrit rien, échoue si un fichier généré n'est pas à jour) */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const RACINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DOSSIER = path.join(RACINE, "khint");
const SOURCES = path.join(DOSSIER, "sources");
const SEULEMENT_VERIFIER = process.argv.includes("--verifier");
const perimes = [];

function ecrire(fichier, contenu) {
  const ancien = fs.existsSync(fichier) ? fs.readFileSync(fichier, "utf8") : null;
  if (ancien === contenu) return;
  if (SEULEMENT_VERIFIER) { perimes.push(path.relative(RACINE, fichier)); return; }
  fs.writeFileSync(fichier, contenu);
  console.log("écrit :", path.relative(RACINE, fichier));
}

/* ------------------------------------------------------------------ 1. Sujet : Markdown → blocs */
const echapper = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* gras et code en ligne ; tout le reste est du texte brut (échappé) */
function enLigne(texte) {
  return echapper(texte)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

export function lireSujet(md) {
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(md);
  if (!fm) throw new Error("front matter manquant (--- … ---)");
  const meta = {};
  for (const l of fm[1].split("\n")) {
    const m = /^(\w+):\s*(.*)$/.exec(l);
    if (m) meta[m[1]] = m[2].trim();
  }
  const lignes = md.slice(fm[0].length).split("\n");
  const blocs = [];
  let i = 0;
  const dernier = () => blocs[blocs.length - 1];
  while (i < lignes.length) {
    const l = lignes[i];
    if (!l.trim()) { i++; continue; }
    if (/^:::\s*entete/.test(l)) {
      const contenu = [];
      for (i++; i < lignes.length && !/^:::\s*$/.test(lignes[i]); i++) if (lignes[i].trim()) contenu.push(enLigne(lignes[i].trim()));
      blocs.push({ type: "entete", lignes: contenu });
      i++; continue;
    }
    if (/^```/.test(l)) {
      const code = [];
      for (i++; i < lignes.length && !/^```\s*$/.test(lignes[i]); i++) code.push(lignes[i]);
      blocs.push({ type: "code", code: code.join("\n") });
      i++; continue;
    }
    if (/^<!--\s*page\s*-->/.test(l)) { blocs.push({ type: "page" }); i++; continue; }
    let m;
    if ((m = /^##\s+(.*)$/.exec(l))) { blocs.push({ type: "titre", html: enLigne(m[1]) }); i++; continue; }
    if ((m = /^###\s+(.*)$/.exec(l))) { blocs.push({ type: "sous-titre", html: enLigne(m[1]) }); i++; continue; }
    /* case à cocher du QCM ; la proposition peut être un texte, ou un programme (bloc de code qui suit la case) */
    if ((m = /^\s*- \[[ xX]?\]\s*(.*)$/.exec(l))) {
      if (!dernier() || dernier().type !== "cases") blocs.push({ type: "cases", items: [] });
      const item = m[1] ? [m[1]] : [];
      for (i++; i < lignes.length && /^\s{2,}\S/.test(lignes[i]) && !/^\s*- /.test(lignes[i]); i++) item.push(lignes[i].trim());
      const entree = { html: enLigne(item.join(" ")) };
      let j = i;
      while (j < lignes.length && !lignes[j].trim()) j++;
      if (!item.length && j < lignes.length && /^```/.test(lignes[j])) {
        const code = [];
        for (j++; j < lignes.length && !/^```\s*$/.test(lignes[j]); j++) code.push(lignes[j]);
        entree.code = code.join("\n");
        i = j + 1;
        /* la proposition suivante reste dans le même groupe de cases */
        while (i < lignes.length && !lignes[i].trim()) i++;
      }
      dernier().items.push(entree);
      continue;
    }
    if ((m = /^\s*-\s+(.*)$/.exec(l))) {
      if (!dernier() || dernier().type !== "liste") blocs.push({ type: "liste", items: [] });
      dernier().items.push(enLigne(m[1]));
      i++; continue;
    }
    if ((m = /^(\d+)\.\s+(.*)$/.exec(l))) {
      const texte = [m[2]];
      for (i++; i < lignes.length && lignes[i].trim() && !/^(\d+\.|\s*-|```|##|:::|<!--)/.test(lignes[i]); i++) texte.push(lignes[i].trim());
      blocs.push({ type: "question", numero: m[1], html: enLigne(texte.join(" ")) });
      continue;
    }
    const para = [l.trim()];
    for (i++; i < lignes.length && lignes[i].trim() && !/^(\d+\.\s|\s*-\s|```|##|:::|<!--)/.test(lignes[i]); i++) para.push(lignes[i].trim());
    blocs.push({ type: "p", html: enLigne(para.join(" ")) });
  }
  return { meta, blocs };
}

/* Garde-fou : aucun mot du .md ne doit se perdre dans la conversion en blocs (et aucun ne doit apparaître). */
const enMots = (t) => t.replace(/[\u00a0\u202f]/g, " ").split(/\s+/).filter(Boolean);
function motsDuMarkdown(md) {
  /* Les marqueurs Markdown ne sont retirés qu'EN DEHORS des blocs de code : dans le code, « - », « # » ou « ` » font partie du texte. */
  const corps = md.replace(/^---\n[\s\S]*?\n---\n/, "");
  const morceaux = corps.split(/^```.*$/m);
  return enMots(morceaux.map((m, k) => (k % 2 === 1 ? m : m
    .replace(/^:::.*$/gm, "").replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^\s*- \[[ xX]?\]\s*/gm, "").replace(/^#{1,6}\s+/gm, "").replace(/^\s*-\s+/gm, "").replace(/^(\d+)\.\s+/gm, "$1. ")
    .replace(/\*\*/g, "").replace(/`/g, ""))).join("\n"));
}
function motsDesBlocs(blocs) {
  const txt = (h) => String(h || "").replace(/<[^>]+>/g, "").replace(/&(lt|gt|amp);/g, (e) => ({ "&lt;": "<", "&gt;": ">", "&amp;": "&" }[e]));
  const out = [];
  for (const b of blocs) {
    if (b.type === "entete") b.lignes.forEach((l) => out.push(txt(l)));
    else if (b.type === "question") out.push(b.numero + ". " + txt(b.html));
    else if (b.type === "code") out.push(b.code);
    else if (b.type === "liste") b.items.forEach((i) => out.push(txt(i)));
    else if (b.type === "cases") b.items.forEach((i) => out.push(txt(i.html) + "\n" + (i.code || "")));
    else if (b.html) out.push(txt(b.html));
  }
  return enMots(out.join("\n"));
}
export function controlerConversion(id, md, blocs) {
  const a = motsDuMarkdown(md), b = motsDesBlocs(blocs);
  for (let k = 0; k < Math.max(a.length, b.length); k++) {
    if (a[k] !== b[k]) throw new Error(`${id} : la conversion du sujet a modifié le texte au mot n° ${k + 1} ` +
      `(.md : « ${a.slice(Math.max(0, k - 3), k + 2).join(" ")} » / données : « ${b.slice(Math.max(0, k - 3), k + 2).join(" ")} »)`);
  }
  return a.length;
}

/* ------------------------------------------------------------------ 2. Corrections : données → Markdown */
const ENTITES = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&nbsp;": " ", "&#39;": "'" };
export function htmlVersMd(h) {
  if (h == null) return "";
  return String(h)
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<\/?(strong|b)>/g, "**")
    .replace(/<\/?em>/g, "*")
    .replace(/<code>([\s\S]*?)<\/code>/g, (_, c) => "`" + c + "`")
    .replace(/<a [^>]*>([\s\S]*?)<\/a>/g, "$1")
    .replace(/<\/p>\s*<p>/g, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(lt|gt|amp|quot|nbsp|#39);/g, (e) => ENTITES[e])
    .trim();
}
const bloc = (code, lang = "java") => "```" + lang + "\n" + code + "\n```";
const citation = (titre, texte) => "> **" + titre + "** " + texte.replace(/\n/g, "\n> ");

function blocVersMd(b) {
  switch (b.type) {
    case "texte": case "pourquoi": return htmlVersMd(b.html);
    case "cle": return "**À retenir :** " + htmlVersMd(b.html);
    case "attention": return citation("Attention, piège :", htmlVersMd(b.html));
    case "simple": return citation("Explique-moi simplement :", htmlVersMd(b.html));
    case "cours": return citation("Dans les mots du cours :", htmlVersMd(b.html));
    case "ecart": return citation("Le support dit :", htmlVersMd(b.dit)) + "\n>\n" + citation("En réalité :", htmlVersMd(b.vrai));
    case "illus": return (b.ascii ? bloc(b.ascii, "text") : htmlVersMd(b.html)) + (b.legende ? "\n\n*" + htmlVersMd(b.legende) + "*" : "");
    case "boites": return b.items.map((x) => "- `" + x.nom + "` = " + (x.vide ? "?" : x.val) + (x.type ? " (" + x.type + ")" : "")).join("\n") +
      (b.legende ? "\n\n*" + htmlVersMd(b.legende) + "*" : "");
    case "code": return [b.titre ? "*" + b.titre + "*" : "", bloc(b.code),
      b.entree ? "Ce que l'utilisateur tape au clavier :\n\n" + bloc(b.entree.replace(/\n$/, ""), "text") : "",
      b.sortie != null ? "Ce qui s'affiche :\n\n" + bloc(b.sortie, "text") : "",
      b.lignes ? b.code.split("\n").map((l, k) => (b.lignes[k] ? "- `" + l.trim() + "` : " + htmlVersMd(b.lignes[k]) : "")).filter(Boolean).join("\n") : ""]
      .filter(Boolean).join("\n\n");
    case "erreur": return ["Code refusé par Java :", bloc(b.code), "Ce que répond Java :", bloc(b.message, "text"),
      "**Pourquoi ?** " + htmlVersMd(b.explication), b.correction ? "Version correcte :\n\n" + bloc(b.correction) : ""].filter(Boolean).join("\n\n");
    case "compare": return [b.gauche, b.droite].map((c) => "**" + htmlVersMd(c.titre) + "**\n\n" + (c.code ? bloc(c.code) + "\n\n" : "") + htmlVersMd(c.html || "")).join("\n\n") +
      (b.conclusion ? "\n\n" + htmlVersMd(b.conclusion) : "");
    case "trace": return "Exécution pas à pas :\n\n" + bloc(b.lignes.join("\n")) + "\n\n" +
      b.etapes.map((e, k) => (k + 1) + ". " + (e.note || "")).join("\n");
    case "versions": return b.etapes.map((v, k) => "**" + (v.titre || "Version " + (k + 1)) + "**" + (v.ajout ? " — " + htmlVersMd(v.ajout) : "") + "\n\n" + bloc(v.code)).join("\n\n");
    case "quiz": return htmlVersMd(b.question) + "\n\n" + (b.code ? bloc(b.code) + "\n\n" : "") +
      b.options.map((o) => "- " + (o.ok ? "**[x]** " : "[ ] ") + htmlVersMd(o.t) + (o.pourquoi ? " — " + htmlVersMd(o.pourquoi) : "")).join("\n");
    case "predire": return (b.question ? htmlVersMd(b.question) + "\n\n" : "") + bloc(b.code) + "\n\nRéponse :\n\n" + bloc(String(b.reponse), "text") +
      (b.explication ? "\n\n" + htmlVersMd(b.explication) : "");
    case "depliable": return "**" + (b.titre ? htmlVersMd(b.titre) : "Pour aller plus loin") + "**\n\n" + (b.blocs || []).map(blocVersMd).join("\n\n");
    default: return "";
  }
}

export function correctionVersMd(epreuve, meta) {
  const out = ["# Correction — " + (meta.titre || epreuve.id) + " (" + (meta.annee || "") + ")", "",
    "> Correction rédigée pour Java Rookie. Chaque réponse a été vérifiée en compilant et en exécutant le code (Java 21).",
    "> Fichier généré par `tools/khint.mjs` à partir de `khint/" + epreuve.id + ".js` : ne pas le modifier à la main.", ""];
  for (const ex of epreuve.exercices) {
    out.push("## " + ex.titre + (ex.points ? " (" + ex.points + ")" : ""), "");
    if (ex.methode) out.push("*Méthode :* " + htmlVersMd(ex.methode), "");
    for (const q of ex.questions) {
      out.push("### Question " + q.numero, "");
      if (q.enonce) out.push((q.enonce || []).map(blocVersMd).filter(Boolean).join("\n\n"), "");
      out.push("**Réponse :** " + htmlVersMd(q.reponse), "");
      if (q.ambigu) out.push(citation("Énoncé ambigu :", htmlVersMd(q.ambigu)), "");
      out.push((q.correction || []).map(blocVersMd).filter(Boolean).join("\n\n"), "");
    }
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}

/* ------------------------------------------------------------------ 3. Programme */
export function chargerEpreuve(fichier) {
  const ctx = vm.createContext({ JR: {} });
  ctx.JR.epreuve = (d) => { ctx.d = d; };
  vm.runInContext(fs.readFileSync(fichier, "utf8"), ctx, { filename: fichier });
  return ctx.d;
}

function principal() {
  if (!fs.existsSync(SOURCES)) { console.log("Aucun dossier khint/sources : rien à générer."); return; }
  const sujets = fs.readdirSync(SOURCES).filter((f) => f.endsWith("-sujet.md")).sort();
  const index = [];
  for (const f of sujets) {
    const id = f.replace(/-sujet\.md$/, "");
    const source = fs.readFileSync(path.join(SOURCES, f), "utf8");
    const { meta, blocs } = lireSujet(source);
    if (meta.id !== id) throw new Error(`${f} : le champ id (« ${meta.id} ») ne correspond pas au nom du fichier`);
    const nbMots = controlerConversion(id, source, blocs);
    console.log(`${id} : sujet converti sans perte (${nbMots} mots)`);
    ecrire(path.join(DOSSIER, id + ".sujet.js"),
      "/* Généré par tools/khint.mjs à partir de khint/sources/" + f + " — ne pas modifier à la main. */\n" +
      "JR.sujet(" + JSON.stringify({ id, meta, blocs }, null, 2) + ");\n");
    const fichierCorrection = path.join(DOSSIER, id + ".js");
    let exercices = blocs.filter((b) => b.type === "titre").map((b) => ({ titre: htmlVersMd(b.html) }));
    let corrige = false;
    if (fs.existsSync(fichierCorrection)) {
      const ep = chargerEpreuve(fichierCorrection);
      if (!ep || ep.id !== id) throw new Error(`khint/${id}.js : JR.epreuve absent ou id incorrect`);
      ecrire(path.join(SOURCES, id + "-correction.md"), correctionVersMd(ep, meta));
      exercices = ep.exercices.map((e) => ({ id: e.id, titre: e.titre, points: e.points || "", questions: e.questions.length,
        lecons: [...new Set(e.questions.flatMap((q) => q.lecons || []))] }));
      corrige = true;
    }
    /* type : « officiel » (sujet du professeur, par défaut) ou « blanc » (épreuve d'entraînement créée par Java Rookie) */
    index.push({ id, titre: meta.titre, annee: meta.annee, duree: meta.duree, auteur: meta.auteur, type: meta.type || "officiel", corrige, exercices });
  }
  /* les sujets officiels d'abord (du plus récent au plus ancien), puis les épreuves blanches */
  index.sort((a, b) => (a.type === b.type ? String(b.annee).localeCompare(String(a.annee)) : a.type === "officiel" ? -1 : 1));
  ecrire(path.join(DOSSIER, "index.js"),
    "/* Généré par tools/khint.mjs — ne pas modifier à la main. */\nJR.khint(" + JSON.stringify({ epreuves: index }, null, 2) + ");\n");
  if (SEULEMENT_VERIFIER && perimes.length) {
    console.error("Fichiers générés périmés (lancer `node tools/khint.mjs`) :\n  " + perimes.join("\n  "));
    process.exit(1);
  }
  console.log(`${index.length} épreuve(s) · ${SEULEMENT_VERIFIER ? "fichiers générés à jour" : "génération terminée"}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) principal();
