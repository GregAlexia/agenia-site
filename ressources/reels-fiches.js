/* ============================================================
   AgenIA — Fiches des Reels (page ressources/reels.html)
   Une vidéo = une entrée, la plus récente en tête. `code` est le
   mot-clé en minuscules : c'est lui que porte le lien envoyé en
   message privé (reels.html?r=facture).
   `fichiers` : téléchargements, ouverts après le formulaire.
   `liens` : sources officielles, publiques.
   ============================================================ */
(function () {
  "use strict";

  var n8n = "https://docs.n8n.io/integrations/builtin/";
  var guide = function (code) { return ["Le guide pas à pas (PDF)", "reels/" + code + "-guide.pdf"]; };
  var flux = function (code) { return ["Le flux n8n à importer (JSON)", "reels/" + code + "-flux-n8n.json"]; };

  window.AgeniaFiches = [
    { code: "visible", titre: "Ta boutique citée par l'IA : 4 gestes avant Noël",
      resume: "Horaires de fêtes, fiche d'établissement, avis et conseils de Google pour les réponses IA.",
      limite: "Rien ne garantit d'être cité. Pas d'avis contre un cadeau : c'est contraire aux règles de Google.",
      liens: [["Tes horaires de fêtes", "https://support.google.com/business/answer/6303076?hl=fr"], ["Remplir ta fiche d'établissement", "https://support.google.com/business/answer/10515606?hl=fr"], ["Répondre aux avis", "https://support.google.com/business/answer/3474050?hl=fr"], ["Google : les réponses IA (en anglais)", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"]] },
    { code: "argument", titre: "Ton argumentaire commercial en 5 phrases",
      resume: "Le prompt à copier : remplace ce qui est entre crochets, puis colle-le dans ton assistant IA.",
      limite: "Relis chaque phrase, vérifie chaque chiffre et ne colle aucune donnée personnelle de client.",
      prompt: "Tu es directeur commercial dans une PME française. Écris l'argumentaire de mon entreprise.\n[MON ENTREPRISE] activité, ville, taille\n[CE QUE JE VENDS] produit ou service\n[MON CLIENT IDÉAL] métier, taille, situation\n[SON PROBLÈME] ce qui lui coûte du temps ou de l'argent\n[CE QUI ME DISTINGUE] 2 ou 3 faits concrets\n[MA PREUVE] un chiffre ou un client réel\nÉcris 5 phrases, une par rôle : 1. son problème, avec ses mots ; 2. ce que ce problème lui coûte ; 3. ma solution, simplement ; 4. la preuve ; 5. l'étape suivante, facile à accepter.\nRègles : 25 mots maximum par phrase, vouvoiement, ni jargon ni superlatif. N'invente aucun chiffre : s'il manque une info, écris [À COMPLÉTER]. Puis réponds en 2 phrases à « c'est trop cher ».",
      liens: [["Mistral (offre gratuite)", "https://chat.mistral.ai/chat"]] },
    { code: "premier", titre: "Les 5 tâches à automatiser en premier",
      resume: "Devis, factures, mails, prospects, avis : le point de départ n8n de chacune.",
      limite: "Chaque flux se relit au début, et l'IA demande une clé payante ou un modèle gratuit en local.",
      fichiers: [flux("facture")],
      liens: [["Relancer tes devis (brouillon Gmail)", n8n + "app-nodes/n8n-nodes-base.gmail/draft-operations"], ["Trier tes mails", n8n + "cluster-nodes/root-nodes/n8n-nodes-langchain.text-classifier"], ["Répondre aux nouveaux prospects", n8n + "core-nodes/n8n-nodes-base.formtrigger"], ["Répondre aux avis Google", n8n + "trigger-nodes/n8n-nodes-base.googlebusinessprofiletrigger"], ["Les éditions de n8n", "https://docs.n8n.io/choose-how-to-use-n8n"]] },
    { code: "vitrine", titre: "Tes photos produits retouchées avec Gemini",
      resume: "Trois consignes à coller dans Gemini : retoucher un objet, détourer, décliner en trois formats.",
      limite: "Le décor oui, le produit jamais. Garde l'original et relis les prix et les textes.",
      liens: [["Gemini, les images", "https://gemini.google.com/images"], ["L'article complet", "https://greg766355.substack.com"]] },
    { code: "rappel", titre: "Fini les rendez-vous oubliés",
      resume: "Un flux qui prépare un brouillon de rappel pour les invités de tes rendez-vous du lendemain.",
      limite: "Seuls les invités inscrits dans Google Agenda sont concernés, et rien ne part sans toi.",
      fichiers: [guide("rappel"), flux("rappel")],
      liens: [["n8n : créer un brouillon Gmail", n8n + "app-nodes/n8n-nodes-base.gmail/draft-operations"]] },
    { code: "tri", titre: "Le tri automatique de tes e-mails",
      resume: "Cinq libellés posés tout seuls : Urgent, Clients, Factures, Pub, À vérifier.",
      limite: "L'IA peut se tromper : laisse-la une semaine en rodage. Le flux ne supprime et n'envoie rien.",
      fichiers: [flux("tri")],
      liens: [["n8n : le tri par IA", n8n + "cluster-nodes/root-nodes/n8n-nodes-langchain.text-classifier/"], ["n8n : déclencheur Gmail", n8n + "trigger-nodes/n8n-nodes-base.gmailtrigger/"]] },
    { code: "avis", titre: "Répondre à chaque avis Google",
      resume: "Une réponse proposée selon la note, que tu relis avant de publier.",
      limite: "L'accès à l'API des avis se demande à Google.",
      fichiers: [guide("avis"), flux("avis")],
      liens: [["n8n : déclencheur « nouvel avis »", n8n + "trigger-nodes/n8n-nodes-base.googlebusinessprofiletrigger"], ["Google : accès à l'API", "https://developers.google.com/my-business/content/faq"]] },
    { code: "humain", titre: "Ton site a l'air fait par une IA ?",
      resume: "Trois outils gratuits pour le design, les textes et la note technique de ta page.",
      limite: "Ils signalent, ils ne corrigent pas à ta place.",
      liens: [["Impeccable (design)", "https://github.com/pbakaus/impeccable"], ["LanguageTool (textes)", "https://languagetool.org"], ["Lighthouse (performance)", "https://github.com/GoogleChrome/lighthouse"]] },
    { code: "leads", titre: "Plus aucun prospect oublié",
      resume: "Un formulaire, et une réponse prête en brouillon pour chaque demande.",
      limite: "Le flux ne voit que les demandes de ce formulaire et ne relance pas tout seul.",
      fichiers: [guide("leads"), flux("leads")],
      liens: [["n8n : le formulaire", n8n + "core-nodes/n8n-nodes-base.formtrigger/"], ["Google Agenda : page de réservation", "https://support.google.com/calendar/answer/10733297"]] },
    { code: "robots", titre: "5 agents IA pour ta PME",
      resume: "Mails, réponses clients, fiches prospects, factures, relances : un agent par tâche.",
      limite: "Chaque agent prépare, tu relis. Tes données passent par ces services.",
      fichiers: [guide("robots")],
      liens: [["Prix de n8n", "https://n8n.io/pricing"], ["Prix de Make", "https://www.make.com/pricing"], ["Prix de Zapier", "https://zapier.com/pricing"]] },
    { code: "facture", titre: "La saisie des factures sans ressaisie",
      resume: "Les factures reçues par e-mail sont lues, contrôlées et rangées dans un tableau.",
      limite: "Un scan en photo demande d'abord une reconnaissance de caractères. Relis chaque montant.",
      fichiers: [guide("facture"), flux("facture")],
      liens: [["n8n : lire un PDF", n8n + "core-nodes/n8n-nodes-base.extractfromfile/"], ["n8n : extraire les champs", n8n + "cluster-nodes/root-nodes/n8n-nodes-langchain.information-extractor/"]] },
    { code: "relance", titre: "Relancer tes devis automatiquement",
      resume: "Tes devis en cours dans un tableau, les relances préparées en brouillon.",
      limite: "La version gratuite de n8n s'installe sur ton serveur.",
      fichiers: [guide("relance")],
      liens: [["n8n : lire un tableau Google", n8n + "app-nodes/n8n-nodes-base.googlesheets/"], ["n8n : créer un brouillon Gmail", n8n + "app-nodes/n8n-nodes-base.gmail/draft-operations"]] },
    { code: "phrases", titre: "5 phrases à coller dans ChatGPT",
      resume: "Cinq consignes courtes qui changent la qualité des réponses.",
      limite: "Ce ne sont pas des codes secrets. Relis toujours la réponse.",
      fichiers: [guide("phrases")],
      liens: [["Les conseils d'OpenAI", "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"]] },
    { code: "regle", titre: "Ton chatbot est-il en règle ?",
      resume: "Les 4 points de l'article 50 du règlement européen sur l'IA, en liste à cocher.",
      limite: "Ce n'est pas un avis juridique.",
      fichiers: [guide("regle")],
      liens: [["FAQ de la Commission européenne", "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act"]] },
    { code: "outil", titre: "Crée ton propre petit outil",
      resume: "Décrire en cinq lignes un outil sur mesure, avec Claude ou Lovable.",
      limite: "Une démo n'est pas un logiciel fiable : vérifie chaque calcul.",
      fichiers: [guide("outil")],
      liens: [["Claude : les offres", "https://claude.com/fr/pricing"], ["Lovable : les offres", "https://lovable.dev/pricing"]] },
    { code: "youtube", titre: "Ta petite vidéo citée par Google",
      resume: "L'étude qui montre que de petites vidéos YouTube sont citées dans les réponses IA.",
      limite: "Étude américaine sur des vidéos longues : rien ne garantit d'être cité.",
      liens: [["L'étude Profound (en anglais)", "https://www.tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode"]] },
    { code: "local", titre: "Une IA gratuite sur ton PC",
      resume: "Faire tourner un modèle chez toi, même sans internet.",
      limite: "Il faut un PC assez récent.",
      liens: [["LM Studio", "https://lmstudio.ai"], ["Quel modèle choisir", "https://atomic.chat/blog/guides/best-local-llm-8gb"]] },
    { code: "video", titre: "7 outils IA gratuits pour la vidéo",
      resume: "Génération, voix off, sous-titres : sept projets open source.",
      limite: "La génération vidéo demande une bonne carte graphique NVIDIA.",
      liens: [["MoneyPrinterTurbo", "https://github.com/harry0703/MoneyPrinterTurbo"], ["Wan 2.2", "https://github.com/Wan-Video/Wan2.2"], ["LTX-Video", "https://github.com/Lightricks/LTX-Video"], ["FramePack", "https://github.com/lllyasviel/FramePack"], ["Kokoro", "https://github.com/hexgrad/kokoro"], ["WhisperX", "https://github.com/m-bain/whisperX"], ["ComfyUI", "https://github.com/Comfy-Org/ComfyUI"]] }
  ];

  // Mots-clés de carrousels ou de variantes qui mènent à la même fiche.
  window.AgeniaAlias = { github: "video", prospect: "leads", libelle: "tri" };
})();
