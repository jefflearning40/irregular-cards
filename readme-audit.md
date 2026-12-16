# Irregular Cards — Registre d’audit

**Date de mise à jour :** 16 décembre 2026  
**Statut :** registre des validations acquises  
**Environnement :** local, Windows, Node.js / Express, MySQL, Thunder Client.

## 1. Objet et périmètre

Ce registre conserve les résultats des vérifications effectuées pendant le développement. Il ne constitue pas une certification de sécurité ni un audit exhaustif du code source. Les résultats ci-dessous reposent sur les essais manuels rapportés pendant les séances des 13, 14 et 16 décembre 2026.

## 2. Sécurité du compte administrateur

La modification des informations personnelles et du mot de passe nécessite une session administrateur authentifiée, le mot de passe actuel et un code de confirmation envoyé à l’adresse e-mail actuelle. En cas de changement d’adresse, un second code distinct envoyé à la nouvelle adresse est obligatoire.

Mesures mises en place :

- Code de confirmation à six chiffres, valable cinq minutes.
- Challenge lié à la session, au type d’opération et aux données soumises.
- Invalidation du challenge après utilisation réussie.
- Blocage pendant quinze minutes après cinq tentatives incorrectes comptabilisées.
- Contrôle des droits administrateur.
- Notification par e-mail après modification réussie, envoyée à l’adresse précédente.
- Deux codes distincts à six chiffres pour un changement d’adresse, stockés sous forme d’empreintes HMAC.
- Refus des adresses déjà utilisées.
- Libellé de notification des modifications des informations personnelles vérifié.
- Révocation des JWT administrateur après changement du mot de passe, vérifiée par un refus HTTP 401 de l’ancien JWT.
- Nouvelle connexion avec le nouveau mot de passe, validation 2FA et délivrance d’un nouveau JWT vérifiées.
- Libellé de notification du changement du mot de passe vérifié.

### Composants concernés

- `api/services/account-security.js`
- `api/routes/administrateur.routes.js`
- `api/routes/auth-2fa.routes.js`
- `api/middleware/auth.middleware.js`
- Table MySQL `administrateur` : ajout de `version_session INT UNSIGNED NOT NULL DEFAULT 0`.
- Table MySQL `securite_compte_admin` : ajout de `nouveau_code_hash CHAR(64) DEFAULT NULL`.

### Routes API

| Méthode | Route | Fonction |
|---|---|---|
| POST | `/api/auth/login` | Connexion initiale |
| POST | `/api/auth/2fa/verify` | Validation de la double authentification |
| PUT | `/api/administrateur/mon-compte` | Demande de modification des informations |
| POST | `/api/administrateur/mon-compte/confirmation` | Confirmation de la modification |
| PUT | `/api/administrateur/mon-compte/mot-de-passe` | Demande de changement du mot de passe |
| POST | `/api/administrateur/mon-compte/mot-de-passe/confirmation` | Confirmation du changement |
| GET | `/api/administrateur/produits` | Vérification du refus de l’ancien JWT |

## 3. Campagnes de tests

### 13 décembre 2026

| Nº | Vérification | Résultat attendu | Bilan rapporté |
|---:|---|---|---|
| 1 | Connexion administrateur avec identifiants corrects | Challenge de double authentification | Validé |
| 2 | Confirmation de la connexion | JWT délivré | Validé |
| 3 | Demande de modification des informations | 202, code envoyé | Validé |
| 4 | Confirmation avec code correct | 200, modification acceptée | Validé |
| 5 | Réutilisation du challenge des informations | 401 | Validé |
| 6 | Demande de changement du mot de passe | 202, code envoyé | Validé |
| 7 | Confirmation du changement du mot de passe | 200 | Validé |
| 8 | Réutilisation du challenge du mot de passe | 401 | Validé |
| 9 | Connexion avec le nouveau mot de passe | Connexion acceptée | Validé |
| 10 | Connexion avec l’ancien mot de passe | 401 | Validé |
| 11 | Code incorrect avec challenge valide | 401 | Validé |
| 12 | Cinq tentatives incorrectes | 429 à la cinquième tentative | Validé |
| 13 | Demande de nouveau code pendant le blocage | 429, aucun nouveau code | Validé |
| 14 | Nouvelle demande après quinze minutes | 202, nouveau code | Validé |
| 15 | Code correct après expiration du challenge | 401 | Validé |
| 16 | Mot de passe actuel incorrect | 401 | Validé |
| 17 | Modification du nom après création du challenge | 403, paramètres modifiés | Validé |
| 18 | Confirmation depuis un autre JWT administrateur | 401 | Validé |
| 19 | Challenge des informations utilisé pour changer le mot de passe | 401 | Validé |
| 20 | Demande sans JWT | 401 | Validé |
| 21 | Demande avec un JWT professeur | 403, accès réservé aux administrateurs | Validé |

**Bilan : 21 tests sur 21 déclarés réussis.**

### 14 décembre 2026

| Nº | Vérification | Résultat attendu | Bilan rapporté |
|---:|---|---|---|
| 22 | Modification des informations sans changement d’adresse | 202 puis 200 ; notification avec libellé approprié | Validé |
| 23 | Demande de changement d’adresse | Adresse déjà utilisée refusée ; adresse disponible : 202 et deux codes distincts reçus | Validé |
| 24 | Confirmation sans `nouveau_code` | 400, deuxième code obligatoire | Validé |
| 25 | Confirmation avec deuxième code incorrect | 401, modification refusée | Validé |
| 26 | Confirmation avec les deux codes corrects | 200, nouvelle adresse enregistrée, `notification_email: true` | Validé |
| 27 | Rétablissement de l’adresse initiale avec deux nouveaux codes | 200, adresse initiale rétablie, `notification_email: true` | Validé |

**Bilan cumulé : 27 tests sur 27 déclarés réussis.**

### 16 décembre 2026

| Nº | Vérification | Résultat attendu | Bilan rapporté |
|---:|---|---|---|
| 28 | Révocation du JWT après changement du mot de passe | Confirmation : 200 et notification envoyée ; ancien JWT sur la route protégée : 401 « Session révoquée. Veuillez vous reconnecter. » ; nouvelle connexion et validation 2FA : 200, nouveau JWT délivré | Validé |

**Bilan cumulé : 28 tests sur 28 déclarés réussis.**

## 4. Bilan des validations

- 13 décembre 2026 : 21 tests validés.
- 14 décembre 2026 : 6 tests supplémentaires validés.
- 16 décembre 2026 : 1 test supplémentaire validé (révocation du JWT après changement du mot de passe).
- Adresse e-mail administrateur initiale rétablie avec succès.
- Mot de passe initial rétabli avec succès lors de la campagne du 13 décembre.
- Requêtes de connexion, de changement du mot de passe et de vérification de la révocation JWT organisées dans la collection Thunder Client `Irregular Cards - Sécurité administrateur`.

**Total : 28 tests validés selon les résultats rapportés.**
