/* ============================================================
   AgenIA — Bibliothèque des ressources (ressources/reels.html)
   Le lien du message privé (?r=mot-clé) n'ouvre que la ressource de
   sa vidéo, sans menu ni liste des autres : on l'obtient en
   s'abonnant et en commentant (décision du 31/12/2026). Sans
   mot-clé connu, la page dit comment la recevoir. Seuls les fichiers
   attendent le formulaire (ressources/gate.js).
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
  parId("fiche").hidden = !fiche;
  parId("vueAccueil").hidden = !!fiche;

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

})();
