import { esc, icone, dateCourte, duree, pluriel, lienBouton } from '../dom.js';
import { maitriseParModule, maitriseParTheme, questionsAReviser, prochaineEtape, LIBELLES_STATUT, MODES } from '../../core/engine.js';
import { boutonEtape, gererEtape } from './accueil.js';
import { barresMaitrise, courbeExamens } from '../graphiques.js';

export function tableau(ctx) {
  const { etat, donnees } = ctx;
  const parModule = maitriseParModule(etat, donnees.modules, donnees.questions);
  const parTheme = maitriseParTheme(etat, donnees.programme, donnees.questions);
  const revision = questionsAReviser(etat, donnees.questions);
  const examens = etat.historique.filter(h => h.mode === 'examen' || h.mode === 'final');
  const lues = ctx.ordreLecons.filter(l => etat.lecons[l.id]?.terminee).length;
  const repondues = Object.keys(etat.reponses).length;
  const etape = prochaineEtape(etat, donnees.modules, donnees.questions);
  const vierge = !repondues && !lues;
  const reussis = examens.filter(h => h.reussi).length;

  const html = `
    <header class="page-head">
      <h1>Vos progrès</h1>
      <p class="lede">Tout ce qui est affiché ici vient de vos propres réponses, enregistrées sur cet appareil.</p>
    </header>
    <div class="dashboard">
      <aside class="stack side dashboard__side">
        <section class="next-step">
          <h2>Votre prochaine étape</h2>
          <p>${esc(etape.raison)}</p>
          ${boutonEtape(ctx, etape)}
        </section>
        <section>
          <h2>En chiffres</h2>
          <dl class="figures">
            <div><dt>Leçons lues</dt><dd>${lues} <span class="muted">sur ${ctx.ordreLecons.length}</span></dd></div>
            <div><dt>Questions travaillées</dt><dd>${repondues} <span class="muted">sur ${donnees.questions.length}</span></dd></div>
            <div><dt>À réviser</dt><dd>${revision.toutes.length}</dd></div>
            <div><dt>Examens réussis</dt><dd>${reussis} <span class="muted">sur ${examens.length}</span></dd></div>
          </dl>
        </section>
      </aside>
      <div class="stack dashboard__main">
        ${vierge ? `<div class="empty-state stack"><p>Vos progrès s'afficheront ici dès vos premières leçons et réponses : maîtrise de chaque thème, résultats d'examens, questions à revoir.</p>${lienBouton('Commencer le cours', '#/cours', { style: 'primary' })}</div>` : ''}
        <section aria-labelledby="mm">
          <h2 id="mm">Maîtrise par module</h2>
          <p class="hint">La maîtrise tient compte de vos dernières réponses et du nombre de questions travaillées : il faut en avoir réussi plusieurs, à plusieurs jours d'écart, pour atteindre 100 %.</p>
          ${barresMaitrise(parModule.map(x => ({ libelle: `${x.module.numero}. ${x.module.titre}`, valeur: x.pourcent, detail: x.repondues ? `${x.pourcent} % · ${LIBELLES_STATUT[x.statut]}` : LIBELLES_STATUT.nouveau, href: `#/cours/${x.module.id}` })), { titre: 'Votre maîtrise par module, en pourcentage' })}
        </section>
        <section aria-labelledby="ex">
          <h2 id="ex">Examens blancs</h2>
          ${examens.length ? courbeExamens(examens.map(h => ({ n: h.n, date: h.date, juste: h.juste, total: h.total, final: h.mode === 'final' })), { seuil: donnees.examen.seuil, total: donnees.examen.nbQuestions })
            : '<p class="empty-state">Aucun examen passé. Votre courbe de résultats apparaîtra ici, avec le seuil de réussite.</p>'}
        </section>
        <section aria-labelledby="pg">
          <h2 id="pg">Couverture du programme officiel</h2>
          <p class="hint">Chaque ligne est un thème du programme de l'épreuve. « Pas encore travaillé » signifie qu'aucune question de ce thème n'a été posée.</p>
          <ul class="mastery-list">${parTheme.map(t => `<li>
            <span class="mastery-list__label">${esc(t.theme.intitule || t.theme.id)}</span>
            <span class="mastery-list__value">${t.repondues ? `${t.pourcent} % · ` : ''}${esc(LIBELLES_STATUT[t.statut])}</span>
            ${t.statut !== 'acquis' ? `<button type="button" class="btn btn--quiet btn--small" data-action="theme" data-theme="${esc(t.theme.id)}" aria-label="S'entraîner : ${esc(t.theme.intitule || t.theme.id)}">S'entraîner</button>` : ''}
          </li>`).join('')}</ul>
        </section>
        <section aria-labelledby="hi">
          <h2 id="hi">Historique</h2>
          ${etat.historique.length ? `<div class="table-wrap"><table class="history-table">
            <caption class="visually-hidden">Vos ${Math.min(15, etat.historique.length)} dernières séries</caption>
            <thead><tr><th scope="col">Date</th><th scope="col">Activité</th><th scope="col">Score</th><th scope="col">Durée</th></tr></thead>
            <tbody>${etat.historique.slice(-15).reverse().map(h => `<tr>
              <td>${esc(dateCourte(h.date))}</td>
              <td><a href="#/resultat/${h.n}">${esc(MODES[h.mode]?.nom || h.mode)}${h.module ? ` · ${esc(ctx.index.modules.get(h.module)?.titre || '')}` : ''}</a></td>
              <td>${h.juste} / ${h.total}${h.reussi === true ? ` ${icone('ok', { label: 'réussi', classe: 'icon--ok' })}` : h.reussi === false ? ` ${icone('ko', { label: 'non réussi', classe: 'icon--ko' })}` : ''}</td>
              <td>${esc(duree(h.duree))}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Aucune série terminée.</p>'}
          <p><a href="#/profil">Sauvegarder ma progression dans un fichier</a></p>
        </section>
      </div>
    </div>`;

  return {
    titre: 'Vos progrès', nav: 'tableau', html,
    apres(page) {
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (gererEtape(ctx, b)) return;
        if (b.dataset.action === 'theme') ctx.demarrer({ mode: 'entrainement', theme: b.dataset.theme });
      });
    }
  };
}
