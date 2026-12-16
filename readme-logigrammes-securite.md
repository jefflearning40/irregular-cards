# Irregular Cards — Logigrammes de sécurité

**Date :** 16 décembre 2026  
**Document associé :** `readme-audit.md` — 28 tests validés.

Ces logigrammes décrivent le fonctionnement du backend de sécurité administrateur. Ils complètent le registre d’audit sans constituer une certification exhaustive. La révocation après changement d’adresse et celle des défis 2FA en attente sont représentées conformément au mécanisme prévu, mais n’ont pas été testées séparément.

## 1. Connexion administrateur et double authentification

```mermaid
flowchart TD
    A([Début]) --> B[Saisie e-mail et mot de passe]
    B --> C{Identifiants corrects ?}
    C -->|Non| X[Refus 401]
    C -->|Oui| D[Création du défi 2FA avec version de session]
    D --> E[Envoi du code par e-mail]
    E --> F[Saisie du code]
    F --> G{Défi valide et non expiré ?}
    G -->|Non| X
    G -->|Oui| H{Version identique à MySQL ?}
    H -->|Non| X
    H -->|Oui| I{Code correct ?}
    I -->|Non| X
    I -->|Oui| J[Consommation du défi]
    J --> K{Version toujours valide ?}
    K -->|Non| X
    K -->|Oui| L[Délivrance du JWT]
    L --> M([Accès administrateur])
    classDef refus fill:#fce4e4,stroke:#b91c1c,color:#721c24
    classDef succes fill:#dcfce7,stroke:#15803d,color:#14532d
    class X refus
    class L,M succes
```

Le parcours représenté est celui de la double authentification par e-mail, utilisé pendant les tests.

## 2. Modification des informations personnelles

```mermaid
flowchart TD
    A([MON COMPTE]) --> B[Modification du nom ou du prénom]
    B --> C{Session administrateur valide ?}
    C -->|Non| X[Accès refusé]
    C -->|Oui| D[Saisie du mot de passe actuel]
    D --> E{Mot de passe correct ?}
    E -->|Non| X
    E -->|Oui| F[Création du défi de sécurité]
    F --> G[Envoi du code par e-mail]
    G --> H[Saisie du code]
    H --> I{Défi, données, mot de passe et code valides ?}
    I -->|Non| X
    I -->|Oui| J[Mise à jour MySQL]
    J --> K[Invalidation du défi]
    K --> L[Notification par e-mail]
    L --> M([Session conservée])
    classDef refus fill:#fce4e4,stroke:#b91c1c,color:#721c24
    classDef succes fill:#dcfce7,stroke:#15803d,color:#14532d
    class X refus
    class J,M succes
```

## 3. Modification de l’adresse e-mail

```mermaid
flowchart TD
    A([Demande de changement]) --> B[Saisie de la nouvelle adresse et du mot de passe]
    B --> C{Session et mot de passe valides ?}
    C -->|Non| X[Modification refusée]
    C -->|Oui| D{Nouvelle adresse disponible ?}
    D -->|Non| X
    D -->|Oui| E[Création de deux codes distincts]
    E --> F[Code 1 envoyé à l'adresse actuelle]
    E --> G[Code 2 envoyé à la nouvelle adresse]
    F --> H[Saisie des deux codes]
    G --> H
    H --> I{Défi et paramètres valides ?}
    I -->|Non| X
    I -->|Oui| J{Mot de passe et deux codes corrects ?}
    J -->|Non| X
    J -->|Oui| K[Enregistrement de la nouvelle adresse]
    K --> L[Invalidation des défis et révocation des sessions]
    L --> M[Notification à l'ancienne adresse]
    M --> N([Nouvelle connexion nécessaire])
    classDef refus fill:#fce4e4,stroke:#b91c1c,color:#721c24
    classDef succes fill:#dcfce7,stroke:#15803d,color:#14532d
    class X refus
    class K succes
```

## 4. Modification du mot de passe

