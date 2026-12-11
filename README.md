# Hypnose Paris 20 · maquette v1

Maquette du site de Laurie Le Borgès, hypnothérapeute certifiée EMDR, 76 rue de la Mare, 75020 Paris.
Adresse de la maquette : https://hypnose-paris-20-maquette.vercel.app

Direction « Suivez la lumière » : nuit d'ardoise et lueur pêche, Noto Serif Display Light pour les titres, Albert Sans pour le texte. Le moment de l'accueil est « Suivez la lumière ». Un point de lumière va et vient comme une stimulation bilatérale en EMDR-RITMO. Le visiteur le suit des yeux, l'écoute ou le fait aller lui-même, et un nœud de traits se dénoue en ligne calme.

## Pages
- Accueil
- L'hypnose et la séance : déroulé, rythme, recherche, tarif, visio, charte éthique
- EMDR-RITMO
- Accompagnements : 16 sujets en 4 familles, atelier gestion du stress
- Contact : réservation, formulaire simulé, accès, visio
- Page introuvable (404)

Pages du site actuel non reprises en v1, disponibles en v2 : Podcasts, Blog (une vingtaine d'articles), Atelier en page dédiée, À propos, Location de salle.

## Fiche : ce que le client doit fournir (à compléter)
- Mentions légales : éditeur (nom, statut, SIRET), directrice de la publication, hébergeur (Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, à vérifier au moment de la mise en ligne).
- Politique de confidentialité (formulaire de contact, réservation en ligne, mesure d'audience éventuelle), conforme au RGPD.
- Assurance responsabilité civile professionnelle, si Laurie souhaite l'indiquer.
- Le texte complet des trois avis cités en extraits (Sylvie Chuffart, Fanny Laurent, Katell L.) et l'accord de leurs auteurs ; la note Google (4,9 sur 110 avis) à revérifier le jour de la mise en ligne.
- Le tarif d'une séance d'EMDR-RITMO : la maquette affiche 100 €, comme pour l'hypnose (le site actuel ne le précise pas sur la page EMDR).
- La prochaine date de l'atelier gestion du stress (la dernière annoncée, le 5 octobre 2026, est passée) et son lien d'inscription.
- La liste des mutuelles qui remboursent (le site actuel y renvoie).
- Les liens exacts des réseaux (Instagram, YouTube, Facebook, LinkedIn) et des podcasts (Apple Podcasts), pour la v2.
- Un logo, s'il existe : la maquette utilise un logotype provisoire en lettres, avec le point de lumière.
- Des photos à jour : la photo « visio » du site actuel est une photo de banque d'images, remplacée par un dessin. Une vraie photo de Laurie en séance en visio serait idéale, ainsi qu'une photo nette de la façade et de l'entrée du cabinet.

## Retiré ou reformulé faute d'information, ou par prudence
- La page Hypnose du site actuel dit que l'expertise Inserm de 2015 reconnaît des bénéfices pour le stress et l'anxiété. Le rapport conclut à un intérêt pendant une anesthésie ou une sédation et dans le syndrome du côlon irritable. Il juge aussi l'EMDR efficace dans l'état de stress post-traumatique de l'adulte. La maquette reprend ces seules conclusions.
- Aucune promesse de résultat. Les mises en garde du site sont reprises : pas un remède miracle, ne remplace pas un avis médical, Laurie n'est ni médecin, ni psychologue, ni psychothérapeute.
- Pas de statut « ouvert maintenant » : les jours fériés et les congés ne sont pas connus.
- Les logos de médias (Femina, Therapeutes.com, Medoucine, Psychologue.net) ne sont pas repris : il faut préciser s'il s'agit de parutions ou d'annuaires.

## Images
- Photos du client : portrait de Laurie dans le fauteuil, Laurie debout, trois vues du cabinet, label ARCHE.
- Illustrations générées (Grok) : les 4 cartes des familles, l'ouverture de « Accompagnements », la 404. Chacune porte la mention « Illustration générée », **à garder sur le site final**. Aucune ne montre le cabinet, une personne ou un lieu réel.

## À la mise en ligne définitive
- Retirer : `noindex` (gabarit commun et `vercel.json`), formulaire simulé (le brancher), mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée ».

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` ; listes : `donnees/*.json` ; pages : `source/pages/` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- Générer : `node outils/generer.mjs`. Auditer : `node _audit/audit.mjs`.
