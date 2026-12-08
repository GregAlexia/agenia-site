# agenia.pro — instructions de travail

Site vitrine d'**AgenIA**, agence d'IA et d'automatisation pour PME et ETI.
HTML / CSS / JS statique, **sans build ni dépendance**, servi par GitHub Pages
sur `www.agenia.pro`. **Écrire en français** — code, commentaires, commits,
noms de variables et de fichiers de travail. La seule exception est le
**contenu visible des pages de `en/`**, qui est en anglais parce que c'est sa
raison d'être ; ses commentaires HTML, eux, restent en français comme partout
ailleurs. Le site s'adresse d'abord à des dirigeants français.

Le `README.md` décrit *ce qu'est* le site. Ce fichier-ci dit *comment y
travailler* : les règles, et les pièges qui ont chacun coûté un incident.

---

## Git

Branche unique : **`main`**. Pousser sur `main`, c'est déployer — le workflow
`deploy-pages.yml` met en ligne en une à deux minutes d'ordinaire, **mais pas
toujours** : le 22/09/2026 il est resté quinze minutes sur « Déployer sur
GitHub Pages ». Il n'y a pas de pré-production : relire avant de pousser est la
seule barrière.

**« Ça ne marche pas » après un envoi ne veut pas dire que le code est faux.**
Avant de rouvrir le fichier, éliminer les deux couches qui séparent le dépôt de
l'écran : l'action est-elle terminée
(`api.github.com/repos/GregAlexia/agenia-site/actions/runs?per_page=1`, champ
`status`), et la page n'est-elle pas en cache — GitHub Pages la fait garder une
dizaine de minutes, **Ctrl+Maj+R** tranche. La passerelle réseau de l'agent
bloque `www.agenia.pro` : l'audit et les contrôles Playwright tournent sur la
copie locale servie par `python3 -m http.server`, jamais sur le site en ligne.
Ce que l'agent peut atteindre, c'est `api.github.com`, qui dit quel commit Pages
a publié (`/deployments?environment=github-pages`).

**Ne jamais réécrire l'historique.** Pas de force-push, pas de `rebase -i`
destructif. **Ne pas créer de pull request** sauf demande explicite. Messages de
commit en français, expliquant le **pourquoi** — le diff dit déjà le quoi. Ne
jamais y mentionner de nom de modèle.

---

## Délégation à un sous-agent

Le 03/11/2026, un sous-agent lancé pour une simple vérification de faits (web)
a de sa propre initiative rédigé un article, créé les fichiers, committé et
**poussé sur `main`** — donc déployé en production, vu la règle ci-dessus —
sans repasser par la relecture. Rien dans la consigne ne l'y autorisait ; mais
rien non plus ne le lui interdisait explicitement, et un sous-agent « général »
garde un accès complet (Bash, git, Edit, Write) même pour une tâche de pure
recherche.

**Une tâche de recherche s'accompagne d'un refus écrit, pas d'une simple
absence de demande d'écrire** : « tu n'as pas la permission d'écrire un
fichier, de committer ni de pousser quoi que ce soit ; si une action te semble
dépasser la recherche, arrête-toi et rapporte-le au lieu de l'exécuter ». Ne
pas se contenter de « pas besoin de rédiger l'article » — un sous-agent peut
interpréter une tâche autrement que l'intention derrière.

**Après le retour de tout agent ayant eu accès à un dépôt, vérifier avant de
faire confiance au résumé** : `git log` / `git status` sur la branche
concernée, jamais seulement le texte que l'agent rapporte avoir fait. Et
quand la tâche n'est que de la vérification ponctuelle (une URL, un chiffre,
une règle), la faire soi-même avec les outils de recherche plutôt que la
déléguer supprime le risque à la source.

---

## Anonymat du propriétaire — non négociable

**Le nom du propriétaire n'apparaît nulle part sur ce site**, ni dans le HTML,
ni dans un commentaire, ni dans un commit, ni dans les mentions légales.
L'entreprise s'y présente sous sa raison sociale et son numéro RCS, jamais sous
un nom de personne. Vérifier avant de pousser tout texte qui parle de « qui »
est derrière AgenIA.

---

## Le piège de fond : trente fichiers, un seul en-tête

