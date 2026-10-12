#!/usr/bin/env node
/* Contrôle de fidélité des sujets Khint : compare, MOT PAR MOT, chaque khint/sources/<id>-sujet.md
   au texte du PDF d'origine (extrait par pdftotext).
   Outil LOCAL : les PDF d'origine ne sont pas dans le dépôt (dossier « DS JAVA/ », ignoré par git).
   Usage : node tools/khint-fidelite.mjs            (prérequis : poppler-utils pour pdftotext) */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const RACINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ORIGINAUX = path.join(RACINE, "DS JAVA");
/* id de l'épreuve → PDF d'origine du sujet officiel */
const PDF = {
  "ds-2021-2022": "DS POO-DUT-DST-TR-2022.pdf",
  "ds-2022-2023": "DS POO-DST-DUT-2022-2023.pdf"
};

if (!fs.existsSync(ORIGINAUX)) {
  console.log("Dossier « DS JAVA/ » absent : contrôle de fidélité impossible ici (outil local). Rien n'a été vérifié.");
  process.exit(0);
}

/* Les deux textes sont ramenés à une suite de « mots » comparables :
   espaces insécables et typographiques unifiés, ponctuation collée séparée, glyphes de cases à cocher retirés. */
function mots(texte) {
  return texte
    .replace(/[   ]/g, " ")
    .replace(/[-■-◿☐-☒]/g, " ")      // cases à cocher, puces
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"')
    .replace(/([;,:(){}\[\]=+<>*\/!?"«»])/g, " $1 ")
    .split(/\s+/).filter(Boolean);
}
function motsDuPdf(fichier) {
  const brut = execFileSync("pdftotext", ["-layout", fichier, "-"], { encoding: "utf8" });
  const lignes = brut.split(/\n|\f/).filter((l) => !/^\s*M\.\s*DIAW\s+POO.*\d\s*$/i.test(l));   // pieds de page
  return mots(lignes.join("\n"));
}
function motsDuMd(fichier) {
  let md = fs.readFileSync(fichier, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "");
  md = md.replace(/^:::.*$/gm, "").replace(/^```.*$/gm, "").replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^\s*- \[[ xX]?\]\s+/gm, "").replace(/^#{1,6}\s+/gm, "").replace(/^\s*-\s+/gm, "")
    .replace(/\*\*/g, "").replace(/`/g, "");
  return mots(md);
}

/* Différence par plus longue sous-suite commune (les textes font quelques centaines de mots). */
function difference(a, b) {
  const n = a.length, m = b.length;
  const t = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const ecarts = [];
  let i = 0, j = 0;
  const contexte = () => a.slice(Math.max(0, i - 4), i).join(" ");
  while (i < n && j < m) {
    if (a[i] === b[j]) { i++; j++; }
    else if (t[i + 1][j] >= t[i][j + 1]) { ecarts.push(`  MANQUE dans le .md : « ${a[i]} »   (après : … ${contexte()})`); i++; }
    else { ecarts.push(`  EN TROP dans le .md : « ${b[j]} »   (après : … ${contexte()})`); j++; }
  }
  for (; i < n; i++) ecarts.push(`  MANQUE dans le .md : « ${a[i]} »   (fin du document)`);
  for (; j < m; j++) ecarts.push(`  EN TROP dans le .md : « ${b[j]} »   (fin du document)`);
  return ecarts;
}

let total = 0;
for (const [id, pdf] of Object.entries(PDF)) {
  const source = path.join(RACINE, "khint/sources", id + "-sujet.md");
  const original = path.join(ORIGINAUX, pdf);
  if (!fs.existsSync(source)) { console.log(`${id} : sujet .md absent`); total++; continue; }
  if (!fs.existsSync(original)) { console.log(`${id} : PDF d'origine absent (${pdf})`); total++; continue; }
  const a = motsDuPdf(original), b = motsDuMd(source);
  const ecarts = difference(a, b);
  console.log(`${id} : ${a.length} mots dans le PDF, ${b.length} dans le .md → ${ecarts.length} écart(s)`);
  ecarts.forEach((e) => console.log(e));
  total += ecarts.length;
}
console.log(total ? `\n✘ ${total} écart(s) à examiner` : "\n✔ Les sujets sont fidèles mot pour mot aux documents d'origine");
process.exit(total ? 1 : 0);
