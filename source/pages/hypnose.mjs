/* L'hypnose et la séance · ouverture scindée (titre et photo du cabinet), le déroulé en cinq étapes sur un fil, le rythme,
   la recherche, le tarif, la visio, la charte éthique. */
import { html } from '../../outils/gabarit.mjs';
import { reserver } from '../gabarits/elements.mjs';

export const page = { cle: 'hypnose', fichier: 'hypnose', imagePartage: 'cabinet-salle-1168.webp' };

export default (c) => {
  const d = c.donnees;
  return html`
<section class="tete tete--scindee ecran" id="debut">
  <div class="tete-texte">
    <p class="surtitre tete-suite" data-anime="gsap">${c.t('hypnose.tete.surtitre')}</p>
    <h1 class="tete-titre" data-anime="gsap"><span class="ligne-masque"><span class="tete-ligne">${c.t('hypnose.tete.titre1')}</span></span><span class="ligne-masque"><span class="tete-ligne">${c.t('hypnose.tete.titre2')}</span></span></h1>
    <p class="tete-intro tete-suite masque-ecran-bas" data-anime="gsap">${c.t('hypnose.tete.texte')}</p>
    <p class="tete-actions tete-suite" data-anime="gsap">${reserver(c, c.t('hypnose.tete.action'), { attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="tete-info tete-suite" data-anime="gsap" data-info-cle>${c.t('hypnose.tete.info')}</p>
  </div>
  <div class="tete-photo" data-iris-centre>
    ${c.media({ nom: 'cabinet-salle', alt: c.s('hypnose.tete.alt'), cadrage: '55% 50%', priorite: true, classe: 'tete-media', sizes: '(max-width: 760px) 100vw, 48vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="quoi conteneur" id="quoi">
  <div class="quoi-texte">
    <h2 data-anime="lignes">${c.t('hypnose.quoi.titre')}</h2>
    <p data-anime>${c.t('hypnose.quoi.texte')}</p>
  </div>
  <div class="quoi-controle">
    <h3>${c.t('hypnose.quoi.controle')}</h3>
    <ul class="cles" data-anime="cascade">
      ${['k1', 'k2', 'k3'].map((k) => html`<li><strong>${c.t(`hypnose.quoi.${k}`)}</strong><span>${c.t(`hypnose.quoi.${k}d`)}</span></li>`)}
    </ul>
  </div>
</section>

<section class="deroule fond-perle" id="deroule">
  <div class="conteneur deroule-grille">
    <div class="deroule-tete">
      <p class="surtitre">${c.t('hypnose.deroule.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('hypnose.deroule.titre')}</h2>
      <p class="section-texte" data-anime>${c.t('hypnose.deroule.texte')}</p>
    </div>
    <div class="etapes-cadre" data-visuel>
    <span class="etapes-fil" aria-hidden="true"><span class="etapes-fil-rempli"></span><span class="point etapes-point" data-effet="fil-etapes"></span></span>
    <ol class="etapes">
      ${d.etapes.map((e, i) => html`<li class="etape"><p class="etape-num">${c.t('hypnose.deroule.etape')} ${i + 1}</p><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
    </ol>
    </div>
  </div>
</section>

<section class="rythme fond-nuit" id="rythme">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('hypnose.rythme.titre')}</h2>
    <ol class="semaines" data-visuel aria-label="${c.s('hypnose.rythme.legende')}">
      ${Array.from({ length: 10 }, (_, i) => html`<li class="semaine${i % 2 === 0 ? ' semaine--seance' : ''}" style="--i:${i}" data-effet="rythme-semaines"><span class="semaine-num">${c.t('hypnose.rythme.semaine')} ${i + 1}</span><span class="semaine-pastille" aria-hidden="true"></span></li>`)}
    </ol>
    <p class="rythme-legende">${c.t('hypnose.rythme.legende')}</p>
  </div>
</section>

<section class="recherche conteneur" id="recherche">
  <p class="recherche-chiffre chiffres" data-visuel><span data-compteur="52">52</span></p>
  <div>
    <p class="recherche-legende">${c.t('hypnose.recherche.chiffreLegende')}</p>
    <h2 data-anime="lignes">${c.t('hypnose.recherche.titre')}</h2>
    <p data-anime>${c.t('hypnose.recherche.texte')}</p>
    <p class="garde" data-anime>${c.t('hypnose.recherche.garde')}</p>
  </div>
</section>

<section class="tarifs fond-perle" id="tarifs">
  <div class="conteneur tarifs-grille">
    <div>
      <h2 data-anime="lignes">${c.t('hypnose.tarifs.titre')}</h2>
      <p class="tarifs-prix chiffres" data-prix>${c.t('hypnose.tarifs.prix')}</p>
      <p class="tarifs-legende">${c.t('hypnose.tarifs.prixLegende')}</p>
    </div>
    <ul class="tarifs-liste" data-anime="cascade">
      <li>${c.t('hypnose.tarifs.paiement')}</li>
      <li>${c.t('hypnose.tarifs.mutuelles')}</li>
      <li>${c.t('hypnose.tarifs.annulation')}</li>
    </ul>
  </div>
</section>

<section class="visio-section conteneur" id="visio">
  <div class="visio" data-visuel aria-hidden="true"><div class="visio-ecran"><span class="visio-rail"></span><span class="point visio-point" data-effet="visio-ecran"></span></div><div class="visio-socle"></div></div>
  <div>
    <h2 data-anime="lignes">${c.t('hypnose.visio.titre')}</h2>
    <p data-anime>${c.t('hypnose.visio.texte')}</p>
    <h3>${c.t('hypnose.visio.pourQui')}</h3>
    <ul class="liste-points" data-anime="cascade">
      ${['p1', 'p2', 'p3', 'p4'].map((k) => html`<li>${c.t(`hypnose.visio.${k}`)}</li>`)}
    </ul>
  </div>
</section>

<section class="charte fond-nuit" id="charte">
  <div class="conteneur charte-grille">
    <div class="charte-tete">
      <p class="surtitre">${c.t('hypnose.charte.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('hypnose.charte.titre')}</h2>
      <p class="section-texte" data-anime>${c.t('hypnose.charte.texte')}</p>
    </div>
    <div class="charte-liste" data-anime="cascade">
      ${d.charte.map((e) => html`<details class="engagement"><summary>${e.titre}</summary><p>${e.texte}</p></details>`)}
    </div>
  </div>
</section>

<section class="carte-fin conteneur" id="fin">
  <div class="carte-fin-interieur">
    <span class="point carte-fin-point" aria-hidden="true" data-effet="lumiere-revient"></span>
    <div>
      <h2 data-anime="lignes">${c.t('hypnose.fin.titre')}</h2>
      <p data-anime>${c.t('hypnose.fin.texte')}</p>
    </div>
    <p class="carte-fin-actions">${reserver(c, c.t('hypnose.fin.action'))} ${c.lien('emdr', { classe: 'lien-fleche', texte: c.t('hypnose.fin.lien') })}</p>
  </div>
</section>
`;
};