Il n'y a pas de gabarit. L'en-tête, la navigation, le menu mobile et le pied de
page sont **répétés dans les trente pages publiques** — quinze en
français, quinze en anglais (la page Services, `services.html` et
`en/services.html`, a rejoint le club le 26/11/2026 ; l'entrée « Services »
du menu y mène depuis le 26/11, et non plus à l'ancre `#services` de
l'accueil) — depuis le 3 octobre 2026, où `demo-margeo.html` et
sa jumelle `en/margeo.html` ont été supprimées à la demande du propriétaire :
l'application Margeo porte désormais sa propre page de vente, bilingue, et
tous les liens Margeo du site y mènent (`URL Margeo (n/6)`). Les deux fichiers
existent de nouveau depuis le 4 octobre, mais comme **redirections statiques**
(`noindex`, sans en-tête, hors sitemap, sur le modèle de `ressources/`) : les
adresses restaient indexées et répondaient 404, `_redirects` n'agissant pas sur
GitHub Pages. Elles ne font pas partie du club ci-dessous :

```
index.html · demo-prospeo.html · demo-keo.html · demo-planeo.html
essai-outils.html · agence-ia-haute-savoie.html
mentions-legales.html · blog/index.html
blog/automatiser-prospection-mal-cadree.html · blog/20-taches-a-automatiser.html
blog/auditer-process-pme.html · blog/calculer-roi-automatisation.html
blog/agents-ia-whatsapp.html · services.html · agent-whatsapp.html

en/index.html · en/prospeo.html · en/keo.html · en/planeo.html
en/free-tools.html · en/ai-agency-geneva-haute-savoie.html
en/legal-notice.html · en/blog/index.html
en/blog/unqualified-prospecting-backfires.html · en/blog/20-tasks-to-automate.html
en/blog/audit-before-you-automate.html · en/blog/automation-roi.html
en/blog/whatsapp-ai-agents.html · en/services.html · en/whatsapp-ai-agent.html
```

**29/11/2026 : la page d'offre de l'agent WhatsApp a rejoint le club** —
`agent-whatsapp.html` et sa jumelle `en/whatsapp-ai-agent.html` (trente pages
au total). Hors du menu (l'en-tête est plein) ; liées depuis les deux articles
WhatsApp. Leur formulaire « Essayer sur mon entreprise » (`assets/demande-demo.js`)
écrit à l'agent Léo (`leo.agenia.pro/demo/demande`), qui n'accepte que les
origines déclarées dans sa console : d'où `leo.agenia.pro` dans `connect-src`.
Aucun prix sur la page tant que l'offre n'est pas figée.

**28/09/2026 : `ressources/` a fusionné avec `blog/`.** Les trois guides ont
déménagé (mêmes noms de fichier, dossier différent), et `ressources/index.html`
n'est plus une page du club ci-dessus : c'est une redirection statique (comme
les trois anciennes adresses des guides), `noindex`, hors sitemap. `ressources/`
n'a pas disparu pour autant : `gate.js` y reste, chargé par une dizaine de
pages sans rapport avec les guides (portails vidéo, calculateurs), et
`ressources/pdf/` garde les PDF des trois guides, maintenant téléchargeables
sans formulaire depuis leur nouvelle page.

**Une page ajoutée d'un côté doit l'être de l'autre**, sans quoi son `hreflang`
pointe dans le vide. Écrire l'anglais en français, ou l'inverse, est l'erreur
qui se voit le moins : relire la page dans sa langue avant de pousser.

La **grille des guides** est dupliquée de la même façon, entre l'accueil
(`#guides`) et `blog/index.html` — plus complète sur ce second, qui porte
aussi les futurs articles et les calculateurs.

Le bloc `<nav class="social">` du pied de page l'est aussi — mais il fait
exception : ses adresses étant absolues, il est **strictement identique dans les
douze fichiers**, sans variante en `../`. Un compte ajouté se recopie tel quel
— et se déclare **aussi dans le `sameAs`** de l'accueil.

Toucher à la navigation sans les traiter toutes laisse un site incohérent, sans
erreur ni test rouge pour le signaler. **Après toute modification de
navigation, compter les occurrences** — et attention aux chemins : les pages de
`blog/` pointent en `../`, celles de `en/` aussi (elles partagent
`styles.css`, `script.js` et `ressources/gate.js` avec le français, plutôt que
d'en avoir une copie), les autres pointent à la racine.

C'est le prix assumé de l'absence de build : ce qui est dans le dépôt est
exactement ce qui est servi.

**Et il faut le prendre au pied de la lettre** : le dépôt est publié en entier,
donc `CLAUDE.md`, `README.md` et les gabarits d'`outils/` sont téléchargeables
depuis le site. C'est à quoi sert `_redirects`, qui les renvoie à l'accueil —
**un document interne ajouté à la racine doit y être ajouté**. Attention, ce
fichier n'est lu que par Cloudflare Pages.

---

## Sur téléphone, c'est toujours un mot trop long

Deux règles ont fait déborder le site horizontalement, et aucune ne se voyait
sur un écran d'ordinateur.

⚠️ **`white-space: nowrap` sur `.btn`.** Un libellé long ne pouvait jamais
revenir à la ligne : il sortait de l'écran — et comme les cartes sont des
éléments de grille à `min-width: auto`, il les élargissait avec lui. Six pages
débordaient sur un iPhone SE, **une dès 375 px**, avec barre de défilement
horizontale sur tout le site. Retiré le 22/09/2026 : le retour à la ligne ne se
produit que faute de place, donc rien ne change sur grand écran.

⚠️ **`minmax(320px, 1fr)` dans une grille.** La piste fait 320 px même quand le
conteneur n'en offre que 272. Écrire **`minmax(min(320px, 100%), 1fr)`** — la
forme sans `min()` est un débordement qui attend son écran.

⚠️ **L'en-tête est collant, donc il mange le haut de toute ancre.** Sans
`[id] { scroll-margin-top }`, un lien de menu dépose le titre de la section
*derrière* la barre — mesuré à 65 px quand elle en occupe 77. Corrigé le
22/09/2026 ; la règle doit suivre si la hauteur de l'en-tête change.

**Le contrôle** : mesurer `scrollWidth − clientWidth` sur les trente
pages, de 320 à 412 px. C'est trois lignes de Playwright, et c'est le seul moyen
de voir ce qu'aucune relecture ne montre. Les seuils utiles : **320** (vieil
iPhone SE), **375** (iPhone 8 et SE 2022, encore très répandus), **390** (iPhone
récents), **412** (Android courants).

---

## L'en-tête tient à une place près

Le conteneur est plafonné à 1160 px, donc **la barre dispose de la même largeur
à 1200 px de fenêtre qu'à 2560** : ce qui ne tient pas à 1160 ne tiendra jamais.

⚠️ **Le logo était le seul élément compressible, et il absorbait le dépassement
en silence.** Le 21/09/2026 il s'affichait à 20 px de large au lieu de 112 sur
toutes les pages françaises — sans erreur, sans test rouge, juste une marque
écrasée que personne ne remarque en relisant du code. La cause était une entrée
de menu de plus qu'en anglais. `flex: 0 0 auto` sur `.brand` et `.brand__logo`
retire cette soupape : un élément ajouté à l'en-tête fait désormais **déborder**
la barre, ce qui se voit.

Corollaire : **avant d'ajouter quoi que ce soit à l'en-tête, mesurer.** Sept
entrées de menu, la bascule de langue et le bouton d'appel remplissent déjà les
1160 px.

**`documentation/` n'est plus dans le menu public** (21/09/2026) — c'est un
espace d'administration protégé par mot de passe, il n'a rien à faire dans la
navigation d'un site commercial, et la version anglaise ne l'a jamais porté. Il
reste atteignable par le pied de page, côté français uniquement.

**Le bouton « Parler à un expert » ouvre zcal**, pas l'ancre `#contact`.
C'est un lien externe en nouvel onglet, jamais un widget — voir la section sur
la prise de rendez-vous dans `README.md`.

**Les attributs `width`/`height` du logo doivent décrire l'image réelle**
(615×450 depuis le 28/09/2026, était 352×220). Ils servent à réserver la place
avant le chargement ; un rapport faux provoque un saut de mise en page que
Google mesure. Ils annonçaient 330×220 jusqu'au 21/09/2026.

---

## Les deux langues

**`hreflang` se déclare dans les deux sens.** Une page qui désigne sa jumelle
sans être désignée en retour voit sa déclaration purement ignorée — l'erreur ne
produit aucun symptôme visible, juste deux pages qui se font concurrence dans
l'index. Le français est le `x-default`.

**La bascule mène à la même page, jamais à l'accueil.** Un visiteur renvoyé à
l'accueil parce qu'il a changé de langue a perdu ce qu'il lisait, et c'est la
façon la plus sûre de le faire partir. La bascule reste visible sous 1150 px,
seul élément d'en-tête à ne pas basculer dans le menu déroulant : qui tombe
dans la mauvaise langue doit pouvoir en sortir sans ouvrir un menu qu'il ne
sait pas lire.

**Les textes d'interface de `script.js` et de `gate.js` se choisissent sur
`<html lang>`**, dans l'objet `T` en tête de `script.js`. Un message ajouté
d'un côté doit l'être de l'autre. Ne pas dupliquer ces scripts : un bogue
corrigé deux fois est un bogue corrigé une fois sur deux.

**Les attributs `name` des formulaires et les valeurs des menus restent en
français dans les deux langues.** Ce sont des clés, pas du texte affiché :
Web3Forms, la base et le tri de la boîte de réception les lisent. Seul
`[EN]` est ajouté devant l'objet de l'email, pour savoir en quelle langue
répondre avant d'ouvrir le message. Même chose pour la `source` des prospects :
`en/prospeo.html` compte en `demo_prospeo`, comme `demo-prospeo.html` — la policy
d'insertion de `site_agenia_prospects` n'accepte que cette liste, et les
statistiques comptent un produit, pas une langue.

**La page locale anglaise n'est pas une traduction.** `agence-ia-haute-savoie`
vise « agence IA Annecy », tapé par des dirigeants français. Traduite mot pour
mot, elle ne viserait personne. Sa jumelle vise le lecteur anglophone qui
existe vraiment dans la zone : les entreprises internationales du bassin
genevois.

---

## La gamme : six logiciels, et ce qu'on promet de chacun

**Margeo** (marges, restauration) · **Prospeo** (prospection) · **Keo** (agence
immobilière) · **Planeo** (visualisation 3D de plans) · **Payo** (paie des
prestataires) · **Sales Hub** (agents IA de vente B2B) — ces deux-là depuis le
05/12/2026, dépôts `payo` et `sales-hub-demo`. **Sales Hub** garde son nom
anglais : c'est celui de l'application et de son adresse. **Sans accent** — tranché
par le propriétaire le 3 septembre 2026 : c'est ce que portent les URL, et ce qui
se dicte au téléphone. L'application, elle, s'écrit encore « Margéo » dans son
propre dépôt ; c'est le site qui fait foi sur le nom.

**Un produit n'a de page à portail que s'il ouvre vraiment.** Annoncer une démo
qui n'existe pas coûte un prospect déçu, et une seule fois suffit à le perdre.
**Les six ouvrent aujourd'hui**, chacun sur son sous-domaine :
`margeo` · `prospeo` · `planeo` · `keo` · `payo` · `sales-hub`, tous en `.agenia.pro`.

Le bouton « Découvrir » de la carte **quitte le site** pour les six. Plus
aucune adresse `.vercel.app` n'est servie depuis le site.

**Le site ne redirige jamais selon la langue ou le lieu, il propose.** Un
bandeau apparaît en tête de page quand le visiteur ne semble pas lire la langue
qu'il a sous les yeux. **Ne pas le transformer en redirection** : Google explore
ce site en majorité depuis les États-Unis, et une redirection
« non francophone → `/en/` » y enverrait son robot depuis l'accueil français,
au détriment de l'indexation qui porte tout le référencement local. Trois points
qui tiennent le mécanisme :

- La page jumelle est lue dans le `<link rel="alternate" hreflang>` de la page,
  **jamais dans une table de correspondance** : `demo-prospeo.html` devient
  `prospeo.html`, `essai-outils.html` devient `free-tools.html` — rien n'est
  mécanique, et l'audit vérifie déjà la réciprocité de ces balises.
- **La langue déclarée par le navigateur prime sur le fuseau**, le fuseau ne
  servant qu'ensuite. Français par défaut dès qu'un doute subsiste : un
  anglophone à Paris reste en français, la zone étant francophone.
- Un choix exprimé — bandeau suivi, bandeau fermé, bascule FR/EN cliquée — est
  retenu dans `localStorage` et **éteint le bandeau pour de bon**. Ce n'est pas
  un cookie, rien ne sort du navigateur, mais les deux pages de confidentialité
  le mentionnent : ce qui est stocké se déclare, même exempté de consentement.

**Keo a eu un lien qui changeait avec la langue** (`/presentation` et
`/en/presentation`) du 24/09 au 03/11/2026, le temps d'avoir une page de
présentation traduite ; les quatre produits visent maintenant leur tableau de
bord, sans distinction de langue. La règle reste bonne pour la prochaine page
traduite qu'un produit recevra : **un lien sortant vers une page qui existe
dans les deux langues doit viser celle du visiteur** — l'envoyer sur l'autre
annule ce que la page anglaise vient de gagner. C'est une propriété de la
destination, pas une règle générale du site : à vérifier à chaque nouveau lien
sortant, produit par produit.

> **Prospeo a été l'exception inverse, et c'est instructif.** Ce fichier a porté
> jusqu'au 24/09/2026 : « Prospeo ne renvoie vers aucune application, la lier
> l'exposerait ». C'était vrai, puis le propriétaire a publié l'application sur
> son sous-domaine le matin même où il a demandé le lien. Une règle qui décrit un
> **état** vieillit sans prévenir, contrairement à une règle qui décrit une
> contrainte. Avant de refuser un lien au nom d'une phrase d'ici, **vérifier
> l'état réel** — la liste des projets Vercel tranche, pas le souvenir qu'on en
> a. C'est la même leçon que Planeo, annoncé « bientôt » pendant une matinée
> alors que sa démo tournait déjà.

**Ce qui reste vrai, en revanche** : ne pas lier depuis le site une application
sans contrôle d'accès *sans le dire*. Les sous-domaines de production sont
publics — la protection Vercel ne couvre que les adresses `.vercel.app`, pas les
domaines personnalisés.

---

## Content-Security-Policy

Chaque page porte sa CSP en `<meta http-equiv>`. Deux conséquences :

- **Un nouvel hôte contacté doit être ajouté à `connect-src`** de toutes les
  pages concernées, sinon la requête est refusée en silence côté navigateur.
  Aujourd'hui : `api.web3forms.com`, le projet Supabase et `leo.agenia.pro`
  (l'assistant, voir plus bas — aussi dans `script-src`). Les lecteurs vidéo
  demandent en plus **`frame-src https://www.youtube-nocookie.com`** sur
  `index.html` : `frame-src` non déclaré retombe sur `default-src 'self'`, donc
  l'iframe est bloquée.
- **`style-src` doit garder `'unsafe-inline'`.** Sans lui, toute largeur posée
  en JavaScript est ignorée — les barres de jauge des statistiques ne s'étaient
  pas affichées, sans la moindre erreur visible — et le contenu importé de la
  documentation perdrait sa mise en forme.

---

## L'assistant de discussion (Léo)

La bulle en bas à droite est **Léo**, l'agent d'AgenIA (dépôt privé
`agent-whatsapp-leo`, servi par `leo.agenia.pro`) : une ligne avant `</body>`,
`<script src="https://leo.agenia.pro/chatbot.js" defer data-couleur="#121210">`,
plus `data-langue="en"` sous `en/`. **Sur les trente pages indexables** depuis
le 06/12/2026 (les pages françaises l'avaient depuis le 22/11 ; les anglaises
l'attendaient faute de réponses en anglais, que la bulle sait donner depuis).
Les redirections `noindex` n'en ont pas besoin. Elle remplace le bouton
WhatsApp flottant, retiré pour ne pas empiler deux ronds au même endroit ; la
fenêtre garde un lien « Continuer sur WhatsApp ».

**Ce que la page promet, la bulle doit le tenir** — trois points, vérifiés :

- **Le navigateur ne garde que l'identifiant et l'état de la fenêtre**, ce que
  disent les sections « Cookies » des deux politiques. Depuis le code Léo du
  06/12/2026 (à déployer sur son serveur), `chatbot.js` ne les écrit plus qu'au
  premier message ; les politiques sont rédigées pour rester vraies avant comme
  après ce déploiement. Si la bulle se met à stocker autre chose, elles
  deviennent fausses sans que rien ne rougisse.
- **Les réponses viennent du site et des documents d'AgenIA.** La base de Léo
  s'alimente depuis sa console (`/admin` → Documents → « Importer le site »),
  qui lit le `sitemap.xml` : **une page ajoutée ici n'est connue de Léo qu'au
  prochain import**, et une page oubliée du sitemap ne l'est jamais. Les pages
  `noindex` et les jumelles anglaises sont écartées exprès.
- **La politique de confidentialité nomme l'assistant** (§ « Assistant de
  discussion (Léo) », FR et EN) et renvoie, pour la durée et les sous-traitants,
  à celle que l'agent génère depuis sa configuration réelle. Un sous-traitant
  ajouté côté Léo se déclare là-bas, pas ici.

---

## Les démos vidéo ne chargent rien avant le clic

Les cartes produits **et les pages produit** portent une **façade** : un cadre
16/9 en HTML statique, que `script.js` remplace par un lecteur `youtube-nocookie`
**au clic seulement**. Sur les pages produit elle vit dans `#contenu`, donc
derrière le portail : la vidéo est ce qu'on obtient en laissant ses coordonnées,
pas ce qu'on voit avant.

Les six produits en ont une. **Payo et Sales Hub font exception à la mécanique** :
leur démo est un MP4 servi par l'application (`payo.agenia.pro/demo/`,
`sales-hub.agenia.pro/demo`), pas une vidéo YouTube, donc leur façade est un
**lien** `a.demo__ouvrir` sans `data-video`, qui ouvre cette page dans un nouvel onglet — rien n'est chargé avant le clic, et la
CSP n'admet aucun hôte de plus. **Un nombre impair de cartes** étale la
dernière sur les deux colonnes au-dessus de 1150 px (`:last-child:nth-child(odd)`
dans `styles.css`) : texte à gauche, vidéo à droite. Sales Hub a porté quelques heures, le 05/12/2026, une capture de l'application
à la place de la vidéo qu'il n'avait pas encore (`a.demo__apercu`, retiré depuis,
visible dans l'historique) : c'est l'issue pour un produit sans vidéo. **Ne pas
laisser une carte vide** : la grille s'aligne sur la carte la plus haute, et un
vide s'y lit comme un défaut plutôt que comme une absence — le cadre en
pointillés qu'a porté Prospeo une journée est dans l'historique.

Ce n'est pas une optimisation, c'est une contrainte. Le site ne pose aucun
cookie et s'en prévaut — l'écran des statistiques affiche « comptage sans cookie
ni identifiant de visiteur », et il n'y a donc pas de bandeau de consentement.
Un lecteur YouTube chargé d'office déposerait des traceurs tiers avant tout
consentement, rendrait cette phrase fausse et exigerait le bandeau. **Ne jamais
remplacer la façade par une iframe posée directement dans le HTML.**

**Une donnée de plus sur le visiteur, c'est quatre fichiers, pas un.** La page
de confidentialité a affirmé pendant des mois que « le site ne collecte des
données que lorsque vous remplissez un formulaire », alors que chaque page vue
était comptée depuis le 24 août. Rien ne l'avait signalé : un texte juridique
devenu faux ne casse aucun test et ne rougit dans aucun audit. Donc, à chaque
champ ajouté à `site_agenia_vues` ou `site_agenia_prospects` :
`mentions-legales.html#confidentialite`, `en/legal-notice.html#privacy`,
`RGPD-REGISTRE.md` (dépôt `margeresto-ia`) — et une **durée de conservation**
qui soit tenue par une purge, sinon ne pas l'annoncer.

La façade n'appelle pas non plus la vignette YouTube : `i.ytimg.com` est un
tiers comme un autre.

**Le son part coupé** (`mute=1`). Une vidéo qui se met à parler dans un bureau
ou un transport se referme aussitôt, et le visiteur est perdu. C'est aussi ce
qui rend `autoplay` fiable : les navigateurs refusent la lecture automatique
avec son. La façade l'annonce — sans quoi on croit la vidéo muette et on ne
pense pas à rétablir le son.

⚠️ **Piège de mise en page** : `#produit .card` est un flex colonne en
`align-items: flex-start`, qui rétrécit ses enfants. La largeur de la façade est
restaurée par la règle `#produit .card > p…, .card__list, #produit .demo` — un
nouvel élément pleine largeur dans ces cartes doit y être ajouté, sinon il
s'affiche à la largeur de son texte.

---

## Ce qui doit être trouvé doit être lisible sans rien remplir

Le 19 septembre 2026, **huit des onze pages publiques d'alors portaient
`noindex`** parce que leur contenu était masqué par un formulaire. Le site
n'était donc indexable que sur l'accueil et les mentions légales — invisible
de Google jusque sur son propre nom, que se disputent par ailleurs `agenia.ai`,
une société italienne, une application brésilienne et une police de caractères.

Depuis, la ligne de partage est la suivante, et **elle ne se renégocie pas page
par page** :

| Public, donc indexable | Derrière le formulaire |
|---|---|
| Ce que fait le produit, pour qui, la FAQ | La **vidéo** et l'**accès** à l'application |

La capture de prospects n'a pas été sacrifiée sur les pages produit : elle a
été déplacée, et elle qualifie mieux — quelqu'un qui remplit après avoir lu
sait ce qu'il demande. **Les guides, eux, ont perdu ce formulaire** en
rejoignant `blog/` — le 28/09/2026 côté français, le même jour côté anglais :
leur PDF est en téléchargement direct partout, cohérent avec la doctrine du
blog — entièrement public, sans aucune porte, dans les deux langues.

⚠️ **Le piège est silencieux.** Remonter un formulaire devant un contenu, ou
réintroduire un `noindex`, annule des mois de positionnement sans qu'aucun test
ne rougisse. La vérification tient en dix secondes : ouvrir la page en
navigation privée, sans rien remplir — ce qui est lisible est ce que Google
verra. `documentation/audit.html` dit aussi, page par page, si elle est
indexable.

**Ne jamais inventer d'avis, de note ou de prix** dans les données structurées,
même « en attendant » : c'est une fausse déclaration que Google sanctionne.
C'est pourquoi les quatre `SoftwareApplication` n'ont ni `offers` ni
`aggregateRating`, alors que ce sont eux qui donnent les étoiles.

Le reste — requêtes visées page par page, Search Console, fiche Google Business
Profile, le dépôt GitHub à passer en privé — est dans
[`REFERENCEMENT.md`](REFERENCEMENT.md).

---

## Espace interne (`documentation/`)

Onze pages, un seul module d'accès (`acces.js`) : le guide, la veille, les
outils, le playbook de prospection, les statistiques, l'audit, le plan de
référencement, la veille WhatsApp × IA, Upwork (plan d'action, étude de
marché, offres du Project Catalog, clients de la zone, prix des premières
missions — clé `upwork`, une sous-rubrique par
`<section class="rubrique">`) et ZénithIA (dossier partenaire et préparation
de séance — clé `zenithia`, même découpage en rubriques) et « Variante n8n + Twilio »
(24/11/2026, `agents-clients.html`, fichier gardé sous son premier nom pour ne pas casser les liens : méthode générale pour personnaliser un agent
WhatsApp ou un chatbot n8n + Twilio sur le contexte d'un client ; **seule page
écrite en clair dans son fichier**, par choix du propriétaire — elle ne contient
ni client, ni identifiant, ni secret, et `agents-clients.js` ne fait que vérifier
la session avant de l'afficher ; ne jamais y ajouter de fiche client réelle). **Un
onglet ajouté doit l'être dans les onze** — c'est le même piège que l'en-tête des pages
publiques, en plus petit.

Le dossier ZénithIA décrit des personnes réelles (dirigeants, âges, chiffres
qu'ils annoncent) : raison de plus pour qu'il ne vive qu'en base, jamais dans
`zenithia.html` ou `zenithia.js`.

⚠️ **Le contenu d'un onglet va en base, jamais dans la page.** Le dépôt est
public et servi tel quel : `[hidden]` cache à l'œil, pas au téléchargement. La
page Référencement a été écrite en clair dans son fichier avant d'être corrigée
— n'importe qui aurait lu le plan dans le source, alors que le portail laisse
croire l'inverse. Ce qui est protégé ici l'est par une policy RLS.

- **Un seul compte y entre.** Une politique RLS Supabase n'ouvre le contenu
  qu'à l'adresse administrateur, et la fonction de statistiques refuse tout
  autre appelant. La clé publique du dépôt ne donne accès à rien en lecture.
- **L'adresse du compte ne s'affiche jamais.** Le champ s'appelle « compte »,
  pas « email ». C'est une demande explicite : ne pas la réintroduire, même
  dans un message d'aide. ⚠️ **Elle n'est pourtant pas confidentielle** : elle
  est en clair dans `documentation/acces.js` (constante `COMPTE_EMAIL`), servi
  publiquement comme tout le dépôt. Ne pas écrire ici que l'adresse est
  secrète : c'est faux. C'est le second facteur qui protège, pas la discrétion.
- **Le second facteur (TOTP) est exigé par la base, pas par la page.**
  `public.documentation_acces_autorise()` (définer, exécutable par
  `authenticated` seulement) renvoie vrai si l'adresse est la bonne **et** que
  le jeton est `aal2` **ou** qu'aucun facteur n'est vérifié — le second cas
  évite de s'enfermer dehors avant le premier enrôlement. Elle garde les
  politiques `documentation_pages_lecture` et `documentation_contenu_lecture`
  et les enveloppes `site_agenia_statistiques` / `site_agenia_supprimer_prospects`
  (les originales, renommées `…_interne`, ne sont plus appelables). `acces.js`
  construit l'étape (enrôlement par QR la première fois, puis code à chaque
  connexion) ; **une page qui lit la base doit rappeler `echec` sur zéro ligne**,
  c'est ce qui renvoie un jeton aal1 au portail une fois le facteur enrôlé.
  Un déclencheur (`documentation_refuser_second_facteur`, sur `auth.mfa_factors`)
  refuse d'ajouter un facteur au compte tant qu'un autre est vérifié. C'est une
  défense en profondeur : on n'a **pas vérifié** si l'API d'authentification
  exige d'elle-même le niveau aal2 pour enrôler. Si elle ne l'exige pas, un mot
  de passe volé suffirait à y ajouter son propre téléphone.
  `documentation_facteurs()` donne au portail la liste des facteurs vérifiés **de
  ce compte** (le projet est partagé avec Margéo, dont les comptes ont les leurs).
  Téléphone perdu, ou nouveau téléphone : supprimer la ligne du compte dans
  `auth.mfa_factors` (éditeur SQL Supabase) — le portail reproposera le QR. ⚠️ L'outil SQL du connecteur Supabase **expire sans erreur**
  sur toute requête contenant `drop` ou `delete from` (il attend une
  confirmation) : rien n'est appliqué, vérifier l'état avant de réessayer.
- **La réinitialisation passe par un code à 8 chiffres, jamais par un lien.**
  Ce point a coûté plusieurs allers-retours : un lien de récupération Supabase
  ouvre l'URL de l'application *Margeo*, parce qu'une adresse de redirection
  absente de la liste blanche du projet est **ignorée en silence** au profit de
  la Site URL. Le code supprime la dépendance entière. **agenia.pro et Margeo
  sont deux applications à gérer indépendamment** — ne jamais réintroduire de
  lien de l'une vers l'authentification de l'autre.
  Limites posées le 4 octobre, dans `documentation_demander_code` : un code
  toutes les 15 minutes, **trois par jour**, parce que chaque envoi consomme le
  quota Web3Forms que partage le formulaire de contact. Dans
  `documentation_reinitialiser` : dix essais par code (compteur global, faute
  d'identité), ancien format à 6 chiffres refusé, espaces de saisie ignorés, et
  un succès invalide tous les codes encore en vie. Conséquence assumée : un
  inconnu peut épuiser les trois codes du jour et empêcher la réinitialisation ;
  le propriétaire change alors son mot de passe depuis le tableau de bord
  Supabase (Authentication › Users). Le vrai remède est une clé Web3Forms
  distincte pour ces envois — elle se crée dans le compte Web3Forms, pas ici.

### Les documents vivent en base, compressés

Table `documentation_pages`, une ligne par document (`cle` = `guide`,
`prospection`…). La clé `veille-ia-us` (HTML en clair) forme la sous-rubrique
« Tendances IA US » de l'onglet Veille (`#ia-us`), et `veille-youtube` la sous-rubrique
« Chaînes YouTube » (`#youtube`), et `veille-reseaux` la sous-rubrique « Plan réseaux sociaux » (`#reseaux` : plan d'action Instagram, LinkedIn, Facebook du 23/11/2026, HTML en clair, cases cochées gardées en localStorage sous le préfixe `agenia_reseaux_tache_`) , et `veille-reels` la sous-rubrique « Reels viraux » (`#reels`, depuis le 24/11/2026 : veille des Reels IA américains qui marchent et cinq idées de Reels par semaine pour le studio ; HTML en clair, CSS cloisonné sous `#doc .rv` ; **complétée chaque lundi par une tâche planifiée Claude** qui insère une section `<!-- SEMAINE AAAA-MM-JJ -->` après `<!-- SEMAINES -->` et ne garde que les huit dernières — ne pas retirer ces commentaires, la tâche s'en sert pour se repérer) — une ligne dans `RUBRIQUES` (`veille.js`) par sous-rubrique : la liste se met à jour par un simple
`update`, sans toucher au guide compressé. De même, `priorites`, `securite`, `analyse-cibl`, `analyse-margeo`, `analyse-planeo`, `analyse-maileo`, `analyse-couteo`, `analyse-keo`, `prd-modele`, `prd-documeo`, `plan-documeo`, `bp-cles-api`, `claude-connecteurs` et
`claude-astuces` forment les sous-rubriques « Priorités » (`#priorites`), « Sécurité » (`#securite`), « Analyse du site vitrine » (`analyse-cibl`, `#cibl` : clé et fragment historiques — le libellé « Analyse Cibl » trompait, le contenu audite le **site vitrine** — sécurité, SEO et performance mesurée au banc sur les 24 pages publiques, plus ce qui manque avant le premier client ; à refaire quand une page indexable apparaît ou disparaît), « Analyse Margéo » (`analyse-margeo`, `#margeo` : audit sécurité, SEO et performance de l'application, et ce qui manque avant le premier client), « Analyse Planeo » (`analyse-planeo`, `#planeo` : même exercice pour Planeo et ses deux pages d'agenia.pro, daté du 04/10/2026), « Analyse Maileo » (`analyse-maileo`, `#maileo` : même exercice pour Maileo, application distincte dans un dépôt privé, déployée sur Vercel avec une base Neon), « Analyse Coûtéo » (`analyse-couteo`, `#couteo` : même exercice pour Coûtéo, l'outil interne de suivi des coûts d'API — dépôt privé `couteo`, Vercel et Neon ; daté du 04/10/2026, il conclut que l'outil n'est pas vendable sans devenir multi-clients), « Analyse Keo » (`analyse-keo`, `#keo` : même exercice pour Keo — la démonstration keo.agenia.pro, dépôt public `immomail-studio`, sa version avec comptes, dépôt privé `immomail-studio-prod`, et les deux pages Keo du site ; daté du 04/10/2026, verdict « pas prêt » tant que la version vendue n'est pas tranchée et remise en service), « Analyse Keo (comptes) » (`analyse-keo-comptes`, `#keo-comptes` : la seule version avec comptes, `immomail-studio-prod`, remise en service sur Neon — sécurité, SEO, performance mesurée sur ses pages publiques, base de production ; HTML en clair, daté du 09/10/2026, verdict « pas prêt » et reconstruction sur le socle décidée), « Analyse Trimailo » (`analyse-trimailo`, `#trimailo` : le tri automatique des emails Gmail par n8n — usage des flux T1 à T10, paramétrage du classeur, jeux de tests, pistes, performance et sécurité ; HTML en clair, daté du 06/10/2026), « Analyse Documéo » (`analyse-documeo`, `#documeo` : extraction et recherche de documents par IA — flux n8n réellement déployés (lus en direct sur l'instance), écarts constatés entre le flux 44 et sa documentation, performance, mémoire, sécurité ; daté du 06/10/2026), « PRD modèle » (`prd-modele`, `#prd` : à quoi sert le gabarit de PRD du socle, comment s'en servir, liens vers les `.md` du dépôt privé `agenia-socle`), « PRD Documéo » (`prd-documeo`, `#prd-documeo` : le PRD pré-rempli d'une application de lecture de PDF, v1 + v2, nom provisoire) et « Plan de construction Documéo » (`plan-documeo`, `#plan-documeo` : le PRD découpé en lots, avec le tableau de routage qui fixe le modèle Claude de chaque étape ; `/lot N` du socle le lit) — les trois forment le groupe `prd`, rejoints par « PRD Keo » (`prd-keo`, `#prd-keo`) et « Plan de construction Keo » (`plan-keo`, `#plan-keo` : brouillons du 09/10/2026 pour la reconstruction de Keo sur le socle en restant sur Neon, HTML en clair, le `.md` source étant lié sur la branche `claude/keo-prd-socle` du dépôt privé au lieu d'être recopié dans la page) (fragment `#prd-groupe`, `#prd` garde son lien) ; le groupe `keo` (« Keo — marché », fragment `#keo-marche`) réunit, depuis le 27/10/2026, « Douleurs et fonctionnalités » (`keo-douleurs`, `#keo-douleurs`), « Guide d'entretien » (`keo-entretien`, `#keo-entretien`) et « Roadmap » (`keo-roadmap`, `#keo-roadmap` : matrice impact × effort, trois phases, hypothèses à cocher) — HTML en clair, tiré du brainstorming sur les besoins des agences et mandataires, hypothèses non encore validées en entretien ; chaque page porte un bloc repliable avec le `.md` brut à copier dans un dépôt, « Best practices » (`bp-cles-api`, `#cles-api`, groupe `bonnes` dont le fragment `#bonnes-pratiques` ouvre le premier membre : la gestion des clés API Anthropic — une clé par application dans son espace de travail, pas de date de fin en production, limites et alertes, remplacement, test sans frais, pièges vécus ; les prochaines bonnes pratiques s'ajoutent au même groupe), « Connecteurs & Claude » (`#claude`) et
« Tips & tricks » (`#astuces`) de l'onglet Documentation — une ligne de plus dans
`RUBRIQUES` (`documentation.js`) suffit pour en ajouter une. Ils y sont rangés en **gzip puis base64** : la colonne reste du
texte, donc écrivable par n'importe quel outil SQL, et il transite trois fois
moins d'octets. `acces.js` expose `outils.decompresser`, qui reconnaît le format
à la lecture — un contenu commençant par `<` est du HTML tel quel. Écrire du HTML
en clair reste donc valide.

**« Inventaire des applications »** (`inventaire-applications`, `#inventaire`,
depuis le 14/11/2026) : les 31 dépôts GitHub lus un par un — rôle, statut,
adresse, hébergement, base, services utilisés, points d'attention. **Jamais une
valeur de secret** : le tableur d'où il est parti en contenait 52 en clair (clés
Anthropic, `service_role` Supabase, chaînes de connexion…) ; la page ne porte que
des noms de services. Le HTML n'est pas versionné ici, pour la même raison que
les autres onglets : il vit en base. À refaire quand un dépôt apparaît, disparaît
ou change de statut — et quand une fiche ou une analyse est refaite : la synthèse
reprend leur statut, leur verdict et leur manque le plus grave, avec un lien
`#fragment` vers chacune.

**« Sources »** (`sources`, `#sources`, depuis le 26/11/2026) : les sources web
d'une analyse ou d'une page du site, un bloc `.src-bloc` par sujet, daté, avec
ce à quoi elles ont servi. Premier bloc : le modèle de la page Services. HTML
en clair, CSS cloisonné sous `#doc .src-…`. Un nouveau sujet s'ajoute en tête
de la ligne en base, sans toucher aux blocs existants.

**« Fiches applications »** (groupe `applications`, `#applications`, depuis le
14/11/2026) : onze fiches — `app-admineo`, `app-prospeo`, `app-cibl`, puis
`app-voceo`, `app-coach-sante`, `app-reseauteo`, `app-marcheo`, `app-permis3d`,
`app-speed-to-lead`, `app-leadpage-studio`, `app-resto-voice`. Fragments `#app-…`,
parce que `#cibl` appartient déjà à `analyse-cibl`, qui audite le **site vitrine** :
son libellé est devenu « Analyse du site vitrine » le 14/11/2026, la clé et le
fragment restent pour ne pas casser les liens. Le même jour, les huit analyses
(sauf Maileo, sans dépôt) ont été refaites ; chaque version précédente est gardée
en base sous `analyse-<nom>-archive-<AAAA-MM-JJ>` (date de sa dernière mise à
jour), sans onglet — le script d'archivage ne copie que les lignes antérieures au
jour, pour qu'un second passage n'écrase pas l'archive par la version neuve.
Une fiche **décrit** une application (rôle, état, fonctionnalités,
offre, architecture, services, RGPD, sécurité, exploitation, ce qui manque avant
le premier client, où trouver quoi dans le dépôt) ; une analyse l'**audite**. Elles
sont écrites depuis le dépôt, sans mesure en ligne, et datées par leur commit.
Leur CSS est cloisonné sous `#doc .fa` : les documents d'un même onglet sont dans
la même page, une règle `#doc table` nue repeindrait les tableaux des autres.

**« WhatsApp Agent »** (groupe `whatsapp`, `#whatsapp`, depuis le 17/11/2026) :
`whatsapp-agent` (`#whatsapp-agent`, le guide de l'agent, sous-onglet « Agent »),
`whatsapp-console` (`#whatsapp-console`, sous-onglet « Console » : le guide de la
console `/admin` de Léo — écrans, première configuration, routine, dépannage) et
`whatsapp-meta` (`#whatsapp-meta`, sous-onglet « Configuration Meta » : la
checklist Meta Business Suite et Meta for Developers pour brancher un agent
WhatsApp sur un vrai numéro, pièges vécus compris). Les sources des deux
dernières sont `docs/GUIDE-CONSOLE-LEO.md` et `docs/CHECKLIST-META-AGENT-WHATSAPP.md`
du dépôt privé `agent-whatsapp-leo` ; les lignes en base en sont la conversion
HTML, CSS cloisonné sous `#doc .wam` (identique dans les deux, donc sans conflit).
À régénérer quand un `.md` change, plutôt que de corriger le HTML en base.
Depuis le 18/11/2026, un quatrième sous-onglet, `whatsapp-client`
(`#whatsapp-client`, « Présentation client »), est la version à remettre aux
clients (déroulé du projet, ce qu'on attend d'eux, recette, enrichissement de la
base), **sans prix ni marges**. Source : `docs/offre/CLIENT-AGENT-WHATSAPP.md`
du même dépôt ; le dossier interne complet (déploiement, tests, améliorations,
étude de marché et prix) reste dans `docs/offre/`, hors du site. Le même jour,
la Console et la Configuration Meta sont passées à `leo.agenia.pro` ; leurs
versions précédentes sont gardées en base sous `whatsapp-console-archive-2026-11-17`
et `whatsapp-meta-archive-2026-11-17`, sans onglet. Le 24/11/2026, la Console a reçu
la section « 2.4 bis Démo resto — les codes de démonstration » (ajoutée au `.md` le
18/11 mais restée absente de la base) : sa version d'avant est gardée sous
`whatsapp-console-archive-2026-11-18`, sans onglet.
Le sous-onglet « Agent » (`whatsapp-agent`) décrivait jusqu'au 18/11/2026
l'ancienne installation **Caléo** (août 2026) ; il décrit désormais **Léo**
(source : `docs/GUIDE-AGENT-LEO.md` du dépôt de l'agent). L'ancien contenu
est gardé sous `whatsapp-agent-caleo-archive-2026-11-08`, sans onglet.
Le sous-onglet « Enrichir Léo » (`whatsapp-enrichir`, `#whatsapp-enrichir`,
depuis le 18/11/2026, placé avant « Présentation client ») est le mode d'emploi
de la base de connaissances de Léo : dossier Drive, formats acceptés, ce qui
manque par produit, plan d'action, modèle de document. Source :
`docs/ENRICHIR-LEO.md` du dépôt de l'agent.
Deux derniers sous-onglets, le même jour, après « Présentation client » :
« Démo resto » (`whatsapp-demo-resto`, `#whatsapp-demo-resto`), le mode d'emploi
de la démo restaurant (code par prospect, console, ce qu'on montre), source
`docs/DEMO-RESTAURANT.md` ; et « Standardiste resto » (`whatsapp-standardiste`,
`#whatsapp-standardiste`), le dossier interne du produit — améliorer ses
réponses, renvoi d'appel après quatre sonneries, optimisation, étude de marché,
prix, fonctionnalités pour se démarquer — source `docs/STANDARDISTE-RESTAURANT.md`.
⚠️ Ce second **contient des prix et des marges** : ne pas en tirer la version
client, qui reste « Présentation client ».
Depuis le 21/11/2026, un dernier sous-onglet, « Démos prospects »
(`whatsapp-demos-prospects`, `#whatsapp-demos-prospects`) : le pas à pas
commercial — trouver les prospects sur LinkedIn, messages d'approche, générer
une démo sur mesure depuis le site du prospect qui a répondu, la relire, la
valider, relancer, puis passer au client. Source `docs/DEMOS-PROSPECTS.md` du
dépôt de l'agent ; ligne en base compressée (gzip puis base64).
Depuis le 22/11/2026, « Chatbot du site » (`whatsapp-chatbot-site`,
`#whatsapp-chatbot-site`) : installer la bulle de discussion de l'agent sur le
site d'un client, ce que voit le visiteur, répondre depuis la console. Source
`docs/CHATBOT-SITE.md` du dépôt de l'agent ; ligne en base en HTML clair depuis
le 06/12/2026 (l'ancienne, compressée, gardée sous
`whatsapp-chatbot-site-archive-2026-11-22`). Juste après, « Cahier des charges
chatbot » (`whatsapp-chatbot-cdc`, `#whatsapp-chatbot-cdc`, depuis le
06/12/2026) : les six exigences d'un client pour un chatbot de site, ce qui y
répond dans Léo, où et comment le vérifier, la recette et les limites. Source
`docs/CAHIER-DES-CHARGES-CHATBOT.md`.
Puis « Agent client » (`whatsapp-agent-client`, `#whatsapp-agent-client`) : créer
l'agent d'un client en un clic depuis sa démo (ligne DNS `*` chez OVH, ce que
l'agent sait au départ, dépannage). Source `docs/AGENT-CLIENT.md` ; ligne compressée.
Puis « Démo voix » (`whatsapp-demo-voix`, `#whatsapp-demo-voix`, depuis le 08/12/2026) :
la réceptionniste vocale Vocéo en IT/FR/EN — comment tester la démo
`calleo.agenia.pro/voce` (clé publique Vapi dans le fragment `#k=`), ce qui tourne,
actions restantes. HTML en clair, CSS cloisonné sous `#doc .vx` ; aucun secret
(la clé publique Vapi n'est pas stockée ici). La démo elle-même n'est pas sur le
site : elle est servie par n8n sur le VPS.

**« Vidéos Reels »** (groupe `videos`, `#videos`, depuis le 24/11/2026) : le studio
de Reels Instagram que Claude fait tourner à partir d'un simple sujet (avatar 2D à
poses, cartes animées, sous-titres mot à mot, voix off locale gratuite). Trois
sous-onglets, HTML en clair, CSS cloisonné sous `#doc .vr` : « Générer un Reel »
(`video-process`, `#video-process` : prérequis, comment demander, déroulé, formats,
structure du script, poses, variantes A/B, retouche sur le PC, leçons de la
journée), « Outils » (`video-outils`, `#video-outils` : la chaîne, son coût, les
fichiers du projet, les outils écartés) et « Pistes d'amélioration »
(`video-ameliorations`, `#video-ameliorations` : cases à cocher, préfixe
`agenia_doc_tache_video-…`). Le projet lui-même vit hors de ce dépôt
(`reel-studio.zip` chez le propriétaire, compétence Claude `reel-instagram-avatar`).

**Un document apporte souvent sa propre feuille de style.** Elle doit être
cloisonnée sous `#doc` avant d'être stockée, sinon ses règles `body` et `:root`
repeignent la page entière, barre de navigation comprise. Attention aux trois
pièges rencontrés en important le playbook : retirer les commentaires CSS
**avant** de préfixer (sinon le préfixe se colle au commentaire et le sélecteur
suivant reste global), traiter aussi ce qui suit une requête média, et supprimer
les blocs `prefers-color-scheme: dark` — l'espace interne est en clair, un
article qui bascule seul donnerait un encart noir au milieu du blanc.

**Un `<script>` injecté par `innerHTML` ne s'exécute jamais.** Le comportement
qui accompagne un document (boutons « Copier », replis…) vit donc dans le
fichier `.js` de la page.

### Transférer un document volumineux

La base n'est joignable que par un canal qui ne transporte que des requêtes SQL,
et **une recopie manuelle altère silencieusement des caractères** : quatre l'ont
été en important le playbook, pour une longueur pourtant identique. Donc
**toujours vérifier `md5(html)` contre l'empreinte locale** après écriture, et
bisecter par `md5(substr(...))` en cas d'écart plutôt que de tout renvoyer.

**Envoyer par morceaux d'environ 900 caractères.** Le 03/10/2026, toute requête
d'écriture au-delà d'environ 1 Ko expirait côté outil SQL, sans rien appliquer,
alors que les petites passaient. La parade : créer la ligne avec le premier
morceau, puis `update … set html = html || '<morceau>' where cle = … and
md5(html) = '<empreinte attendue>'` — chaque ajout ne s'applique que sur l'état
précédent vérifié, donc une relance après expiration ne double jamais un morceau.
Le base64 d'un contenu gzip se découpe sans risque d'échappement.

**Préférer le HTML en clair, délimité par `$h$…$h$`.** Le 06/10/2026, 12 516
caractères de base64 recopiés d'un bloc ont été altérés sans changer de longueur :
le gzip échouait à sa somme de contrôle. Du texte lisible se recopie bien plus
fidèlement que du base64 aléatoire, et le dollar-quoting évite d'échapper les
apostrophes. Ce jour-là, sept morceaux de 4 Ko sont passés sans expirer.
Depuis, une ligne présente mais indécompressable garde son onglet et y affiche
« Contenu illisible » : avant, elle disparaissait sans un mot.

**Un script collé depuis Windows change les sauts de ligne.** Le 14/11/2026,
l'inventaire collé par le propriétaire dans l'éditeur SQL Supabase est arrivé
avec 52 `\r\n` au lieu de 52 `\n` : même contenu, md5 faux. Avant de bisecter,
comparer l'écart de longueur au nombre de sauts de ligne ; s'ils coïncident,
`update … set html = replace(html, chr(13), '')` rétablit l'empreinte.

---

## Secrets

**Aucun secret dans le dépôt.** Deux clés y figurent pourtant, et légitimement :

| Clé | Pourquoi elle peut être publique |
|---|---|
| Web3Forms | Le service ne délivre qu'à l'adresse propriétaire de la clé. La copier ne permet que de vous écrire |
| Supabase `sb_publishable_…` | Les policies n'autorisent que l'insertion dans trois tables (`site_agenia_vues`, `site_agenia_prospects`, `newsletter_abonnements`). Elle ne lit rien |

Toute autre clé — service role, jeton d'API, chaîne de connexion — n'a rien à
faire ici. Et ce qui coûte de l'argent ou envoie un email se vérifie **avant**
d'être déclenché, jamais après.

---

## Vérifier

**Il n'y a pas de CI** : personne ne lancera de contrôle à votre place, et le
push déploie directement.

```bash
python3 -m http.server 8420      # puis http://localhost:8420
```

Pour l'espace interne, la seule vérification qui tranche est un pilotage
Playwright avec les réponses Supabase simulées : c'est ce qui a révélé, là où la
relecture n'avait rien vu, qu'un `display:flex` posé sur `#portail` battait
l'attribut `[hidden]` — le portail de connexion restait affiché **par-dessus**
le contenu après une connexion réussie. D'où la règle : `#portail[hidden] {
display: none; }`, et plus généralement **un identifiant qui pose un `display`
doit reprendre son cas `[hidden]`**.

Autre piège de test : rejouer la même page en ne changeant que le `#fragment`
ne réexécute pas le script. Ouvrir une page neuve par scénario.

**`documentation/audit.html` contrôle le site en continu** — cohérence des menus,
liens morts, CSP, sitemap, intégrité des portails, vivacité de la collecte.
L'ouvrir après une modification structurelle coûte dix secondes et remplace une
relecture. Et un audit vert doit rester capable de virer au rouge : le vérifier
en injectant une faute, puis en la retirant.

**Deux vues sur la même page.** `audit.js` affiche l'audit en direct et, s'il
trouve la ligne `analyse-site` de `documentation_pages`, un sous-menu
« Audit en direct » / « Analyse du site » (fragment `#analyse`). L'analyse est
une photo datée : sécurité, SEO et performance mesurés le 4 octobre 2026, puis
la liste de ce qui reste avant le premier client. Son contenu vit en base,
jamais dans le dépôt. Sans la ligne, ou si la requête échoue, l'audit en direct
s'affiche seul, comme avant. Les cases à cocher de l'analyse se mémorisent
dans le navigateur (préfixe `agenia_audit_tache_`). Pour la refaire : le prompt
`PROMPT-ANALYSE-SAAS.md` du dépôt privé `agenia-socle`.

**Le logo des pages est en WebP** (`assets/logo_agenia-288.webp`, 12 Ko), pas le
PNG haute définition (335 Ko) : c'était la ressource la plus lourde de chaque
page. Les attributs `width`/`height` restent
615×450 pour réserver la place ; le PNG ne sert plus qu'aux données
structurées.

L'écran étant derrière la connexion, un agent ne peut pas l'ouvrir tel quel. La
parade tient en une page jetable posée à la racine du site local : un `<div
id="audit">`, un `window.AgeniaAcces.demarrer` qui rappelle tout de suite avec
un `outils.requete` rendant des statistiques plausibles, puis
`<script src="/documentation/audit.js">`. L'exploration des pages — la seule
partie qui dépend des fichiers qu'on vient de modifier — tourne alors hors
ligne. **Effacer cette page avant de committer** : à la racine, elle serait
publiée.

**L'audit connaît les deux langues, et c'est à maintenir.** Chaque menu est
comparé à l'accueil *de sa langue*, et le lien de confidentialité est reconnu
sous ses deux orthographes (`confidentialite` et `privacy`). Sans cela, les
douze pages de `en/` remontaient trente-trois constats, tous faux — un audit
qui crie au loup cesse d'être lu, ce qui est pire que pas d'audit. **Une
troisième langue demanderait le même traitement** : ajouter son accueil à
`DEPART` et l'enseigner à `langue()`.

---

## Style

**Les commentaires expliquent le pourquoi, jamais le quoi.** Le code dit déjà ce
qu'il fait ; un commentaire utile porte la décision, l'alternative écartée ou le
piège évité. Écrire dans le style du fichier environnant.

Le JavaScript est en **ES5 dans une IIFE** (`var`, `function`, pas de module) —
c'est la convention de tous les fichiers du site, la suivre plutôt que
d'introduire une syntaxe plus récente au cas par cas.
