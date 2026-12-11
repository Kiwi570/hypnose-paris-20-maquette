/* Page introuvable : le point de lumière, le titre, et l'horizon penché en image moyenne. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="tete tete--introuvable ecran" id="debut">
  <div class="tete-texte">
    <span class="point tete-point" aria-hidden="true"></span>
    <h1 class="tete-titre" data-anime="gsap"><span class="ligne-masque"><span class="tete-ligne">${c.t('introuvable.titre')}</span></span></h1>
    <p class="tete-suite" data-anime="gsap" data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="tete-suite" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  <div class="introuvable-image" data-iris-centre>
    ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', ratio: '4 / 3', sizes: '(max-width: 760px) 90vw, 36vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>
`;
