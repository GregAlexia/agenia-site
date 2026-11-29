// Formulaire « Essayer sur mon entreprise » des pages Agent WhatsApp.
// La demande part vers l'agent Léo (leo.agenia.pro/demo/demande) : elle est
// enregistrée dans sa console, et l'équipe prépare puis envoie la démo. Rien
// n'est généré automatiquement. Envoi en text/plain pour éviter la requête
// préalable CORS ; l'agent n'accepte que les sites qu'il autorise.
(function () {
  'use strict';
  var f = document.getElementById('demandeDemo');
  if (!f) return;
  var EN = document.documentElement.lang === 'en';
  var T = EN ? {
    envoi: 'Sending…', ok: 'Thank you! We are preparing your assistant and will email you the link, usually within one working day.',
    erreur: 'Sending failed. Please try again or write to contact@agenia.pro.', consent: 'Please tick the box to be contacted about your demo.'
  } : {
    envoi: 'Envoi…', ok: 'Merci ! Nous préparons votre assistant et vous envoyons le lien par e-mail, en général sous un jour ouvré.',
    erreur: "L'envoi a échoué. Réessayez ou écrivez à contact@agenia.pro.", consent: "Cochez la case pour être recontacté au sujet de votre démo."
  };
  var avis = f.querySelector('.demande-demo__avis');
  var bouton = f.querySelector('button[type=submit]');
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!f.reportValidity()) return;
    if (!f.consentement.checked) { avis.textContent = T.consent; return; }
    bouton.disabled = true;
    avis.textContent = T.envoi;
    fetch('https://leo.agenia.pro/demo/demande', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        site: f.site.value, entreprise: f.entreprise.value, email: f.email.value,
        message: f.message.value, consentement: true, site_web_2: f.site_web_2.value
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.detail || T.erreur);
        f.reset();
        avis.textContent = T.ok;
      });
    }).catch(function (e) {
      avis.textContent = (e && e.message && e.message !== 'Failed to fetch') ? e.message : T.erreur;
    }).then(function () { bouton.disabled = false; });
  });
})();
