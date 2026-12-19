"""Régénère /llms.txt à partir du sitemap : chaque page indexable avec son titre et sa méta-description.

Usage, depuis la racine du site : python3 outils/faire-llms.py
À relancer quand une page entre au sitemap, ou quand un titre ou une description change :
llms.txt recopie ces textes, il ne les invente pas. Aucun nom de personne (anonymat du propriétaire).
"""
import html, re

DEF_FR = ("AgenIA est un éditeur de logiciels IA et une agence d'automatisation pour les PME et ETI, établi à Desingy "
          "(Haute-Savoie), entre Annecy et Genève : six logiciels métier (Margeo, Prospeo, Keo, Planeo, Payo, Sales Hub), "
          "du développement sur mesure, et un audit gratuit de 30 minutes pour commencer.")
DEF_EN = ("AgenIA is a French publisher of AI software and an automation agency for small and mid-sized companies, based "
          "in Desingy (Haute-Savoie), between Annecy and Geneva: six business applications, bespoke development, and a "
          "free 30-minute audit to get started.")
LOGICIELS = [
    ("Margeo", "marges et coût de revient en restauration", "https://margeo.agenia.pro"),
    ("Prospeo", "prospection commerciale B2B", "https://prospeo.agenia.pro"),
    ("Keo", "gestion d'agence immobilière", "https://keo.agenia.pro"),
    ("Planeo", "projet de construction en 3D sur son terrain", "https://planeo.agenia.pro"),
    ("Payo", "paie des prestataires depuis Google Sheets", "https://payo.agenia.pro"),
    ("Sales Hub", "agents IA de vente B2B", "https://sales-hub.agenia.pro"),
]

def infos(url):
    chemin = url.replace("https://www.agenia.pro/", "") or "index.html"
    if chemin.endswith("/"):
        chemin += "index.html"
    page = open(chemin, encoding="utf-8").read()
    titre = html.unescape(re.search(r"<title>(.*?)</title>", page, re.S).group(1)).strip()
    description = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', page).group(1)).strip()
    return titre, description

urls = re.findall(r"<loc>(https://www\.agenia\.pro/[^<]*)</loc>", open("sitemap.xml", encoding="utf-8").read())
lignes = ["# AgenIA", "", "> " + DEF_FR, "> " + DEF_EN, "",
          "- Audit gratuit de 30 minutes / free 30-minute audit : https://zcal.co/agenia/Rdv30min",
          "- Contact : contact@agenia.pro", "", "## Logiciels / Software", ""]
lignes += [f"- {nom} — {quoi} : {lien}" for nom, quoi, lien in LOGICIELS]
lignes += ["", "## Pages en français", ""]
lignes += ["- [{}]({}) : {}".format(*((lambda u, i: (i[0], u, i[1]))(u, infos(u)))) for u in urls if "/en/" not in u]
lignes += ["", "## Pages in English", ""]
lignes += ["- [{}]({}): {}".format(*((lambda u, i: (i[0], u, i[1]))(u, infos(u)))) for u in urls if "/en/" in u]
open("llms.txt", "w", encoding="utf-8").write("\n".join(lignes) + "\n")
print(f"llms.txt : {len(urls)} pages")
