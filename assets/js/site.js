/* Hypnose Paris 20 · effets propres au projet. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet="nom". */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ecranEtroit = () => window.matchMedia('(max-width: 760px)').matches;

/* Déclencheur « une fois » sur une section (drapeau dans onEnter, le ScrollTrigger est gardé). */
function unefois(section, fn, start = 'top 72%') {
  if (!section || !ST()) { if (section) fn(); return; }
  let fait = false;
  ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(); } } });
}

/* ------------------------------------------------------------------------------------------------------------------
   LE MOMENT · « Suivez la lumière » (data-moment). Un point de lumière va et vient de gauche à droite, comme une
   stimulation bilatérale en EMDR-RITMO ; à chaque aller-retour, le nœud de traits du centre se desserre en une ligne
   calme. Trois stimulations : des yeux (le point va et vient seul), à l'oreille (le même va-et-vient, avec un son qui
   passe d'une oreille à l'autre), tapotements (le visiteur touche à gauche puis à droite). La démonstration part quand
   le visiteur s'attarde sur la scène et s'arrête au premier toucher.
   ------------------------------------------------------------------------------------------------------------------ */
function lumiere() {
  const sec = $('.moment');
  if (!sec) return;
  const scene = $('.moment-scene', sec), pointEl = $('.moment-point', sec), aide = $('.moment-aide', sec);
  const traits = $$('.noeud-trait', sec);
  const mains = { '-1': $('.main--g', sec), 1: $('.main--d', sec) };
  const zones = $$('.moment-zone', sec), puces = $$('.puce', sec);

  /* Nœud et ligne calme, dans le repère du dessin (1000 × 400). Les x du nœud reviennent en arrière : ce sont les boucles. */
  const NOEUD = [[40, 200], [230, 80], [160, 330], [360, 310], [300, 60], [560, 110], [460, 340], [700, 300], [640, 70], [960, 200]];
  const CALME = NOEUD.map((_, i) => [40 + i * (920 / (NOEUD.length - 1)), 200]);
  const chemin = (pts) => {
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  };

  const PAS = 1 / 6;               /* un aller-retour desserre le nœud d'un sixième : six allers-retours pour le calme */
  const PERIODE = 2.4;             /* un aller-retour automatique, en secondes */
  let tension = 1, tensionCible = 1, mode = 'yeux', auto = false, phase = 0, pos = -1, posCible = -1;
  let dernierBord = 0, largeur = 0, attente = 0, visibleDepuis = 0, touche = false, audio = null;

  const mesurer = () => { largeur = scene.clientWidth; };
  mesurer();
  window.addEventListener('resize', mesurer, { passive: true });

  let echelle = 1;
  const placerPoint = () => {
    const marge = largeur * (ecranEtroit() ? 0.06 : 0.08);
    const x = marge + (pos + 1) / 2 * (largeur - 2 * marge);
    pointEl.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) scale(${echelle.toFixed(3)})`;
  };
  const dessiner = (t) => {
    const agite = tension * 6;
    const pts = NOEUD.map((p, i) => [
      CALME[i][0] + (p[0] - CALME[i][0]) * tension + Math.sin(t * 1.7 + i * 1.3) * agite,
      CALME[i][1] + (p[1] - CALME[i][1]) * tension + Math.cos(t * 1.3 + i) * agite + (1 - tension) * Math.sin(i * 0.9 + t * 0.6) * 10,
    ]);
    const d = chemin(pts);
    traits.forEach((tr) => tr.setAttribute('d', d));
  };
  const bip = (cote) => {
    if (!audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), p = audio.createStereoPanner ? audio.createStereoPanner() : null;
    o.type = 'sine'; o.frequency.value = 528;
    g.gain.setValueAtTime(0.0001, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.16, audio.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.35);
    if (p) { p.pan.value = cote; o.connect(g).connect(p).connect(audio.destination); } else o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + 0.4);
  };
  /* Un bord atteint : la moitié d'un aller-retour. */
  const bord = (cote) => {
    if (cote === dernierBord) return;
    if (dernierBord !== 0) tensionCible = Math.max(0, tensionCible - PAS / 2);
    dernierBord = cote;
    if (mode === 'son') bip(cote);
    if (mode === 'tape') { const m = mains[cote]; m.classList.add('tape'); setTimeout(() => m.classList.remove('tape'), 260); }
    if (tensionCible <= 0.001 && !sec.classList.contains('calme')) {
      sec.classList.add('calme');
      aide.textContent = `${$('.moment-etat', sec).textContent}. ${aide.dataset.aideApres}`;
    }
  };
  const choisirMode = (m) => {
    mode = m;
    puces.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    sec.classList.toggle('mode-tape', m === 'tape');
    if (m === 'son' && !audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { audio = null; } }
    if (m === 'son' && audio && audio.state === 'suspended') audio.resume();
    auto = m !== 'tape';
    if (auto) phase = Math.acos(Math.max(-1, Math.min(1, -pos))) / (Math.PI * 2) * PERIODE;
    aide.textContent = m === 'son' ? aide.dataset.aideSon : aide.dataset.aideDefaut;
    if (tensionCible <= 0.001) { tension = tensionCible = 1; sec.classList.remove('calme'); }
  };
  puces.forEach((b) => b.addEventListener('click', () => { touche = true; choisirMode(b.dataset.mode); }));
  /* Toucher à gauche ou à droite : la démonstration s'arrête, le point va du côté touché. */
  const toucher = (cote) => {
    touche = true;
    if (mode !== 'tape') choisirMode('tape');
    posCible = cote;
    const z = zones.find((x) => Number(x.dataset.cote) === cote);
    z.classList.add('touche'); setTimeout(() => z.classList.remove('touche'), 220);
    bord(cote);
  };
  zones.forEach((z) => z.addEventListener('click', () => toucher(Number(z.dataset.cote))));
  /* Rejouer : le nœud se reforme, la démonstration reprend des yeux. */
  const rejouer = $('.moment-rejouer', sec);
  if (rejouer) rejouer.addEventListener('click', () => {
    tensionCible = 1; dernierBord = 0; sec.classList.remove('calme');
    choisirMode('yeux');
    aide.textContent = aide.dataset.aideDefaut;
  });
  sec.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); toucher(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); toucher(1); }
  });

  /* La démonstration part quand la scène est bien à l'écran depuis 1,8 s. */
  const io = new IntersectionObserver(([e]) => { visibleDepuis = e.intersectionRatio >= 0.6 ? (visibleDepuis || performance.now()) : 0; }, { threshold: [0, 0.6, 1] });
  io.observe(scene);

  placerPoint(); dessiner(0);
  boucle(scene, (dt, t) => {
    const calme = sec.classList.contains('calme');
    if (!touche && !auto && !calme && visibleDepuis && performance.now() - visibleDepuis > 1800) auto = true;
    /* Au calme : le va-et-vient s'arrête, le point vient se poser au centre de la ligne et s'agrandit. */
    if (calme) { auto = false; posCible = 0; }
    echelle += ((calme ? 1.7 : 1) - echelle) * Math.min(1, dt * 3);
    if (auto) {
      phase += dt;
      pos = -Math.cos((phase / PERIODE) * Math.PI * 2);
      if (pos > 0.985) bord(1); else if (pos < -0.985) bord(-1);
    } else {
      pos += (posCible - pos) * Math.min(1, dt * 9);
    }
    tension += (tensionCible - tension) * Math.min(1, dt * 1.6);
    sec.style.setProperty('--calme', (1 - tension).toFixed(3));
    placerPoint();
    dessiner(t);
    attente += dt;
  });
}

/* Ouverture de l'accueil : le halo respire et le point flotte au sommet de l'arche (premier écran vivant). */
function haloRespire() {
  const arche = $('.ouv-arche');
  if (!arche) return;
  const halo = $('.ouv-halo', arche), pt = $('.ouv-point', arche), img = $('.ouv-media img', arche);
  /* Une respiration de six secondes : le halo s'ouvre, la photo s'avance à peine, le point va et vient au sommet de l'arche. */
  boucle(arche, (dt, t) => {
    const r = Math.sin((t / 6) * Math.PI * 2);
    halo.style.transform = `scale(${(1 + r * 0.1).toFixed(4)})`;
    halo.style.opacity = (0.7 + r * 0.3).toFixed(3);
    if (img) img.style.transform = `scale(${(1.045 + r * 0.035).toFixed(4)})`;
    pt.style.transform = `translate3d(${(Math.sin(t * 1.2) * Math.min(arche.clientWidth * 0.32, 120)).toFixed(1)}px, ${(Math.abs(Math.sin(t * 1.2)) * 18).toFixed(1)}px, 0)`;
  });
}

/* Les seize thèmes s'allument un à un. */
function themesAllumes() {
  const ul = $('.themes');
  if (!ul) return;
  unefois($('.domaines'), () => ul.classList.add('allumes'), 'top 45%');
}

/* Les idées reçues se font rayer l'une après l'autre. */
function ideesRayees() {
  $$('.idee').forEach((li, i) => unefois(li, () => setTimeout(() => li.classList.add('rayee'), 120), 'top 78%'));
}

/* La frise d'une séance : le point parcourt l'heure au défilement, les temps s'allument. */
function seanceTracee() {
  const frise = $('.frise');
  if (!frise || !ST()) return;
  const rail = $('.frise-rail', frise), temps = $$('.temps', frise);
  const DEBUTS = [0, 0.24, 0.36, 0.64, 0.76];
  const majRail = () => frise.style.setProperty('--rail-l', rail.clientWidth + 'px');
  majRail();
  ST().create({
    trigger: frise, start: 'top 80%', end: 'bottom 45%', scrub: 0.6,
    onRefresh: majRail,
    onUpdate: (s) => {
      const p = s.progress;
      frise.style.setProperty('--p', p.toFixed(4));
      temps.forEach((el, i) => el.classList.toggle('actif', p >= DEBUTS[i] + 0.02));
    },
  });
}

/* La note : les étoiles se remplissent quand le chiffre compte. */
function noteComptee() {
  const note = $('.note');
  if (note) unefois($('.laurie'), () => note.classList.add('comptee'), 'top 55%');
}

/* Le grand appel : la lumière revient se poser au-dessus du titre. */
function lumiereRevient() {
  if (!gsap) return;
  $$('.appel-point, .carte-fin-point').forEach((pt) => {
    const loin = () => -Math.min(window.innerWidth * 0.45, pt.getBoundingClientRect().left + 40);
    gsap.set(pt, { x: loin(), opacity: 0 });
    unefois(pt.closest('section'), () => gsap.fromTo(pt, { x: loin(), opacity: 0 }, { x: 0, opacity: 1, duration: 1.6, ease: 'power3.out' }), 'top 75%');
    quand('retour', () => gsap.set(pt, { x: 0, opacity: 1 }));
  });
}

/* La visio dessinée : le point va et vient sur l'écran de l'ordinateur. */
function visioEcran() {
  $$('.visio-ecran').forEach((ecran) => {
    const pt = $('.visio-point', ecran);
    boucle(ecran, (dt, t) => {
      const l = ecran.clientWidth * 0.8;
      pt.style.transform = `translate3d(${((0.5 - Math.cos(t * 2.6) / 2) * l).toFixed(1)}px, 0, 0)`;
    });
  });
}


/* ---------------------------------------------------------------------------------------- Pages intérieures. */

/* L'hypnose et la séance : le point suit le fil des cinq étapes au défilement. */
function filEtapes() {
  const cadre = $('.etapes-cadre');
  if (!cadre || !ST()) return;
  const fil = $('.etapes-fil', cadre);
  const maj = () => cadre.style.setProperty('--fil-h', fil.clientHeight + 'px');
  maj();
  ST().create({ trigger: cadre, start: 'top 70%', end: 'bottom 60%', scrub: 0.5, onRefresh: maj,
    onUpdate: (s) => cadre.style.setProperty('--p', s.progress.toFixed(4)) });
}

/* Le rythme : les dix semaines s'allument l'une après l'autre, les séances brillent. */
function rythmeSemaines() {
  const liste = $$('.semaine');
  if (!liste.length) return;
  unefois($('.rythme'), () => liste.forEach((li, i) => setTimeout(() => li.classList.add('allumee'), 120 * i)), 'top 65%');
}

/* EMDR-RITMO : une même alternance anime la bande d'ouverture et les trois stimulations. */
function troisStimulations() {
  const bande = $('.bande'), cartes = $('.stim-grille');
  if (bande) {
    const pt = $('.bande-point', bande);
    boucle(bande, (dt, t) => {
      pt.style.transform = `translate3d(${((0.5 - Math.cos(t * 2.4) / 2) * bande.clientWidth).toFixed(1)}px, 0, 0)`;
    });
  }
  if (!cartes) return;
  const pt = $('.stim-point', cartes), rail = $('.stim-rail', cartes);
  const ondes = [$('.onde--g', cartes), $('.onde--d', cartes)], tapes = [$('.tape--g', cartes), $('.tape--d', cartes)];
  let cote = -1;
  boucle(cartes, (dt, t) => {
    const v = -Math.cos(t * 2.4);
    pt.style.transform = `translate3d(${((v + 1) / 2 * rail.clientWidth).toFixed(1)}px, 0, 0)`;
    const c = v < 0 ? -1 : 1;
    if (c !== cote) {
      cote = c;
      ondes.forEach((o, i) => o.classList.toggle('actif', (i === 0) === (c < 0)));
      tapes.forEach((o, i) => o.classList.toggle('actif', (i === 0) === (c < 0)));
    }
  });
}

/* Accompagnements : filtres par famille, gardés dans l'adresse (?famille=…), en fondu, puis positions recalculées. */
function filtreFamilles() {
  const boutons = $$('button[data-famille]'), cartes = $$('.sujet[data-famille]'), etatEl = $('.filtres-etat');
  if (!boutons.length) return;
  /* Longueur du passage de la lumière au survol de chaque carte. */
  const longueurs = () => cartes.forEach((li) => li.style.setProperty('--l', Math.max(0, li.clientWidth - 54) + 'px'));
  longueurs();
  window.addEventListener('resize', longueurs, { passive: true });
  const appliquer = (f, anime = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.famille === f)));
    const montrer = () => {
      let n = 0;
      cartes.forEach((li) => { const ok = f === 'tous' || li.dataset.famille === f; li.hidden = !ok; if (ok) n++; });
      etatEl.textContent = `${n} ${etatEl.dataset.texteCompte}`;
      if (ST()) ST().refresh();
      if (anime) requestAnimationFrame(() => cartes.forEach((li) => li.classList.remove('estompe')));
    };
    if (!anime) { montrer(); return; }
    $('.sujets').classList.add('filtrage');
    cartes.forEach((li) => li.classList.add('estompe'));
    setTimeout(montrer, 260);
  };
  boutons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.famille, u = new URL(location.href);
    if (f === 'tous') u.searchParams.delete('famille'); else u.searchParams.set('famille', f);
    history.replaceState(history.state, '', u);
    appliquer(f);
  }));
  const depart = new URL(location.href).searchParams.get('famille');
  if (depart && boutons.some((b) => b.dataset.famille === depart)) appliquer(depart, false);
}

/* Contact : le numéro s'écrit chiffre après chiffre à l'ouverture de la page. */
function numeroEcrit() {
  const el = $('.numero-texte');
  if (!el || !gsap) return;
  const texte = el.textContent;
  el.textContent = '';
  [...texte].forEach((ch) => { const s = document.createElement('span'); s.className = 'numero-chiffre'; s.textContent = ch === ' ' ? ' ' : ch; el.appendChild(s); });
  const chiffres = $$('.numero-chiffre', el);
  const jouer = (delai) => gsap.fromTo(chiffres, { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: delai });
  quand('pret', ({ mode }) => { if (mode === 'jouee') jouer(0); else if (mode === 'voile') jouer(0.2); });
  quand('retour', () => gsap.set(chiffres, { opacity: 1, yPercent: 0 }));
  if (etat.arrivee === 'retour') gsap.set(chiffres, { opacity: 1, yPercent: 0 });
  else gsap.set(chiffres, { opacity: 0 });
}

/* L'atelier : l'onde de la carte respire lentement. */
function atelierRespire() {
  const o = $('.atelier-onde');
  if (!o) return;
  boucle(o, (dt, t) => { o.style.transform = `scale(${(1 + Math.sin(t * 1.1) * 0.08).toFixed(4)})`; });
}

const PAGE_EFFETS = [filEtapes, rythmeSemaines, troisStimulations, filtreFamilles, numeroEcrit, atelierRespire, visioEcran, lumiere, haloRespire, themesAllumes, ideesRayees, seanceTracee, noteComptee, lumiereRevient];

/* Lignes d'ouverture animées par le projet : ouverture de l'accueil (.ouv-ligne) et des pages intérieures (.tete-ligne). */
const LIGNES = '.ouv-ligne, .tete-ligne';
const lignesPosees = () => document.documentElement.classList.add('lignes-posees');
const SUITE = '.ouv-surtitre, .ouv-intro, .ouv-actions, .ouv-info, .tete-suite';

demarrer({
  preparer() {
    PAGE_EFFETS.forEach((f) => { try { f(); } catch (err) { console.error('[site]', f.name, err); } });
    if (window.siteEffets) window.siteEffets.forEach((f) => { try { f(); } catch (err) { console.error('[site]', err); } });
  },
  /* Intro (2,3 s) : le point s'allume dans la nuit, fait un aller-retour de gauche à droite, puis glisse se poser sur l'objet
     d'ouverture de la page et la page s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const amplitude = Math.min(window.innerWidth * 0.3, 280) / 22 * 100;
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.fromTo('.ouverture-logo', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power3.out' }, 0.1)
      .fromTo('.ouverture-logo', { xPercent: 0 }, { keyframes: [{ xPercent: -amplitude, duration: 0.25 }, { xPercent: amplitude, duration: 0.4 }, { xPercent: 0, duration: 0.2 }] }, 0.12)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.08 }, 0.3)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.82);
    versObjet(tl, { a: 1.0 });
    if ($('.ouv-titre, .tete-titre')) tl.set('.ouv-titre, .tete-titre', { opacity: 1 }, 1.5);
    if ($(LIGNES)) tl.fromTo(LIGNES, { yPercent: 120 }, { yPercent: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, 1.5);
    if ($(SUITE)) tl.fromTo(SUITE, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, 1.65);
    tl.call(lignesPosees, null, 2.4);
    return tl;
  },
  etatFinal() {
    lignesPosees();
    if (!gsap) return;
    if ($(`${LIGNES}, ${SUITE}`)) gsap.set(`${LIGNES}, ${SUITE}`, { clearProps: "transform,opacity" });
    if ($('.ouv-titre, .tete-titre')) gsap.set('.ouv-titre, .tete-titre', { opacity: 1 });
  },
  arrivee() {
    if (!gsap) return;
    if ($('.ouv-titre, .tete-titre')) gsap.set('.ouv-titre, .tete-titre', { opacity: 1 });
    if ($(LIGNES)) gsap.fromTo(LIGNES, { yPercent: 120 }, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
    if ($(SUITE)) gsap.fromTo(SUITE, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3 });
    gsap.delayedCall(1.4, lignesPosees);
  },
});

export { $, $$, unefois, boucle, etat, gsap };
