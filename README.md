# Agenia — Site vitrine

Site vitrine de **Agenia** ([www.agenia.pro](https://www.agenia.pro)), éditeur de
logiciels IA pour PME et ETI — et, quand aucun produit ne convient, concepteur de
solutions sur mesure.

Site statique (HTML / CSS / JS, sans build ni dépendance), déployé
automatiquement sur **GitHub Pages** à chaque push sur `main`.

## Structure

**Pages publiques françaises** — douze, toutes autonomes, toutes avec le même en-tête et le
même pied de page, et **toutes indexables** :

| Fichier | Rôle |
|---------|------|
| `index.html` | Page de vente principale, à ancres (`#services`, `#methode`, `#resultats`, `#secteurs`, `#produit`, `#faq`, `#contact`) |
| `demo-prospeo.html` · `demo-keo.html` · `demo-planeo.html` | Une page de vente par produit — sauf Margeo, dont la page a été supprimée le 03/10/2026 : l'application porte sa propre page de vente, bilingue, et tous les liens Margeo y mènent. Le contenu est public ; seuls la vidéo et l'accès à l'application se déverrouillent contre coordonnées |
| `essai-outils.html` | Les huit calculateurs gratuits, décrits en clair ; le lien d'ouverture est déverrouillé |
| `agence-ia-haute-savoie.html` | Page de référencement local : Annecy, le Genevois, la Haute-Savoie |
| `blog/index.html` + articles | Ouvert le 28/09/2026, rejoint le même jour par les trois anciens guides de `ressources/` (fusion des deux sections) — tout est public, y compris le PDF des anciens guides, en téléchargement direct |
| `ressources/pdf/` | Les trois PDF, toujours régénérés depuis les pages du blog qui les précèdent. `ressources/` n'est plus une section publique : `gate.js` y reste (chargé par une dizaine d'autres pages), et ses quatre anciennes pages sont des redirections vers `blog/` |
| `mentions-legales.html` | Mentions et confidentialité (ancre `#confidentialite`) |

**Version anglaise** — `en/`, ouverte le 20 septembre 2026 : douze pages,
à plat dans un seul dossier, avec des adresses en anglais.
`en/resources.html` a suivi la même fusion que son équivalent français, une
semaine plus tard : `en/blog/` est ouvert depuis le 28/09/2026, avec ses
trois guides déménagés (sans formulaire, comme côté français) et un premier
article original en anglais, traduction adaptée — pas mot pour mot — de son
équivalent français.

| Fichier `en/` | Page française correspondante |
|---------------|-------------------------------|
| `index.html` | `index.html` |
| `prospeo.html` · `keo.html` · `planeo.html` | les trois `demo-*.html` |
| `free-tools.html` | `essai-outils.html` |
| `ai-agency-geneva-haute-savoie.html` | `agence-ia-haute-savoie.html` |
| `blog/index.html` + articles | `blog/index.html` + articles |
| `legal-notice.html` | `mentions-legales.html` |

Chaque page déclare sa jumelle en `hreflang`, **dans les deux sens**, et porte
dans son en-tête un lien vers elle — vers la **même page** dans l'autre langue,
jamais vers l'accueil. Le français reste le `x-default`.

Trois choses **ne sont pas** dupliquées, et c'est voulu : `styles.css`,
`script.js` et `ressources/gate.js` sont partagés (les pages de `en/` les
appellent en `../`), les textes d'interface des deux scripts se choisissant sur
`<html lang>`. `documentation/` n'a pas de version anglaise : c'est un espace
interne.

Une différence assumée avec le français : la page locale est **réorientée**
vers les entreprises anglophones du bassin genevois plutôt que traduite mot pour
mot — personne ne cherche « AI agency Haute-Savoie » en anglais. Pour le reste,
les deux versions offrent la même chose, PDF des guides compris
(`en/pdf/`, refusé au crawl comme son équivalent français).

**Espace interne** — `documentation/`, fermé au seul compte administrateur :

| Fichier | Rôle |
|---------|------|
| `documentation/index.html` | Le guide ZénithIA, lu en base après connexion |
| `documentation/prospection.html` | Le playbook de cold mailing vers les artisans |
| `documentation/statistiques.html` | Audience du site, prospects collectés, export tableur et suppression |
| `documentation/audit.html` | Audit technique et fonctionnel, **exécuté à chaque ouverture** |
| `documentation/referencement.html` | Le plan de référencement : pourquoi chaque action, et comment la faire |
| `documentation/whatsapp-ia.html` | Veille des offres Upwork « WhatsApp × IA » : besoins clients, étapes du process, offres où un PoC est facile |
| `documentation/agents-clients.html` | Guide en clair (sans donnée client), onglet « Variante n8n + Twilio » : personnaliser un agent WhatsApp / chatbot construit dans n8n avec Twilio ; la méthode de Léo est dans l'onglet « WhatsApp Agent » |
| `documentation/acces.js` | Connexion, réinitialisation et décompression, **partagé par les six pages** |
| `documentation/style.css` | Feuille propre à l'espace interne |

**Communs** :

| Fichier | Rôle |
|---------|------|
| `styles.css` | Design du site public (thème sombre, dégradés, responsive, animations) |
| `script.js` | Menu mobile, apparition au scroll, formulaire — **et la mesure d'audience** |
| `ressources/gate.js` | Le déverrouillage contre coordonnées, commun aux neuf pages qui en ont un |
| `.github/workflows/deploy-pages.yml` | Déploiement automatique sur GitHub Pages |
| `outils/og-image.html` | Gabarit des images de partage, français et anglais. **Non liée depuis le site** : c'est un outil, pas une page |
| `outils/faire-og.cjs` | Régénère les deux images de partage depuis ce gabarit |
| `outils/faire-pdf.cjs` | Régénère les PDF des guides depuis les pages elles-mêmes |
| `_redirects` | Ce que l'hébergeur ne doit **pas** servir : notes de travail et outils. Lu par Cloudflare Pages |
| `REFERENCEMENT.md` | La stratégie de référencement, les requêtes visées page par page, et ce qui reste à faire à la main |

Le site n'a **ni build ni dépendance** : ce qui est dans le dépôt est
exactement ce qui est servi. Un fichier modifié est en ligne en une à deux
minutes, sans étape intermédiaire — c'est la contrepartie de devoir répéter
l'en-tête et le pied de page dans vingt-quatre fichiers.

## Modifier le site depuis n'importe quel PC

1. Éditez les fichiers (directement sur github.com via le crayon ✏️, ou en
   clonant le dépôt : `git clone https://github.com/GregAlexia/agenia-site`).
2. Poussez sur `main` (ou validez la modif sur github.com).
3. Le workflow GitHub Pages redéploie automatiquement en 1–2 minutes.

## Aperçu en local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## La gamme mise en avant

AgenIA édite six logiciels — **Margeo** (marges en restauration), **Prospeo**
(prospection commerciale), **Keo** (gestion d'agence immobilière), **Planeo**
(visualisation 3D de plans de construction), **Payo** (paie des prestataires) et
**Sales Hub** (agents IA de vente B2B), ces deux derniers ajoutés le 05/12/2026. Le 31 août 2026, la section produits
est remontée juste après l'accroche : c'est elle qu'on vient voir désormais, le
conseil sur mesure restant plus bas, comme ce qui a rendu ces produits possibles.

La carte « Huit calculateurs gratuits » a quitté la section produits le
3 septembre pour la section **Ressources**, devenue **Blog** le 28 septembre
(fusion avec `ressources/`) — où elle est toujours à sa place : ce n'est pas
un produit, c'est une porte d'entrée gratuite.

⚠️ **La grille du blog existe en double** : sur l'accueil (`#guides`, qui ne
montre que les trois guides et pas les futurs articles) et sur
`blog/index.html` (la liste complète). Un article ajouté d'un seul côté passe
inaperçue — l'audit ne le voit pas, les deux pages restant valides.

Deux règles tenues dans les cartes :

- **Pas de portail sans produit ouvert.** Une démo annoncée qui n'existe pas ne
  se rattrape pas auprès du visiteur qui l'a cliquée. Corollaire découvert le
  31 août : vérifier avant de conclure qu'un produit est fermé — Planeo a porté
  un « bientôt » pendant une matinée alors que sa démo tournait déjà.
- **Pas de lien vers un outil interne.** Prospeo recueille une demande d'accès
  ouverte à la main, parce que la seule application de prospection en ligne
  aujourd'hui s'annonce « outil interne », sans marque ni contrôle d'accès.

## Le prix : aucun, volontairement

Margeo a affiché « à partir de 149 € HT/mois » le 31 août ; le propriétaire l'a
retiré le 3 septembre. **Ne pas le réintroduire sans demande explicite.**

Si la question revient : le prix reste consultable sur la page tarifs de
l'application (`Landing.tsx`, offre Solo à 149 €, Multi à 249 €). Le jour où un
prix réapparaît ici, il doit venir de là — deux prix différents pour le même
produit se paient au premier prospect qui les compare.

## Reste à ajuster

- **Chiffres de la page de vente** (-70 %, ×3, < 6 sem.) : ce sont des **ordres
  de grandeur**, et la page le dit désormais explicitement, deux fois. À
  remplacer par des résultats réels dès qu'il y en a — un chiffre sourcé vaut
  trois chiffres ronds, et un chiffre non étayé sur une page de vente est une
  pratique commerciale trompeuse au sens du code de la consommation.
- **Prix de Prospeo, Keo et Planeo**, quand ils seront arrêtés.

Le formulaire, l'email et le téléphone, eux, sont en service.

## Les démos vidéo

Les quatre cartes produits et les quatre pages produit portent leur vidéo de
démonstration.

Le cadre est une **façade** : rien n'est demandé à YouTube avant le clic, pas
même la vignette. Le détail et la raison — le site ne pose aucun cookie et s'en
prévaut — sont dans `CLAUDE.md`.

Sur les pages produit, la façade vit derrière le portail : la vidéo est ce qu'on
obtient en laissant ses coordonnées.

**Le son part coupé**, et la façade le dit. Le visiteur rétablit le son d'un
clic sur le lecteur.

Les vidéos sont hébergées sur la chaîne YouTube d'AgenIA. **Une vidéo passée en
« privée » afficherait « Vidéo non disponible »** sur la page d'accueil : le
réglage qui convient est « non répertoriée », qui s'intègre sans apparaître dans
la recherche.

## L'aperçu de partage

Ce qui s'affiche quand quelqu'un colle l'adresse dans LinkedIn, WhatsApp ou
Slack : `og:title`, `og:description` et surtout **`assets/og-image.jpg`**, la
seule moitié qu'on regarde vraiment.

**Ces trois éléments doivent dire la même chose que l'accroche de la page.** Un
titre de partage qui promet autre chose que ce qu'on lit en arrivant fait
repartir — et l'image, elle, avait gardé le positionnement d'agence pendant deux
refontes d'accroche, sans que rien ne le signale : aucun contrôle ne lit une
image.

**Il y en a deux, une par langue** : `assets/og-image.jpg` et
`assets/og-image-en.jpg`. Un lecteur qui partage `/en/` doit voir une vignette
en anglais, sinon la promesse change de langue entre l'aperçu et la page.

Elles sortent du **même gabarit**, `outils/og-image.html`, qui porte les deux
textes et bascule sur `?lang=en` — le dessin ne doit exister qu'une fois, sinon
les deux versions divergent au premier changement de charte et **aucun contrôle
ne lit une image**.

```bash
python3 -m http.server 8420 &
node outils/faire-og.cjs          # régénère les deux
```

⚠️ **Les réseaux sociaux mettent l'image en cache**, parfois des semaines. Après
un changement, forcer la relecture par leur outil de débogage plutôt que
conclure que le déploiement a échoué.

## Les réseaux sociaux

Le pied de page des douze pages porte cinq icônes — Facebook, Instagram,
YouTube, Pinterest, LinkedIn — qui ouvrent les comptes d'AgenIA dans un
nouvel onglet. **L'ordre est celui d'ajout des comptes**, choisi par le
propriétaire : un compte qui arrive se met à la suite, il ne se classe pas.

Chaque compte ajouté ici doit l'être **aussi dans le `sameAs`** des données
structurées de l'accueil, sinon c'est un signal de plus perdu pour distinguer
AgenIA de ses homonymes (voir `REFERENCEMENT.md`).

Les icônes sont des **SVG écrits dans le HTML** : aucune requête
supplémentaire, aucune fonte d'icônes, et la couleur suit le texte
(`fill: currentColor`), donc elles s'adaptent seules si la palette change.

Le bloc est **rigoureusement identique dans les douze fichiers** parce que les
adresses sont absolues : contrairement à la navigation, il n'a pas de variante
en `../` pour les pages de `blog/`. Un compte ajouté se copie donc tel
quel partout.

## Prendre rendez-vous (zcal)

La section `#contact` de l'accueil offre deux portes : le formulaire, qui promet
une réponse sous 24&nbsp;h, et un lien de prise de rendez-vous pour fixer un
créneau de 30&nbsp;minutes tout de suite — zcal depuis le 3&nbsp;novembre 2026,
Calendly avant.

**C'est un lien, pas un widget embarqué**, et ce n'est pas un détail : insérer
un widget chargerait un script tiers et ses cookies avant tout consentement. Le
site affirme n'en poser aucun et se passe de bandeau — même raisonnement que
les façades vidéo. **Ne pas remplacer ce lien par une intégration.**

**Tout bouton qui promet un rendez-vous ou un audit gratuit y mène** :
« Parler à un expert » de l'en-tête et du menu déroulant, sur les vingt-quatre
pages&nbsp;; « Réserver un audit gratuit », « Réserver mon audit gratuit » et
« Estimer votre potentiel » là où ils apparaissent, avec leurs équivalents
anglais. L'adresse est donc répétée deux à six fois par page — ne pas s'en
remettre à un chiffre, qui vieillira&nbsp;: `grep -rc zcal.co --include=*.html .`
les compte, et **un bouton qui promet un rendez-vous sans y mener est le défaut
à chercher**.

**L'adresse dépend du compte du service de prise de rendez-vous, pas du site** :
`zcal.co/agenia/Rdv30min` depuis le 3&nbsp;novembre 2026 — 64 boutons changés
d'un bloc, vérifiés par `grep -rc calendly --include=*.html .` à zéro après coup.
Avant, `calendly.com/agenia/meeting-agenia` depuis le 4&nbsp;octobre 2026, et
`calendly.com/contact-agenia/30-minute-meeting-clone` avant cela : le compte
Calendly avait changé d'identifiant et l'événement avait été recréé le
30&nbsp;septembre, et Calendly ne redirigeait pas l'ancienne adresse — les 64
boutons du site menaient à une page 404, sans erreur visible d'ici.
**Renommer le compte ou l'événement côté prestataire casse tous les boutons,
quel que soit le prestataire.** Après un tel changement, ouvrir la nouvelle
adresse en navigation privée pour vérifier qu'elle ouvre bien un agenda, puis
remplacer partout. ⚠️ **reseauteo, prospeo et cibl-app reprenaient l'ancienne
adresse Calendly** et n'ont pas été vérifiés lors de ce passage à zcal — à
contrôler séparément si ces dépôts sont encore actifs.

Restent volontairement tournés vers le formulaire les boutons qui portent
`data-objet` — ils préremplissent le champ « Votre demande » avec le nom du
produit, ce qu'un agenda ne sait pas faire — ainsi que « Nous écrire » et
« Demander un point de trente minutes ».

Le formulaire de contact reste en place, plus bas dans la même section : le
bouton de l'en-tête mène désormais au rendez-vous, et c'est en descendant la
page qu'on trouve le formulaire, ainsi que depuis les appels à l'action des
pages produit.

## Les cartes produits mènent à trois endroits

Chaque carte de la section produits porte trois boutons, et ce n'est pas une
hésitation : ce sont trois personnes différentes.

| Bouton | Où il mène |
|---|---|
| Découvrir *Produit* | La page produit, qui déverrouille la vidéo et l'accès |
| Icône WhatsApp | `wa.me`, avec un message pré-saisi nommant le produit |
| Icône enveloppe | Le formulaire, dont le menu « Votre demande » est prérempli |

**Les six boutons « Découvrir » quittent le site**, dans un nouvel onglet&nbsp;:

| Produit | Où mène son bouton | Depuis |
|---|---|---|
| Margeo | `margeo.agenia.pro` | 22/09/2026 |
| Prospeo | `prospeo.agenia.pro` | 24/09/2026 |
| Planeo | `planeo.agenia.pro` | 24/09/2026 — un bref passage par `/fr` le 03/11/2026 a été annulé le jour même |
| Keo | `keo.agenia.pro` | 24/09/2026, changé le 03/11/2026 |
| Payo | `payo.agenia.pro` | 05/12/2026 — sans page produit sur ce site ; sa démo vidéo est la page publique `payo.agenia.pro/demo/` |
| Sales Hub | `sales-hub.agenia.pro` | 05/12/2026 — démo derrière un compte de test gratuit (dépôt `sales-hub-demo`), sans vidéo : la carte montre une capture (`assets/sales-hub-apercu.jpg`) |

**Keo a mené à une page de présentation dédiée (`/presentation`, `/en/presentation`)
du 24/09 au 03/11/2026** — la seule adresse des quatre qui changeait avec la
langue, parce que seul Keo avait cette page traduite. Le propriétaire a
demandé de revenir au tableau de bord directement, comme les trois autres
produits ; l'accueil et le portail mènent désormais au même endroit. Les
pages produit (`demo-keo.html`) servaient déjà `immomail-studio.vercel.app`
jusqu'au 24/09 — la même application sous un nom qui n'est pas celui du
produit, et sans redirection, donc lu tel quel dans la barre d'adresse du
prospect.

Ce raccourci coûte à chaque fois **un lien interne vers la page produit depuis
l'accueil** — le pied de page, `essai-outils.html` et la page Haute-Savoie le
compensent, et l'audit continue d'atteindre les vingt-quatre pages. La section
« Maillage interne » de `REFERENCEMENT.md` porte le compte de ce que l'accueil
envoie désormais dehors.

**Les deux icônes portent un `aria-label` qui nomme le produit**, et un `title`
pour l'info-bulle. Une icône seule ne dit rien à un lecteur d'écran, et
« WhatsApp » sans plus de précision ne dirait pas de quel produit on parle. Un
bouton-icône ajouté doit recevoir les deux.

**`wa.me` décide seul** d'ouvrir l'application ou WhatsApp Web : aucun
JavaScript ne permet de savoir si elle est installée. C'est pour cette raison
que le chemin par formulaire a été **gardé à côté** et non remplacé — sinon un
visiteur sans WhatsApp sur son ordinateur perdrait la carte des yeux.

Les libellés nomment le canal des deux côtés : deux boutons voisins ne peuvent
pas s'appeler presque pareil sans faire hésiter.

⚠️ Le message pré-saisi est encodé dans l'URL, **une fois par produit et par
langue**, soit huit occurrences. Le changer demande de les reprendre toutes ;
`grep -c wa.me` en compte 3 par page plus 2 par carte.

## Le bandeau de langue

Un visiteur qui ne semble pas lire la langue de la page voit apparaître, en
tête, une barre noire d'une ligne&nbsp;: *« This page is also available in
English → »*, ou l'inverse sur la version anglaise. Il clique, ou il ferme.

**Ce n'est pas une redirection, et c'est délibéré.** Une redirection
automatique aurait envoyé Googlebot — qui explore ce site en majorité depuis
les États-Unis — de l'accueil français vers l'anglais, au détriment des pages
françaises qui portent le référencement local. Un bandeau n'a aucun effet sur
l'exploration, et laisse au visiteur un bouton « non » qu'une redirection ne
laisse jamais.

| Ce qui décide | Dans quel ordre |
|---|---|
| Langue déclarée par le navigateur | en premier : c'est ce que le visiteur **lit** |
| Fuseau horaire | ensuite seulement : c'est le **lieu** |
| Rien de concluant | français, par défaut |

Un Français en déplacement à New York reste donc en français ; un anglophone
vivant à Paris aussi, la zone étant francophone. C'est le sens choisi&nbsp;: en
cas de doute, ne rien changer.

**La page jumelle n'est jamais devinée** : elle est lue dans le
`<link rel="alternate" hreflang>` que chaque page porte déjà et dont l'audit
vérifie la réciprocité. Une page sans jumelle ne propose donc rien.

**Le choix est retenu** dans le navigateur (`localStorage`, clé
`agenia_langue`) — qu'il vienne du bandeau, de sa croix ou de la bascule FR/EN
de l'en-tête. Le bandeau ne revient alors plus jamais. Ce n'est pas un cookie et
rien ne sort de l'appareil, mais **les deux pages de confidentialité le
mentionnent** : ce qui est stocké se déclare, même quand le consentement n'est
pas requis.

## Formulaires (Web3Forms)

Les formulaires envoient par email via [Web3Forms](https://web3forms.com)
(250 messages/mois, sans compte). La clé d'accès est **publique par
construction** : Web3Forms ne sait délivrer qu'à l'adresse propriétaire de la
clé, `contact@agenia.pro`. Quelqu'un qui la copie ne peut donc que vous écrire.
C'est aussi pourquoi elle sert de mailer à `documentation_demander_code()` côté
Postgres : un code de réinitialisation ne peut structurellement pas partir
ailleurs.

## Newsletter

Le pied de page de l'accueil (les deux langues) porte un cinquième formulaire :
une adresse email, une case de consentement **non pré-cochée**, envoyés par
Web3Forms comme les quatre autres **et** écrits directement dans
`newsletter_abonnements`. Cette table n'est **pas** `site_agenia_prospects` :
elle est **partagée avec Margéo** (dépôt `margeresto-ia`), dont le pied de page
y écrit aussi — par un chemin différent (rôle privilégié de sa webapp, pas la
clé publique de ce dépôt). La colonne `source` distingue les deux
(`site-agenia` ici, `pied-de-page` côté Margéo) ; une policy d'insertion
n'admet la clé publique qu'avec la première valeur. Détail complet — durées,
base légale, les deux mécanismes d'écriture — dans `RGPD-REGISTRE.md` (dépôt
`margeresto-ia`), finalité A8.

## Mesure d'audience et prospects

`script.js` écrit **directement dans Supabase** : une ligne par page vue
(`site_agenia_vues`), une ligne par formulaire abouti (`site_agenia_prospects`,
avec l'origine : contact, Margeo, Prospeo, Keo, Planeo, outils, ressources). Les résultats
se lisent sur `documentation/statistiques.html`.

Six propriétés qui ne sont pas des détails :

- **Le lieu se mesure deux fois, et les deux mesures restent séparées.** Le
  `pays` vient de l'en-tête `CF-IPCountry` que Cloudflare pose devant Supabase,
  lu par un déclencheur **à l'insertion** : l'adresse IP en sort un pays puis
  est oubliée, elle n'atteint aucune colonne. Le `fuseau` (`Europe/Paris`) vient
  du navigateur : plus fin, mais déclaratif — un VPN ou un voyage le fausse. Les
  fondre en un seul « lieu » présenterait comme sûr ce qui ne l'est pas, et
  personne ne saurait plus laquelle des deux a parlé ; l'écran les affiche donc
  côte à côte, chacune avec son taux de couverture. Et le déclencheur **écrase**
  toujours `pays` : `script.js` est public, ce qu'il envoie est falsifiable.
  *Les deux colonnes sont confirmées en production depuis le 24/09/2026* — le
  doute portait sur la passerelle de Supabase, qui aurait pu ne pas transmettre
  l'en-tête jusqu'à la base ; elle le transmet.

- **Le comptage ne distingue pas un robot d'un lecteur, et le classement par
  pays le montre crûment.** Sur les 38 premières vues situées, 22 venaient d'un
  même fuseau américain : un explorateur automatique, pas des prospects. C'est
  le revers assumé d'un comptage sans identifiant de visiteur, et c'était déjà
  vrai des pages vues avant que le lieu existe — il le rend seulement visible.
  Écarter les robots demanderait la chaîne du navigateur, donc **une donnée de
  plus à déclarer** : à mettre en balance, pas à ajouter par réflexe.

- **Écriture seule.** Les policies n'autorisent que l'insertion. Ces tables sont
  illisibles depuis le navigateur, y compris avec la clé publique du dépôt ; la
  lecture passe par une fonction agrégée réservée au compte administrateur.
- **Jamais bloquant.** Une erreur réseau ne doit empêcher ni l'affichage d'une
  page ni l'aboutissement d'un formulaire. Web3Forms reste l'envoi principal,
  celui qui prévient par email ; la base n'est là que pour le décompte.
- **Sans passer par une autre application.** Ces écritures transitaient d'abord
  par des routes de Margeo. Le 24 août 2026 on a relevé **zéro ligne
  collectée** : la production de cette autre application était restée sur du
  code où les routes n'existaient pas, le pré-vol CORS échouait, et le POST
  n'était jamais émis. Aucune alerte — une mesure silencieusement morte est pire
  que pas de mesure, puisqu'on la croit vraie. Écrire en direct a supprimé la
  panne **et sa cause** : les deux produits ne se conditionnent plus.
- **La liste des origines est fermée**, côté base. Ajouter une page à portail
  demande donc trois gestes solidaires : la source dans `ressources/gate.js`, le
  libellé dans `documentation/statistiques.js`, et **une migration** qui étend la
  contrainte de la policy d'insertion. Sans le troisième, la ligne est rejetée et
  le prospect perdu sans erreur visible — l'écriture étant volontairement non
  bloquante.

## Exporter et supprimer des prospects

L'écran des statistiques permet de cocher des visiteurs, de les **exporter** et
de les **supprimer**. Deux décisions valent d'être connues.

**L'export produit un CSV, pas un `.xlsx`.** Un vrai classeur Excel est un ZIP de
fichiers XML, qu'on ne fabrique pas sans bibliothèque — et la CSP du site
n'autorise aucun script externe. Le CSV est donc calibré pour Excel français :
BOM UTF-8 (sans lui, Excel lit en ANSI et massacre les accents) et
point-virgule comme séparateur. Il s'ouvre par double-clic. Les retours à la
ligne d'un message sont aplatis, les guillemets doublés.

Sans sélection, l'export prend tout : c'est le geste attendu quand on clique
« exporter » sans avoir rien coché.

**La suppression passe par une fonction, pas par une policy DELETE.** La table
n'a volontairement aucune policy de lecture ; ouvrir une porte d'écriture en
créerait une seconde à surveiller. `site_agenia_supprimer_prospects(uuid[])` est
gardée comme la fonction de statistiques — hors du compte administrateur, elle
lève `42501` — et **un tableau vide ne supprime rien**, sans quoi un appel
malformé viderait la table en silence. Après suppression l'écran se recharge :
retirer les lignes à la main laisserait les totaux faux sans que rien ne le dise.

Côté RGPD, c'est ce qui rend l'effacement praticable : une demande de suppression
se traite en deux clics, là où il fallait auparavant intervenir en base.

## Audit du site (/documentation/audit.html)

Un audit qui **s'exécute** plutôt qu'un rapport qui se rédige. Il relit les pages
réellement servies et rend son verdict à chaque ouverture ; un rapport écrit
serait juste le jour de sa rédaction, puis faux sans prévenir — et il rassurerait
d'autant plus.

Il **explore** au lieu de lister : il part de l'accueil et suit les liens. Une
liste de pages inscrite dans le code oublierait une page nouvelle exactement
comme l'en-tête l'oublie — le défaut qu'il est censé attraper. Ce qu'il contrôle
est donc ce que le site expose.

Ce qu'il vérifie : cohérence des deux menus page à page, titres et
méta-descriptions, canoniques, viewport, CSP (dont la présence des hôtes
réellement contactés), liens internes morts, sitemap contre pages indexables,
textes alternatifs, intégrité des portails (formulaire, clé Web3Forms, case de
consentement, contenu bien masqué à l'arrivée), et enfin **la chaîne de collecte
vue depuis la base** — c'est le seul contrôle qui distingue une mesure vivante
d'une mesure morte.

Ce qu'il ne voit pas est écrit en bas de la page, et cela n'est pas décoratif :
un audit qui tait ses angles morts est plus dangereux qu'un audit absent.

## Documentation interne (/documentation)

La page s'ouvre avec le **compte administrateur du site**, et lui seul. Le
contenu du guide n'est plus dans ce dépôt : il vit dans la base Supabase, table
`documentation_contenu`, dont une politique RLS n'en autorise la lecture qu'à ce
compte. La page ne fait que l'afficher après connexion.

### Pourquoi ce modèle a remplacé le précédent

L'ancienne version chiffrait le guide avec une clé **dérivée du mot de passe**.
C'était solide, mais cela liait le contenu au mot de passe : celui-ci perdu, le
guide devenait définitivement illisible — ce qui est arrivé le 24 août 2026. Le
bloc chiffré d'origine n'a pas été détruit, il reste dans l'historique Git
(commit `f244f29`) et redeviendrait exploitable si le mot de passe refaisait
surface.

Désormais le mot de passe n'ouvre que le compte ; le contenu, lui, ne dépend
plus de lui. Le perdre ne fait plus rien perdre.

### Mot de passe oublié

Bouton **« Mot de passe oublié ? »** sur la page : un code à 6 chiffres part
vers l'adresse du compte, à saisir sur place avec le nouveau mot de passe.
Aucun lien, aucune redirection — donc rien qui dépende de la configuration
d'une autre application.

Deux fonctions Postgres portent ce parcours (migrations `documentation_agenia_*`
du projet Supabase) :

| Fonction | Rôle |
|---|---|
| `documentation_demander_code()` | Tire un code aléatoire, n'en conserve que l'empreinte SHA-256, et l'envoie par email. **N'accepte aucune adresse en paramètre** : la destination est fixée côté serveur, un appelant ne peut donc pas détourner le code vers la sienne |
| `documentation_reinitialiser(code, mdp)` | Vérifie le code, puis pose le nouveau mot de passe (bcrypt, coût 10) |

Garde-fous : un envoi par minute, code valable 15 minutes, usage unique, cinq
tentatives au plus — la tentative est décomptée **avant** la vérification, sans
quoi un code faux ne coûterait rien et la recherche exhaustive redeviendrait
possible.

### Ce que contient la page

Le **guide consolidé ZénithIA** — la synthèse des échanges de la communauté,
190 Ko de HTML, 29 chapitres, 49 tableaux et 214 ancres.

Il est rangé **compressé** : gzip puis base64. C'est 76 Ko au lieu de 190 sur le
réseau, et la colonne reste du texte, donc transportable par n'importe quel
outil SQL. `documentation.js` reconnaît le format à la lecture plutôt qu'à un
drapeau en base : un contenu qui commence par `<` est du HTML tel quel, tout
autre est décodé puis décompressé par `DecompressionStream("gzip")`.

### Mettre le contenu à jour

Une écriture dans `documentation_pages.html`, à la bonne clé, suffit. Il n'y a plus rien à
chiffrer, à recompiler ni à redéployer : la page lit la base à chaque ouverture.
Y écrire du HTML en clair fonctionne aussi — c'est le sens de la détection
ci-dessus.

Quatre clés aujourd'hui : `guide`, `prospection`, `referencement`, `whatsapp-ia`. Le document `whatsapp-ia` embarque ses données dans un `<script type="application/json">` que `whatsapp-ia.js` lit après injection : innerHTML ne l'exécute pas, mais son texte reste lisible. La colonne
`titre` est **obligatoire**.

⚠️ **Le contenu ne doit jamais être écrit dans le fichier `.html` de la page.**
Le dépôt est public et servi tel quel&nbsp;: l'attribut `[hidden]` cache le bloc
à l'œil, pas au téléchargement. Ce qui protège ces documents, c'est la politique
RLS de la base — rien d'autre.

## Domaine personnalisé (optionnel)

Pour servir le site sur `www.agenia.pro` :

1. Repo → **Settings → Pages → Custom domain** : saisir `www.agenia.pro`.
2. Chez votre registrar, créer un enregistrement **CNAME** `www` → `gregalexia.github.io`.
3. Cocher **Enforce HTTPS** une fois le certificat émis.

## Référencement (SEO)

Le site était indexable sur **trois pages**, dont les mentions légales — tout
le reste portait `noindex` parce qu'un formulaire cachait le contenu. Le
19 septembre 2026, les neuf autres ont été ouvertes : ce qui décrit un produit
ou compose un guide est public, seuls la vidéo et l'accès à l'application
restent derrière le formulaire (plus la version PDF, mais seulement côté
anglais depuis le 28/09 — voir plus bas). **Treize pages** sont indexables
aujourd'hui : les douze du 19/09, moins `ressources/index.html` (devenue une
redirection), plus les quatre pages du blog qui l'ont emporté.

⚠️ **C'est réversible sans bruit.** Remonter un formulaire devant un contenu, ou
réintroduire un `noindex`, ne fait rougir aucun test. Le contrôle tient en dix
secondes : ouvrir la page en navigation privée sans rien remplir.

Le détail — requêtes visées page par page, ce qu'on ne déclare pas dans les
données structurées et pourquoi, Search Console, fiche Google Business Profile,
et le dépôt GitHub à passer en privé — est dans
**[`REFERENCEMENT.md`](REFERENCEMENT.md)**.

### Régénérer les PDF des guides

Ils sont produits depuis les pages elles-mêmes, pour n'avoir qu'un seul texte à
maintenir. **Après toute modification d'un guide, relancer la génération** —
sinon le PDF promis par le formulaire décrit une version périmée de l'article.

```bash
python3 -m http.server 8420 &
node outils/faire-pdf.cjs
```

Le mode d'emploi complet est dans l'en-tête du script.

**Le script traite les six guides**, les trois français et les trois anglais :
chaque entrée de `GUIDES` dit quelle page imprimer et où écrire le PDF, parce
que les deux langues ne rangent pas leurs fichiers pareil (`ressources/pdf/`
d'un côté, `en/pdf/` de l'autre).

⚠️ **Ne pas installer Playwright dans le dépôt.** Il est publié en entier : un
`node_modules/` posé ici serait téléchargeable depuis le site, et la règle
« ni build ni dépendance » deviendrait fausse. L'installer ailleurs, et pointer
Node dessus — le mode d'emploi est en tête du script.

Un PDF régénéré **diffère toujours de l'ancien au niveau des octets**, même
sans changement de texte. Ne committer que ceux dont l'article a réellement
bougé, sinon le diff raconte des modifications qui n'ont pas eu lieu.
