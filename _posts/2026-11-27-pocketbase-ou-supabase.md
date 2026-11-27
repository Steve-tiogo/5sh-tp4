---
title: "PocketBase ou Supabase pour un inventaire de laboratoire?"
date: 2026-11-27 10:00:00 -0500
categories: [veille, comparaison]
tags: [pocketbase, supabase, backend]
description: "Comparaison documentaire de PocketBase et Supabase selon le coût opérationnel, le modèle, les règles et la portabilité."
---

Pour un inventaire de laboratoire porté par une petite équipe, faut-il choisir PocketBase ou Supabase? Je n'ai pas installé Supabase : cette comparaison repose sur les documentations officielles et sur mes essais locaux de PocketBase `0.40.6`. Elle sert à orienter une évaluation, pas à déclarer un gagnant universel.

## Critères annoncés avant la comparaison

Je compare les deux solutions selon quatre critères qui comptent pour le scénario :

1. **Mise en route et exploitation** : combien de composants faut-il mettre en place et maintenir?
2. **Modèle et interface de données** : quelle base sous-jacente et quelle expérience de gestion sont proposées?
3. **Contrôle d'accès** : où s'expriment les permissions et comment tester leur portée?
4. **Portabilité et évolution** : que faut-il sauvegarder, versionner et vérifier lors d'une mise à niveau?

| Critère | PocketBase | Supabase |
|---|---|---|
| Mise en route | Un exécutable regroupe le serveur et la base SQLite intégrée; console d'administration incluse. | Ensemble de services autour de PostgreSQL, généralement consommés comme plateforme hébergée ou auto-hébergée. |
| Modèle | Collections et enregistrements, avec champs typés; migrations de collections versionnables. | PostgreSQL relationnel; schéma SQL, tables, vues et fonctions. |
| Contrôle d'accès | Règles de collections et filtres liés aux opérations CRUD; les superutilisateurs les contournent. | Politiques Row Level Security de PostgreSQL et contrôles d'accès des services. |
| Sauvegarde | Dossier `pb_data` et mécanismes de sauvegarde intégrés; la stratégie doit couvrir la base et les fichiers. | Sauvegardes et options dépendent du plan et de la façon d'héberger; export PostgreSQL pour l'auto-hébergement. |
| Portabilité | Binaire portable, mais l'équipe gère l'hébergement, la persistance, les mises à jour et la disponibilité. | PostgreSQL est un moteur répandu; les dépendances à des services gérés doivent être évaluées avant une migration. |

## Ce que l'essai PocketBase a réellement montré

Sur mon poste Windows, le lancement du serveur local a été rapide. J'ai pu créer des collections, associer les prêts à un compte, et confirmer avec deux identités fictives qu'une règle fondée sur `borrower = @request.auth.id` filtrait les résultats. L'API de PocketBase est directement accessible aux clients, et sa console réduit le travail de démarrage pour un prototype.

Cette expérience ne mesure pas le comportement de Supabase. La colonne Supabase résume les composants documentés par le projet : PostgreSQL, authentification, API et politiques RLS. Une comparaison honnête ne devrait pas confondre une fonctionnalité qu'une documentation décrit avec une performance que personne n'a mesurée dans ce TP. Pour choisir, il faudrait faire le même scénario de bout en bout sur les deux solutions, avec mêmes utilisateurs, mêmes règles, même volume de données et mêmes contraintes d'hébergement.

## Comment les critères orientent le choix

Pour un outil interne de faible portée ou un prototype, PocketBase peut réduire le nombre de services initiaux. La contrepartie est concentrée : une instance porte l'application et sa base, donc le propriétaire doit planifier la persistance, les sauvegardes, les mises à jour et la disponibilité. Son état local ne doit pas être confondu avec les migrations de schéma, ni commité dans un dépôt public.

Supabase peut convenir à une équipe qui veut s'appuyer sur PostgreSQL et sur une plateforme regroupant plusieurs services. En échange, il faut comprendre SQL, les politiques RLS et la configuration de chaque composant. L'offre hébergée simplifie certains aspects d'exploitation, mais ne supprime pas les décisions sur le coût, la résidence des données, les sauvegardes et les limites du service.

## Limites de cette comparaison

Les versions, forfaits, limites et fonctions des deux produits évoluent. Les pages officielles consultées décrivent leurs concepts, mais une décision d'achat ou de production doit vérifier les conditions actuelles. Je n'ai pas comparé le coût réel, la charge, la réplication, les contrôles d'organisation ni les outils d'observabilité. Je ne peux donc pas conclure que PocketBase est « meilleur » parce que son installation locale est rapide.

Ma recommandation provisoire est de tester PocketBase lorsqu'une équipe souhaite un prototype autonome, comprend la portée d'un déploiement sur un seul serveur et peut vérifier ses règles. J'évaluerais plutôt Supabase si le besoin implique une base PostgreSQL, une équipe déjà familière avec SQL ou une intégration approfondie à ses services. Les critères du tableau devraient être pondérés selon le projet, puis validés par un prototype comparable.

## Sources

- [PocketBase — introduction](https://pocketbase.io/docs/)
- [PocketBase — règles d'accès](https://pocketbase.io/docs/api-rules-and-filters/)
- [Supabase — documentation](https://supabase.com/docs)
- [Supabase — Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase — architecture](https://supabase.com/docs/guides/getting-started/architecture)
