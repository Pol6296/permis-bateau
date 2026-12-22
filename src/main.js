// Point d'entrée : état, routage, coquille, services communs aux vues.
import * as donnees from './data/index.js';
import { catalogue, rendreVisuel } from './visuals/index.js';
import { interactifs } from './interactifs/index.js';
import { charger, sauvegarder, nettoyer, stockageMemoire } from './core/store.js';
import { creerSession, composerSerie, NIVEAUX } from './core/engine.js';
import { esc, icone, texte, informer, typographier } from './ui/dom.js';
import { vues } from './ui/vues/index.js';
import { appliquerTaille } from './ui/vues/profil.js';

// ---------- Données et index ----------
const { modules, questions, glossaire, programme, sources } = donnees;
const index = {
  questions: new Map(questions.map(q => [q.id, q])),
  modules: new Map(modules.map(m => [m.id, m])),
  lecons: new Map(modules.flatMap(m => m.lecons.map(l => [l.id, { module: m, lecon: l }]))),
  themes: new Map(programme.map(t => [t.id, t])),
  glossaire: new Map(glossaire.map(g => [g.slug, g]))
};
const ordreLecons = modules.flatMap(m => m.lecons);

// ---------- État ----------
let stockage;
try { stockage = window.localStorage; stockage.setItem('cap-au-large.test', '1'); stockage.removeItem('cap-au-large.test'); }
catch { stockage = stockageMemoire(); }
const lecture = charger(stockage);
const etat = nettoyer(lecture.etat, new Set(index.questions.keys()));
let alerteStockage = stockage instanceof Storage ? (lecture.statut === 'illisible' ? 'illisible' : null) : 'indisponible';

function sauver() {
  const ok = sauvegarder(stockage, etat);
  const avant = alerteStockage;
  if (!ok) alerteStockage = 'echec';
  else if (alerteStockage === 'echec') alerteStockage = null;
  if (avant !== alerteStockage) afficherAlerte();
  return ok;
}

// ---------- Services pour les vues ----------
const base = cle => String(cle).split('?')[0];
const ctx = {
  etat, donnees, index, ordreLecons, sauver, vues,
  niveau: () => NIVEAUX[etat.profil.niveau],
  aller(route) { if (location.hash === '#' + route) rendre(); else location.hash = route; },
  rendre: () => rendre(),
  visuelExiste: cle => Boolean(catalogue[base(cle)]),
  visuel(cle, { legende = '', masque = null, classe = '' } = {}) {
    if (!cle || !catalogue[base(cle)]) return '';
    const m = masque ?? String(cle).endsWith('?masque');
    const info = catalogue[base(cle)];
    let svg;
    try { svg = rendreVisuel(base(cle), { masque: m }); } catch { return ''; }
    const cap = legende || (m ? '' : info.titre);
    return `<figure class="figure ${classe}">${svg}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  },
  rendreVisuel: (cle, opts) => rendreVisuel(base(cle), opts),
  interactifs,
  texte: brut => texte(brut, { glossaire: index.glossaire }),
  sources(cles, { titre = 'Sources' } = {}) {
    const liste = [...new Set([].concat(cles || []))].map(k => sources[k]).filter(Boolean);
    if (!liste.length) return '';
    return `<details class="source-list"><summary>${esc(titre)} (${liste.length})</summary><ul>${liste.map(s =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.titre)}${icone('lien')}<span class="visually-hidden"> (nouvelle fenêtre)</span></a>${s.editeur ? ` <span class="muted">· ${esc(s.editeur)}</span>` : ''}${s.consulte ? ` <span class="muted">· consulté le ${esc(new Date(s.consulte).toLocaleDateString('fr-FR'))}</span>` : ''}</li>`).join('')}</ul></details>`;
  },
  /** Crée une session et ouvre le lecteur de questions. */
  demarrer({ mode, module = null, theme = null, difficulte = null, lecon = null, chrono = null, taille = null }) {
    let pool = questions;
    if (lecon) {
      const deLaLecon = questions.filter(q => q.lecon === lecon);
      pool = deLaLecon.length >= 4 ? deLaLecon : questions.filter(q => q.module === index.lecons.get(lecon)?.module.id);
    }
    const serie = composerSerie({ questions: pool, programme, modules, etat, mode, module, theme, difficulte, taille, config: donnees.examen });
    return ctx.demarrerSerie({ mode, module, theme, difficulte, lecon, chrono, serie });
  },
  /** Démarre une session à partir d'une série déjà composée. */
  demarrerSerie({ mode, module = null, theme = null, difficulte = null, lecon = null, chrono = null, serie }) {
    if (!serie?.length) return false;
    etat.session = creerSession({ mode, questions: serie, module, theme, difficulte, chrono });
    etat.session.lecon = lecon;
    sauver();
    ctx.aller('/session');
    return true;
  }
};

// ---------- Coquille ----------
const NAV = [
  ['/accueil', 'Accueil', 'accueil'],
  ['/cours', 'Cours', 'cours'],
  ['/exercices', 'S\'entraîner', 'exercices'],
  ['/examens', 'Examens', 'examens'],
  ['/tableau', 'Progrès', 'tableau'],
  ['/glossaire', 'Glossaire', 'glossaire']
];
const NAV2 = [['/examen-officiel', 'Passer le vrai permis', 'examen-officiel'], ['/profil', 'Mon profil', 'profil'], ['/sources', 'Sources', 'sources']];

