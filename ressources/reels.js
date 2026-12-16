/* ============================================================
   AgenIA — Affichage de ressources/reels.html
   Construit la fiche demandée (?r=mot-clé) et la liste. Les titres
   et limites sont publics ; seuls les fichiers attendent le
   formulaire, que ressources/gate.js déverrouille.
   ============================================================ */
(function () {
  "use strict";

  var fiches = window.AgeniaFiches || [];
  var alias = window.AgeniaAlias || {};
  var demande = (new URLSearchParams(location.search).get("r") || "").toLowerCase();
  demande = alias.hasOwnProperty(demande) ? alias[demande] : demande;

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
  var portail = document.getElementById("portail");
  var contenu = document.getElementById("contenu");

  if (fiche) {
    document.title = fiche.titre + " — AgenIA";
    document.getElementById("titre").textContent = fiche.titre;
    document.getElementById("resume").textContent = fiche.resume;
    document.getElementById("limite").textContent = "La limite à connaître : " + fiche.limite;
    document.getElementById("liens").appendChild(listeLiens(fiche.liens));
    document.getElementById("audit").href =
      "https://n8n.srv843744.hstgr.cloud/webhook/audit-agenia?src=" + fiche.code + "-ressources";
    if (fiche.prompt) {
      document.getElementById("prompt").textContent = fiche.prompt;
      document.getElementById("blocPrompt").hidden = false;
    }
    document.querySelector('input[name="ressource"]').value = "Reel " + fiche.code.toUpperCase();
  }
  document.getElementById("fiche").hidden = !fiche;

  // Sans fichier à remettre, pas de formulaire : on ne demande rien contre rien.
  var zone = document.getElementById("telechargements");
  if (fiche && fiche.fichiers) {
    document.getElementById("fichiers").appendChild(listeLiens(fiche.fichiers, true));
  } else {
    zone.hidden = true;
  }

  var grille = document.getElementById("grille");
  fiches.forEach(function (f) {
    if (f === fiche) return;
    var carte = el("article", "res-card");
    var titre = el("h3", "res-card__title");
    var a = el("a", null, f.titre);
    a.href = "reels.html?r=" + f.code;
    titre.appendChild(a);
    carte.appendChild(titre);
    carte.appendChild(el("p", "res-card__excerpt", f.resume));
    carte.appendChild(el("p", "res-card__meta", f.fichiers ? "Fichiers à télécharger" : "Liens officiels"));
    grille.appendChild(carte);
  });
})();
