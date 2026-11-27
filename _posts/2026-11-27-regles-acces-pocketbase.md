---
title: "Règles d'accès PocketBase : trois états, trois effets"
date: 2026-11-27 09:30:00 -0500
categories: [veille, sécurité]
tags: [pocketbase, api, autorisation]
description: "Résultats vérifiés des essais de règles verrouillées, ouvertes et filtrées par propriétaire dans PocketBase 0.40.6."
---

Une collection peut-elle être protégée simplement en cachant son écran dans l'application? Non : un client peut appeler l'API directement. J'ai donc testé les règles d'accès de PocketBase `0.40.6` avec un équipement et deux comptes fictifs, puis comparé ce qui arrive quand une règle est verrouillée, vide ou écrite sous forme d'expression.

## Le chemin d'une requête

Une requête d'application arrive à l'API avec ou sans jeton. PocketBase identifie le compte associé au jeton, applique la règle de l'action demandée, puis filtre ou refuse les enregistrements. Un superutilisateur constitue une exception importante : ses requêtes contournent les règles des collections. Pour vérifier l'accès d'un membre, il faut donc utiliser un compte ordinaire.

```mermaid
flowchart TD
    client[Client REST]
    token{Jeton valide?}
    action[Action sur la collection]
    rule{Règle API}
    locked[Verrouillée : 403]
    blank[Vide : aucune restriction]
    filter[Expression : autoriser et filtrer]
    data[(Enregistrements SQLite)]

    client --> token --> action --> rule
    rule --> locked
    rule --> blank --> data
    rule --> filter --> data
```

## Résultats sur les règles de liste

PocketBase distingue cinq règles CRUD : `listRule`, `viewRule`, `createRule`, `updateRule` et `deleteRule`. Dans les essais, j'ai modifié `listRule` de `equipment` et interrogé `/api/collections/equipment/records` sans authentification. Avec la valeur `null` (verrouillée), la réponse était `403`, car seuls les superutilisateurs peuvent effectuer cette action. Avec une chaîne vide, la réponse était `200` et le visiteur anonyme obtenait l'équipement. Une règle vide n'est donc pas une règle qui refuse tout : elle ouvre l'action.

J'ai ensuite défini `@request.auth.id != ""`. La requête anonyme a reçu `200` avec zéro résultat, car la règle agit aussi comme filtre de liste. Un compte authentifié a reçu l'équipement. Cette différence entre une action bloquée et une liste filtrée est facile à manquer si l'on ne vérifie que le code HTTP.

## Deux comptes et propriété d'un prêt

La collection `loans` contient les champs `equipment` et `borrower`. La règle de liste et la règle d'affichage utilisent l'identifiant du compte authentifié :

```text
@request.auth.id != "" && borrower = @request.auth.id
```

Le compte de test Alex a reçu un prêt dans sa liste; le compte Camille a reçu le sien. Alex ne voyait pas le prêt de Camille. Une demande directe pour cet enregistrement par Alex a reçu `404`, résultat attendu pour une règle `viewRule` non satisfaite. Les observations étaient donc `1` prêt visible pour Alex, `1` pour Camille, et accès refusé au prêt de l'autre compte.

Les expressions sont définies dans les règles de collection, pas dans l'interface du client. Le fichier généré `pocketbase/pb_migrations/1795796521_collections_snapshot.js` conserve le schéma final; la page [Règles d'accès de chaque collection](https://github.com/Steve-tiogo/5sh-tp4/wiki/Reference-regles-acces) donne les valeurs complètes. Cette séparation aide à éviter de dupliquer la logique d'autorisation dans plusieurs écrans.

```text
"listRule": "@request.auth.id != \"\"",
"viewRule": "@request.auth.id != \"\" && borrower = @request.auth.id"
```
{: file="pocketbase/pb_migrations/1795796521_collections_snapshot.js"}

Un code `200` ne signifie donc pas toujours que la requête a reçu toute la collection : pour une liste, PocketBase peut répondre normalement tout en retirant les enregistrements non autorisés. À l'inverse, le `404` reçu pour le prêt d'autrui évite de confirmer à ce compte que l'enregistrement existe. Ces codes doivent être interprétés avec la règle réellement déclenchée, l'identité du client et le type d'action.

## Ce que le test ne garantit pas

Ces essais vérifient un cas de propriété simple, pas toutes les combinaisons possibles. Une relation mal configurée, une règle d'écriture oubliée ou un superutilisateur utilisé par mégarde peut rendre un test trompeur. Il faut examiner chaque action séparément, y compris la création et la modification, et essayer au moins un compte anonyme et deux comptes ordinaires. Les règles ne remplacent pas la validation des données.

La documentation officielle précise que les règles non vides servent à la fois d'autorisation et de filtre. Elle documente aussi les champs de requête disponibles, notamment `@request.auth.*` et `@request.body.*`. J'ai utilisé ces éléments pour expliquer le résultat, puis vérifié le comportement sur l'instance locale au lieu de me fier au seul diagramme.

## Sources

- [PocketBase — API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/)
- [PocketBase — API Records](https://pocketbase.io/docs/api-records/)
- [PocketBase — collections](https://pocketbase.io/docs/collections/)
