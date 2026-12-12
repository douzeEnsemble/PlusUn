# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Priorité : Renaud et ses proches ; ensuite, toute personne qui arrive par un lien. L'application doit se comprendre sans explication de la part de Renaud.

Une personne qui compte plusieurs choses au fil de la journée, sur téléphone ou tablette.

## Product Purpose

Gérer plusieurs compteurs indépendants à installer sur son appareil.

## Positioning

Des compteurs locaux, utilisables sans connexion ni compte, avec objectif ou probabilité de réussite.

## Operating Context

Gestes répétés et rapides, parfois sans regarder longtemps l'écran ; mode focus sur un seul compteur.

## Capabilities and Constraints

- Pas personnalisable, appui long, objectif, probabilité « 1 chance sur N », six styles de chiffre, couleur et image par compteur, épinglage, archives et statistiques, annulation multiple.
- Partage par lien ou QR code, sauvegarde JSON, carte image ; synchronisation optionnelle par code à 8 caractères, non chiffrée (données non sensibles seulement).
- PWA hors ligne, React, TypeScript, framer-motion ; plusun.douzeensemble.app.

## Brand Commitments

- Nom : PlusUn.
- Fait partie d'une seule famille douzeEnsemble, reconnaissable d'un produit à l'autre.
- La référence est l'identité actuelle du site douzeensemble.fr (dépôt `Website`) : monogramme, orange de marque, police Bricolage Grotesque auto-hébergée. L'application s'aligne dessus au fil des chantiers ; son apparence actuelle n'est pas forcément conforme.
- Interface en français.

## Evidence on Hand

- Captures dans `Website/realisations/plusun/`, page de présentation sur douzeensemble.fr.
- Aucun témoignage, chiffre d'usage ou retour utilisateur disponible : ne pas en inventer.

## Product Principles

1. Compter est un geste unique, fiable et sensible immédiatement.
2. Tout reste sur l'appareil par défaut.
3. La personnalisation ne ralentit jamais le comptage.
4. Une valeur perdue par erreur se récupère.

## Accessibility & Inclusion

Cible : WCAG 2.2 AA. axe-core tourne dans les tests e2e.

Thème Auto / Clair / Sombre, équivalents clavier du glisser-déposer et de l'appui long, annonces `aria-live`. Pas de réglages de texte ou de contraste repérés dans le code.
