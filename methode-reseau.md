# Méthode : analyse du protocole réseau

Étude technique anonymisée autour d'un relais TCP local, du décodage de messages binaires et des identifiants vus par une application Windows.

## Parcourir le projet

- [Méthode réseau](#la-démarche) : observer, reconstruire, décoder et vérifier.
- [Identité Windows et HWID](identite-applicative.md) : empreinte, substitution et limites.
- `node demo.cjs` : démonstration du découpage des messages.
- `node identity-demo.cjs` : démonstration d'identités fictives, sans lecture ni modification du système.

## Vue d'ensemble

| Sujet | Ce qui est étudié | Ce qui est montré ici |
| --- | --- | --- |
| Transport | Relais TCP bidirectionnel | Schéma et explication du composant |
| Messages | Reconstruction et décodage binaire | Exercice synthétique vérifiable |
| Identité | Empreinte et substitution de valeurs | Comparaison de profils fictifs |
| Validation | Conservation des observations et traitement des erreurs | Tests locaux et limites explicites |

Le problème étudié : passer d'un flux d'octets à des échanges compréhensibles, en conservant le sens des messages et en distinguant les observations des hypothèses.

Cette présentation s'appuie sur la lecture des sources d'un projet personnel. Elle ne contient ni le client d'origine, ni ses captures, ni ses schémas de protocole. La démonstration jointe est une reconstruction pédagogique avec des données inventées.

## La démarche

### 1. Observer les deux sens de communication

Le composant étudié utilise un serveur TCP Node.js lié à la boucle locale. Il relaie les octets dans les deux sens et émet des événements contenant la direction, un horodatage et le port de destination.

```mermaid
flowchart LR
    C[Client] <--> P[Relais TCP local]
    P <--> S[Service amont local]
    P --> O[Observation des octets]
    O --> F[Reconstruction des messages]
    F --> D[Décodage et analyse]
```

Ce schéma décrit le composant examiné, pas l'ensemble du chemin réseau du projet d'origine. La lecture d'un relais local ne suffit pas à établir comment le client a été redirigé vers lui.

### 2. Reconstruire les messages

Une réception TCP ne correspond pas nécessairement à un message : elle peut en contenir une partie ou plusieurs à la fois. Le décodeur examiné accumule les octets, lit une longueur puis attend que le corps soit complet avant de le transmettre à l'analyse.

Il faut notamment vérifier les messages fragmentés, les messages regroupés et les longueurs incohérentes. Une perte de synchronisation doit rester visible ; interpréter des octets au hasard comme un message valide donnerait de faux résultats.

### 3. Décoder sans inventer le sens

Le code utilise protobufjs et prévoit une lecture de champs binaires lorsque le schéma complet n'est pas disponible. Reconnaître un entier ou une chaîne n'explique pas encore sa fonction.

La méthode consiste à rapprocher les messages d'un scénario précis, à comparer plusieurs observations et à conserver les types inconnus comme inconnus. Une étiquette saisie à la main reste une hypothèse.

### 4. Vérifier par réanalyse

Les tests consultés couvrent notamment :

- la conservation de l'ordre et de la direction lors de l'import ;
- la cohérence entre différents formats d'export ;
- le signalement des données tronquées et des enveloppes incohérentes ;
- la distinction entre une entrée brute et sa représentation décodée ;
- le refus de transformer un nom fourni par l'utilisateur en preuve du type de message.

Ces tests ont été lus pour cette étude, pas exécutés ici. Ils décrivent les vérifications prévues dans le projet source.

## Exemple reproductible

```bash
node demo.cjs
```

La démonstration vérifie un cadrage binaire simple, avec fragmentation et regroupement de messages. Elle ne crée aucune connexion et ne reproduit pas le protocole d'origine. Son format est volontairement réduit : longueur sur deux octets, puis texte UTF-8.

## Ce que ce travail permet de montrer

- Compréhension de TCP comme flux d'octets.
- Séparation du transport, du décodage et de l'interprétation.
- Lecture de formats binaires et gestion des messages incomplets.
- Utilisation de scénarios et de tests pour vérifier une interprétation.

## Limites

Le terme MITM désigne ici le principe d'un intermédiaire qui observe les échanges. Cette étude ne démontre ni un déchiffrement TLS, ni un contournement de certificat, ni une vulnérabilité du service étudié.

Le contexte d'autorisation des essais d'origine n'est pas établi par les fichiers examinés : ce travail n'est donc pas présenté comme un pentest mandaté. L'exemple public est autonome et synthétique. Le nom de l'application et ses données sont omis pour limiter les informations exposées ; cela ne change pas la nature des travaux.
