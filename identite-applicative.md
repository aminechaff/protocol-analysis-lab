# Identité applicative et HWID

## La question étudiée

Que voit une application lorsqu'elle demande un identifiant de machine ? Et que change réellement la substitution de cette valeur ?

Dans les sources examinées, deux mécanismes distincts apparaissent : le calcul d'une empreinte d'installation et l'interception de certaines lectures d'identifiants dans un processus.

## 1. Calcul d'une empreinte

Un module lit un identifiant d'installation Windows, le normalise et calcule une empreinte SHA-256 avec un préfixe propre à l'application. Il prévoit aussi le cas où la lecture échoue.

L'empreinte représente ici une entrée logicielle. Ce n'est pas une preuve de l'identité physique du matériel. Hacher un identifiant ne garantit pas non plus l'anonymat : une valeur stable peut permettre de rapprocher plusieurs sessions.

## 2. Substitution des valeurs vues par un processus

Le composant natif contient des interceptions de lectures associées à l'identifiant d'installation, aux interfaces réseau et au numéro de série de volume. Des valeurs configurées sont renvoyées à la place des résultats habituels.

```mermaid
flowchart LR
    A[Application] --> L[Lecture d'identifiant]
    L --> I[Interception dans le processus]
    P[Profil de valeurs] --> I
    I --> R[Valeur présentée à l'application]
```

Il s'agit d'une substitution de réponses au niveau du processus. Les portions examinées ne démontrent pas une réécriture globale des identifiants Windows, une modification matérielle ou une couverture de toutes les sources d'identification.

Le projet comprend également un harnais de test qui fournit des identifiants fictifs au lancement. Sa présence montre une méthode de configuration des essais ; elle ne prouve pas, à elle seule, que toutes les interceptions fonctionnent. Ce harnais n'a pas été exécuté pour cette présentation.

## 3. Comment vérifier correctement

Pour une expérimentation reproductible sur une application de test maîtrisée :

1. Définir précisément la valeur lue et le composant qui la consomme.
2. Établir une observation de référence.
3. Faire varier une seule entrée fictive à la fois.
4. Vérifier la stabilité des résultats et la séparation entre deux instances.
5. Tester une valeur absente ou invalide.
6. Vérifier le retour au comportement de référence après l'essai.

Cette liste est un protocole de validation proposé, pas un compte rendu de tests tous réalisés dans le projet source.

## Démonstration publique

```bash
node identity-demo.cjs
```

L'exemple utilise une fonction de lecture remplaçable et deux profils inventés. Il illustre la distinction entre la source d'une identité et son empreinte, ainsi que les tests de stabilité et de séparation.

Il ne contient ni interception d'API Windows, ni modification du registre, ni injection dans un processus. C'est une reconstruction pédagogique, pas un extracteur ou un changeur de HWID.

## Ce que j'en retiens

La valeur d'un identifiant dépend de sa source et de la manière dont il est lu. Modifier ce qu'un processus observe ne signifie pas modifier toute la machine. Une empreinte stable reste également un identifiant à protéger.

Ce travail peut servir à expliquer la frontière entre système, processus et application. Il ne démontre pas le contournement réussi d'une licence, d'un bannissement ou d'une protection tierce.
