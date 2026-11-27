---
title: "Installer PocketBase : mon premier essai sur Windows"
date: 2026-11-27 09:00:00 -0500
categories: [veille, expérimentation]
tags: [pocketbase, windows, powershell]
description: "Retour d'expérience sur le lancement de PocketBase 0.40.6 et une erreur causée par une relation obligatoire."
---

Comment se passe le premier contact avec PocketBase lorsqu'on part d'un dossier vide? J'ai suivi le parcours sur Windows 11, PowerShell `5.1.26100.9711`, Git `2.55.0.windows.3` et PocketBase `0.40.6` pour préparer un petit inventaire de laboratoire. Je voulais d'abord obtenir un serveur local, puis constater si les migrations du projet suffisaient à faire apparaître les collections.

## Le démarrage sans dépendance de serveur

J'ai téléchargé l'archive Windows x64 de la version `0.40.6`, extrait `pocketbase.exe` dans le dossier `pocketbase/` et lancé `serve` sur l'interface locale `127.0.0.1:8090`. Le téléchargement a été vérifié avec `pocketbase.exe --version`; le résultat était `pocketbase.exe version 0.40.6`. En ouvrant `http://127.0.0.1:8090/_/`, j'ai pu créer un compte superutilisateur de test et accéder à la console.

Le démarrage a aussi produit `pb_data/` et utilisé les migrations placées dans `pb_migrations/`. La console affichait `equipment`, `lab_users` et `loans`. `equipment` décrit les articles, `lab_users` est une collection d'authentification, et `loans` relie un équipement à un emprunteur. Ce dernier détail a été important : un schéma n'est pas seulement un ensemble de noms de champs, il encode aussi les contraintes entre les objets.

## Une erreur utile plutôt qu'un écran vide

J'ai créé un microphone fictif et deux comptes fictifs pour vérifier les règles de prêt. Pendant le nettoyage, j'ai tenté de supprimer l'équipement avant les prêts qui le référenciaient. PocketBase a refusé l'opération avec la réponse complète suivante :

```text
{"data":{},"message":"Failed to delete record. Make sure that the record is not part of a required relation reference.","status":400}
```

La cause était la relation obligatoire `loans.equipment`. L'équipement était encore utilisé par un prêt; le supprimer aurait laissé ce prêt sans cible. La solution immédiate a été de supprimer d'abord les prêts de démonstration, puis l'équipement. Pour un vrai système, il faudrait en plus choisir une politique de cycle de vie explicite : conserver l'historique, marquer un équipement hors service ou autoriser une suppression en cascade uniquement si cela correspond au besoin.

Cette erreur était plus informative qu'une simple absence de résultat. Le code HTTP `400` et le texte de validation distinguaient une contrainte de données d'un problème de port ou d'authentification. Je l'ai reprise dans le [guide de dépannage du wiki](https://github.com/Steve-tiogo/5sh-tp4/wiki/Depannage), avec la cause et la procédure de correction.

## Ce que le premier essai m'a appris

PocketBase met vite en évidence la frontière entre un superutilisateur et un compte d'application. Le superutilisateur peut administrer toutes les collections; il ne constitue donc pas un bon compte pour tester les droits ordinaires. Pour A7, j'ai utilisé deux comptes de la collection `lab_users`, chacun avec son propre prêt. Le [résultat du test des règles](https://github.com/Steve-tiogo/5sh-tp4/wiki/Guide-verifier-les-regles-d-acces) est reproductible sans connaître les mots de passe de ces comptes : ils ne sont pas publiés.

Un autre point d'attention concerne la version. La documentation en ligne suit PocketBase courant, tandis que l'essai porte sur `0.40.6`. J'ai gardé le numéro de version, les commandes et les erreurs observées dans les notes plutôt que de supposer qu'une capture de documentation actuelle décrivait exactement le binaire testé. Le dossier `pb_data` contient l'état et les fichiers de l'application; il est ignoré par Git. Les migrations générées, elles, sont conservées pour reproduire le schéma.

Ce parcours n'a pas installé Ruby. Le blogue sera construit par GitHub Actions; Ruby `3.4` ne serait requis que pour un aperçu local avec Jekyll. Pour reproduire l'installation PocketBase et voir les collections, utiliser le [tutoriel du wiki](https://github.com/Steve-tiogo/5sh-tp4/wiki/Tutoriel-premiers-pas) et le [démarrage rapide du README](https://github.com/Steve-tiogo/5sh-tp4).

## Bilan provisoire

Mon impression est que PocketBase rend l'expérimentation peu intimidante : l'exécutable, l'API et le tableau de bord sont disponibles rapidement. Ce premier succès ne prouve pas que le service est prêt pour la production. Les règles, le cycle de vie des enregistrements, les sauvegardes et les mises à niveau demandent encore des décisions. Un prochain test par un pair devrait aussi vérifier que les étapes restent compréhensibles sur un poste neuf.

## Sources

- [PocketBase `0.40.6` — notes de version](https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6)
- [PocketBase — introduction et installation](https://pocketbase.io/docs/)
- [PocketBase — API Records](https://pocketbase.io/docs/api-records/)
- [PocketBase — sauvegarde et restauration](https://pocketbase.io/docs/going-to-production/#backup-and-restore)
