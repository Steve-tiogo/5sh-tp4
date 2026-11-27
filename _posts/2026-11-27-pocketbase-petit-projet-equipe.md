---
title: "PocketBase convient-il à un petit projet d'équipe?"
date: 2026-11-27 10:30:00 -0500
categories: [veille, analyse]
tags: [pocketbase, équipe, architecture]
description: "Avis critique sur les forces, les limites et les cas d'usage de PocketBase après un essai local de prêt d'équipement."
---

PocketBase convient-il à un petit projet d'équipe? Après l'avoir essayé sur Windows 11 avec un inventaire de laboratoire fictif, ma réponse est « oui, sous certaines conditions ». Le mot important est *petit* : l'exercice a couvert un serveur local, trois collections, deux comptes et quelques enregistrements. Il n'a pas éprouvé une installation de production ni une charge réelle.

## Les forces observées

La première force est la faible friction de démarrage. Un exécutable lance le serveur, une console d'administration permet d'inspecter les collections, et une API fournit les opérations usuelles. Pour une personne qui veut vérifier une idée avant d'investir dans un backend sur mesure, ce parcours est efficace. Les migrations générées par PocketBase peuvent décrire les modifications du schéma et être partagées par Git.

La deuxième force est la proximité entre modèle et API. L'inventaire `equipment` et les prêts `loans` sont visibles dans la même interface. Une relation obligatoire entre équipement et prêt a aussi rendu la contrainte concrète : PocketBase a empêché la suppression d'un équipement référencé. Pour l'apprentissage, cette rétroaction est utile.

Enfin, les règles d'accès peuvent exprimer une contrainte de propriétaire. Deux comptes fictifs ont chacun vu leur prêt, sans pouvoir afficher celui de l'autre. Le test a rappelé qu'une règle d'API doit être vérifiée avec un compte ordinaire : les superutilisateurs contournent les règles, et une validation faite seulement dans l'interface peut donner un faux sentiment de sécurité.

## Les limites et les précautions

La concentration des composants dans une instance simplifie le début, mais elle place la responsabilité de sauvegarde et de disponibilité sur l'équipe. `pb_data` contient l'état de l'application; il ne faut ni l'ignorer dans sa stratégie de sauvegarde, ni le versionner dans le dépôt. Le dossier de migrations versionne le schéma, pas les enregistrements. Une sauvegarde isolée sur le même poste n'est pas une stratégie de reprise après sinistre.

La deuxième réserve est la maturité. PocketBase indique que la compatibilité complète n'est pas garantie avant `1.0`. Un projet qui dépend d'une version doit suivre les changements, tester les migrations sur une copie et pouvoir revenir à une sauvegarde. Un petit binaire ne signifie pas un risque opérationnel nul.

Enfin, les règles d'accès demandent de la discipline. `null` signifie verrouillé, une chaîne vide ouvre l'action, et une expression filtre ou autorise selon le contexte. La différence est cruciale; confondre vide et verrouillé peut publier des données. Il faut vérifier lecture, création, modification et suppression, avec des tests anonymes et des comptes distincts. Le test de ce TP n'est pas un audit de sécurité.

## Cas d'usage recommandés et déconseillés

Je recommanderais PocketBase pour un prototype pédagogique, un outil interne modeste ou une application dont l'équipe peut héberger et sauvegarder elle-même l'instance. Il est particulièrement intéressant lorsque la rapidité d'essai, le schéma simple et une API immédiate comptent plus que l'orchestration de plusieurs services.

Je le déconseillerais comme choix automatique pour un service critique, une application à forte disponibilité, un système soumis à des exigences de conformité non étudiées ou une équipe qui ne peut pas assurer les mises à jour et les restaurations. Dans ces cas, il faut comparer les architectures, les responsabilités d'exploitation et les garanties disponibles, puis tester une solution adaptée au contexte.

## Mon avis et ses limites

Pour le scénario de prêt d'équipement, PocketBase est convaincant comme environnement de démonstration et comme candidat de prototype. Le temps gagné au départ est réel dans l'essai. Il ne suffit pas à décider d'un déploiement : il reste à tester une restauration dans l'environnement cible, à documenter les responsabilités de l'équipe et à faire relire les règles par une autre personne.

Cet avis est limité à `0.40.6`, à Windows 11 et à une base minuscule. Je n'ai pas testé Supabase en parallèle, mesuré la performance, configuré HTTPS, ni éprouvé une panne de disque. L'article doit donc être lu comme une décision provisoire avec ses limites, pas comme une recommandation universelle. Le [wiki](https://github.com/Steve-tiogo/5sh-tp4/wiki) contient les procédures qui permettent à un pair de refaire les essais.

## Sources

- [PocketBase — introduction et avertissement de compatibilité](https://pocketbase.io/docs/)
- [PocketBase — règles d'accès et filtres](https://pocketbase.io/docs/api-rules-and-filters/)
- [PocketBase — sauvegarde et restauration](https://pocketbase.io/docs/going-to-production/#backup-and-restore)
- [PocketBase `0.40.6` — notes de version](https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6)
