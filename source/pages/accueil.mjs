/* Accueil · direction « Suivez la lumière ». Plan : ouverture (Laurie dans l'arche), le moment (EMDR-RITMO, à la main),
   ce qui vous amène, idées reçues, une séance (bande claire), Laurie, au cabinet ou en visio (bande claire), grand appel. */
import { html } from '../../outils/gabarit.mjs';
import { reserver, telephone } from '../gabarits/elements.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'laurie-fauteuil-1280.webp' };

const NOEUD = 'M80 200 C 200 200 240 60 330 120 S 300 330 420 280 S 560 40 520 150 S 380 260 600 250 S 760 60 700 170 S 820 330 920 200';

export default (c) => {
  const d = c.donnees;
  const themesDe = (cle) => d.themes.filter((t) => t.domaine === cle);
  let n = 0;
  return html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-surtitre masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre2')}</span></span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      ${reserver(c, c.t('accueil.hero.action'), { attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('hypnose', { classe: 'lien-fleche masque-ecran-tres-bas', texte: c.t('accueil.hero.action2') })}
    </div>
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="ouv-arche" data-iris-centre>
    <span class="ouv-halo" data-effet="halo-respire" aria-hidden="true" data-superpose></span>
    ${c.media({ nom: 'laurie-fauteuil', alt: c.s('accueil.hero.alt'), cadrage: '50% 30%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 70vw, 34vw' })}
    <span class="point ouv-point" aria-hidden="true"></span>
  </div>
</section>

<section class="moment" id="lumiere" data-moment>
  <div class="moment-tete conteneur">
    <p class="surtitre">${c.t('accueil.moment.surtitre')}</p>
    <h2 class="moment-titre" data-anime="lignes">${c.t('accueil.moment.titre')}</h2>
    <p class="moment-texte masque-ecran-bas" data-anime="mots">${c.t('accueil.moment.texte')}</p>
  </div>
  <div class="moment-scene" data-visuel>
    <svg class="moment-noeud" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="noeud-trait noeud-trait--large" d="${NOEUD}"/>
      <path class="noeud-trait" d="${NOEUD}"/>
    </svg>
    <span class="moment-rail" aria-hidden="true"></span>
    <span class="moment-mains" aria-hidden="true"><span class="main main--g"></span><span class="main main--d"></span></span>
    <span class="point moment-point" aria-hidden="true" data-effet="suivez-la-lumiere"></span>
    <button type="button" class="moment-zone moment-zone--g" data-cote="-1" aria-label="${c.s('accueil.moment.gaucheAria')}"><span>‹ ${c.t('accueil.moment.gauche')}</span></button>
    <button type="button" class="moment-zone moment-zone--d" data-cote="1" aria-label="${c.s('accueil.moment.droiteAria')}"><span>${c.t('accueil.moment.droite')} ›</span></button>
    <p class="moment-etat" aria-hidden="true">${c.t('accueil.moment.etat')}</p>
    <button type="button" class="moment-rejouer">${c.t('accueil.moment.rejouer')}</button>
  </div>
  <div class="moment-pied conteneur">
    <div class="moment-modes" role="group" aria-label="${c.s('accueil.moment.modes')}">
      <button type="button" class="puce" data-mode="yeux" aria-pressed="true">${c.t('accueil.moment.modeYeux')}</button>
      <button type="button" class="puce" data-mode="son" aria-pressed="false">${c.t('accueil.moment.modeSon')}</button>
      <button type="button" class="puce" data-mode="tape" aria-pressed="false">${c.t('accueil.moment.modeTape')}</button>
    </div>
    <p class="moment-aide" aria-live="polite" data-aide-defaut="${c.s('accueil.moment.aide')}" data-aide-son="${c.s('accueil.moment.son')}" data-aide-apres="${c.s('accueil.moment.apres')}">${c.t('accueil.moment.aide')}</p>
    <div class="moment-fin">
      <p>${c.t('accueil.moment.fin')}</p>
      ${c.lien('emdr', { classe: 'lien-fleche', texte: c.t('accueil.moment.lien') })}
    </div>
  </div>
</section>

<section class="domaines conteneur" id="domaines">
  <div class="section-tete">
    <div>
      <p class="surtitre">${c.t('accueil.domaines.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.domaines.titre')}</h2>
    </div>
    <p class="section-texte" data-anime>${c.t('accueil.domaines.texte')}</p>
  </div>
  <ul class="domaines-grille" data-anime="cascade">
    ${d.domaines.map((dom) => html`<li class="domaine">
      ${c.media({ nom: dom.image, alt: dom.alt, classe: 'domaine-media', ratio: '4 / 5', sizes: '(max-width: 760px) 46vw, 23vw' })}
      <h3>${dom.nom}</h3>
      <p class="domaine-phrase">${dom.phrase}</p>
    </li>`)}
  </ul>
  <ul class="themes" aria-label="${c.s('accueil.domaines.surtitre')}">
    ${d.domaines.map((dom) => themesDe(dom.cle).map((t) => html`<li style="--i:${n++}" data-effet="themes-allumes">${c.lien('accompagnements', { params: `famille=${dom.cle}`, texte: t.nom, classe: 'theme' })}</li>`))}
  </ul>
  <p>${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.domaines.lien') })}</p>
</section>

<section class="idees fond-nuit" id="idees">
  <div class="conteneur">
    <div class="section-tete">
      <div>
        <p class="surtitre">${c.t('accueil.idees.surtitre')}</p>
        <h2 data-anime="lignes">${c.t('accueil.idees.titre')}</h2>
      </div>
      <p class="section-texte" data-anime>${c.t('accueil.idees.texte')}</p>
    </div>
    <ol class="idees-liste">
      ${d.idees.map((i) => html`<li class="idee">
        <p class="idee-faux"><span class="visuellement-cache">${c.t('accueil.idees.faux')} : </span><span class="idee-texte">${i.faux}</span><span class="idee-rature" aria-hidden="true" data-effet="idees-rayees"></span></p>
        <p class="idee-vrai"><span class="visuellement-cache">${c.t('accueil.idees.vrai')} : </span>${i.vrai}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="seance fond-perle" id="seance">
  <div class="conteneur">
    <div class="section-tete">
      <div>
        <p class="surtitre">${c.t('accueil.seance.surtitre')}</p>
        <h2 data-anime="lignes">${c.t('accueil.seance.titre')}</h2>
      </div>
      <p class="section-texte" data-anime>${c.t('accueil.seance.texte')}</p>
    </div>
    <div class="frise" data-visuel>
      <div class="frise-rail" aria-hidden="true"><span class="frise-remplie"></span><span class="point frise-point" data-effet="seance-tracee"></span></div>
      <p class="frise-hypnose"><span>${c.t('accueil.seance.hypnose')}</span></p>
      <ol class="frise-temps">
        ${['t0', 't1', 't2', 't3', 't4'].map((k, i) => html`<li class="temps temps--${i}"><strong>${c.t(`accueil.seance.${k}`)}</strong><span>${c.t(`accueil.seance.${k}d`)}</span></li>`)}
      </ol>
      <p class="frise-bornes" aria-hidden="true"><span>${c.t('accueil.seance.debut')}</span><span>${c.t('accueil.seance.fin')}</span></p>
    </div>
    <ul class="chiffres seance-chiffres" data-anime="cascade">
      ${['c1', 'c2', 'c3'].map((k) => html`<li><strong>${c.t(`accueil.seance.${k}v`)}</strong><span>${c.t(`accueil.seance.${k}`)}</span></li>`)}
    </ul>
    <p class="seance-libre" data-anime>${c.t('accueil.seance.libre')} ${c.lien('hypnose', { ancre: 'deroule', classe: 'lien-fleche', texte: c.t('accueil.seance.lien') })}</p>
  </div>
</section>

<section class="laurie conteneur" id="laurie">
  ${c.media({ nom: 'laurie-debout', alt: c.s('accueil.laurie.alt'), cadrage: '50% 40%', classe: 'laurie-media', ratio: '4 / 5', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
  <div class="laurie-texte">
    <p class="surtitre">${c.t('accueil.laurie.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.laurie.titre')}</h2>
    <p class="laurie-statut">${c.t('accueil.laurie.statut')}</p>
    <p data-anime>${c.t('accueil.laurie.texte')}</p>
    <div class="note">
      <p class="note-chiffre"><span data-compteur="4.9" data-decimales="1">4,9</span><span class="note-sur">${c.t('accueil.laurie.note')}</span></p>
      <p class="etoiles" aria-hidden="true" data-visuel><span class="etoiles-pleines" data-effet="note-compte"></span></p>
      <p class="note-avis">${c.t('accueil.laurie.avis')}</p>
    </div>
    <h3 class="avis-titre">${c.t('accueil.laurie.avisTitre')}</h3>
    <ul class="avis">
      ${d.avis.map((a) => html`<li><blockquote>«&nbsp;${a.texte}&nbsp;»</blockquote><p>${a.auteur}</p></li>`)}
    </ul>
    <p class="laurie-label">${c.media({ nom: 'label-arche', alt: c.s('accueil.laurie.label'), classe: 'label-media', sizes: '64px' })}<span>${c.t('accueil.laurie.label')}</span></p>
  </div>
</section>

<section class="venir fond-perle" id="venir">
  <div class="conteneur">
    <div class="section-tete">
      <div>
        <p class="surtitre">${c.t('accueil.venir.surtitre')}</p>
        <h2 data-anime="lignes">${c.t('accueil.venir.titre')}</h2>
      </div>
    </div>
    <div class="venir-grille">
      <article class="venir-carte">
        ${c.media({ nom: 'cabinet-salle', alt: c.s('hypnose.tete.alt'), cadrage: '55% 50%', classe: 'venir-media', ratio: '16 / 9', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('accueil.venir.cabinetTitre')}</h3>
        <svg class="plan" viewBox="0 0 400 230" role="img" aria-label="${c.s('accueil.venir.plan')}" data-fx="trace" data-effet="metro-trace">
          <path class="plan-rue" d="M70 210 C 120 190 170 170 230 120"/>
          <path class="plan-ligne plan-ligne--2" data-fx-trait d="M60 10 C 70 80 72 140 80 220"/>
          <path class="plan-ligne" data-fx-trait d="M10 96 C 80 92 150 86 210 80 S 300 56 390 30"/>
          <circle class="plan-station" cx="210" cy="80" r="7"/>
          <circle class="plan-station" cx="330" cy="46" r="7"/>
          <circle class="plan-station plan-station--2" cx="76" cy="170" r="7"/>
          <circle class="plan-cabinet" cx="196" cy="150" r="10"/>
          <text x="222" y="104" class="plan-texte">Pyrénées</text>
          <text x="322" y="74" class="plan-texte">Jourdain</text>
          <text x="92" y="166" class="plan-texte">Couronnes</text>
          <text x="214" y="160" class="plan-texte plan-texte--fort">76 rue de la Mare</text>
          <text x="14" y="86" class="plan-texte plan-texte--ligne">11</text>
          <text x="40" y="26" class="plan-texte plan-texte--ligne">2</text>
        </svg>
        <p class="venir-adresse"><strong>${c.site.contact.adresse}</strong></p>
        <ul class="venir-liste">
          <li>${c.t('accueil.venir.metro')}</li>
          <li>${c.t('accueil.venir.bus')}</li>
          <li>${c.t('commun.horaires')}</li>
        </ul>
      </article>
      <article class="venir-carte venir-carte--visio">
        <div class="visio" data-visuel aria-hidden="true"><div class="visio-ecran"><span class="visio-rail"></span><span class="point visio-point" data-effet="visio-ecran"></span></div><div class="visio-socle"></div></div>
        <h3>${c.t('accueil.venir.visioTitre')}</h3>
        <p>${c.t('accueil.venir.visio')}</p>
      </article>
      <article class="venir-carte venir-carte--paiement">
        <h3>${c.t('accueil.venir.paiementTitre')}</h3>
        <p>${c.t('accueil.venir.paiement')}</p>
        <p>${c.lien('contact', { classe: 'lien-fleche', texte: c.t('accueil.venir.lien') })}</p>
      </article>
    </div>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-interieur">
    <span class="point appel-point" aria-hidden="true" data-visuel data-effet="lumiere-revient"></span>
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions">${reserver(c, c.t('accueil.appel.action'), { attrs: 'data-survol="magnetique"' })} ${telephone(c, 'bouton bouton--contour')}</p>
  </div>
</section>
`;
};
