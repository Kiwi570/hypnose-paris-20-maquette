/* Accompagnements · ouverture plein cadre (l'encre dans l'eau sombre), filtres par famille gardés dans l'adresse, seize
   sujets, puis « votre sujet n'est pas là », et l'atelier gestion du stress (dernière date passée, dite comme telle). */
import { html } from '../../outils/gabarit.mjs';
import { reserver } from '../gabarits/elements.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'grok/accompagnements-ouverture-1280.webp' };

export default (c) => {
  const d = c.donnees;
  const nomDe = (cle) => d.domaines.find((x) => x.cle === cle).nom;
  return html`
<section class="tete tete--plein ecran" id="debut">
  ${c.media({ nom: 'grok/accompagnements-ouverture', alt: c.s('accompagnements.tete.alt'), cadrage: '72% 50%', cadrageMobile: '62% 50%', priorite: true, classe: 'tete-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur tete-texte" data-iris-centre>
    <p class="surtitre tete-suite" data-anime="gsap">${c.t('accompagnements.tete.surtitre')}</p>
    <h1 class="tete-titre" data-anime="gsap"><span class="ligne-masque"><span class="tete-ligne">${c.t('accompagnements.tete.titre1')}</span></span><span class="ligne-masque"><span class="tete-ligne">${c.t('accompagnements.tete.titre2')}</span></span></h1>
    <p class="tete-intro tete-suite masque-ecran-bas" data-anime="gsap">${c.t('accompagnements.tete.texte')}</p>
    <p class="tete-actions tete-suite" data-anime="gsap"><a class="bouton" href="#themes" data-action-principale data-sans-transition>${c.t('accompagnements.tete.action')}</a></p>
    <p class="tete-info tete-suite" data-anime="gsap" data-info-cle>${c.t('accompagnements.tete.info')}</p>
  </div>
</section>

<section class="familles conteneur" id="themes">
  <h2 class="visuellement-cache">${c.t('accompagnements.themes.titre')}</h2>
  <div class="filtres" role="group" aria-label="${c.s('accompagnements.filtres.titre')}">
    <button type="button" class="filtre" data-famille="tous" aria-pressed="true"><span>${c.t('accompagnements.filtres.tous')}</span><span class="filtre-compte">${d.themes.length}</span></button>
    ${d.domaines.map((dom) => html`<button type="button" class="filtre" data-famille="${dom.cle}" aria-pressed="false"><span class="filtre-pastille filtre-pastille--${dom.cle}" aria-hidden="true"></span><span>${dom.nom}</span><span class="filtre-compte">${d.themes.filter((t) => t.domaine === dom.cle).length}</span></button>`)}
  </div>
  <p class="filtres-etat" aria-live="polite" data-texte-compte="${c.s('accompagnements.filtres.compte')}"></p>
  <ul class="sujets" data-anime="cascade">
    ${d.themes.map((t) => html`<li class="sujet" data-famille="${t.domaine}" data-effet="filtre-familles">
      <p class="sujet-famille"><span class="filtre-pastille filtre-pastille--${t.domaine}" aria-hidden="true"></span>${nomDe(t.domaine)}</p>
      <h3>${t.nom}</h3>
      <p>${t.phrase}</p>
    </li>`)}
  </ul>
  <div class="sujets-suite">
    <p>${c.t('accompagnements.themes.suite')}</p>
    ${reserver(c, c.t('accueil.hero.action'))}
    ${c.lien('contact', { ancre: 'reserver', params: 'sujet=autre', classe: 'lien-fleche', texte: c.t('accompagnements.themes.ecrire') })}
  </div>
</section>

<section class="atelier fond-perle" id="atelier">
  <div class="conteneur atelier-grille">
    <div>
      <p class="surtitre">${c.t('accompagnements.atelier.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accompagnements.atelier.titre')}</h2>
      <p data-anime>${c.t('accompagnements.atelier.texte')}</p>
    </div>
    <div class="atelier-carte">
      <p class="atelier-infos" data-prix>${c.t('accompagnements.atelier.infos')}</p>
      <p class="atelier-passe">${c.t('accompagnements.atelier.passe')}</p>
      <p>${c.t('accompagnements.atelier.prochaine')}</p>
      <p>${c.lien('contact', { ancre: 'reserver', params: 'sujet=atelier', classe: 'lien-fleche', texte: c.t('accompagnements.atelier.action') })}</p>
      <span class="atelier-onde" aria-hidden="true" data-effet="atelier-respire"></span>
    </div>
  </div>
</section>
`;
};
