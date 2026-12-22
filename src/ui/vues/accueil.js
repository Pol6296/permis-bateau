import { esc, icone, bouton, lienBouton, pluriel, dateCourte } from '../dom.js';
import { prochaineEtape, questionsAReviser, maitrise, NIVEAUX, MODES, TAILLE_REVISION } from '../../core/engine.js';

/** Description lisible de la session en cours. */
export function decrireSession(ctx) {
  const s = ctx.etat.session;
  if (!s) return null;
  const n = s.ids.length;
  const repondues = Object.keys(s.reponses).length;
  let quoi = MODES[s.mode]?.nom || 'Série';
  if (s.module) quoi += ` · ${ctx.index.modules.get(s.module)?.titre || ''}`;
  if (s.lecon) quoi = `Exercice de la leçon « ${ctx.index.lecons.get(s.lecon)?.lecon.titre || ''} »`;
  return { titre: quoi, detail: `Question ${Math.min(s.position + 1, n)} sur ${n} · ${pluriel(repondues, 'réponse donnée', 'réponses données')}` };
}

/** Lien et libellé pour une étape du parcours. */
export function actionEtape(ctx, etape) {
  switch (etape.type) {
    case 'lecon': return { libelle: `Lire : ${etape.lecon.titre}`, href: `#/lecon/${etape.lecon.id}` };
    case 'exercice': return { libelle: `S'entraîner : ${etape.module.titre}`, action: 'exercice-module', module: etape.module.id };
    // Une révision reprend au plus TAILLE_REVISION questions : le bouton annonce ce qu'il lance vraiment.
    case 'revision': return { libelle: `Réviser ${pluriel(Math.min(etape.nb, TAILLE_REVISION), 'question')}`, action: 'revision' };
    case 'final': return { libelle: 'Passer l\'examen final d\'entraînement', href: '#/examens' };
    default: return { libelle: 'Passer un examen blanc', href: '#/examens' };
  }
}

export function boutonEtape(ctx, etape, style = 'primary') {
  const a = actionEtape(ctx, etape);
  return a.href ? lienBouton(a.libelle, a.href, { style, icon: 'fleche' })
    : bouton(a.libelle, a.action, { style, icon: 'fleche', attrs: a.module ? `data-module="${esc(a.module)}"` : '' });
}

export function gererEtape(ctx, cible) {
  const action = cible.dataset.action;
  if (action === 'exercice-module') ctx.demarrer({ mode: 'entrainement', module: cible.dataset.module });
  else if (action === 'revision') { if (!ctx.demarrer({ mode: 'revision' })) ctx.aller('/exercices'); }
  else return false;
  return true;
}

/** La « route » des modules : le trait de parcours. */
export function routeModules(ctx, { compact = false } = {}) {
  const { etat, donnees } = ctx;
  const items = donnees.modules.map(m => {
    const lues = m.lecons.filter(l => etat.lecons[l.id]?.terminee).length;
    const mq = maitrise(etat, donnees.questions.filter(q => q.module === m.id), 12);
    const fini = lues === m.lecons.length && mq.pourcent >= 70;
    const commence = lues > 0 || mq.repondues > 0;
    const etatTexte = fini ? 'Terminé' : commence ? `En cours · ${lues} leçon${lues > 1 ? 's' : ''} sur ${m.lecons.length}` : 'À découvrir';
    const statut = fini ? 'done' : commence ? 'current' : 'todo';
    return `<li class="route__step route__step--${statut}">
      <span class="route__marker" aria-hidden="true"></span>
      <div class="route__body">
        <a class="route__title" href="#/cours/${m.id}"><span class="route__num">${m.numero}.</span> ${esc(m.titre)}</a>
        <p class="route__status">${esc(etatTexte)}${mq.repondues ? ` · maîtrise ${mq.pourcent} %` : ''}</p>
        ${compact ? '' : `<p class="route__summary">${esc(m.resume || '')}</p>`}
      </div></li>`;
  }).join('');
  return `<ol class="route" aria-label="Les modules du cours, dans l'ordre conseillé">${items}</ol>`;
}

