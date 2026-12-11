/* EMDR-RITMO · ouverture « grand titre puis bandeau » : le titre en très grand, Laurie dans un disque, puis la bande où la
   lumière va et vient. Les trois stimulations animées, ce que ce n'est pas, pour quoi, une méthode reconnue. */
import { html } from '../../outils/gabarit.mjs';
import { reserver } from '../gabarits/elements.mjs';

export const page = { cle: 'emdr', fichier: 'emdr', imagePartage: 'laurie-debout-784.webp' };

export default (c) => html`
<section class="tete tete--bande ecran" id="debut">
  <div class="tete-haut">
    <div class="tete-texte">
      <p class="surtitre tete-suite" data-anime="gsap">${c.t('emdr.tete.surtitre')}</p>
      <h1 class="tete-titre tete-titre--geant" data-anime="gsap"><span class="ligne-masque"><span class="tete-ligne">${c.t('emdr.tete.titre1')}</span></span><span class="ligne-masque"><span class="tete-ligne">${c.t('emdr.tete.titre2')}</span></span></h1>
    </div>
    <div class="tete-disque" data-iris-centre="disque">
      ${c.media({ nom: 'laurie-debout', alt: c.s('emdr.tete.alt'), cadrage: '50% 26%', priorite: true, classe: 'disque-media', ratio: '1 / 1', sizes: '(max-width: 760px) 34vw, 22vw' })}
    </div>
  </div>
  <div class="bande" aria-hidden="true"><span class="bande-rail"></span><span class="point bande-point" data-effet="bande-lumiere"></span></div>
  <div class="tete-bas">
    <p class="tete-intro tete-suite masque-ecran-bas" data-anime="gsap">${c.t('emdr.tete.texte')}</p>
    <div class="tete-suite" data-anime="gsap">
      <p class="tete-actions">${reserver(c, c.t('emdr.tete.action'), { attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="tete-info" data-info-cle>${c.t('emdr.tete.info')}</p>
    </div>
  </div>
</section>

<section class="stim conteneur" id="stimulations">
  <div class="section-tete">
    <div>
      <p class="surtitre">${c.t('emdr.stim.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('emdr.stim.titre')}</h2>
    </div>
    <p class="section-texte" data-anime>${c.t('emdr.stim.texte')}</p>
  </div>
  <ul class="stim-grille" data-anime="cascade" data-visuel>
    <li class="stim-carte">
      <div class="stim-dessin stim-dessin--yeux" aria-hidden="true"><span class="stim-rail"></span><span class="point stim-point" data-effet="trois-stimulations"></span></div>
      <h3>${c.t('emdr.stim.s1')}</h3><p>${c.t('emdr.stim.s1d')}</p>
    </li>
    <li class="stim-carte">
      <div class="stim-dessin stim-dessin--son" aria-hidden="true"><span class="onde onde--g" data-effet="trois-stimulations"><i></i><i></i><i></i></span><span class="stim-tete"></span><span class="onde onde--d"><i></i><i></i><i></i></span></div>
      <h3>${c.t('emdr.stim.s2')}</h3><p>${c.t('emdr.stim.s2d')}</p>
    </li>
    <li class="stim-carte">
      <div class="stim-dessin stim-dessin--tape" aria-hidden="true"><span class="tape tape--g" data-effet="trois-stimulations"></span><span class="tape tape--d"></span></div>
      <h3>${c.t('emdr.stim.s3')}</h3><p>${c.t('emdr.stim.s3d')}</p>
    </li>
  </ul>
</section>

<section class="pas fond-nuit" id="pas">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('emdr.pas.titre')}</h2>
    <ol class="idees-liste">
      ${['n1', 'n2'].map((k) => html`<li class="idee">
        <p class="idee-faux"><span class="idee-texte">${c.t(`emdr.pas.${k}`)}</span><span class="idee-rature" aria-hidden="true" data-effet="idees-rayees"></span></p>
        <p class="idee-vrai">${c.t(`emdr.pas.${k}d`)}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="pourquoi fond-perle" id="pourquoi">
  <div class="conteneur pourquoi-grille">
    <div>
      <p class="surtitre">${c.t('emdr.pourquoi.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('emdr.pourquoi.titre')}</h2>
      <p class="section-texte" data-anime>${c.t('emdr.pourquoi.texte')}</p>
    </div>
    <div>
      <h3>${c.t('emdr.pourquoi.indications')}</h3>
      <ul class="liste-points" data-anime="cascade">
        ${['i1', 'i2', 'i3', 'i4'].map((k) => html`<li>${c.t(`emdr.pourquoi.${k}`)}</li>`)}
      </ul>
      <h3>${c.t('emdr.pourquoi.signes')}</h3>
      <ul class="signes" data-anime="cascade">
        ${['g1', 'g2', 'g3', 'g4', 'g5'].map((k) => html`<li>${c.t(`emdr.pourquoi.${k}`)}</li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="reconnu conteneur" id="reconnu">
  ${c.media({ nom: 'cabinet-fauteuils', alt: c.s('contact.acces.fauteuilsAlt'), cadrage: '50% 60%', classe: 'reconnu-media', ratio: '4 / 5', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-fx="parallaxe"' })}
  <div>
    <h2 data-anime="lignes">${c.t('emdr.reconnu.titre')}</h2>
    <p data-anime>${c.t('emdr.reconnu.texte')}</p>
    <p class="garde" data-anime>${c.t('emdr.reconnu.garde')}</p>
    <div class="carte-fin-interieur carte-fin-interieur--petite">
      <span class="point carte-fin-point" aria-hidden="true" data-effet="lumiere-revient"></span>
      <div><h3>${c.t('emdr.fin.titre')}</h3><p>${c.t('emdr.fin.texte')}</p></div>
      <p class="carte-fin-actions">${reserver(c, c.t('emdr.fin.action'))}</p>
    </div>
  </div>
</section>
`;
