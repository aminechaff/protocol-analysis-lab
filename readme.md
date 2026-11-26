# 🔎 Sous le capot

**Comprendre les échanges réseau et les identifiants vus par une application.**

Comment retrouver un message dans un flux d'octets ? Que voit un logiciel lorsqu'il demande l'identité d'une machine ? Ce dépôt présente ces deux sujets à partir d'un projet personnel, avec des exemples simplifiés pour les expliquer.

L'étude est anonymisée. Les démonstrations utilisent uniquement des données inventées et ne modifient pas le système.

## Le projet en une minute

| Sujet | Question | Ce que le dépôt montre |
| --- | --- | --- |
| Réseau | Comment passer des octets aux messages ? | Relais TCP, reconstruction et décodage |
| Identité / HWID | D'où vient l'identifiant vu par un logiciel ? | Lecture, empreinte et substitution de valeurs |
| Vérification | Comment éviter une mauvaise conclusion ? | Tests, cas incomplets et limites explicites |

## 🌐 Observer les échanges

Un relais se place entre deux composants et transmet leurs échanges. Une copie des octets sert à l'analyse.

```mermaid
flowchart LR
    C[Client] <--> P[Relais local]
    P <--> S[Service]
    P --> A[Reconstituer les messages]
    A --> D[Comprendre leur structure]
```

La difficulté : **TCP transporte un flux, pas des messages déjà découpés.** Un message peut arriver en plusieurs morceaux ; plusieurs messages peuvent aussi arriver ensemble.

→ [Lire la méthode réseau](methode-reseau.md)

## 🖥️ Comprendre l'identité applicative

Le terme HWID désigne un identifiant ou une empreinte liée à une machine. Dans le code étudié, il faut distinguer deux mécanismes : calculer une empreinte à partir d'une valeur, et remplacer certaines valeurs renvoyées à un processus.

**Changer ce qu'une application voit ne signifie pas changer le matériel.** L'étude explique cette différence et les limites des observations.

→ [Lire l'étude sur l'identité et le HWID](identite-applicative.md)

## ▶️ Essayer en local

Prérequis : une version récente de Node.js. Aucune dépendance à installer. Depuis le dossier du projet :

```bash
node demo.cjs
node identity-demo.cjs
```

| Démonstration | Vérifications |
| --- | --- |
| `demo.cjs` | Messages fragmentés, regroupés, tronqués et longueur invalide |
| `identity-demo.cjs` | Empreinte stable, normalisation, profils distincts et identité absente |

Chaque commande affiche `OK` si les vérifications passent. Aucun accès réseau n'est effectué et aucun identifiant réel n'est lu.

## Ce qui est montré — et ses limites

La méthode provient de la lecture de composants du projet d'origine. Les deux scripts sont des reconstructions pédagogiques, pas des extraits de son protocole ou de son système d'interception.

Les tests de ces scripts passent. Les tests du projet d'origine n'ont pas été exécutés pour cette présentation. Ce dépôt ne démontre ni un déchiffrement TLS, ni le contournement d'une protection ; il n'est pas présenté comme un pentest mandaté.

## Fichiers

```text
README.md                 Présentation et démarrage
methode-reseau.md         Démarche d'analyse réseau
identite-applicative.md   Étude HWID et limites
demo.cjs                 Exemple de reconstruction des messages
identity-demo.cjs        Exemple d'empreintes fictives
```