export function accueil(ctx) {
  const { etat } = ctx;
  if (!etat.profil.accueilVu) return premiereVisite(ctx);

  const prenom = etat.profil.prenom;
  const niveau = NIVEAUX[etat.profil.niveau];
  const session = decrireSession(ctx);
  const derniere = etat.derniere && !session ? etat.derniere : null;
  const etape = prochaineEtape(etat, ctx.donnees.modules, ctx.donnees.questions);
  const revision = questionsAReviser(etat, ctx.donnees.questions);
  const examens = etat.historique.filter(h => h.mode === 'examen' || h.mode === 'final');
  const dernierExamen = examens.at(-1);
  const sugg = etat.suggestionNiveau;
  const lues = ctx.ordreLecons.filter(l => etat.lecons[l.id]?.terminee).length;

  let reprise = '';
  if (session) {
    reprise = `<section class="resume" aria-labelledby="reprise-titre">
      <h2 id="reprise-titre" class="resume__label">${icone('reprendre')} Reprendre là où vous en étiez</h2>
      <p class="resume__title">${esc(session.titre)}</p>
      <p class="resume__meta">${esc(session.detail)}</p>
      ${lienBouton('Reprendre ma série', '#/session', { style: 'primary', icon: 'fleche' })}
    </section>`;
  } else if (derniere) {
    reprise = `<section class="resume" aria-labelledby="reprise-titre">
      <h2 id="reprise-titre" class="resume__label">${icone('reprendre')} Votre dernière lecture</h2>
      <p class="resume__title">${esc(derniere.titre)}</p>
      <p class="resume__meta">Consultée le ${esc(dateCourte(derniere.date))}</p>
      ${lienBouton('Reprendre la lecture', '#' + derniere.route, { style: 'secondary', icon: 'fleche' })}
    </section>`;
  }

  const html = `
    <header class="page-head">
      <h1>${prenom ? `Bonjour ${esc(prenom)}.` : 'Bonjour.'}</h1>
      <p class="lede">Niveau : ${esc(niveau.nom.toLowerCase())} · ${lues} leçon${lues > 1 ? 's' : ''} lue${lues > 1 ? 's' : ''} sur ${ctx.ordreLecons.length} · <a href="#/profil">changer de niveau</a></p>
    </header>
    ${sugg ? `<div class="notice" role="status">${icone('info')}<div class="stack">
        <p><strong>${esc(sugg.raison)}</strong> Voulez-vous passer au niveau ${esc(NIVEAUX[sugg.vers].nom.toLowerCase())} ?</p>
        <div class="cluster">${bouton(`Passer au niveau ${NIVEAUX[sugg.vers].nom.toLowerCase()}`, 'niveau-accepter', { style: 'secondary' })}${bouton('Garder mon niveau', 'niveau-refuser', { style: 'quiet' })}</div>
      </div></div>` : ''}
    <div class="home-grid">
      <div class="stack">
        ${reprise}
        <section class="next-step" aria-labelledby="etape-titre">
          <h2 id="etape-titre">${session ? 'Ensuite' : 'Votre prochaine étape'}</h2>
          <p>${esc(etape.raison)}</p>
          ${boutonEtape(ctx, etape, session ? 'secondary' : 'primary')}
          <p class="muted">${esc(niveau.conseil)}</p>
        </section>
        <section aria-labelledby="route-titre">
          <h2 id="route-titre">Votre route</h2>
          ${routeModules(ctx, { compact: true })}
        </section>
      </div>
      <aside class="stack side" aria-label="À revoir">
        <section>
          <h2>À revoir</h2>
          ${revision.toutes.length
            ? `<p>${pluriel(revision.erreurs.length, 'erreur')} et ${pluriel(revision.echues.length, 'question')} à réviser aujourd'hui.</p>${bouton('Réviser maintenant', 'revision', { style: 'secondary' })}`
            : '<p class="muted">Aucune erreur à revoir pour l\'instant. Les questions manquées apparaîtront ici.</p>'}
        </section>
        <section>
          <h2>Examens blancs</h2>
          ${dernierExamen
            ? `<p>Dernier résultat : <strong>${dernierExamen.juste} sur ${dernierExamen.total}</strong> (${dernierExamen.reussi ? 'réussi' : 'seuil de 35 non atteint'}), le ${esc(dateCourte(dernierExamen.date))}.</p><a class="link-arrow" href="#/resultat/${dernierExamen.n}">Voir le bilan</a>`
            : '<p class="muted">Pas encore d\'examen blanc. Il sera utile une fois les premiers modules travaillés.</p>'}
          <p><a class="link-arrow" href="#/tableau">Tous mes progrès</a></p>
        </section>
      </aside>
    </div>`;

  return {
    titre: 'Accueil', nav: 'accueil', html,
    apres(page) {
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (gererEtape(ctx, b)) return;
        if (b.dataset.action === 'niveau-accepter' && etat.suggestionNiveau) {
          etat.profil.niveau = etat.suggestionNiveau.vers; etat.suggestionNiveau = null; ctx.sauver(); ctx.annoncer('Niveau modifié.'); ctx.rendre();
        }
        if (b.dataset.action === 'niveau-refuser') { etat.suggestionNiveau = null; ctx.sauver(); ctx.rendre(); }
      });
    }
  };
}

function premiereVisite(ctx) {
  const { etat } = ctx;
  const choix = [
    [1, 'Je découvre la navigation', 'Je pars de zéro. Le site m\'accompagne leçon par leçon, avec des questions simples au départ.'],
    [2, 'J\'ai déjà navigué', 'Je connais quelques bases. Les questions sont plus variées et je choisis l\'ordre des leçons.'],
    [3, 'Je révise avant l\'examen', 'Je veux surtout m\'entraîner : questions exigeantes, examens blancs chronométrés.']
  ];
  const html = `
    <header class="page-head page-head--hero">
      <p class="eyebrow">Permis plaisance · option côtière</p>
      <h1>Apprendre à naviguer, pas à pas.</h1>
      <p class="lede">Des leçons courtes, des exercices corrigés et des examens blancs pour préparer l'épreuve théorique du permis bateau côtier, à votre rythme. Votre progression reste sur cet appareil.</p>
    </header>
    <div class="grid-2">
      <form class="stack form" id="bienvenue" novalidate>
        <div class="field">
          <label for="prenom">Votre prénom <span class="muted">(facultatif)</span></label>
          <p class="hint" id="prenom-aide">Pour vous saluer à chaque visite. Il reste sur cet appareil.</p>
          <input id="prenom" name="prenom" type="text" autocomplete="given-name" maxlength="40" aria-describedby="prenom-aide" value="${esc(etat.profil.prenom)}">
        </div>
        <fieldset class="field">
          <legend>Où en êtes-vous ?</legend>
          <div class="choices">
            ${choix.map(([n, t, d]) => `<label class="choice choice--rich"><input type="radio" name="niveau" value="${n}" ${etat.profil.niveau === n ? 'checked' : ''}><span class="choice__text"><strong>${esc(t)}</strong><span class="muted">${esc(d)}</span></span></label>`).join('')}
          </div>
          <p class="hint">Vous pourrez changer de niveau à tout moment dans « Mon profil ».</p>
        </fieldset>
        <div class="stack">
          <button type="submit" class="btn btn--primary" data-suite="parcours">${icone('fleche')}<span>Commencer mon parcours</span></button>
          <button type="submit" class="btn btn--secondary" data-suite="diagnostic">${icone('cible')}<span>Faire d'abord un court diagnostic (facultatif)</span></button>
        </div>
      </form>
      <section class="stack how" aria-labelledby="comment">
        <h2 id="comment">Comment ça marche</h2>
        <ol class="steps">
          <li><strong>Lisez une leçon courte.</strong> Chaque mot technique est expliqué : touchez-le pour voir sa définition.</li>
          <li><strong>Exercez-vous aussitôt.</strong> Chaque réponse est corrigée et expliquée. Vos erreurs reviennent plus tard, jusqu’à ce que vous les maîtrisiez.</li>
          <li><strong>Mesurez-vous.</strong> Les examens blancs reprennent le format de l'épreuve : 40 questions, réussite à 35 bonnes réponses.</li>
        </ol>
        <p class="notice">${icone('info')}<span>Ce site complète la formation obligatoire dans un bateau-école agréé ; il ne la remplace pas. <a href="#/examen-officiel">Comment passer le vrai permis</a></span></p>
      </section>
    </div>`;
  return {
    titre: 'Bienvenue', nav: 'accueil', html,
    apres(page) {
      const form = page.querySelector('#bienvenue');
      form.addEventListener('submit', e => {
        e.preventDefault();
        const suite = e.submitter?.dataset.suite || 'parcours';
        etat.profil.prenom = form.prenom.value.trim().slice(0, 40);
        etat.profil.niveau = Number(form.querySelector('input[name="niveau"]:checked')?.value || 1);
        etat.profil.niveauChoisi = true;
        etat.profil.accueilVu = true;
        etat.profil.chronoExamen = etat.profil.niveau === 1 ? 'aucun' : etat.profil.niveau === 2 ? 'global' : 'question';
        ctx.sauver();
        if (suite === 'diagnostic') ctx.aller('/diagnostic');
        else {
          const etape = prochaineEtape(etat, ctx.donnees.modules, ctx.donnees.questions);
          if (etape.type === 'lecon') ctx.aller('/lecon/' + etape.lecon.id); else ctx.aller('/accueil');
        }
      });
    }
  };
}

export function diagnostic(ctx) {
  const html = `
    <header class="page-head">
      <a class="link-arrow link-arrow--back" href="#/accueil">${icone('retour')}Retour à l'accueil</a>
      <h1>Un court diagnostic, pour bien démarrer</h1>
      <p class="lede">Une quinzaine de questions couvrant tous les thèmes du programme, sans chronomètre. Ne cherchez pas à deviner : une erreur ici n’a rien de grave, elle sert à régler votre niveau. Il n'y a rien à perdre.</p>
    </header>
    <div class="stack measure">
      <p>À la fin, vous verrez un bilan par thème et le niveau conseillé (débutant, initié ou expert). Ce niveau règle la difficulté des exercices, les conseils et l'ordre du parcours. Vous pourrez le changer ensuite.</p>
      ${ctx.etat.session ? `<p class="notice notice--warning">${icone('alerte')}<span>Une série est déjà en cours. Commencer le diagnostic la remplacera.</span></p>` : ''}
      <div class="cluster">${bouton('Commencer le diagnostic', 'go', { style: 'primary', icon: 'fleche' })}${lienBouton('Passer et commencer les leçons', '#/cours', { style: 'quiet' })}</div>
    </div>`;
  return {
    titre: 'Diagnostic', nav: 'accueil', html,
    apres(page) { page.querySelector('[data-action="go"]').addEventListener('click', () => ctx.demarrer({ mode: 'diagnostic' })); }
  };
}
