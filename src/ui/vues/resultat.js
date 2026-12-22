import { esc, icone, bouton, lienBouton, dateHeure, duree, pluriel } from '../dom.js';
import { estJuste, MODES, NIVEAUX, prochaineEtape } from '../../core/engine.js';
import { boutonEtape, gererEtape } from './accueil.js';

function texteReponse(q, rep) {
  if (!rep || !rep.length) return 'Aucune réponse';
  if (q.type === 'association') return rep.map((j, i) => `${q.paires[i][0]} → ${j >= 0 ? q.paires[j][1] : '?'}`).join(' ; ');
  if (q.type === 'scenario') return rep.map((r, k) => `Étape ${k + 1} : ${(r || []).map(i => q.etapes[k].options[i]).join(', ') || '—'}`).join(' ; ');
  return rep.map(i => q.options[i]).join(' ; ');
}
function texteBonne(q) {
  if (q.type === 'association') return q.paires.map(p => `${p[0]} → ${p[1]}`).join(' ; ');
  if (q.type === 'scenario') return q.etapes.map((e, k) => `Étape ${k + 1} : ${e.correct.map(i => e.options[i]).join(', ')}`).join(' ; ');
  return q.correct.map(i => q.options[i]).join(' ; ');
}

export function resultat(ctx, [num]) {
  const { etat, donnees, index } = ctx;
  const h = etat.historique.find(x => String(x.n) === String(num));
  if (!h) {
    return { titre: 'Résultat introuvable', html: `<div class="empty-state stack measure"><h1>Résultat introuvable</h1><p>Ce bilan n'existe plus (l'historique garde les 60 dernières séries).</p>${lienBouton('Voir mes progrès', '#/tableau', { style: 'primary' })}</div>` };
  }
  const estExamen = h.mode === 'examen' || h.mode === 'final';
  const questions = h.ids.map(id => index.questions.get(id)).filter(Boolean);
  const erreurs = questions.filter(q => !estJuste(q, h.reponses[q.id]));
  const nomMode = MODES[h.mode]?.nom || 'Série';
  const seuil = donnees.examen.seuil;
  const pourcent = h.total ? Math.round((h.juste / h.total) * 100) : 0;
  const themes = (h.aRevoir || []).slice(0, 6);
  const etape = prochaineEtape(etat, donnees.modules, donnees.questions);
  const sugg = etat.suggestionNiveau;

  let verdict;
  if (estExamen) {
    verdict = h.reussi
      ? `<h1>${icone('ok', { classe: 'icon--ok' })} Réussi</h1><p class="lede">${h.juste} bonnes réponses sur ${h.total}. Il en fallait ${seuil} ; ${h.total - h.juste === 0 ? 'vous n’avez fait aucune erreur' : `vous avez fait ${pluriel(h.total - h.juste, 'erreur')}`}.</p>`
      : `<h1>${icone('ko', { classe: 'icon--ko' })} Pas encore réussi</h1><p class="lede">${h.juste} bonnes réponses sur ${h.total}. Il en faut ${seuil} (${donnees.examen.erreursMax} erreurs au plus) : ${seuil - h.juste > 0 ? `il en manque ${seuil - h.juste}` : ''}.</p>`;
  } else if (h.mode === 'diagnostic') {
    verdict = `<h1>Votre diagnostic</h1><p class="lede">${h.juste} bonnes réponses sur ${h.total}. Niveau conseillé : <strong>${esc(NIVEAUX[h.niveauConseille || etat.profil.niveau].nom.toLowerCase())}</strong>. Il règle la difficulté des exercices et l'ordre du parcours ; vous pouvez le changer dans <a href="#/profil">Mon profil</a>.</p>`;
  } else {
    verdict = `<h1>Série terminée : ${h.juste} sur ${h.total}</h1><p class="lede">${pourcent >= 80 ? 'Très bon résultat. Les questions réussies reviendront dans quelques jours pour ancrer la mémoire.' : pourcent >= 50 ? 'Une bonne base. Relisez les explications de vos erreurs : elles reviendront dans vos révisions.' : 'Ce thème demande encore du travail : relire la leçon avant la prochaine série vous aidera beaucoup.'}</p>`;
  }

  const jauge = estExamen ? `<div class="meter meter--exam" role="meter" aria-label="Score de l'examen" aria-valuemin="0" aria-valuemax="${h.total}" aria-valuenow="${h.juste}" aria-valuetext="${h.juste} sur ${h.total}, seuil ${seuil}">
      <span style="width:${pourcent}%"></span><i class="meter__threshold" style="left:${(seuil / h.total) * 100}%"><b>Seuil ${seuil}</b></i></div>`
    : `<div class="meter" role="meter" aria-label="Score de la série" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pourcent}" aria-valuetext="${h.juste} sur ${h.total}"><span style="width:${pourcent}%"></span></div>`;

  let bilanDiag = '';
  if (h.mode === 'diagnostic') {
    const parModule = donnees.modules.map(m => {
      const qs = questions.filter(q => q.module === m.id);
      if (!qs.length) return '';
      const ok = qs.filter(q => estJuste(q, h.reponses[q.id])).length;
      return `<li><span class="mastery-list__label">${esc(m.titre)}</span><span class="mastery-list__value">${ok === qs.length ? `${icone('ok')}Déjà des bases` : `${icone('livre')}À apprendre`}</span></li>`;
    }).join('');
    bilanDiag = `<section><h2>Par module</h2><ul class="mastery-list">${parModule}</ul></section>`;
  }

  const liste = (qs, ouvert = false) => qs.map(q => {
    const juste = estJuste(q, h.reponses[q.id]);
    return `<details class="review-item ${juste ? 'is-ok' : 'is-ko'}" ${ouvert ? 'open' : ''}>
      <summary>${icone(juste ? 'ok' : 'ko')}<span class="visually-hidden">${juste ? 'Juste' : 'Faux'} : </span>${esc(q.type === 'scenario' ? q.contexte.slice(0, 120) + '…' : q.enonce)}</summary>
      <div class="stack">
        ${q.visuel ? ctx.visuel(q.visuel, { masque: false }) : ''}
        <p><strong>Votre réponse :</strong> ${esc(texteReponse(q, h.reponses[q.id]))}</p>
        <p><strong>Bonne réponse :</strong> ${esc(texteBonne(q))}</p>
        ${q.type === 'scenario' ? q.etapes.map(e => ctx.texte(e.explication)).join('') : ctx.texte(q.explication)}
        ${q.lecon && index.lecons.get(q.lecon) ? `<p><a class="link-arrow" href="#/lecon/${q.lecon}">Revoir la leçon : ${esc(index.lecons.get(q.lecon).lecon.titre)}</a></p>` : ''}
        ${ctx.sources(q.sources)}
      </div></details>`;
  }).join('');

  const html = `
    <header class="page-head result-head ${estExamen ? (h.reussi ? 'is-pass' : 'is-fail') : ''}">
      <p class="eyebrow">${esc(nomMode)}${estExamen ? ' · entraînement' : ''} · ${esc(dateHeure(h.date))} · durée ${esc(duree(h.duree))}</p>
      ${verdict}
      ${jauge}
    </header>
    ${sugg && h.mode === 'entrainement' ? `<div class="notice" role="status">${icone('info')}<div class="stack"><p><strong>${esc(sugg.raison)}</strong> Passer au niveau ${esc(NIVEAUX[sugg.vers].nom.toLowerCase())} ?</p>
      <div class="cluster">${bouton(`Oui, niveau ${NIVEAUX[sugg.vers].nom.toLowerCase()}`, 'niveau-oui', { style: 'secondary' })}${bouton('Non, garder mon niveau', 'niveau-non', { style: 'quiet' })}</div></div></div>` : ''}
    <div class="cluster result-actions">
      ${h.mode === 'diagnostic' ? boutonEtape(ctx, etape) : erreurs.length ? bouton(`Revoir mes ${pluriel(erreurs.length, 'erreur')}`, 'revoir', { style: 'primary', icon: 'reprendre' }) : boutonEtape(ctx, etape)}
      ${estExamen ? lienBouton('Retour aux examens', '#/examens', { style: 'quiet' }) : lienBouton('Nouvelle série', '#/exercices', { style: 'quiet' })}
    </div>
    ${bilanDiag}
    ${themes.length && h.mode !== 'diagnostic' ? `<section aria-labelledby="th"><h2 id="th">Thèmes à retravailler</h2><ul class="mastery-list">${themes.map(t => {
        const th = index.themes.get(t.theme);
        return `<li><span class="mastery-list__label">${esc(th?.intitule || t.theme)}</span><span class="mastery-list__value">${pluriel(t.total - t.juste, 'erreur')} sur ${t.total}</span>${bouton('S\'entraîner', 'theme', { style: 'quiet', attrs: `data-theme="${esc(t.theme)}" aria-label="S'entraîner : ${esc(th?.intitule || t.theme)}"` })}</li>`;
      }).join('')}</ul></section>` : ''}
    ${erreurs.length ? `<section aria-labelledby="err"><h2 id="err">Vos erreurs expliquées</h2>${liste(erreurs, !estExamen && erreurs.length <= 3)}</section>` : ''}
    <section aria-labelledby="tout"><details><summary><h2 id="tout" class="inline-h">Toutes les questions (${questions.length})</h2></summary>${liste(questions)}</details></section>`;

  return {
    titre: estExamen ? `Résultat : ${h.juste} sur ${h.total}` : 'Bilan de la série', nav: estExamen ? 'examens' : 'exercices', html,
    apres(page) {
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (gererEtape(ctx, b)) return;
        const a = b.dataset.action;
        if (a === 'revoir') {
          ctx.demarrerSerie({ mode: 'revision', serie: erreurs.filter(q => q).slice(0, 40) });
        }
        if (a === 'theme') ctx.demarrer({ mode: 'entrainement', theme: b.dataset.theme });
        if (a === 'niveau-oui' && etat.suggestionNiveau) { etat.profil.niveau = etat.suggestionNiveau.vers; etat.suggestionNiveau = null; ctx.sauver(); ctx.rendre(); }
        if (a === 'niveau-non') { etat.suggestionNiveau = null; ctx.sauver(); ctx.rendre(); }
      });
    }
  };
}
