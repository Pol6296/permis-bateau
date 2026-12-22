import { esc, icone, bouton, lienBouton, pluriel, dateCourte } from '../dom.js';
import { maitrise, maitriseParTheme, LIBELLES_STATUT } from '../../core/engine.js';
import { routeModules } from './accueil.js';

const LIBELLE_NIVEAU = { 1: 'Essentiel', 2: 'Approfondissement', 3: 'Perfectionnement' };

export function cours(ctx) {
  const { etat } = ctx;
  const lues = ctx.ordreLecons.filter(l => etat.lecons[l.id]?.terminee).length;
  const html = `
    <header class="page-head">
      <h1>Le cours</h1>
      <p class="lede">${ctx.donnees.modules.length} modules à suivre dans l'ordre, de la découverte du bateau jusqu'à l'environnement. ${lues} leçon${lues > 1 ? 's' : ''} lue${lues > 1 ? 's' : ''} sur ${ctx.ordreLecons.length}.</p>
    </header>
    ${routeModules(ctx)}`;
  return { titre: 'Le cours', nav: 'cours', html };
}

function ligneLecon(ctx, l) {
  const fait = ctx.etat.lecons[l.id]?.terminee;
  return `<li class="lesson-item ${fait ? 'is-done' : ''}">
    <a href="#/lecon/${l.id}"><span class="lesson-item__num">${l.numero}.</span> ${esc(l.titre)}</a>
    <span class="lesson-item__meta">${l.duree ? `${l.duree} min · ` : ''}${esc(LIBELLE_NIVEAU[l.niveau ?? 1])}${fait ? ` · ${icone('ok')}<span>Lue</span>` : ''}</span>
  </li>`;
}

