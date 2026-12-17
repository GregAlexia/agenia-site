/* ============================================================
   AgenIA — Bibliothèque des ressources (ressources/reels.html)
   Trois vues sur la même adresse, pour que les liens déjà envoyés
   en message privé restent bons : la liste, un article (?r=mot-clé)
   et les formations (?v=formations). Les textes sont publics ; seuls
   les fichiers attendent le formulaire (ressources/gate.js).
   ============================================================ */
(function () {
  "use strict";

  var fiches = window.AgeniaFiches || [];
  var alias = window.AgeniaAlias || {};
  var textes = window.AgeniaTextes || {};
  var parametres = new URLSearchParams(location.search);
  var demande = (parametres.get("r") || "").toLowerCase();
  demande = alias.hasOwnProperty(demande) ? alias[demande] : demande;

  var parId = function (id) { return document.getElementById(id); };
  var el = function (nom, classe, texte) {
    var n = document.createElement(nom);
    if (classe) n.className = classe;
    if (texte) n.textContent = texte;
    return n;
  };
  var listeLiens = function (liens, telecharger) {
    var ul = el("ul");
    liens.forEach(function (l) {
      var a = el("a", null, l[0]);
      a.href = l[1];
      if (telecharger) a.setAttribute("download", "");
      else { a.target = "_blank"; a.rel = "noopener"; }
      var li = el("li");
      li.appendChild(a);
      ul.appendChild(li);
    });
    return ul;
  };

  var fiche = fiches.filter(function (f) { return f.code === demande; })[0];
  var vue = fiche ? "fiche" : parametres.get("v") === "formations" ? "formations" : "liste";
  parId("fiche").hidden = vue !== "fiche";
  parId("vueFormations").hidden = vue !== "formations";
  parId("vueListe").hidden = vue !== "liste";

  /* ---- Rubriques ---- */
  var rubriques = [
    { nom: "Ressources gratuites", court: "Gratuit", href: "reels.html", actif: vue !== "formations" },
    { nom: "Formations", href: "reels.html?v=formations", actif: vue === "formations" },
    { nom: "Communauté" },
    { nom: "Ressources" },
    { nom: "Classement" },
    { nom: "Gagner €" }
  ];
  var dialogue = parId("bientot");
  var annoncer = function (nom) {
    parId("bientotTitre").textContent = nom;
    if (dialogue.showModal) dialogue.showModal();
  };
  rubriques.forEach(function (r) {
    var n = el(r.href ? "a" : "button", "bib-rubrique" + (r.actif ? " est-active" : "") + (r.href ? "" : " est-fermee"));
    n.appendChild(el("span", "bib-long", r.nom));
    n.appendChild(el("span", "bib-court", r.court || r.nom));
    if (r.href) n.href = r.href;
    else {
      n.type = "button";
      n.appendChild(el("span", "bib-verrou", "🔒"));
      n.addEventListener("click", function () { annoncer(r.nom); });
    }
    parId("rubriques").appendChild(n);
  });

  /* ---- Mode clair / sombre : le choix reste dans le navigateur. ---- */
  var appliquer = function (mode) { document.documentElement.setAttribute("data-mode", mode); };
  var mode = "clair";
  try { mode = localStorage.getItem("agenia_mode") || mode; } catch (e) { /* stockage refusé : mode clair */ }
  appliquer(mode);
  parId("theme").addEventListener("click", function () {
    mode = mode === "clair" ? "sombre" : "clair";
    appliquer(mode);
    try { localStorage.setItem("agenia_mode", mode); } catch (e) { /* le choix vaut pour cette page */ }
  });

  /* ---- Liste ---- */
  var creerCarte = function (f, rang) {
    var t = textes[f.code] || {};
    var carte = el("a", "bib-carte");
    carte.href = "reels.html?r=" + f.code;
    carte.appendChild(el("span", "bib-icone" + (t.reel ? " est-video" : ""), rang || (t.reel ? "▶" : "≡")));
    var bloc = el("span", "bib-carte__texte");
    bloc.appendChild(el("strong", null, f.titre));
    bloc.appendChild(el("span", "bib-extrait", f.resume));
    bloc.appendChild(el("span", "bib-genre", (t.reel ? "Vidéo et article" : "Article") + (f.fichiers ? " · fichiers à télécharger" : "")));
    carte.appendChild(bloc);
    return carte;
  };
  fiches.forEach(function (f) { parId("grille").appendChild(creerCarte(f)); });

  /* ---- Formations : un parcours est une suite ordonnée de ressources. ---- */
  var parcours = window.AgeniaParcours || [];
  var parCode = function (code) { return fiches.filter(function (f) { return f.code === code; })[0]; };
  var choisi = parcours.filter(function (p) { return p.id === parametres.get("p"); })[0];
  var creerParcours = function (p) {
    var bloc = el("a", "bib-formation bib-parcours " + p.id);
    bloc.href = "reels.html?v=formations&p=" + p.id;
    bloc.appendChild(el("p", "bib-etiquette", p.lecons.length + " leçons · gratuit"));
    bloc.appendChild(el("h2", null, p.titre));
    bloc.appendChild(el("p", null, p.resume));
    bloc.appendChild(el("p", "bib-commencer", "▶ Commencer"));
    return bloc;
  };
  parcours.forEach(function (p) { parId("parcours").appendChild(creerParcours(p)); });
  if (choisi) {
    parId("catalogue").hidden = true;
    parId("detail").hidden = false;
    parId("pTitre").textContent = choisi.titre;
    parId("pResume").textContent = choisi.resume;
    choisi.lecons.filter(parCode).forEach(function (code, i) {
      parId("lecons").appendChild(creerCarte(parCode(code), String(i + 1)));
    });
  }

  /* ---- Article ---- */
  var zone = parId("telechargements");
  if (!fiche) return;
  var t = textes[fiche.code] || {};
  document.title = fiche.titre + " — AgenIA";
  parId("titre").textContent = fiche.titre;
  parId("resume").textContent = fiche.resume;
  parId("limite").textContent = "La limite à connaître : " + fiche.limite;
  if (t.reel) {
    parId("video").href = "https://www.instagram.com/" + t.reel + "/";
    parId("video").hidden = false;
  }
  var texte = parId("texte");
  if (t.points) {
    texte.appendChild(el("h2", null, t.titrePoints || "Ce qu'il y a dedans"));
    var ol = el("ol");
    t.points.forEach(function (p) { ol.appendChild(el("li", null, p)); });
    texte.appendChild(ol);
  }
  if (t.commencer) {
    texte.appendChild(el("h2", null, "Par où commencer"));
    texte.appendChild(el("p", null, t.commencer));
  }
  if (fiche.prompt) {
    parId("prompt").textContent = fiche.prompt;
    parId("blocPrompt").hidden = false;
  }
  parId("liens").appendChild(listeLiens(fiche.liens));
  parId("audit").href = "https://n8n.srv843744.hstgr.cloud/webhook/audit-agenia?src=" + fiche.code + "-ressources";
  document.querySelector('input[name="ressource"]').value = "Reel " + fiche.code.toUpperCase();
  // Sans fichier à remettre, pas de formulaire : on ne demande rien contre rien.
  if (fiche.fichiers) {
    parId("fichiers").appendChild(listeLiens(fiche.fichiers, true));
    // Les noms se lisent avant le formulaire : on sait ce qu'on demande.
    fiche.fichiers.forEach(function (f) { parId("apercu").appendChild(el("li", null, f[0])); });
  } else zone.hidden = true;

  /* ---- La suite : le lien du message privé mène ici, tout doit s'y trouver. ---- */
  fiches.filter(function (f) { return f !== fiche; }).forEach(function (f) { parId("autres").appendChild(creerCarte(f)); });
  parcours.forEach(function (p) { parId("autresParcours").appendChild(creerParcours(p)); });
  // Les rubriques réservées n'ont encore ni contenu ni prix : elles s'annoncent, sans plus.
  rubriques.filter(function (r) { return !r.href; }).forEach(function (r) {
    var b = el("button", "bib-carte bib-reservee");
    b.type = "button";
    b.appendChild(el("span", "bib-icone", "🔒"));
    var bloc = el("span", "bib-carte__texte");
    bloc.appendChild(el("strong", null, r.nom));
    bloc.appendChild(el("span", "bib-genre", "Accès réservé · ouvre bientôt"));
    b.appendChild(bloc);
    b.addEventListener("click", function () { annoncer(r.nom); });
    parId("reservees").appendChild(b);
  });
})();
