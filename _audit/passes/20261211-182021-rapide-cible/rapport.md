# Rapport d’audit

Projet : `hypnose-paris-20-maquette` · 11/12/2026 18:35:59 · 16 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/hypnose,/emdr,/accompagnements,/contact,/404

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261211-182021-rapide-cible` · version ?v=1
- Échecs : **12**
- À regarder : **33**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (16), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-181520-rapide | rapide | toutes | toutes | 8 | 15 | 1 | échecs |
| **20261211-182021-rapide-cible** (celle-ci) | rapide | /,/hypnose,/emdr,/accompagnements,/contact,/404 | toutes | 12 | 33 | 1 | échecs |

## Échecs

### mention « Illustration générée » absente (4)

- **mention « Illustration générée » absente** — `/accompagnements` — button.filtre.filtre--image:nth-of-type(2) > figure.media.filtre-media > picture > img — domaine-bien-etre-480.webp _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **mention « Illustration générée » absente** — `/accompagnements` — button.filtre.filtre--image:nth-of-type(3) > figure.media.filtre-media > picture > img — domaine-comportement-480.webp _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **mention « Illustration générée » absente** — `/accompagnements` — button.filtre.filtre--image:nth-of-type(4) > figure.media.filtre-media > picture > img — domaine-difficultes-480.webp _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **mention « Illustration générée » absente** — `/accompagnements` — button.filtre.filtre--image:nth-of-type(5) > figure.media.filtre-media > picture > img — domaine-performances-480.webp _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### contraste insuffisant (6)

- **contraste insuffisant** — `/contact` — section#acces > div.acces-plan:nth-of-type(2) > svg.plan.plan--grand > text.plan-texte:nth-of-type(1) — 1.01:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#acces > div.acces-plan:nth-of-type(2) > svg.plan.plan--grand > text.plan-texte:nth-of-type(2) — 1.01:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#acces > div.acces-plan:nth-of-type(2) > svg.plan.plan--grand > text.plan-texte:nth-of-type(3) — 1.01:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#acces > div.acces-plan:nth-of-type(2) > svg.plan.plan--grand > text.plan-texte.plan-texte--fort:nth-of-type(4) — 1.01:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#acces > div.acces-plan:nth-of-type(2) > svg.plan.plan--grand > text.plan-texte.plan-texte--ligne:nth-of-type(5) — 1.01:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#acces > div.acces-plan:nth-of-type(2) > svg.plan.plan--grand > text.plan-texte.plan-texte--ligne:nth-of-type(6) — 1.01:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### élément recouvert (1)

- **élément recouvert** — `/contact` — section#debut > div.conteneur > h1.tete-titre « Prendre rendez-vous. » — par p.numero:nth-of-type(2) > a > span.numero-texte > span.numero-chiffre:nth-of-type(3) _(1366×768 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/hypnose` — section#quoi > div.quoi-texte:nth-of-type(1) > h2 « Qu'est-ce que l'hypnose ? » — avec div.quoi-controle:nth-of-type(2) > ul.cles > li:nth-of-type(1) > strong « Vous restez conscient » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 6 image(s) : grok/domaine-bien-etre, grok/domaine-comportement, grok/domaine-difficultes, grok/domaine-performances, grok/accompagnements-ouverture, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 6 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/domaine-bien-etre, grok/domaine-comportement, grok/domaine-difficultes, grok/domaine-performances, grok/accompagnements-ouverture, grok/404

### texte de contenu sous 13 px (ordinateur) (6)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(1) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(2) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(3) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(4) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.tete-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#debut > figure.media.tete-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (17)

- **section sans visuel** — `/` — section#idees « Idées reçues Ce que l'hypnose n'est pas L'hypnose  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#appel « La première séance commence par faire connaissance » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/accompagnements` — section#themes « Tous les accompagnements Tout voir 16 Bien-être 5  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/accompagnements` — section#autre « Votre sujet n'est pas dans la liste ? Parlez-en à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/accompagnements` — section#atelier « Atelier collectif L'atelier gestion du stress Une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#debut « Contact et rendez-vous Prendre rendez-vous. 06 83  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#reserver « Trois façons de réserver En ligne Choisissez votre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/emdr` — section#stimulations « Les stimulations bilatérales De gauche à droite, t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/emdr` — section#pas « Ce que l'EMDR-RITMO n'est pas Revivre l'événement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/emdr` — section#pourquoi « Pour quoi ? Quand un événement pèse encore Une thé » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#quoi « Qu'est-ce que l'hypnose ? Un état d'attention inté » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#deroule « Le déroulé De la première séance à la dernière En  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#rythme « Le rythme d'un accompagnement sem. 1 sem. 2 sem. 3 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#recherche « 52 essais cliniques analysés par l'Inserm en 2015  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#tarifs « Tarif et paiement 100 € la séance d'environ 1 h, a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#charte « Charte éthique Sept engagements La charte de Lauri » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/hypnose` — section#fin « On commence quand vous voulez. 100 € la séance d'e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/emdr` — section#debut > div.tete-bas:nth-of-type(3) > div.tete-suite > p.tete-info:nth-of-type(2) « Séance d'environ 1 h · 100 € · au cabinet ou en vi » _(320×568 sansJs)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (7.1 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (4)

- **effet qui ne bouge pas au défilement** — `/` — span.point.moment-point — suivez-la-lumiere : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — span.etoiles-pleines — note-compte : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/emdr` — span.onde.onde--g — trois-stimulations : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/emdr` — span.tape.tape--g — trois-stimulations : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 62 min de travail pour 35 min de budget, 39 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 32 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /, /accompagnements, /contact, /emdr, /hypnose.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2657 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2576 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2614 ms depuis le premier octet
- Ouverture /emdr (1366×768) : 2545 ms depuis le premier octet
- Ouverture /hypnose (1366×768) : 2633 ms depuis le premier octet
- Ouverture / (390×844) : 2737 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2669 ms depuis le premier octet
- Ouverture /contact (390×844) : 2626 ms depuis le premier octet
- Ouverture /emdr (390×844) : 2568 ms depuis le premier octet
- Ouverture /hypnose (390×844) : 2650 ms depuis le premier octet
- bords de l’écran /hypnose 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 433 images d’intro, 3 de voile et 124 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /emdr : aucune section épinglée ou plein écran.
- Tient dans l'écran /hypnose : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 396, tâche la plus longue 0 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 195, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /emdr 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /hypnose 1366×768 (molette) : 0 % d'images lentes sur 349, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1424, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /emdr 390×844 (doigt) : 0 % d'images lentes sur 1368, tâche la plus longue 0 ms
- Fluidité /hypnose 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /accompagnements 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /emdr 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /hypnose 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /accompagnements 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /emdr 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /hypnose 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse / : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /emdr : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /hypnose : 0.54 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/accompagnements,/contact,/hypnose --seulement=fichiers,mesures
```
