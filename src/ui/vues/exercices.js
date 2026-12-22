import { esc, icone, bouton, pluriel, dateCourte, lienBouton } from '../dom.js';
import { questionsAReviser, maitriseParTheme, NIVEAUX, LIBELLES_STATUT, composerSerie } from '../../core/engine.js';

const FORMATS = {
  tous: { libelle: 'Tous les formats', filtre: () => true },
  examen: { libelle: 'Format de l\'examen (choix simples et multiples)', filtre: q => ['choix', 'multi', 'visuel'].includes(q.type) },
  visuel: { libelle: 'Questions illustrées (balises, feux, situations)', filtre: q => q.type === 'visuel' || Boolean(q.visuel) },
  association: { libelle: 'Associations', filtre: q => q.type === 'association' },
  scenario: { libelle: 'Mises en situation', filtre: q => q.type === 'scenario' }
};

export function exercices(ctx) {
  const { etat, donnees } = ctx;
  const revision = questionsAReviser(etat, donnees.questions);
  const niveau = NIVEAUX[etat.profil.niveau];
  const faibles = maitriseParTheme(etat, donnees.programme, donnees.questions).filter(t => t.statut === 'fragile' || t.statut === 'en-cours').sort((a, b) => a.pourcent - b.pourcent).slice(0, 5);
  const series = etat.historique.filter(h => h.mode === 'entrainement' || h.mode === 'revision').slice(-5).reverse();

  const html = `
    <header class="page-head">
      <h1>S'entraîner</h1>
      <p class="lede">Des séries de 10 questions corrigées une à une. Vos erreurs reviennent ensuite, jusqu’à ce que vous les maîtrisiez.</p>
    </header>
    ${etat.session ? `<p class="notice">${icone('reprendre')}<span>Une série est en cours. <a href="#/session">La reprendre</a>. Attention : commencer une nouvelle série la remplacera.</span></p>` : ''}
    <div class="grid-2 grid-2--wide-left">
      <div class="stack">
        <section class="stack" aria-labelledby="rev">
          <h2 id="rev">Mes erreurs à revoir</h2>
          ${revision.toutes.length
            ? `<p>${pluriel(revision.erreurs.length, 'question manquée', 'questions manquées')}${revision.echues.length ? ` et ${pluriel(revision.echues.length, 'question', 'questions')} à réviser aujourd'hui` : ''}. Chaque bonne réponse espace un peu plus la prochaine révision.</p>
               ${bouton('Réviser mes erreurs', 'revision', { style: 'primary', icon: 'reprendre' })}`
            : '<p class="empty-state">Aucune erreur à revoir pour l\'instant. Les questions manquées apparaîtront ici.</p>'}
        </section>
        <section aria-labelledby="perso">
          <h2 id="perso">Composer une série</h2>
          <form id="serie" class="stack form" novalidate>
            <div class="field">
              <label for="module">Module</label>
              <select id="module" name="module">
                <option value="">Tous les modules</option>
                ${donnees.modules.map(m => `<option value="${m.id}">${m.numero}. ${esc(m.titre)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label for="difficulte">Difficulté</label>
              <select id="difficulte" name="difficulte" aria-describedby="diff-aide">
                <option value="">Selon mon niveau (${esc(niveau.nom.toLowerCase())})</option>
                <option value="1">Facile</option>
                <option value="2">Intermédiaire</option>
                <option value="3">Difficile</option>
              </select>
              <p class="hint" id="diff-aide">« Selon mon niveau » mélange les difficultés et donne la priorité aux questions jamais vues et à vos erreurs.</p>
            </div>
            <div class="field">
              <label for="format">Format</label>
              <select id="format" name="format">${Object.entries(FORMATS).map(([k, f]) => `<option value="${k}">${esc(f.libelle)}</option>`).join('')}</select>
            </div>
            <p class="field-error" id="serie-erreur" hidden>Aucune question ne correspond à ce choix. Choisissez un autre module, une autre difficulté ou un autre format.</p>
            <div><button type="submit" class="btn btn--primary">${icone('fleche')}<span>Commencer</span></button></div>
          </form>
        </section>
      </div>
      <aside class="stack side">
        <section>
          <h2>Vos thèmes à consolider</h2>
          ${faibles.length ? `<ul class="mastery-list">${faibles.map(t => `<li>
              <span class="mastery-list__label">${esc(t.theme.intitule || t.theme.id)}</span>
              <span class="mastery-list__value">${t.pourcent} % · ${esc(LIBELLES_STATUT[t.statut])}</span>
              ${bouton('S\'entraîner', 'theme', { style: 'quiet', attrs: `data-theme="${esc(t.theme.id)}" aria-label="S'entraîner : ${esc(t.theme.intitule || t.theme.id)}"` })}</li>`).join('')}</ul>`
            : '<p class="muted">Ils apparaîtront après vos premières séries.</p>'}
        </section>
        <section>
          <h2>Dernières séries</h2>
          ${series.length ? `<ul class="history">${series.map(h => `<li><a href="#/resultat/${h.n}">${esc(dateCourte(h.date))} · ${h.juste} sur ${h.total}</a></li>`).join('')}</ul>` : '<p class="muted">Pas encore de série terminée.</p>'}
        </section>
      </aside>
    </div>`;

  return {
    titre: 'S\'entraîner', nav: 'exercices', html,
    apres(page) {
      const form = page.querySelector('#serie');
      form.addEventListener('submit', e => {
        e.preventDefault();
        const module = form.module.value || null;
        const difficulte = Number(form.difficulte.value) || null;
        const format = FORMATS[form.format.value] || FORMATS.tous;
        const pool = donnees.questions.filter(format.filtre);
        const serie = composerSerie({ questions: pool, etat, mode: 'entrainement', module, difficulte });
        if (!serie.length) { const p = page.querySelector('#serie-erreur'); p.hidden = false; ctx.annoncer(p.textContent); return; }
        // On réutilise le démarrage commun en passant la série composée.
        ctx.demarrerSerie({ mode: 'entrainement', module, difficulte, serie });
      });
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (b.dataset.action === 'revision') ctx.demarrer({ mode: 'revision' });
        if (b.dataset.action === 'theme') ctx.demarrer({ mode: 'entrainement', theme: b.dataset.theme });
      });
    }
  };
}

export function examens(ctx) {
  const { etat, donnees } = ctx;
  const cfg = donnees.examen;
  const passes = etat.historique.filter(h => h.mode === 'examen' || h.mode === 'final').slice().reverse();
  const blancsReussis = passes.filter(h => h.mode === 'examen' && h.reussi).length;
  const chronoDefaut = etat.profil.chronoExamen in cfg.chronos ? etat.profil.chronoExamen : 'aucun';
  const choixChrono = (nom, defaut) => Object.entries(cfg.chronos).map(([k, c]) => `
    <label class="choice choice--rich"><input type="radio" name="${nom}" value="${k}" ${k === defaut ? 'checked' : ''}>
      <span class="choice__text"><strong>${esc(c.libelle)}</strong><span class="muted">${esc(c.description)}</span></span></label>`).join('');

  const html = `
    <header class="page-head">
      <h1>Examens</h1>
      <p class="lede">Mettez-vous dans les conditions de l'épreuve : ${cfg.nbQuestions} questions, réussite à ${cfg.seuil} bonnes réponses, soit ${cfg.erreursMax} erreurs au plus.</p>
    </header>
    <p class="notice">${icone('info')}<span>Ces examens sont des <strong>outils d'entraînement</strong> conçus pour ce site. Les questions sont originales et n'ont aucune valeur officielle. <a href="#/examen-officiel">Comment se déroule le vrai examen</a></span></p>
    ${etat.session && (etat.session.mode === 'examen' || etat.session.mode === 'final') ? `<p class="notice notice--warning">${icone('reprendre')}<span>Un examen est en cours. <a href="#/session">Le reprendre</a></span></p>` : ''}
    <div class="grid-2">
      <section class="stack exam-option" aria-labelledby="blanc">
        <h2 id="blanc">Examen blanc</h2>
        <p>${cfg.nbQuestions} questions tirées dans tous les thèmes du programme, sans correction avant la fin. Vous pouvez revenir sur vos réponses avant de remettre la copie. Chaque nouvel examen privilégie des questions que vous n'avez pas vues récemment.</p>
        <form id="form-blanc" class="stack" novalidate>
          <fieldset class="field"><legend>Chronomètre</legend><div class="choices">${choixChrono('chrono-blanc', chronoDefaut)}</div></fieldset>
          <div><button class="btn btn--primary" type="submit">${icone('fleche')}<span>Commencer un examen blanc</span></button></div>
        </form>
      </section>
      <section class="stack exam-option" aria-labelledby="final">
        <h2 id="final">Examen final d'entraînement</h2>
        <p>Le bilan cumulatif du parcours : ${cfg.nbQuestions} questions plus exigeantes, un peu plus nombreuses sur vos thèmes fragiles, <strong>une question à la fois sans retour en arrière</strong>, comme sur la tablette d'examen.</p>
        <p class="muted">${blancsReussis >= 3 ? `${icone('ok')} Vous avez réussi ${blancsReussis} examens blancs : vous êtes prêt.` : `Conseillé après trois examens blancs réussis (vous en avez réussi ${blancsReussis}).`}</p>
        <form id="form-final" class="stack" novalidate>
          <fieldset class="field"><legend>Chronomètre</legend><div class="choices">${choixChrono('chrono-final', 'question')}</div></fieldset>
          <div><button class="btn btn--secondary" type="submit">${icone('drapeau')}<span>Commencer l'examen final</span></button></div>
        </form>
      </section>
    </div>
    <section aria-labelledby="histo">
      <h2 id="histo">Vos examens</h2>
      ${passes.length ? `<ol class="history" reversed>${passes.map(h => `<li>
          <a href="#/resultat/${h.n}">${h.mode === 'final' ? 'Examen final' : 'Examen blanc'} du ${esc(dateCourte(h.date))}</a>
          <span>${h.juste} sur ${h.total} · ${h.reussi ? `${icone('ok', { classe: 'icon--ok' })}Réussi` : `${icone('ko', { classe: 'icon--ko' })}Seuil non atteint`}</span></li>`).join('')}</ol>`
        : '<p class="empty-state">Aucun examen passé pour le moment. Le premier vous donnera une photographie de vos points forts et faibles.</p>'}
    </section>`;

  return {
    titre: 'Examens', nav: 'examens', html,
    apres(page) {
      const lancer = (mode, nom) => {
        const choix = page.querySelector(`input[name="${nom}"]:checked`)?.value || 'aucun';
        const c = cfg.chronos[choix];
        if (mode === 'examen') { etat.profil.chronoExamen = choix; ctx.sauver(); }
        ctx.demarrer({ mode, chrono: c.secondes ? { type: choix, secondes: c.secondes } : null });
      };
      page.querySelector('#form-blanc').addEventListener('submit', e => { e.preventDefault(); lancer('examen', 'chrono-blanc'); });
      page.querySelector('#form-final').addEventListener('submit', e => { e.preventDefault(); lancer('final', 'chrono-final'); });
    }
  };
}
