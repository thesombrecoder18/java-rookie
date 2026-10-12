/* =========================================================================
   Java Rookie — Khint : anciennes épreuves corrigées.
   Pages : khint.html (liste), epreuve.html?e=<id> (onglets Sujet / Correction),
           imprimer.html?e=<id>&doc=sujet|correction (feuille A4 → « Enregistrer en PDF »).
   Données : khint/index.js, khint/<id>.sujet.js (généré depuis le .md), khint/<id>.js (corrections).
   Format : docs/format-epreuve.md. Aucun PDF n'est stocké : il est reconstruit par l'impression.
   ========================================================================= */
(function () {
  "use strict";

  var JR = window.JR, u = JR.u, el = u.el, esc = u.esc;
  var sujets = {}, corrections = {};
  JR.khint = function (d) { JR.epreuves = d.epreuves; };
  JR.sujet = function (d) { sujets[d.id] = d; };
  JR.epreuve = function (d) { corrections[d.id] = d; };

  var CLE = "jr.khint.v1";
  var Compris = {
    tout: function () { return u.lire(CLE, {}); },
    a: function (id) { return !!this.tout()[id]; },
    basculer: function (id) { var t = this.tout(); if (t[id]) delete t[id]; else t[id] = Date.now(); u.ecrire(CLE, t); return !!t[id]; }
  };

  function lienEpreuve(id, onglet) { return "epreuve.html?e=" + encodeURIComponent(id) + (onglet ? "#" + onglet : ""); }
  function lienPdf(id, doc) { return "imprimer.html?e=" + encodeURIComponent(id) + "&doc=" + doc; }
  function trouver(id) { return (JR.epreuves || []).filter(function (e) { return e.id === id; })[0] || null; }
  function charger(src, suite) {
    var s = document.createElement("script");
    s.src = src; s.onload = suite; s.onerror = suite;
    document.body.appendChild(s);
  }

  /* ---------- Liste des épreuves ---------- */
  function rendreListe() {
    var cible = document.getElementById("khint-liste");
    if (!cible || !JR.epreuves) return;
    cible.innerHTML = "";
    JR.epreuves.forEach(function (e) {
      var nb = 0, faits = 0;
      e.exercices.forEach(function (x) { nb += x.questions || 0; });
      Object.keys(Compris.tout()).forEach(function (k) { if (k.indexOf(e.id + ":") === 0) faits++; });
      var carte = el("article", "epreuve-carte");
      carte.innerHTML =
        '<p class="epreuve-annee">' + (e.type === "blanc" ? '<span class="tag blanc">Épreuve blanche · non officielle</span> ' : '<span class="tag">Sujet officiel</span> ') +
        esc(e.annee) + " · " + esc(e.duree) + "</p>" +
        "<h2>" + esc(e.titre) + "</h2>" +
        '<ul class="epreuve-exos">' + e.exercices.map(function (x) {
          return "<li>" + esc(x.titre) + (x.points ? ' <span class="points">' + esc(x.points) + "</span>" : "") + "</li>";
        }).join("") + "</ul>" +
        (nb ? '<p class="epreuve-avance">' + faits + " / " + nb + " questions comprises</p>" : "") +
        '<div class="epreuve-actions">' +
        '<a class="bouton" href="' + lienEpreuve(e.id) + '">Voir le sujet</a>' +
        (e.corrige ? '<a class="bouton" href="' + lienEpreuve(e.id, "correction") + '">Correction expliquée</a>' : "") +
        "</div>" +
        '<p class="epreuve-pdf">Télécharger en PDF : <a href="' + lienPdf(e.id, "sujet") + '">le sujet</a>' +
        (e.corrige ? ' · <a href="' + lienPdf(e.id, "correction") + '">la correction</a>' : "") + "</p>";
      cible.appendChild(carte);
    });
  }

  /* ---------- La feuille du sujet (fidèle au document) ---------- */
  function rendreSujet(s) {
    var feuille = el("div", "feuille");
    s.blocs.forEach(function (b) {
      if (b.type === "entete") feuille.appendChild(el("header", "feuille-entete", b.lignes.map(function (l) { return "<p>" + l + "</p>"; }).join("")));
      else if (b.type === "titre") feuille.appendChild(el("h2", "feuille-exo", b.html));
      else if (b.type === "sous-titre") feuille.appendChild(el("h3", null, b.html));
      else if (b.type === "p") feuille.appendChild(el("p", null, b.html));
      else if (b.type === "question") feuille.appendChild(el("p", "feuille-question", '<span class="num">' + esc(b.numero) + ".</span> " + b.html));
      else if (b.type === "code") feuille.appendChild(el("pre", "feuille-code", esc(b.code)));
      else if (b.type === "liste") feuille.appendChild(el("ul", null, b.items.map(function (i) { return "<li>" + i + "</li>"; }).join("")));
      else if (b.type === "cases") feuille.appendChild(el("ul", "feuille-cases", b.items.map(function (i) {
        return '<li><span class="case" aria-hidden="true"></span><div class="case-texte">' + (i.html || "") +
          (i.code != null ? '<pre class="feuille-code">' + esc(i.code) + "</pre>" : "") + "</div></li>";
      }).join("")));
      else if (b.type === "page") feuille.appendChild(el("div", "feuille-page", s.meta.pied ? "<span>" + esc(s.meta.pied) + "</span>" : ""));
    });
    if (s.meta.pied) feuille.appendChild(el("div", "feuille-page fin", "<span>" + esc(s.meta.pied) + "</span>"));
    return feuille;
  }

  /* ---------- La correction ---------- */
  /* Pour l'impression : les blocs interactifs deviennent du contenu statique équivalent. */
  function statique(b) {
    if (b.type === "trace") return [{ type: "code", code: b.lignes.join("\n"), copier: false },
      { type: "texte", html: b.etapes.map(function (e, k) { return (k + 1) + ". " + esc(e.note || ""); }).join("<br>") }];
    if (b.type === "predire") return [{ type: "code", code: b.code, sortie: String(b.reponse), copier: false }]
      .concat(b.explication ? [{ type: "texte", html: b.explication }] : []);
    if (b.type === "quiz" || b.type === "trous" || b.type === "ordre" || b.type === "exo") return [];
    if (b.type === "code" || b.type === "versions") { var c = {}; for (var k in b) c[k] = b[k]; c.copier = false; c.run = b.run; return [c]; }
    return [b];
  }
  function blocs(cible, liste, pourImpression) {
    (liste || []).forEach(function (b) {
      (pourImpression ? statique(b) : [b]).forEach(function (x) { cible.appendChild(JR.rendreBloc(x)); });
    });
  }
  function liensLecons(ids) {
    var liens = (ids || []).map(function (id) {
      var pos = JR.trouverLecon(id);
      return pos ? '<a href="' + JR.lienLecon(id) + '">' + esc(pos.info.titre) + "</a>" : "";
    }).filter(Boolean);
    return liens.length ? el("p", "revoir", "<strong>Revoir la leçon :</strong> " + liens.join(" · ")) : null;
  }

  function rendreQuestion(epreuveId, ex, q, pourImpression) {
    var cle = epreuveId + ":" + ex.id + "-" + q.id;
    var carte = el("article", "question");
    carte.id = ex.id + "-" + q.id;
    carte.appendChild(el("h3", null, "Question " + esc(q.numero)));
    var enonce = el("div", "question-enonce");
    blocs(enonce, q.enonce, pourImpression);
    carte.appendChild(enonce);

    var solution = el("div", "question-solution");
    solution.appendChild(el("p", "reponse", '<span class="k">Réponse</span> ' + q.reponse));
    if (q.ambigu) solution.appendChild(el("div", "encadre ambigu", '<span class="k">Énoncé ambigu</span><p>' + q.ambigu + "</p>"));
    blocs(solution, q.correction, pourImpression);
    var revoir = liensLecons(q.lecons);
    if (revoir) solution.appendChild(revoir);

    if (pourImpression) { carte.appendChild(solution); return carte; }

    if (q.essai) {
      var essai = el("div", "question-essai");
      essai.appendChild(el("p", "essai-titre", "Essaie d'abord"));
      essai.appendChild(JR.rendreBloc(q.essai));
      carte.appendChild(essai);
    }
    var d = el("details", "voir-correction");
    d.appendChild(el("summary", null, "Voir la réponse et l'explication"));
    var compris = u.bouton("bouton petit", "", function () { maj(Compris.basculer(cle)); });
    function maj(ok) {
      compris.textContent = ok ? "Compris ✓" : "J'ai compris";
      compris.classList.toggle("fantome", !ok);
      carte.classList.toggle("comprise", ok);
      document.dispatchEvent(new CustomEvent("jr-khint-avance"));
    }
    solution.appendChild(compris);
    d.appendChild(solution);
    carte.appendChild(d);
    maj(Compris.a(cle));
    return carte;
  }

  function rendreCorrection(c, pourImpression) {
    var zone = el("div", "correction");
    c.exercices.forEach(function (ex) {
      var sec = el("section", "exercice");
      sec.id = ex.id;
      sec.appendChild(el("h2", null, esc(ex.titre) + (ex.points ? ' <span class="points">' + esc(ex.points) + "</span>" : "")));
      if (ex.methode) sec.appendChild(el("p", "methode", "<strong>Méthode.</strong> " + ex.methode));
      ex.questions.forEach(function (q) { sec.appendChild(rendreQuestion(c.id, ex, q, pourImpression)); });
      zone.appendChild(sec);
    });
    return zone;
  }

  /* ---------- Page d'une épreuve : onglets Sujet / Correction ---------- */
  function rendreEpreuve() {
    var page = document.getElementById("epreuve");
    if (!page) return;
    var id = u.param("e"), info = trouver(id);
    if (!info) { page.innerHTML = '<h1>Épreuve introuvable</h1><p><a href="khint.html">Retour à Khint</a></p>'; return; }
    document.title = info.titre + " " + info.annee + " — Khint · Java Rookie";
    charger("khint/" + id + ".sujet.js", function () {
      charger("khint/" + id + ".js", function () { dessinerEpreuve(page, info); });
    });
  }
  function dessinerEpreuve(page, info) {
    var s = sujets[info.id], c = corrections[info.id];
    page.innerHTML = '<p class="fil"><a href="khint.html">Khint</a> › ' + esc(info.annee) + "</p>" +
      "<h1>" + esc(info.titre) + '</h1><p class="epreuve-annee">' + esc(info.annee) + " · " + esc(info.duree) +
      (info.type === "blanc" ? " · Épreuve blanche créée par Java Rookie (non officielle)" : " · Sujet de " + esc(info.auteur || "") + ", ESP-UCAD") + "</p>";
    var onglets = [["sujet", "Sujet"], ["correction", "Correction expliquée"]];
    var barre = el("div", "onglets");
    barre.setAttribute("role", "tablist");
    barre.setAttribute("aria-label", "Sujet ou correction");
    var panneaux = {}, boutons = {};
    onglets.forEach(function (o) {
      var b = u.bouton("onglet", o[1], function () { montrer(o[0], true); });
      b.setAttribute("role", "tab"); b.id = "onglet-" + o[0]; b.setAttribute("aria-controls", "panneau-" + o[0]);
      var p = el("div", "panneau");
      p.setAttribute("role", "tabpanel"); p.id = "panneau-" + o[0]; p.setAttribute("aria-labelledby", b.id); p.tabIndex = 0;
      boutons[o[0]] = b; panneaux[o[0]] = p; barre.appendChild(b);
    });
    barre.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var autre = boutons.sujet.getAttribute("aria-selected") === "true" ? "correction" : "sujet";
      montrer(autre, true); boutons[autre].focus();
    });
    function montrer(nom, historique) {
      onglets.forEach(function (o) {
        var actif = o[0] === nom;
        boutons[o[0]].setAttribute("aria-selected", actif ? "true" : "false");
        boutons[o[0]].tabIndex = actif ? 0 : -1;
        panneaux[o[0]].hidden = !actif;
      });
      if (historique && history.replaceState) history.replaceState(null, "", "#" + nom);
    }
    function telecharger(doc, libelle) {
      return '<p class="telecharger"><a class="bouton fantome" href="' + lienPdf(info.id, doc) + '">' + libelle + "</a></p>";
    }
    page.appendChild(barre);
    panneaux.sujet.innerHTML = telecharger("sujet", "Télécharger le sujet (PDF)");
    if (s) panneaux.sujet.appendChild(rendreSujet(s));
    else panneaux.sujet.appendChild(el("p", "mut", "Le sujet n'est pas encore disponible."));
    if (c) {
      panneaux.correction.innerHTML = '<p class="mut">Chaque réponse a été vérifiée en compilant et en exécutant le code. Cherche d\'abord, puis ouvre l\'explication.</p>' +
        telecharger("correction", "Télécharger la correction (PDF)");
      panneaux.correction.appendChild(rendreCorrection(c, false));
    } else panneaux.correction.appendChild(el("p", "mut", "La correction n'est pas encore disponible."));
    page.appendChild(panneaux.sujet);
    page.appendChild(panneaux.correction);
    var cible = location.hash.replace("#", "");
    montrer(cible === "correction" || /^ex\d/.test(cible) ? "correction" : "sujet", false);
    if (/^ex\d/.test(cible)) { var ancre = document.getElementById(cible); if (ancre) ancre.scrollIntoView(); }
  }

  /* ---------- Page d'impression : le PDF est reconstruit ici ---------- */
  function rendreImpression() {
    var page = document.getElementById("impression");
    if (!page) return;
    var id = u.param("e"), doc = u.param("doc") === "correction" ? "correction" : "sujet", info = trouver(id);
    if (!info) { page.innerHTML = "<p>Épreuve introuvable.</p>"; return; }
    document.title = (doc === "sujet" ? "Sujet" : "Correction") + " - " + info.titre + " " + info.annee;
    charger("khint/" + id + ".sujet.js", function () {
      charger("khint/" + id + ".js", function () {
        page.innerHTML = "";
        if (doc === "sujet" && sujets[id]) page.appendChild(rendreSujet(sujets[id]));
        else if (doc === "correction" && corrections[id]) {
          page.appendChild(el("header", "feuille-entete", "<p>Correction expliquée</p><p>" + esc(info.titre) + " · " + esc(info.annee) +
            "</p><p>Java Rookie · réponses vérifiées par compilation (Java 21)</p>"));
          page.appendChild(rendreCorrection(corrections[id], true));
        } else { page.innerHTML = "<p>Document indisponible.</p>"; return; }
        page.querySelectorAll("details").forEach(function (d) { d.open = true; });
        document.body.setAttribute("data-pret", "1");
        var lancer = document.getElementById("lancer-impression");
        if (lancer) lancer.addEventListener("click", function () { window.print(); });
        /* Sur ordinateur, la fenêtre d'impression s'ouvre seule ; sur téléphone, on laisse l'étudiant lire l'aide et appuyer. */
        var grandEcran = window.matchMedia && window.matchMedia("(min-width: 960px)").matches;
        if (u.param("auto") !== "0" && grandEcran) setTimeout(function () { window.print(); }, 500);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    rendreListe();
    rendreEpreuve();
    rendreImpression();
  });
})();
