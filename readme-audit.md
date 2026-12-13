# Irregular Cards — Registre d’audit

**Date de mise à jour :** 13 décembre 2026  
**Statut :** audit intermédiaire — développement en cours  
**Environnement :** local, Windows, Node.js / Express, MySQL, Thunder Client.

## 1. Objet et périmètre

Ce registre conserve les résultats des vérifications effectuées pendant le développement. Il ne constitue pas une certification de sécurité ni un audit exhaustif du code source. Les résultats ci-dessous reposent sur les essais manuels rapportés pendant la séance du 13 décembre 2026.

## 2. Sécurité du compte administrateur

La modification des informations personnelles et du mot de passe nécessite une session administrateur authentifiée, le mot de passe actuel et un code de confirmation envoyé à l’adresse e-mail actuelle.

Mesures mises en place :

- Code de confirmation à six chiffres, valable cinq minutes.
- Challenge lié à la session, au type d’opération et aux données soumises.
- Invalidation du challenge après utilisation réussie.
- Blocage pendant quinze minutes après cinq tentatives incorrectes comptabilisées.
- Contrôle des droits administrateur.
- Notification par e-mail après modification réussie.

### Composants concernés

- `api/services/account-security.js`
- `api/routes/administrateur.routes.js`
- Table MySQL `securite_compte_admin`

### Routes API

| Méthode | Route | Fonction |
|---|---|---|
| POST | `/api/auth/login` | Connexion initiale |
| POST | `/api/auth/2fa/verify` | Validation de la double authentification |
| PUT | `/api/administrateur/mon-compte` | Demande de modification des informations |
| POST | `/api/administrateur/mon-compte/confirmation` | Confirmation de la modification |
| PUT | `/api/administrateur/mon-compte/mot-de-passe` | Demande de changement du mot de passe |
| POST | `/api/administrateur/mon-compte/mot-de-passe/confirmation` | Confirmation du changement |

## 3. Campagne de tests du 13 décembre 2026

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

### Limites des preuves

- Les statuts attendus sont distingués des résultats rapportés ; les réponses HTTP brutes n’ont pas toutes été archivées.
- Pour les tests 18 et 19, une preuve reproductible devra établir que le challenge était encore valide et que seule la session ou l’opération différait. Un refus dû à l’expiration ne suffirait pas.
- Le test 4 a utilisé les mêmes informations personnelles ; il ne valide pas un changement effectif d’adresse e-mail.
- Le mot de passe initial de l’administrateur a été rétabli avec succès à la fin des essais de changement de mot de passe.
- Aucun secret d’authentification n’est conservé dans ce registre.

## 4. Corrections restantes avant de reprendre les licences

- [ ] **Vérification de la nouvelle adresse e-mail** : prouver la maîtrise de la nouvelle boîte avant de remplacer l’adresse existante. Tester le succès, le refus et l’expiration.
- [ ] **Invalidation des anciennes sessions** : empêcher l’utilisation des anciens JWT après un changement de mot de passe. Examiner également les challenges de connexion encore ouverts. Tester les anciennes et nouvelles sessions.
- [ ] **Libellé des notifications** : distinguer une modification des informations personnelles d’un véritable changement d’adresse e-mail. Vérifier les notifications reçues.
- [ ] Adapter l’interface MON COMPTE au processus en deux requêtes : demande puis confirmation. Ne pas afficher un succès définitif lors de la seule réponse 202.
- [ ] Effectuer les tests de régression ciblés après les corrections.

Le nombre de tests supplémentaires sera défini selon les modifications réellement apportées. Les 21 tests précédents ne couvrent pas les futures corrections.

## 5. Gestion des licences — état d’avancement

| Fonctionnalité | État |
|---|---|
| Tables MySQL du catalogue et des licences | Créées |
| Catalogue et associations produits/tomes | Mis en place |
| Génération administrative des licences | Développée côté serveur ; nouvelle protection à tester |
| Configuration TOTP dédiée à la génération | Développée ; tests fonctionnels à réaliser |
| Interface administrateur LICENCES | À finaliser |
| Stock de licences pour les professeurs | À finaliser |
| Attribution individuelle aux élèves | À développer |
| Génération des clés individuelles | À développer |
| Activation et contrôle des droits élèves | À développer |
| Boutique, paiement et facturation | À développer |

### Principes retenus

- L’administrateur génère un stock de licences destiné à un professeur.
- La génération administrative est protégée par une autorisation TOTP dédiée.
- Le professeur attribue une licence à un élève ; la clé individuelle est générée à ce stade, et non lors de la création du stock.
- La clé est destinée à être conservée sous forme de condensat côté serveur.
- L’élève active sa licence après connexion ; la durée de validité commence à l’activation selon les règles prévues.
- Les licences sont mensuelles ou annuelles.
- La gestion commerciale est réservée au mode NORMAL de l’administration.

### Prochaine campagne de vérification des licences

- [ ] Configuration et activation TOTP.
- [ ] Refus d’une génération sans autorisation valide.
- [ ] Génération autorisée, contrôle des quantités et des produits.
- [ ] Protection contre la réutilisation et la modification des paramètres d’autorisation.
- [ ] Vérification des écritures MySQL, de l’historique et des notifications.
- [ ] Intégration de l’interface administrateur.
- [ ] Tests d’attribution, de génération des clés et d’activation après développement.

## 6. Audit final — contrôles à planifier

- [ ] Inventaire des routes et contrôle des droits par rôle.
- [ ] Validation des entrées, requêtes SQL et transactions.
- [ ] Gestion des sessions, secrets, mots de passe et double authentification.
- [ ] Contrôle des licences côté serveur et protection des contenus pédagogiques.
- [ ] Vérification des contraintes MySQL, suppressions et intégrité des données.
- [ ] Gestion des erreurs, interruptions réseau et notifications.
- [ ] Accessibilité, responsive et parcours utilisateurs.
- [ ] Dépendances, configuration de production, HTTPS et sauvegardes.
- [ ] Vérification de l’absence de secrets dans le dépôt Git.
- [ ] Documentation de déploiement et de maintenance.

## 7. Méthode de suivi

Pour chaque nouveau test, consigner la date, la fonctionnalité, les préconditions, la méthode HTTP et la route, le résultat attendu, le résultat observé et le statut. Ne jamais archiver les mots de passe, JWT, codes temporaires ou clés de licence utilisables.

Conserver des requêtes Thunder Client identifiables par leur fonction. Vérifier le rôle du JWT, la validité du challenge et la syntaxe JSON avant chaque essai. Les erreurs de saisie ou de transport ne constituent pas une validation fonctionnelle.

## 8. Journal des mises à jour

| Date | Événement |
|---|---|
| 2026-12-13 | Campagne MON COMPTE : 21 tests déclarés validés ; corrections et contrôles restants recensés. |

**Conclusion :** la campagne de tests du service de sécurité du compte administrateur est terminée sur le périmètre testé. Les corrections identifiées et leur intégration restent nécessaires avant de considérer cette fonctionnalité comme entièrement finalisée. Ce registre devra être enrichi jusqu’à l’audit final, avant le déploiement.
