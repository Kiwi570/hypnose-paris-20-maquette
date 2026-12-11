/* Contact · ouverture « numéro en très grand » qui s'écrit, trois façons de réserver et le formulaire simulé, l'accès
   (plan schématique, métro, bus, horaires, photos du cabinet), la visio. */
import { html } from '../../outils/gabarit.mjs';
import { reserver } from '../gabarits/elements.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'cabinet-fenetre-1168.webp' };

export default (c) => {
  const k = c.site.contact;
  return html`
<section class="tete tete--numero ecran" id="debut">
  <div class="conteneur">
    <p class="surtitre tete-suite" data-anime="gsap">${c.t('contact.tete.surtitre')}</p>
    <h1 class="tete-titre" data-anime="gsap"><span class="ligne-masque"><span class="tete-ligne">${c.t('contact.tete.titre1')} ${c.t('contact.tete.titre2')}</span></span></h1>
    <p class="numero" data-iris-centre data-visuel><a href="tel:${k.telephoneLien}" aria-label="${c.s('contact.tete.numeroAria')}"><span class="numero-texte" data-effet="numero-ecrit">${k.telephone}</span></a></p>
    <p class="tete-intro tete-suite masque-ecran-bas" data-anime="gsap">${c.t('contact.tete.texte')}</p>
    <p class="tete-actions tete-suite" data-anime="gsap">${reserver(c, c.t('contact.tete.action'), { attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="tete-info tete-suite" data-anime="gsap" data-info-cle>${c.t('contact.tete.info')}</p>
  </div>
</section>

<section class="reserver fond-perle" id="reserver">
  <div class="conteneur reserver-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.reserver.titre')}</h2>
      <ul class="facons" data-anime="cascade">
        <li><h3>${c.t('contact.reserver.enLigne')}</h3><p>${c.t('contact.reserver.enLigneD')}</p>${reserver(c, c.t('contact.reserver.enLigneAction'))}</li>
        <li><h3>${c.t('contact.reserver.telephone')}</h3><p><a class="facon-lien" href="tel:${k.telephoneLien}">${k.telephone}</a><br>${c.t('commun.horaires')}</p></li>
        <li><h3>${c.t('contact.reserver.email')}</h3><p><a class="facon-lien" href="mailto:${k.email}">${k.email}</a></p></li>
      </ul>
    </div>
    <form class="formulaire" data-formulaire action="#" novalidate>
      <h3>${c.t('contact.reserver.formTitre')}</h3>
      <div class="champ"><label for="f-nom">${c.t('contact.reserver.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="f-mail">${c.t('contact.reserver.mail')}</label><input id="f-mail" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-tel">${c.t('contact.reserver.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      <div class="champ"><label for="f-sujet">${c.t('contact.reserver.sujet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="hypnose">${c.t('contact.reserver.sHypnose')}</option>
          <option value="emdr">${c.t('contact.reserver.sEmdr')}</option>
          <option value="visio">${c.t('contact.reserver.sVisio')}</option>
          <option value="atelier">${c.t('contact.reserver.sAtelier')}</option>
          <option value="autre">${c.t('contact.reserver.sAutre')}</option>
        </select>
      </div>
      <div class="champ"><label for="f-message">${c.t('contact.reserver.message')}</label><textarea id="f-message" name="message" rows="4" aria-describedby="f-secret"></textarea><p class="mention-donnees" id="f-secret">${c.t('contact.reserver.secret')}</p></div>
      <p class="mention-donnees">${c.t('contact.reserver.donnees')} ${c.t('contact.reserver.confidentialite')}</p>
      <p><button class="bouton" type="submit">${c.t('contact.reserver.envoyer')}</button></p>
      <p data-message-envoi hidden>${c.t('contact.reserver.simule')}</p>
    </form>
  </div>
</section>

<section class="acces conteneur" id="acces">
  <div class="acces-texte">
    <p class="surtitre">${c.t('contact.acces.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('contact.acces.titre')}</h2>
    <ul class="lignes-metro" data-anime="cascade">
      <li><span class="pastille pastille--11">11</span><span><strong>${c.t('contact.acces.metro11')}</strong> · ${c.t('contact.acces.metro11l')}</span></li>
      <li><span class="pastille pastille--2">2</span><span><strong>${c.t('contact.acces.metro2')}</strong> · ${c.t('contact.acces.metro2l')}</span></li>
      <li><span class="pastille pastille--bus">Bus</span><span>${c.t('contact.acces.bus')}</span></li>
    </ul>
    <h3>${c.t('contact.acces.horairesTitre')}</h3>
    <p>${c.t('commun.horaires')}</p>
  </div>
  <div class="acces-plan">
    <div class="plan-cadre">
    <svg class="plan plan--grand" viewBox="0 0 400 230" role="img" aria-label="${c.s('contact.acces.plan')}" data-fx="trace" data-effet="metro-trace">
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
    </div>
    <p class="plan-legende">${c.t('contact.acces.plan')}</p>
  </div>
  <div class="acces-photos">
    ${c.media({ nom: 'cabinet-fenetre', alt: c.s('contact.acces.cabinetAlt'), cadrage: '50% 55%', classe: 'acces-media', ratio: '4 / 5', sizes: '(max-width: 760px) 50vw, 24vw', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'cabinet-fauteuils', alt: c.s('contact.acces.fauteuilsAlt'), cadrage: '50% 60%', classe: 'acces-media acces-media--decale', ratio: '4 / 5', sizes: '(max-width: 760px) 50vw, 24vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="avant fond-nuit" id="avant">
  <div class="conteneur avant-grille">
    <div class="avant-tete">
      <p class="surtitre">${c.t('contact.avant.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('contact.avant.titre')}</h2>
      <p class="section-texte" data-anime>${c.t('contact.avant.texte')}</p>
    </div>
    <div class="charte-liste" data-anime="cascade">
      ${c.donnees.questions.map((q) => html`<details class="engagement"><summary>${q.q}</summary><p>${q.r}</p></details>`)}
      <p class="avant-lien">${c.lien('hypnose', { ancre: 'deroule', classe: 'lien-fleche', texte: c.t('contact.avant.visio') })}</p>
    </div>
  </div>
</section>
`;
};