const app = document.getElementById('app');
app.classList.add('shell');
app.innerHTML = `
  <header class="site-header">
    <div class="site-header__inner">
      <a class="brand" href="#/accueil">${icone('bouee', { classe: 'brand__mark' })}<span><span class="brand__name">Cap au large</span><span class="brand__sub">Permis bateau côtier</span></span></a>
      <button class="btn btn--quiet nav-toggle" type="button" aria-expanded="false" aria-controls="navigation">${icone('menu')}<span>Menu</span></button>
      <nav id="navigation" class="site-nav" aria-label="Navigation principale">
        <ul class="site-nav__main">${NAV.map(([h, t, k]) => `<li><a href="#${h}" data-nav="${k}">${esc(t)}</a></li>`).join('')}</ul>
        <ul class="site-nav__secondary">${NAV2.map(([h, t, k]) => `<li><a href="#${h}" data-nav="${k}">${esc(t)}</a></li>`).join('')}</ul>
      </nav>
    </div>
  </header>
  <div id="alerte" class="alerte" role="status"></div>
  <main id="contenu" class="site-main" tabindex="-1"></main>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <p><strong>Cap au large</strong> est un outil d'entraînement personnel. Il ne remplace ni la formation obligatoire en bateau-école agréé, ni l'examen officiel. Les questions sont originales.</p>
      <ul><li><a href="#/sources">Sources et méthode</a></li><li><a href="#/examen-officiel">Passer le vrai permis</a></li><li><a href="#/profil">Sauvegarder ma progression</a></li></ul>
    </div>
  </footer>
  <div id="annonce" class="visually-hidden" aria-live="polite"></div>`;

const main = document.getElementById('contenu');
const navToggle = app.querySelector('.nav-toggle');
const nav = app.querySelector('#navigation');
navToggle.addEventListener('click', () => {
  const ouvert = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!ouvert));
  nav.classList.toggle('is-open', !ouvert);
});

function afficherAlerte() {
  const zone = document.getElementById('alerte');
  const messages = {
    indisponible: 'Votre navigateur ne permet pas d’enregistrer votre progression sur cet appareil : elle sera perdue à la fermeture de la page. Pensez à l’enregistrer dans un fichier depuis « Mon profil ».',
    illisible: 'Votre progression enregistrée était illisible et a été réinitialisée. Si vous avez une sauvegarde, importez-la depuis « Mon profil ».',
    echec: 'La dernière sauvegarde a échoué (espace de stockage plein ?). Enregistrez votre progression dans un fichier depuis « Mon profil ».'
  };
  zone.innerHTML = alerteStockage ? `<p class="notice notice--warning">${icone('alerte')}<span>${esc(messages[alerteStockage])}</span></p>` : '';
}

export function annoncer(message) {
  const a = document.getElementById('annonce');
  a.textContent = '';
  setTimeout(() => { a.textContent = message; }, 50);
}
ctx.annoncer = annoncer;

// ---------- Routage ----------
let nettoyage = null;
let routePrecedente = null;

function rendre() {
  const brut = location.hash.replace(/^#/, '') || '/';
  const [, nom = '', ...params] = brut.split('/');
  const cle = nom || 'accueil';
  const vue = vues[cle] || vues.introuvable;
  if (nettoyage) { try { nettoyage(); } catch { /* rien */ } nettoyage = null; }

  let resultat;
  try { resultat = vue(ctx, params.filter(Boolean).map(decodeURIComponent)); }
  catch (erreur) { console.error(erreur); resultat = vues.erreur(ctx, [erreur]); }

  const page = document.createElement('div');
  page.className = 'page ' + (resultat.classe || 'page--' + cle);
  page.innerHTML = resultat.html;
  main.replaceChildren(page);
  document.title = `${resultat.titre ? resultat.titre + ' · ' : ''}Cap au large`;

  for (const a of app.querySelectorAll('[data-nav]')) {
    const actif = a.dataset.nav === (resultat.nav || cle);
    if (actif) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  navToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');

  if (resultat.apres) nettoyage = resultat.apres(page) || null;
  if (resultat.reprise) { etat.derniere = { route: brut, titre: resultat.titre, date: Date.now() }; sauver(); }

  // Focus et défilement : nouveau contenu = haut de page, titre focalisé pour les lecteurs d'écran.
  if (routePrecedente !== brut) {
    const cible = resultat.ancre ? page.querySelector(resultat.ancre) : null;
    if (cible) { cible.scrollIntoView({ block: 'center' }); cible.focus({ preventScroll: true }); }
    else {
      window.scrollTo(0, 0);
      const h1 = page.querySelector('h1');
      if (h1 && routePrecedente !== null) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
  }
  routePrecedente = brut;
}

// Termes du glossaire dans les leçons : définition immédiate sans quitter la page.
document.addEventListener('click', e => {
  const lien = e.target.closest('a.term[data-terme]');
  if (!lien || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const g = index.glossaire.get(lien.dataset.terme);
  if (!g) return;
  e.preventDefault();
  informer({
    titre: g.terme,
    html: `${ctx.texte(g.definition)}${g.visuel ? ctx.visuel(g.visuel) : ''}`,
    lien: { href: `#/glossaire/${g.slug}`, texte: 'Voir dans le glossaire' }
  });
});

// Typographie française sur tout ce qui s'affiche, y compris les retours dynamiques (correction, chronomètre…).
typographier(document.body);
new MutationObserver(ms => { for (const mu of ms) mu.addedNodes.forEach(typographier); }).observe(document.body, { childList: true, subtree: true });

window.addEventListener('hashchange', rendre);
appliquerTaille(etat.profil.taille);
afficherAlerte();
rendre();
