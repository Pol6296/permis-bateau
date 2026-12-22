// Lecteur de questions : entraînement (correction immédiate), révision, diagnostic et examens (correction à la remise).
import { esc, icone, bouton, lienBouton, confirmer, chrono, pluriel } from '../dom.js';
import { MODES, estJuste, estRepondue, enregistrerReponse, terminerSession, melanger } from '../../core/engine.js';

const LETTRES = 'ABCDEFGH';

function ordre(s, q) {
  s.ordres ??= {};
  if (!s.ordres[q.id]) {
    const n = q.type === 'association' ? q.paires.length : (q.options?.length || 0);
    const indices = [...Array(n).keys()];
    // En examen, l'ordre des réponses est mélangé une fois et reste stable (rechargement compris).
    s.ordres[q.id] = q.type === 'association' ? melanger(indices) : (s.mode === 'diagnostic' ? indices : melanger(indices));
  }
  return s.ordres[q.id];
}

function choixHtml(ctx, q, s, { options, correct, reponse, verifiee, nom, optionsVisuels = null }) {
  const multi = correct.length > 1 || q.type === 'multi';
  const type = multi ? 'checkbox' : 'radio';
  const indices = q.type === 'scenario' ? [...options.keys()] : ordre(s, q);
  const items = indices.map((i, pos) => {
    const coche = reponse?.includes(i);
    const juste = correct.includes(i);
    let classe = '', marque = '';
    if (verifiee) {
      if (juste && coche) { classe = 'choice--correct'; marque = `${icone('ok')}<span class="choice__mark">Bonne réponse</span>`; }
      else if (juste) { classe = 'choice--missed'; marque = `${icone('manque')}<span class="choice__mark">Bonne réponse que vous n'avez pas cochée</span>`; }
      else if (coche) { classe = 'choice--wrong'; marque = `${icone('ko')}<span class="choice__mark">Votre réponse</span>`; }
    }
    const visu = optionsVisuels ? ctx.visuel(optionsVisuels[i], { masque: true, legende: ' ', classe: 'figure--option' }) : '';
    return `<label class="choice ${classe} ${visu ? 'choice--visual' : ''}">
      <input type="${type}" name="${nom}" value="${i}" ${coche ? 'checked' : ''} ${verifiee ? 'disabled' : ''}>
      <span class="choice__key" aria-hidden="true">${LETTRES[pos]}</span>
      ${visu}<span class="choice__text">${esc(options[i])}</span>${marque}
    </label>`;
  }).join('');
  return `<fieldset class="choices-group" aria-describedby="${nom}-aide">
    <legend class="visually-hidden">Réponses proposées</legend>
    <p class="hint" id="${nom}-aide">${multi ? 'Plusieurs réponses possibles : cochez toutes les bonnes réponses.' : 'Une seule réponse.'}</p>
    <div class="choices ${optionsVisuels ? 'choices--visual' : ''}">${items}</div>
    <p class="field-error" id="${nom}-erreur" hidden>Choisissez une réponse avant de valider.</p>
  </fieldset>`;
}

function associationHtml(q, s, reponse, verifiee) {
  const droite = ordre(s, q);
  return `<fieldset class="match">
    <legend class="hint">Associez chaque élément de gauche à sa signification.</legend>
    ${q.paires.map(([gauche], i) => {
      const choisi = reponse?.[i];
      const juste = verifiee && choisi === i;
      return `<div class="match__row ${verifiee ? (juste ? 'choice--correct' : 'choice--wrong') : ''}">
        <label for="m${i}" class="match__left">${esc(gauche)}</label>
        <select id="m${i}" name="m${i}" data-index="${i}" ${verifiee ? 'disabled' : ''}>
          <option value="">Choisir…</option>
          ${droite.map(j => `<option value="${j}" ${choisi === j ? 'selected' : ''}>${esc(q.paires[j][1])}</option>`).join('')}
        </select>
        ${verifiee ? (juste ? `<span class="choice__mark">${icone('ok')}Juste</span>` : `<span class="choice__mark">${icone('ko')}Réponse attendue : ${esc(q.paires[i][1])}</span>`) : ''}
      </div>`;
    }).join('')}
    <p class="field-error" id="reponse-erreur" hidden>Associez tous les éléments avant de valider.</p>
  </fieldset>`;
}

