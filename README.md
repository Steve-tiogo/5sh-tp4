# PocketBase en pratique

Ce dépôt documente PocketBase `0.40.6` à partir d'un scénario de prêt d'équipement de laboratoire. Il contient un README de démarrage, un wiki de référence et un blogue technique construit avec Chirpy.

[![Build and Deploy](https://github.com/Steve-tiogo/5sh-tp4/actions/workflows/pages-deploy.yml/badge.svg)](https://github.com/Steve-tiogo/5sh-tp4/actions/workflows/pages-deploy.yml)
[![Qualité de la documentation](https://github.com/Steve-tiogo/5sh-tp4/actions/workflows/qualite.yml/badge.svg)](https://github.com/Steve-tiogo/5sh-tp4/actions/workflows/qualite.yml)

**Publications :** [Blogue PocketBase](https://Steve-tiogo.github.io/5sh-tp4/) · [Wiki PocketBase](https://github.com/Steve-tiogo/5sh-tp4/wiki)

## Sommaire

- [Prérequis](#prérequis)
- [Démarrage rapide](#démarrage-rapide)
- [Structure du dépôt](#structure-du-dépôt)
- [Publication du blogue](#publication-du-blogue)
- [Personnalisation du thème](#personnalisation-du-thème)
- [Contrôle qualité](#contrôle-qualité)
- [Fonctionnement](#fonctionnement)
- [Licences et crédits](#licences-et-crédits)
- [Utilisation de l'IA](#utilisation-de-lia)
- [Sources](#sources)

## Prérequis

| Outil | Version vérifiée | Utilisation |
|---|---|---|
| Windows | Windows 11, 64 bits | Poste utilisé pour les essais |
| PowerShell | `5.1.26100.9711` | Commandes du tutoriel et appels REST |
| Git | `2.55.0.windows.3` ou plus récent | Cloner et publier le dépôt |
| PocketBase | `0.40.6`, Windows x64 | Serveur et console d'administration |
| Ruby | `3.4` | Facultatif : aperçu local du blogue avec Jekyll |

Ruby n'est pas nécessaire pour publier : GitHub Actions construit le site. Ruby n'était pas installé sur le poste de vérification; la construction locale du blogue n'a donc pas été exécutée.

## Démarrage rapide

Les commandes suivantes sont destinées à PowerShell. Elles téléchargent l'exécutable officiel dans un dossier ignoré par Git; elles ne téléchargent ni ne publient la base de données.

```powershell
git clone https://github.com/Steve-tiogo/5sh-tp4.git
Set-Location .\5sh-tp4\pocketbase
Invoke-WebRequest -UseBasicParsing `
  -Uri 'https://github.com/pocketbase/pocketbase/releases/download/v0.40.6/pocketbase_0.40.6_windows_amd64.zip' `
  -OutFile '.\pocketbase_0.40.6_windows_amd64.zip'
Expand-Archive -Path '.\pocketbase_0.40.6_windows_amd64.zip' -DestinationPath '.'
.\pocketbase.exe serve --http=127.0.0.1:8090
```

Laissez le serveur ouvert. Dans un navigateur, ouvrez <http://127.0.0.1:8090/_/> et créez un compte superutilisateur fictif pour votre poste. N'inscrivez jamais le mot de passe dans un fichier du dépôt. Les migrations versionnées créent les collections `equipment`, `lab_users` et `loans` au premier démarrage. Elles devraient apparaître dans **Collections**. Consultez le [tutoriel du wiki](https://github.com/Steve-tiogo/5sh-tp4/wiki/Tutoriel-premiers-pas) pour créer un premier équipement et vérifier le résultat.

## Structure du dépôt

```text
5sh-tp4/
├── .github/workflows/       Construction Pages et contrôle de la documentation
├── _config.yml              Configuration de Jekyll, du français et du blogue
├── _data/origin/cors.yml    Polices et ressources externes de Chirpy
├── _posts/                  Les cinq articles de la série
├── _tabs/                   Pages À propos et Documentation
├── assets/css/              Couleurs et polices du thème
├── assets/img/favicons/     Icônes du thème
├── assets/img/posts/        Captures du tableau de bord PocketBase
├── pocketbase/pb_migrations/ Schéma reproductible des collections
├── .gitignore               Exclut la base locale et les exécutables
└── README.md                Démarrage rapide et index des livrables
```

Le wiki est publié comme dépôt GitHub distinct, `5sh-tp4.wiki.git`. Il contient le tutoriel, les guides, les références, les explications, le dépannage et le glossaire.

## Publication du blogue

Le dépôt doit rester public et GitHub Pages doit utiliser **GitHub Actions** comme source. Vérifier ce réglage dans **Settings → Pages → Build and deployment → Source** avant le premier déploiement. Un `git push` sur `main` déclenche **Build and Deploy** : Ruby 3.4 installe les dépendances, Jekyll construit le site, HTML-Proofer vérifie le HTML, puis GitHub Pages publie le résultat. Le site est à l'adresse [Steve-tiogo.github.io/5sh-tp4](https://Steve-tiogo.github.io/5sh-tp4/).

Pour un aperçu local facultatif, installer Ruby `3.4`, puis suivre les commandes de [Jekyll et du thème Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy/wiki). Les fichiers du blogue se modifient dans Git; aucun fichier n'est édité directement dans l'interface Pages.

## Personnalisation du thème

Les couleurs sont définies dans `assets/css/jekyll-theme-chirpy.scss`. Le tableau indique le contraste des couleurs de texte et de lien sur leur arrière-plan, calculé selon la formule WCAG. Les six couples dépassent `4.5:1`, seuil WCAG AA pour du texte courant.

| Mode | Couleur de texte | Arrière-plan | Contraste | Couleur de lien | Contraste |
|---|---|---|---:|---|---:|
| Clair | `#1E293B` | `#F7F5EF` | `13.42:1` | `#0F766E` | `5.02:1` |
| Clair, accent | `#9A3412` | `#F7F5EF` | `6.70:1` | — | — |
| Sombre | `#F3F4F6` | `#111827` | `16.12:1` | `#5EEAD4` | `11.99:1` |
| Sombre, accent | `#FDBA74` | `#111827` | `10.52:1` | — | — |

Les polices sont **Inter** pour le corps et **Lora** pour les titres; leurs adresses sont regroupées dans `_data/origin/cors.yml`. La licence des polices Google Fonts est indiquée sur leurs fiches respectives.

## Contrôle qualité

Deux workflows sont fournis :

| Workflow | Vérifications | En cas d'échec |
|---|---|---|
| [Build and Deploy](https://github.com/Steve-tiogo/5sh-tp4/actions/workflows/pages-deploy.yml) | Jekyll, liens internes du site construit avec HTML-Proofer, déploiement Pages | Ouvrir le journal de l'étape rouge; corriger, puis pousser de nouveau |
| [Qualité de la documentation](https://github.com/Steve-tiogo/5sh-tp4/actions/workflows/qualite.yml) | markdownlint sur le README, les articles et les pages du wiki; lychee sur les liens du README et du wiki | Corriger la syntaxe ou l'adresse; relancer après un changement du wiki si `gollum` n'a pas déclenché le workflow |

Le dépôt du wiki est séparé du dépôt principal. Si une modification du wiki ne déclenche pas **Qualité de la documentation**, lancer **Actions → Qualité de la documentation → Run workflow**. Un résultat vert valide les règles automatisées, pas l'exactitude des étapes : le test par un lecteur demeure nécessaire.

## Fonctionnement

```mermaid
flowchart LR
    poste[Poste de travail]
    depot[Dépôt public 5sh-tp4]
    wiki[Dépôt 5sh-tp4.wiki]
    qualite[Workflow Qualité de la documentation]
    build[Workflow Build and Deploy]
    pages[Blogue GitHub Pages]
    readme[Page GitHub avec README]
    wikiPage[Onglet Wiki]

    poste -->|git push| depot
    poste -->|git push| wiki
    depot --> readme
    depot --> build --> pages
    depot --> qualite
    wiki --> wikiPage
    wiki --> qualite
```

## Licences et crédits

PocketBase est distribué sous licence [MIT](https://github.com/pocketbase/pocketbase/blob/master/LICENSE.md). Le thème [Jekyll Theme Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) et son gabarit [Chirpy Starter](https://github.com/cotes2020/chirpy-starter) sont également sous licence MIT. Le code du thème reste celui de ses auteurs; ce dépôt ne contient que sa configuration et ses personnalisations.

## Utilisation de l'IA

OpenCode, avec le modèle DeepSeek V4.1 Flash, a aidé à structurer et relire les documents, à rechercher des erreurs de Markdown et à assister les essais décrits dans ce dépôt. Les résultats annoncés ont été vérifiés avec PocketBase `0.40.6` sur Windows 11 et PowerShell `5.1`; les mots de passe de test et les données locales ne sont pas publiés. Les sources techniques sont citées ci-dessous et dans les articles concernés. Le contenu final demeure sous la responsabilité de l'auteur.

## Sources

- [PocketBase `0.40.6` — version publiée](https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6)
- [PocketBase — introduction et installation](https://pocketbase.io/docs/)
- [PocketBase — collections](https://pocketbase.io/docs/collections/)
- [PocketBase — règles d'accès et filtres](https://pocketbase.io/docs/api-rules-and-filters/)
- [PocketBase — API Records](https://pocketbase.io/docs/api-records/)
- [PocketBase — migrations JavaScript](https://pocketbase.io/docs/js-migrations/)
- [PocketBase — sauvegarde et restauration](https://pocketbase.io/docs/going-to-production/#backup-and-restore)
- [Chirpy Starter](https://github.com/cotes2020/chirpy-starter)
- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)
- [Google Fonts — Lora](https://fonts.google.com/specimen/Lora)
- [Guide Chirpy — démarrer](https://github.com/cotes2020/jekyll-theme-chirpy/blob/master/_posts/2019-08-09-getting-started.md)
- [Guide Chirpy — écrire un article](https://github.com/cotes2020/jekyll-theme-chirpy/blob/master/_posts/2019-08-08-write-a-new-post.md)
- [GitHub Pages — configurer une source de publication](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [W3C — contraste minimum WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
