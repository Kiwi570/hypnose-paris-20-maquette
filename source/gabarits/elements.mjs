/* Éléments partagés par les pages du projet. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Lien de réservation : la vraie prise de rendez-vous (Calendly), dans un nouvel onglet. */
export const reserver = (c, texte, { classe = 'bouton', attrs = '' } = {}) =>
  html`<a class="${classe}" href="${c.site.reservation}" target="_blank" rel="noopener" aria-label="${c.s('commun.reserverAria')}"${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="fleche" aria-hidden="true">↗</span></a>`;

/* Le point de lumière, signature du site. */
export const point = (classe = '') => html`<span class="point ${classe}" aria-hidden="true"></span>`;

export const telephone = (c, classe = '') => html`<a${classe ? brut(` class="${classe}"`) : ''} href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>`;
