/* ============================================================
   AgenIA — Texte des articles de ressources/reels.html, par
   mot-clé. Séparé de reels-fiches.js, que le flux Instagram lit
   pour savoir quels mots-clés ont une page.
   `reel` : chemin de la publication Instagram.
   ============================================================ */
window.AgeniaTextes = {
  "audit": { titrePoints: "Ce qui est offert, et la suite", points: ["30 minutes d'audit de tes process, gratuites.", "Une automatisation simple, choisie ensemble pendant l'audit, mise en place gratuitement.", "Ensuite, si tu veux : l'automatisation de tes process, connectée à ton CRM, ton ERP et tes outils.", "Des assistants IA branchés sur tes documents.", "Des applis sur mesure : extraction de documents, tableaux de bord.", "Du conseil et de la formation pour ton équipe."],
    commencer: "Note la tâche qui te prend le plus de temps chaque semaine : on part de celle-là pendant l'audit." },
  "dots": { titrePoints: "Ce qu'il faut savoir", points: ["Les Dots sont cités pour les offres ChatGPT Plus, Pro et Business, y compris dans l'Espace économique européen.", "Pour créer le tien : sur ordinateur, ouvre chatgpt.com/dots, connecte tes applications, puis donne-lui sa consigne.", "Il peut se connecter à ta messagerie et à ton agenda Google, Microsoft ou iCloud.", "Quand il cherche de lui-même en arrière-plan, ses outils sont en lecture seule : il n'envoie pas de message.", "Son profil, dans ChatGPT, montre ce qu'il fait et ce qu'il surveille."],
    commencer: "Connecte une seule application, ton agenda par exemple, et confie-lui le brief du matin. Ajoute une deuxième tâche quand la première te convient." },
  "pilote": { reel: "reel/DhIsdJRqYbi", titrePoints: "Les trois agents", points: ["Freefall : agent voix et écran, plus de 32 000 étoiles quatre jours après sa création. Mac à puce Apple (macOS 14 ou plus récent) ; Windows et Linux en aperçu. Licence MIT.", "Freefall fonctionne avec OpenAI, Anthropic, Gemini, OpenRouter ou un modèle installé sur ta machine.", "Opensky : agent de bureau pour Mac, Windows et Linux, à la voix ou au clavier. Peut fonctionner hors ligne après un téléchargement de 1,9 Go. Licence MIT.", "Localdive : tout tourne sur ta machine avec des modèles locaux ; il demande d'installer Ollama d'abord. Mac, Windows et Linux. Licence Apache 2.0.", "Les trois se présentent comme des alternatives libres à Skydive, l'agent d'OpenAI.", "Le nombre d'étoiles mesure l'intérêt du moment, pas la fiabilité."],
    commencer: "Tu veux que rien ne sorte de ton ordinateur : Localdive, ou Opensky en mode local. Tu veux choisir ton modèle en ligne : Freefall, en lisant d'abord sa page « What leaves your computer »." },
  "solutions": { reel: "reel/DhIiFVPKc19", titrePoints: "Les 7 domaines", points: ["Prospection : Prospeo trouve les entreprises qui ressemblent à ton client idéal.", "Ventes B2B : les agents de Sales Hub qualifient les décideurs et rédigent les emails.", "Clients : Léo, l'assistant de ce site, répond à partir des documents de l'entreprise.", "Immobilier : Keo qualifie chaque demande et confirme les visites.", "Restauration : Margeo lit les factures et calcule le coût de chaque plat.", "Paie : Payo produit les fiches de paie et les factures en PDF.", "Construction : Planeo montre le projet en 3D sur ton terrain."],
    commencer: "Choisis la tâche qui te prend le plus de temps chaque semaine. L'audit de 30 min est offert pour la repérer ensemble." },
  "etiquette": { reel: "reel/DhEIj8zCvL1", titrePoints: "Les 4 règles", points: ["Une vidéo réaliste, créée ou modifiée par IA, doit porter l'étiquette.", "Un son réaliste aussi : Instagram cite l'exemple d'une chanson chantée par une voix IA.", "Une vidéo dans un style de dessin animé, ou simplement recadrée, n'a pas besoin d'étiquette.", "L'étiquette s'active au moment de publier, dans l'écran de création du post ou du Reel.", "Notre avis : dans le doute, mets l'étiquette."],
    commencer: "Avant ton prochain Reel fait avec l'IA, demande-toi si quelqu'un pourrait le prendre pour une vraie vidéo. Si oui, active l'étiquette avant de publier." },
  "mistral": { reel: "p/DhDzWpJHYQW", titrePoints: "Les 6 réglages", points: ["Coupe l'entraînement : sur admin.mistral.ai, rubrique Vibe puis Privacy, désactive « Allow your interactions to be used to train our models ». Il est actif par défaut, sauf sur l'offre Enterprise.", "Pour un dossier sensible, utilise « Temporary Chat » : hors historique et hors entraînement.", "Décide de ce que l'outil retient : « Knowledge » se coupe dans les réglages de confidentialité.", "Crée un projet par dossier. L'offre gratuite en permet deux.", "Range tes documents de référence dans une bibliothèque : elle reste privée tant que tu ne la partages pas.", "Branche un seul outil à la fois, et garde la validation avant chaque envoi."],
    commencer: "Coupe l'entraînement d'abord, sur chaque compte de l'équipe. Essaie ensuite le premier prompt avec un document public." },
  "minis": { reel: "p/DhDpDcJnK1g", titrePoints: "Ce qu'il faut savoir", points: ["Les Dots travaillent dans ChatGPT ; les minis dans Gmail, Docs, Sheets, Drive et Chat.", "Les Dots sont cités pour les offres ChatGPT Plus, Pro et Business ; les minis pour Google Workspace Business Standard et Business Plus.", "Les Dots sont ouverts en Europe depuis le 2 décembre 2026. Les minis arrivent par vagues, en aperçu.", "Les deux demandent ton accord avant d'envoyer un mail.", "Notre avis : pars de l'outil que ton équipe ouvre le matin."],
    commencer: "Si ton équipe vit dans ChatGPT, essaie un Dot sur une tâche sans risque. Si elle vit dans Gmail et Drive, surveille l'arrivée des minis." },
  retouche: { reel: "reel/DhDkghwBQ6R", titrePoints: "Les 3 étapes", points: ["Importe ta photo dans Gemini.", "Touche l'objet à changer.", "Décris la retouche en une phrase : le reste ne bouge pas."],
    commencer: "Prends la photo de produit la plus vue de ton site et change un seul détail. Garde toujours l'original." },
  astra: { reel: "p/DhDgeFliV4r", titrePoints: "Les 3 questions à poser", points: ["Liste les décisions prises.", "Qui doit faire quoi ?", "Quelles dates ont été promises ?"],
    commencer: "Teste sur une réunion courte et sans sujet confidentiel, puis compare la réponse avec tes notes." },
  visible: { reel: "p/Dg8dAgBihkC", points: ["Ajouter tes horaires de fêtes à ta fiche d'établissement.", "Compléter la fiche : produits, photos, description.", "Répondre aux avis.", "Suivre les conseils de Google pour ses réponses IA."], titrePoints: "Les 4 gestes",
    commencer: "Ajoute aujourd'hui tes horaires du 24, du 25 et du 31 décembre, puis refais dans un mois le test « où acheter <ton produit> à <ta ville> »." },
  argument: { reel: "p/Dgvhl3dDAOy", titrePoints: "Les 5 phrases", points: ["Le problème de ton client, avec ses mots.", "Ce que ce problème lui coûte.", "Ta solution, simplement.", "La preuve.", "L'étape suivante, facile à accepter."] },
  premier: { reel: "p/DgjxujuigNW", titrePoints: "Les 5 tâches", points: ["Relancer tes devis.", "Saisir tes factures.", "Trier tes mails.", "Répondre aux nouveaux prospects.", "Répondre aux avis Google."],
    commencer: "Note pendant une semaine le temps que te prend chacune, et automatise la plus longue." },
  vitrine: { reel: "p/Dg8gcRuCsdU", titrePoints: "Les 3 consignes", points: ["Modifie uniquement l'objet sélectionné : [le carton derrière le produit]. Remplace-le par : [un mur clair]. Ne change rien d'autre : produit, couleur, étiquette, lumière et cadrage restent identiques.", "Isole [le produit] et rends tout le fond transparent. Garde des contours nets. Ne change ni la couleur ni les proportions du produit. S'il manque un morceau, dis-le-moi au lieu de l'inventer.", "Prépare trois versions de cette image : 16:9 pour mon site, 1:1 pour une publication, 9:16 pour une story. Le produit reste entier, centré, à la même taille. Étends seulement le décor."],
    commencer: "Importe une photo dans Gemini et teste la première consigne. Garde toujours l'original." },
  rappel: { reel: "reel/Dg8hCjoBtuf", commencer: "Ajoute l'adresse de tes clients comme invités à tes prochains rendez-vous, importe le flux, puis crée un rendez-vous d'essai pour demain." },
  tri: { reel: "reel/DhCxAjYBh58", titrePoints: "Les 5 libellés", points: ["Urgent", "Clients", "Factures", "Pub", "À vérifier"],
    commencer: "Crée les 5 libellés dans Gmail, importe le flux et laisse-le une semaine en rodage." },
  avis: { reel: "reel/DgrdR0DNRRm", commencer: "Réponds dès aujourd'hui à la main aux avis restés sans réponse, et fais ta demande d'accès en parallèle." },
  humain: { reel: "reel/Dgs9aI4If58", titrePoints: "Les 3 outils", points: ["Impeccable repère les manies de design des sites faits par IA.", "LanguageTool relit tes textes en français.", "Lighthouse note ta page : performance, accessibilité, référencement. Il est déjà dans Chrome."],
    commencer: "Lance Lighthouse sur ta page d'accueil aujourd'hui, c'est le plus simple." },
  leads: { reel: "reel/DgmTvgZuxNo", commencer: "Crée ta page de réservation, puis fais-toi une demande d'essai." },
  robots: { reel: "reel/DghDOYpB-WU", titrePoints: "Les 5 agents", points: ["Trier tes mails (n8n).", "Préparer les réponses clients en brouillon (Make).", "Faire la fiche d'un prospect avant l'appel (ChatGPT).", "Saisir les factures (Zapier).", "Relancer les devis en brouillon (n8n)."],
    commencer: "Un seul agent, celui de ta tâche la plus longue, testé une semaine sur de fausses données." },
  facture: { reel: "reel/DgdYI01iXOc", commencer: "Un seul fournisseur, une semaine de test, puis tous les autres." },
  relance: { reel: "p/DhDK2-jhyHj", commencer: "Mets tes devis en cours dans un tableau, puis teste le flux sur une seule ligne." },
  phrases: { reel: "reel/Dg8dmvUhyDq", titrePoints: "Les 5 phrases", points: ["Pose-moi 3 questions avant de répondre.", "Explique comme à un enfant de 10 ans.", "Critique ta réponse, puis corrige-la.", "Réponds en tableau.", "Écris comme un humain, sans jargon."],
    commencer: "La première, sur le prochain mail que tu dois écrire." },
  regle: { reel: "reel/DgS-AglqoAs", titrePoints: "Les 4 points", points: ["Il dit qu'il est une IA.", "Dès le premier échange.", "Dans la conversation.", "Il dit la vérité si on lui demande."],
    commencer: "Relis le premier message de ton chatbot aujourd'hui." },
  outil: { reel: "reel/DgSB7BzBzrN", commencer: "Un seul petit outil, décrit en cinq lignes, testé une semaine avec de fausses données." },
  youtube: { reel: "reel/DgRujbqh583", commencer: "Une vidéo qui répond à une vraie question de tes clients, avec un titre qui la dit clairement." },
  local: { reel: "reel/DgMpJwHuOR4", commencer: "Qwen3.5 9B si ta carte graphique a 8 Go, Qwen3.5 4B si ton ordinateur n'a que 8 Go de mémoire au total." },
  video: { reel: "reel/DgIUJYfO8l9", commencer: "FramePack si tu as un PC portable, ComfyUI si tu veux tout tester au même endroit." }
};

/* Parcours de la rubrique Formations : des codes de fiches, dans l'ordre de lecture. */
window.AgeniaParcours = [
  { id: "debuter", titre: "Bien utiliser l'IA", resume: "Poser les bonnes consignes, puis choisir tes outils.", lecons: ["phrases", "argument", "astra", "local", "outil"] },
  { id: "administratif", titre: "Automatiser ton administratif", resume: "Mails, factures, rendez-vous et devis, une tâche après l'autre.", lecons: ["premier", "tri", "facture", "rappel", "relance"] },
  { id: "clients", titre: "Trouver et garder tes clients", resume: "Ne plus perdre de prospect, répondre aux avis, être trouvé.", lecons: ["leads", "relance", "avis", "visible", "youtube"] },
  { id: "image", titre: "Soigner ton image en ligne", resume: "Photos, vidéos, site et chatbot.", lecons: ["vitrine", "retouche", "video", "humain", "regle"] }
];
