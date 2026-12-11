# Rapport d’audit

Projet : `hypnose-paris-20-maquette` · 11/12/2026 18:19:29 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261211-181520-rapide` · version ?v=1
- Échecs : **8**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (4), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), souris immobile (1), vitesse (1), captures (1)

## Échecs

### débordement horizontal (1)

- **débordement horizontal** — `/` — section#debut > div.ouv-arche:nth-of-type(2) > span.ouv-halo:nth-of-type(1) — page large de 1372 px pour un écran de 1366 px _(1366×768 normal)_

### texte coupé (3)

- **texte coupé** — `/` — div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Retrouver le calme » — coupé par section#debut > div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) « Retrouver le calme » _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/` — div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne « qui vous appartient. » — coupé par section#debut > div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « qui vous appartient. » _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/` — div.laurie-texte > div.note.comptee > p.etoiles:nth-of-type(2) > span.etoiles-pleines:nth-of-type(1) « ★★★★★ » — le contenu dépasse de son cadre _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.laurie-texte > div.note.comptee > p.etoiles:nth-of-type(2) > span.etoiles-pleines:nth-of-type(1) « ★★★★★ » — avec div.laurie-texte > div.note.comptee > p.etoiles:nth-of-type(2) > span.etoiles-vides:nth-of-type(2) « ★★★★★ » _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/` — div.laurie-texte > div.note.comptee > p.etoiles:nth-of-type(2) > span.etoiles-vides:nth-of-type(2) « ★★★★★ » — 2.13:1 (minimum 4.5:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal)_
- **contraste insuffisant** — `/` — div.laurie-texte > div.note > p.etoiles:nth-of-type(2) > span.etoiles-vides:nth-of-type(2) « ★★★★★ » — 2.13:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_

### élément recouvert (1)

- **élément recouvert** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info:nth-of-type(3) « Environ 1 h · 100 € · lun.–ven., 8 h–20 h » — par section#debut > div.ouv-arche:nth-of-type(2) > span.ouv-halo:nth-of-type(1) _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 6 image(s) : grok/domaine-bien-etre, grok/domaine-comportement, grok/domaine-difficultes, grok/domaine-performances, grok/accompagnements-ouverture, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 6 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/domaine-bien-etre, grok/domaine-comportement, grok/domaine-difficultes, grok/domaine-performances, grok/accompagnements-ouverture, grok/404

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(1) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(2) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(3) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.domaines-grille.fx-fini:nth-of-type(1) > li.domaine:nth-of-type(4) > figure.media.domaine-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/` — section#idees « Idées reçues Ce que l'hypnose n'est pas L'hypnose  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#seance « Une séance Une heure, trois temps, à votre rythme  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#appel « La première séance commence par faire connaissance » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/` — section#laurie > figure.media.laurie-media > picture > img « Laurie Le Borgès debout dans l'embrasure d'une por » — laurie-debout (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — section#laurie > figure.media.laurie-media > picture > img « Laurie Le Borgès debout dans l'embrasure d'une por » — laurie-debout (3/5, 65 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — span.point.moment-point — suivez-la-lumiere : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — span.etoiles-pleines — note-compte : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2643 ms depuis le premier octet
- Ouverture / (390×844) : 2675 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 82 images d’intro, 1 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 399, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- Vitesse / : 0.40 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures
```