export function moduleVue(ctx, [id]) {
  const m = ctx.index.modules.get(id);
  if (!m) return ctx.vues.introuvable(ctx);
  const { etat, donnees } = ctx;
  const qs = donnees.questions.filter(q => q.module === m.id);
  const mq = maitrise(etat, qs, 12);
  const themesIds = new Set(qs.map(q => q.theme));
  const themes = maitriseParTheme(etat, donnees.programme.filter(t => themesIds.has(t.id)), qs);
  const suivant = donnees.modules[m.numero];
  const html = `
    <header class="page-head">
      <a class="link-arrow link-arrow--back" href="#/cours">${icone('retour')}Retour au cours</a>
      <p class="eyebrow">Module ${m.numero} sur ${donnees.modules.length}</p>
      <h1>${esc(m.titre)}</h1>
      <p class="lede">${esc(m.resume || '')}</p>
    </header>
    <div class="grid-2 grid-2--wide-left">
      <section aria-labelledby="lecons-titre" class="stack">
        <h2 id="lecons-titre">Les leçons</h2>
        <ol class="lesson-list">${m.lecons.map(l => ligneLecon(ctx, l)).join('')}</ol>
        ${suivant ? `<p><a class="link-arrow" href="#/cours/${suivant.id}">Module suivant : ${esc(suivant.titre)}${icone('fleche')}</a></p>` : ''}
      </section>
      <aside class="stack side" aria-labelledby="maitrise-titre">
        <h2 id="maitrise-titre">Où vous en êtes</h2>
        <p>${mq.repondues ? `Maîtrise du module : <strong>${mq.pourcent} %</strong> (${esc(LIBELLES_STATUT[mq.statut].toLowerCase())}), sur ${pluriel(mq.repondues, 'question travaillée', 'questions travaillées')} parmi ${qs.length}.` : `${qs.length} questions d'entraînement vous attendent.`}</p>
        ${bouton(`S'entraîner sur ce module`, 'entrainer', { style: 'primary', icon: 'fleche' })}
        ${themes.length > 1 ? `<h3>Par thème du programme</h3><ul class="mastery-list">${themes.map(t => `<li>
            <span class="mastery-list__label">${esc(t.theme.intitule || t.theme.id)}</span>
            <span class="mastery-list__value">${t.repondues ? `${t.pourcent} % · ${esc(LIBELLES_STATUT[t.statut])}` : esc(LIBELLES_STATUT.nouveau)}</span>
            ${t.repondues ? bouton('S\'entraîner', 'theme', { style: 'quiet', attrs: `data-theme="${esc(t.theme.id)}" aria-label="S'entraîner : ${esc(t.theme.intitule || t.theme.id)}"` }) : ''}
          </li>`).join('')}</ul>` : ''}
      </aside>
    </div>`;
  return {
    titre: m.titre, nav: 'cours', html,
    apres(page) {
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (b.dataset.action === 'entrainer') ctx.demarrer({ mode: 'entrainement', module: m.id });
        if (b.dataset.action === 'theme') ctx.demarrer({ mode: 'entrainement', theme: b.dataset.theme });
      });
    }
  };
}

function bloc(ctx, b, i) {
  const niveau = ctx.etat.profil.niveau;
  switch (b.type) {
    case 'texte':
      return `<section class="block block--texte">${b.titre ? `<h2>${esc(b.titre)}</h2>` : ''}${ctx.texte(b.texte)}</section>`;
    case 'visuel':
      return ctx.visuel(b.cle, { legende: b.legende }) || `<p class="notice">${icone('info')}<span>Schéma en préparation : ${esc(b.legende || b.cle)}</span></p>`;
    case 'interactif':
      return ctx.interactifs[b.cle] ? `<section class="block block--interactif" aria-label="${esc(ctx.interactifs[b.cle].titre || 'Activité')}"><div data-interactif="${esc(b.cle)}"></div></section>` : '';
    case 'exemple':
      return `<aside class="block block--exemple"><h3>${icone('bouee')}${esc(b.titre || 'Exemple concret')}</h3>${ctx.texte(b.texte)}</aside>`;
    case 'situation':
      return `<aside class="block block--situation"><h3>${icone('cible')}${esc(b.titre || 'Mise en situation')}</h3>${ctx.texte(b.texte)}
        ${b.question ? `<p><strong>${esc(b.question)}</strong></p>` : ''}
        <details class="reveal"><summary>Voir la réponse</summary>${ctx.texte(b.reponse || '')}</details></aside>`;
    case 'astuce':
      return `<aside class="block block--astuce"><h3>${icone('ampoule')}Astuce</h3>${ctx.texte(b.texte)}</aside>`;
    case 'attention':
      return `<aside class="block block--attention" role="note"><h3>${icone('alerte')}Attention</h3>${ctx.texte(b.texte)}</aside>`;
    case 'approfondir':
      return `<details class="block block--approfondir" ${niveau >= 2 ? 'open' : ''}><summary>${esc(b.titre || 'Pour aller plus loin')}</summary>${ctx.texte(b.texte)}</details>`;
    default:
      return b.texte ? `<section class="block">${ctx.texte(b.texte)}</section>` : '';
  }
}

export function lecon(ctx, [id]) {
  const trouve = ctx.index.lecons.get(id);
  if (!trouve) return ctx.vues.introuvable(ctx);
  const { module: m, lecon: l } = trouve;
  const { etat } = ctx;
  const fait = etat.lecons[l.id];
  const pos = ctx.ordreLecons.findIndex(x => x.id === l.id);
  const suivante = ctx.ordreLecons[pos + 1];
  const precedente = ctx.ordreLecons[pos - 1];
  const nbQ = ctx.donnees.questions.filter(q => q.lecon === l.id).length;
  const termes = (l.termes || []).map(t => ctx.index.glossaire.get(slugTerme(t))).filter(Boolean);
  const sessionEnCours = etat.session;
  const html = `
    <article class="lesson">
      <header class="page-head">
        <a class="link-arrow link-arrow--back" href="#/cours/${m.id}">${icone('retour')}Retour au module</a>
        <p class="eyebrow">${esc(m.titre)} · leçon ${l.numero} sur ${m.lecons.length}</p>
        <h1>${esc(l.titre)}</h1>
        <p class="lesson__meta">${l.duree ? `${icone('horloge')}${l.duree} minutes · ` : ''}${esc(LIBELLE_NIVEAU[l.niveau ?? 1])}${fait?.terminee ? ` · ${icone('ok')}Lue le ${esc(dateCourte(fait.date))}` : ''}</p>
      </header>
      ${sessionEnCours ? `<p class="notice">${icone('reprendre')}<span>Une série de questions est en cours. <a href="#/session">La reprendre</a></span></p>` : ''}
      <div class="lesson-body">
        ${l.objectifs?.length ? `<section class="objectives" aria-labelledby="obj"><h2 id="obj">Objectifs de la leçon</h2><ul>${l.objectifs.map(o => `<li>${icone('ok')}<span>${esc(o)}</span></li>`).join('')}</ul></section>` : ''}
        ${l.intro ? `<div class="lede">${ctx.texte(l.intro)}</div>` : ''}
        ${l.blocs.map((b, i) => bloc(ctx, b, i)).join('')}
        ${l.pointsCles?.length ? `<section class="key-points" aria-labelledby="pc"><h2 id="pc">Ce qu'il faut retenir</h2><ul>${l.pointsCles.map(p => `<li>${ctx.texte(p).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ul></section>` : ''}
        ${termes.length ? `<section class="terms" aria-labelledby="tm"><h2 id="tm">Mots vus dans cette leçon</h2><p class="cluster">${termes.map(g => `<a class="term" href="#/glossaire/${g.slug}" data-terme="${g.slug}">${esc(g.terme)}</a>`).join(' ')}</p></section>` : ''}
        ${ctx.sources(l.sources, { titre: 'Sources de cette leçon' })}
      </div>
      <footer class="lesson__end stack">
        <h2>Et maintenant ?</h2>
        ${fait?.terminee ? `<p>${icone('ok')} Leçon terminée.</p>` : '<p>Exercez-vous tout de suite : c\'est le meilleur moyen de retenir.</p>'}
        <div class="cluster">
          ${bouton(nbQ ? `Je m'exerce (${Math.min(nbQ, 8)} questions)` : `Je m'exerce sur le module`, 'exercer', { style: 'primary', icon: 'fleche' })}
          ${fait?.terminee ? bouton('Marquer comme non lue', 'non-lue', { style: 'quiet' }) : bouton('Marquer comme lue', 'lue', { style: 'secondary', icon: 'ok' })}
        </div>
        <nav class="lesson__nav cluster" aria-label="Leçons voisines">
          ${precedente ? `<a class="link-arrow link-arrow--back" href="#/lecon/${precedente.id}">${icone('retour')}Leçon précédente : ${esc(precedente.titre)}</a>` : ''}
          ${suivante ? `<a class="link-arrow" href="#/lecon/${suivante.id}">Leçon suivante : ${esc(suivante.titre)}${icone('fleche')}</a>` : ''}
        </nav>
      </footer>
    </article>`;
  return {
    titre: l.titre, nav: 'cours', html, reprise: true,
    apres(page) {
      const nettoyages = [];
      for (const zone of page.querySelectorAll('[data-interactif]')) {
        const it = ctx.interactifs[zone.dataset.interactif];
        try {
          const n = it?.monter(zone, { niveau: etat.profil.niveau, rendreVisuel: ctx.rendreVisuel });
          if (typeof n === 'function') nettoyages.push(n);
        } catch (err) { console.error(err); zone.innerHTML = `<p class="notice notice--error">${icone('alerte')}<span>Cette activité n'a pas pu s'afficher.</span></p>`; }
      }
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'lue' || a === 'exercer') { etat.lecons[l.id] = { terminee: true, date: Date.now() }; ctx.sauver(); }
        if (a === 'lue') { ctx.annoncer('Leçon marquée comme lue.'); ctx.rendre(); }
        if (a === 'non-lue') { delete etat.lecons[l.id]; ctx.sauver(); ctx.rendre(); }
        if (a === 'exercer') ctx.demarrer({ mode: 'entrainement', lecon: l.id, taille: Math.min(nbQ || 8, 8) });
      });
      return () => nettoyages.forEach(f => f());
    }
  };
}

function slugTerme(t) {
  return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
