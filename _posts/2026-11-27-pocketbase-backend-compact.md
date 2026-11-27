---
title: "PocketBase : un backend compact pour un petit projet"
date: 2026-11-27 08:30:00 -0500
categories: [veille, backend]
tags: [pocketbase, sqlite, backend]
description: "Présentation de PocketBase, de son architecture et du parcours de cinq articles consacré à un prêt d'équipement."
pin: true
image: /assets/img/posts/pocketbase-backend-compact/pocketbase-console.png
---

Un petit projet a-t-il besoin d'un serveur applicatif complet, d'une base distante et d'une équipe pour les exploiter? PocketBase propose une autre voie : un exécutable unique qui réunit une base SQLite, une API, l'authentification et une console Web. Cette simplicité est attirante pour un prototype ou un service interne. Elle mérite pourtant une évaluation concrète avant de confier des données à l'outil.

Cette série observe PocketBase `0.40.6` sur Windows 11, avec PowerShell `5.1`, dans un scénario fictif de prêt d'équipement de laboratoire. Les comptes, les étiquettes d'inventaire et les prêts utilisés pendant les essais sont des données synthétiques. Le dépôt accompagne les observations avec un [tutoriel et des références dans le wiki](https://github.com/Steve-tiogo/5sh-tp4/wiki).

## Ce que PocketBase regroupe

PocketBase est un backend open source construit autour d'une base SQLite intégrée. Le processus expose une API REST, gère les collections et les comptes, permet de téléverser des fichiers et publie des événements temps réel. Une console d'administration Web sert à inspecter les collections et leurs enregistrements. Le déploiement de base n'exige ni serveur de base de données séparé ni runtime applicatif ajouté au binaire.

```mermaid
flowchart LR
    client[Application Web ou mobile]
    api[API PocketBase]
    admin[Console d'administration]
    auth[Authentification et règles]
    sqlite[(SQLite dans pb_data)]
    files[Fichiers téléversés]

    client -->|REST et temps réel| api
    admin --> api
    api --> auth
    auth --> sqlite
    api --> files
```

Le schéma résume les composants observés, pas une promesse de haute disponibilité. Le fichier `pb_data` contient l'état local de l'application; le dossier `pb_migrations` peut versionner les changements de schéma. Ces deux éléments n'ont donc pas le même rôle ni la même politique Git.

![La console PocketBase présente l'équipement USB de démonstration et les champs de la collection](/assets/img/posts/pocketbase-backend-compact/pocketbase-console.png)

## Pour quel lecteur et quel projet?

PocketBase s'adresse notamment à une personne qui veut construire rapidement une application Web ou mobile et préfère appeler une API plutôt que maintenir immédiatement un backend sur mesure. Le scénario du laboratoire est volontairement modeste : consulter l'équipement disponible, créer deux comptes fictifs et vérifier que chaque emprunteur ne voit que son propre prêt. Ce cas met l'accent sur les règles d'accès, et pas seulement sur le fait qu'un enregistrement apparaisse dans une table.

Le format compact ne supprime pas les décisions d'architecture. Il faut toujours définir le modèle de données, sécuriser les règles, protéger les sauvegardes, décider où le service sera hébergé et tester les mises à jour. PocketBase avertit que sa compatibilité n'est pas garantie avant la version `1.0`; une équipe doit donc accepter de lire les notes de version et de vérifier ses migrations avant une mise à niveau.

## Le parcours de la série

Les articles progressent du contexte vers un avis, sans supposer qu'une alternative a été installée :

1. [Installation et premiers pas]({% post_url 2026-11-27-premiers-pas-pocketbase %}) — observations sur Windows, premières collections et erreur instructive.
2. [Règles d'accès]({% post_url 2026-11-27-regles-acces-pocketbase %}) — comparaison des règles verrouillée, ouverte et filtrée par propriétaire.
3. [PocketBase ou Supabase]({% post_url 2026-11-27-pocketbase-ou-supabase %}) — comparaison documentaire selon des critères annoncés.
4. [Avis pour un petit projet d'équipe]({% post_url 2026-11-27-pocketbase-petit-projet-equipe %}) — conditions où la simplicité aide et celles où elle devient une limite.

Le [README](https://github.com/Steve-tiogo/5sh-tp4) explique comment repartir d'un clone, et le [wiki](https://github.com/Steve-tiogo/5sh-tp4/wiki) garde les procédures et valeurs de référence à un seul endroit.

## Ce que cette série ne prétend pas démontrer

Les essais se déroulent sur un poste local et sur un jeu de données minuscule. Ils ne mesurent ni la charge, ni la disponibilité d'un serveur public, ni la sécurité d'une configuration de production. Le test de deux comptes aide à repérer une règle trop large; il ne remplace pas une revue de sécurité, des tests automatisés ou une sauvegarde hors site.

De même, les versions d'une technologie évoluent. Les commandes et comportements décrits ici sont ceux de `0.40.6`, alors que la documentation en ligne peut déjà afficher une version ultérieure. Avant de reproduire une étape, vérifier la version active et les notes de publication. Les pages [Collections](https://pocketbase.io/docs/collections/) et [API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/) sont les références utilisées pour expliquer les concepts.

## Sources

- [PocketBase `0.40.6` — notes de version](https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6)
- [PocketBase — introduction](https://pocketbase.io/docs/)
- [PocketBase — collections](https://pocketbase.io/docs/collections/)
- [PocketBase — règles d'accès et filtres](https://pocketbase.io/docs/api-rules-and-filters/)