```mermaid
flowchart TD
    A([Demande de modification]) --> B[Saisie du mot de passe actuel et du nouveau]
    B --> C{Session administrateur valide ?}
    C -->|Non| X[Modification refusée]
    C -->|Oui| D{Nouveau mot de passe conforme ?}
    D -->|Non| X
    D -->|Oui| E{Mot de passe actuel correct ?}
    E -->|Non| X
    E -->|Oui| F[Création du défi de sécurité]
    F --> G[Envoi du code par e-mail]
    G --> H[Saisie du code]
    H --> I{Défi, paramètres, mot de passe et code valides ?}
    I -->|Non| X
    I -->|Oui| J[Hachage du nouveau mot de passe avec bcrypt]
    J --> K[Enregistrement dans MySQL]
    K --> L[Révocation des sessions JWT et invalidation des défis]
    L --> M[Notification de sécurité]
    M --> N([Nouvelle connexion nécessaire])
    classDef refus fill:#fce4e4,stroke:#b91c1c,color:#721c24
    classDef succes fill:#dcfce7,stroke:#15803d,color:#14532d
    class X refus
    class K succes
```

## 5. Gestion des tentatives incorrectes

```mermaid
flowchart TD
    A([Demande de sécurité]) --> B{Compte temporairement bloqué ?}
    B -->|Oui| C[Refus 429]
    B -->|Non| D{Identifiants de confirmation corrects ?}
    D -->|Oui| E[Poursuite de la procédure]
    D -->|Non| F[Incrémentation du compteur]
    F --> G{Cinq tentatives comptabilisées ?}
    G -->|Non| H[Refus 401]
    H --> A
    G -->|Oui| I[Invalidation du défi]
    I --> J[Blocage pendant 15 minutes]
    J --> C
    C --> K{Délai écoulé ?}
    K -->|Non| C
    K -->|Oui| L[Nouvelle demande autorisée]
    L --> A
    classDef refus fill:#fce4e4,stroke:#b91c1c,color:#721c24
    classDef succes fill:#dcfce7,stroke:#15803d,color:#14532d
    class C,H,J refus
    class E,L succes
```

Ce compteur concerne les échecs comptabilisés par le service de sécurité du compte, et non toutes les erreurs HTTP ni toutes les tentatives de connexion 2FA.

## 6. Révocation des sessions JWT

```mermaid
flowchart TD
    A([Modification sensible réussie]) --> B[Incrémentation de version_session dans MySQL]
    B --> C[Invalidation des défis temporaires]
    C --> D[Ancien JWT : version 0]
    D --> E[Nouvelle requête vers une API protégée]
    E --> F{Signature et expiration valides ?}
    F -->|Non| X[Refus 401]
    F -->|Oui| G[Lecture de version_session dans MySQL]
    G --> H{Version JWT identique à MySQL ?}
    H -->|Non| I[Session révoquée - 401]
    H -->|Oui| J[Accès autorisé]
    I --> K[Nouvelle connexion]
    K --> L[Double authentification]
    L --> M[Nouveau JWT : version 1]
    M --> E
    classDef refus fill:#fce4e4,stroke:#b91c1c,color:#721c24
    classDef succes fill:#dcfce7,stroke:#15803d,color:#14532d
    class X,I refus
    class J,M succes
```

Les versions 0 et 1 sont données à titre d’exemple. Le test 28 a confirmé le refus de l’ancien JWT après changement du mot de passe, puis la délivrance d’un nouveau JWT après reconnexion et double authentification.

## 7. Correspondance avec le registre d’audit

| Logigramme | Tests associés |
|---|---|
| Connexion et double authentification | 1, 2, 9, 10 |
| Informations personnelles | 3, 4, 5, 17, 22 |
| Changement d’adresse e-mail | 23 à 27 |
| Changement du mot de passe | 6, 7, 8, 16 |
| Protection et contrôle des accès | 11 à 15, 18 à 21 |
| Révocation des JWT | 28 |

**Bilan du registre associé : 28 tests validés.**