function feedbackHtml(ctx, { juste, partiel = false, bonnes, explication, sources, lecon, reference }) {
  const l = lecon ? ctx.index.lecons.get(lecon) : null;
  return `<div class="feedback ${juste ? 'feedback--ok' : 'feedback--ko'}" role="status" tabindex="-1">
    <p class="feedback__verdict">${icone(juste ? 'ok' : 'ko')}<strong>${juste ? 'Juste.' : partiel ? 'Presque : votre réponse est incomplète.' : 'Pas tout à fait.'}</strong></p>
    ${!juste && bonnes ? `<p>La bonne réponse : <strong>${esc(bonnes)}</strong>.</p>` : ''}
    ${explication ? ctx.texte(explication) : ''}
    ${reference ? `<p class="muted">Référence : ${esc(reference)}</p>` : ''}
    <div class="cluster">${l ? `<a class="link-arrow" href="#/lecon/${l.lecon.id}">Revoir la leçon : ${esc(l.lecon.titre)}</a>` : ''}</div>
    ${ctx.sources(sources)}
  </div>`;
}

function lireChoix(page, nom) {
  return [...page.querySelectorAll(`input[name="${nom}"]:checked`)].map(i => Number(i.value)).sort((a, b) => a - b);
}

export function session(ctx) {
  const { etat } = ctx;
  const s = etat.session;
  if (!s) {
    return {
      titre: 'Aucune série en cours', nav: 'exercices',
      html: `<div class="empty-state stack measure"><h1>Aucune série en cours</h1>
        <p>Vous n'avez pas de série de questions commencée. Choisissez un entraînement ou un examen blanc.</p>
        <div class="cluster">${lienBouton('S\'entraîner', '#/exercices', { style: 'primary' })}${lienBouton('Examens blancs', '#/examens')}</div></div>`
    };
  }
  const mode = MODES[s.mode];
  const estExamen = s.mode === 'examen' || s.mode === 'final';
  const immediate = mode.correctionImmediate;
  const sansRetour = s.mode === 'final';
  const n = s.ids.length;
  s.position = Math.max(0, Math.min(s.position, n - 1));
  const q = ctx.index.questions.get(s.ids[s.position]);
  const reponse = s.reponses[q.id];
  const verifiee = Boolean(s.verifiees[q.id]);
  const derniere = s.position === n - 1;
  const nbRepondues = s.ids.filter(id => estRepondue(ctx.index.questions.get(id), s.reponses[id])).length;
  const debutant = etat.profil.niveau === 1;
  const titreSerie = s.lecon ? `Exercice · ${ctx.index.lecons.get(s.lecon)?.lecon.titre || ''}` : s.module ? `${mode.nom} · ${ctx.index.modules.get(s.module)?.titre || ''}` : s.theme ? `${mode.nom} · ${ctx.index.themes.get(s.theme)?.intitule || ''}` : mode.nom;

  // ---- Corps de la question ----
  let corps = '';
  let actions = '';
  if (q.type === 'scenario') {
    s.etapes ??= {};
    const etape = s.etapes[q.id] ?? 0;
    const rep = reponse || [];
    corps = `<div class="scenario-context">${icone('drapeau')}<div>${ctx.texte(q.contexte)}</div></div>
      ${q.visuel ? ctx.visuel(q.visuel) : ''}
      <ol class="scenario-steps">${q.etapes.map((e, k) => {
        if (k > etape) return '';
        const faite = k < etape || verifiee;
        const juste = faite && estJuste({ type: 'multi', correct: e.correct }, rep[k]);
        return `<li class="scenario-step"><h3 class="question-prompt">Étape ${k + 1} sur ${q.etapes.length} · ${esc(e.enonce)}</h3>
          ${choixHtml(ctx, q, s, { options: e.options, correct: e.correct, reponse: rep[k], verifiee: faite, nom: `etape${k}` })}
          ${faite ? feedbackHtml(ctx, { juste, bonnes: e.correct.map(i => e.options[i]).join(' ; '), explication: e.explication, sources: k === q.etapes.length - 1 ? q.sources : null }) : ''}</li>`;
      }).join('')}</ol>`;
    if (!verifiee) actions = bouton(etape < q.etapes.length - 1 ? 'Valider cette étape' : 'Valider la dernière étape', 'valider', { style: 'primary', attrs: 'data-principal' });
  } else {
    const visuel = q.visuel ? ctx.visuel(q.visuel, { masque: String(q.visuel).endsWith('?masque') }) : '';
    let reponses;
    if (q.type === 'association') reponses = associationHtml(q, s, reponse, verifiee && immediate);
    else reponses = choixHtml(ctx, q, s, { options: q.options, correct: q.correct, reponse, verifiee: verifiee && immediate, nom: 'reponse', optionsVisuels: q.optionsVisuels });
    corps = `${visuel}${reponses}`;
    if (verifiee && immediate) {
      const juste = estJuste(q, reponse);
      const partiel = !juste && q.type === 'multi' && reponse?.every(i => q.correct.includes(i));
      corps += feedbackHtml(ctx, {
        juste, partiel, explication: q.explication, sources: q.sources, lecon: q.lecon, reference: q.reference,
        bonnes: q.type === 'association' ? null : q.correct.map(i => q.options[i]).join(' ; ')
      });
    }
  }

  if (immediate) {
    if (q.type !== 'scenario' && !verifiee) actions = bouton('Valider ma réponse', 'valider', { style: 'primary', attrs: 'data-principal' });
    if (verifiee) actions = derniere ? bouton('Voir le bilan de la série', 'terminer', { style: 'primary', icon: 'fleche', attrs: 'data-principal' })
      : bouton('Question suivante', 'suivante', { style: 'primary', icon: 'fleche', attrs: 'data-principal' });
  } else {
    actions = `${!sansRetour && s.position > 0 ? bouton('Question précédente', 'precedente', { style: 'secondary', icon: 'retour' }) : ''}
      ${derniere ? bouton(estExamen ? 'Remettre mes réponses' : 'Voir mon bilan', 'remettre', { style: 'primary', icon: 'ok', attrs: 'data-principal' })
        : bouton('Question suivante', 'suivante', { style: 'primary', icon: 'fleche', attrs: 'data-principal' })}`;
  }

  const lien = q.lecon && ctx.index.lecons.get(q.lecon);
  const aide = immediate && debutant && !verifiee && lien ? `<p class="hint"><a href="#/lecon/${q.lecon}">Besoin d'un rappel ? Revoir la leçon « ${esc(lien.lecon.titre)} »</a> (votre série reste en attente).</p>` : '';
  const chronoHtml = s.chrono ? `<p class="timer" id="chrono" aria-live="off">${icone('horloge')}<span id="chrono-texte"></span></p>` : '';
  const grille = estExamen && !sansRetour ? `<details class="quiz-grid"><summary>Aller à une question (${nbRepondues} répondue${nbRepondues > 1 ? 's' : ''} sur ${n})</summary>
      <ol class="quiz-grid__list">${s.ids.map((id, i) => {
        const r = estRepondue(ctx.index.questions.get(id), s.reponses[id]);
        return `<li><button type="button" class="quiz-grid__item ${r ? 'is-answered' : ''}" data-action="aller" data-i="${i}" ${i === s.position ? 'aria-current="step"' : ''} aria-label="Question ${i + 1}, ${r ? 'répondue' : 'sans réponse'}">${i + 1}${r ? '' : '<span aria-hidden="true">·</span>'}</button></li>`;
      }).join('')}</ol></details>` : '';

  const html = `
    <section class="quiz" aria-labelledby="question-titre">
      <header class="quiz-head">
        <p class="eyebrow">${esc(titreSerie)}${estExamen ? ' · entraînement, sans valeur officielle' : ''}</p>
        <div class="quiz-progress">
          <p id="position"><strong>Question ${s.position + 1} sur ${n}</strong>${!immediate ? ` · ${nbRepondues} répondue${nbRepondues > 1 ? 's' : ''}` : ''}</p>
          <div class="meter" aria-hidden="true"><span style="width:${Math.round(((s.position + (verifiee ? 1 : 0)) / n) * 100)}%"></span></div>
          ${chronoHtml}
        </div>
      </header>
      <article class="question" data-type="${esc(q.type)}">
        <h1 class="question-prompt" id="question-titre">${q.type === 'scenario' ? 'Mise en situation' : esc(q.enonce)}</h1>
        ${aide}
        <form id="formulaire" class="stack" novalidate>${corps}
          <div class="quiz-actions cluster">${actions}</div>
        </form>
      </article>
      ${grille}
      <footer class="quiz-foot cluster">
        ${bouton('Quitter et reprendre plus tard', 'quitter', { style: 'quiet', icon: 'reprendre' })}
        ${bouton(estExamen ? 'Abandonner l\'examen' : 'Abandonner la série', 'abandonner', { style: 'quiet' })}
      </footer>
      <p class="muted kbd-help">Au clavier : touches A, B, C, D pour choisir, Entrée pour valider.</p>
    </section>`;

  return {
    titre: `Question ${s.position + 1} sur ${n}`, nav: estExamen ? 'examens' : 'exercices', classe: 'page--session', html,
    apres(page) {
      const form = page.querySelector('#formulaire');
      let tick = null;

      const enregistrerSaisie = () => {
        if (q.type === 'association') {
          s.reponses[q.id] = [...page.querySelectorAll('.match select')].map(sel => sel.value === '' ? -1 : Number(sel.value));
        } else if (q.type !== 'scenario') {
          const r = lireChoix(page, 'reponse');
          if (r.length) s.reponses[q.id] = r; else delete s.reponses[q.id];
        }
        ctx.sauver();
      };

      const erreur = (msg = null) => {
        const p = page.querySelector('.field-error:not([data-off])') || page.querySelector('.field-error');
        if (!p) return;
        if (msg) p.textContent = msg;
        p.hidden = false;
        page.querySelector('fieldset')?.setAttribute('aria-invalid', 'true');
        p.focus?.();
        ctx.annoncer(p.textContent);
      };

      const finir = () => {
        const entree = terminerSession(etat, ctx.index.questions, { seuil: ctx.donnees.examen.seuil });
        ctx.sauver();
        ctx.aller('/resultat/' + entree.n);
      };

      const avancer = (delta = 1) => {
        s.position = Math.max(0, Math.min(n - 1, s.position + delta));
        s.tempsQuestion = 0;
        ctx.sauver();
        ctx.rendre();
      };

      const valider = () => {
        if (q.type === 'scenario') {
          const k = s.etapes[q.id] ?? 0;
          const r = lireChoix(page, `etape${k}`);
          if (!r.length) { const p = page.querySelector(`#etape${k}-erreur`); if (p) { p.hidden = false; ctx.annoncer(p.textContent); } return; }
          const rep = s.reponses[q.id] || [];
          rep[k] = r; s.reponses[q.id] = rep;
          if (k < q.etapes.length - 1) s.etapes[q.id] = k + 1;
          else { s.verifiees[q.id] = true; enregistrerReponse(etat, q, estJuste(q, rep)); }
        } else {
          enregistrerSaisie();
          if (!estRepondue(q, s.reponses[q.id])) { erreur(q.type === 'association' ? 'Associez tous les éléments avant de valider.' : null); return; }
          s.verifiees[q.id] = true;
          const juste = enregistrerReponse(etat, q, estJuste(q, s.reponses[q.id]));
          ctx.annoncer(juste ? 'Juste.' : 'Pas tout à fait.');
        }
        ctx.sauver();
        ctx.rendre();
        requestAnimationFrame(() => {
          const fbs = document.querySelectorAll('.feedback');
          const fb = fbs[fbs.length - 1];
          if (fb) { fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); fb.focus({ preventScroll: true }); }
        });
      };

      const remettre = async () => {
        enregistrerSaisie();
        const manquantes = s.ids.filter(id => !estRepondue(ctx.index.questions.get(id), s.reponses[id])).length;
        if (manquantes && s.mode !== 'final') {
          const ok = await confirmer({ titre: 'Remettre vos réponses ?', message: `${pluriel(manquantes, 'question reste', 'questions restent')} sans réponse : elles seront comptées fausses.`, oui: 'Remettre quand même', non: 'Continuer l\'examen' });
          if (!ok) return;
        }
        finir();
      };

      form.addEventListener('change', e => { if (!immediate) enregistrerSaisie(); const p = page.querySelector('.field-error:not([hidden])'); if (p) p.hidden = true; });
      form.addEventListener('submit', e => { e.preventDefault(); page.querySelector('[data-principal]')?.click(); });
      page.addEventListener('click', async e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'valider') valider();
        else if (a === 'suivante') { if (!immediate) enregistrerSaisie(); avancer(1); }
        else if (a === 'precedente') { enregistrerSaisie(); avancer(-1); }
        else if (a === 'aller') { enregistrerSaisie(); s.position = Number(b.dataset.i); ctx.sauver(); ctx.rendre(); }
        else if (a === 'terminer') finir();
        else if (a === 'remettre') remettre();
        else if (a === 'quitter') { if (!immediate) enregistrerSaisie(); ctx.sauver(); ctx.aller('/accueil'); }
        else if (a === 'abandonner') {
          const ok = await confirmer({ titre: estExamen ? 'Abandonner cet examen ?' : 'Abandonner cette série ?', message: 'Les réponses déjà corrigées restent comptées dans vos progrès. Les autres seront perdues.', oui: 'Abandonner', non: 'Continuer', danger: true });
          if (!ok) return;
          etat.session = null; ctx.sauver();
          ctx.aller(estExamen ? '/examens' : '/exercices');
        }
      });

      // Raccourcis clavier : A-D (ou 1-4) cochent une réponse, Entrée valide.
      const clavier = e => {
        if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
        if (e.target.matches('select, textarea, input[type="text"], input[type="search"]')) return;
        const touche = e.key.toUpperCase();
        let pos = LETTRES.indexOf(touche);
        if (pos < 0 && /^[1-8]$/.test(e.key)) pos = Number(e.key) - 1;
        if (pos >= 0 && touche.length === 1) {
          const inputs = [...page.querySelectorAll('.choices input:not(:disabled)')];
          const groupe = inputs.length ? inputs[0].name : null;
          const cibles = inputs.filter(i => i.name === groupe);
          const input = cibles[pos];
          if (input) { input.checked = input.type === 'radio' ? true : !input.checked; input.dispatchEvent(new Event('change', { bubbles: true })); input.focus(); e.preventDefault(); }
        } else if (e.key === 'Enter' && !e.target.matches('button, a, summary')) {
          page.querySelector('[data-principal]')?.click(); e.preventDefault();
        }
      };
      document.addEventListener('keydown', clavier);

      // Chronomètre (persisté : la reprise conserve le temps restant).
      const texteChrono = page.querySelector('#chrono-texte');
      const majChrono = () => {
        if (!texteChrono) return;
        const reste = s.chrono.type === 'global' ? s.chrono.secondes - s.tempsEcoule : s.chrono.secondes - (s.tempsQuestion || 0);
        texteChrono.textContent = s.chrono.type === 'global' ? `Temps restant pour l’examen : ${chrono(reste)}` : `Temps restant pour cette question : ${chrono(reste)}`;
        page.querySelector('#chrono').classList.toggle('timer--low', reste <= (s.chrono.type === 'global' ? 120 : 5));
        return reste;
      };
      majChrono();
      let compteur = 0;
      tick = setInterval(() => {
        if (document.hidden) return;
        s.tempsEcoule = (s.tempsEcoule || 0) + 1;
        s.tempsQuestion = (s.tempsQuestion || 0) + 1;
        if (++compteur % 5 === 0) ctx.sauver();
        if (!s.chrono) return;
        const reste = majChrono();
        if (reste === 60 && s.chrono.type === 'global') ctx.annoncer('Plus qu\'une minute.');
        if (reste <= 0) {
          enregistrerSaisie();
          if (s.chrono.type === 'global' || derniere) { clearInterval(tick); ctx.annoncer('Temps écoulé : vos réponses sont remises.'); finir(); }
          else { ctx.annoncer('Temps écoulé pour cette question.'); avancer(1); }
        }
      }, 1000);

      return () => { clearInterval(tick); document.removeEventListener('keydown', clavier); ctx.sauver(); };
    }
  };
}
