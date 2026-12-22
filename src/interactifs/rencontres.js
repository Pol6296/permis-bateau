// Rencontres en mer : choisir une situation → qui s'écarte, comment, quelle règle. Mode « je me teste d'abord ».
import { SITUATIONS } from '../visuals/rencontres.js';
import { enveloppe, segmented, uid, esc } from './outils.js';

/** Qui manœuvre dans chaque situation (A = vous). */
const REPONSE = {
  'face-a-face': 'deux', 'croisement-tribord': 'A', 'croisement-babord': 'B', rattrapage: 'A',
  'moteur-voilier': 'A', 'voiliers-amures': 'A', 'chenal-etroit': 'A', 'navire-peche': 'A'
};
const CHOIX = [
  { valeur: 'A', libelle: 'C’est moi (A)' },
  { valeur: 'B', libelle: 'C’est l’autre (B)' },
  { valeur: 'deux', libelle: 'Les deux' }
];

export default {
  titre: 'Rencontres : qui doit s’écarter ?',
  monter(element, contexte = {}) {
    const ids = { sit: uid('sit'), test: uid('test') };
    const cles = Object.keys(SITUATIONS).filter((k) => REPONSE[k]);
    let cle = cles[0];
    let test = false, repondu = null;

    element.innerHTML = enveloppe({
      titre: this.titre,
      aide: 'Choisissez une situation. Vous êtes toujours le bateau A, en bas du dessin. Cochez « Je me teste » pour répondre avant de voir la solution.',
      classe: 'ix--cote',
      corps: `
        <div class="ix__controls">
          ${segmented({ nom: ids.sit, legende: 'Situation', options: cles.map((k) => ({ valeur: k, libelle: SITUATIONS[k].titre })), choisi: cle })}
          <label class="toggle"><input type="checkbox" id="${ids.test}"> Je me teste avant de voir la réponse</label>
        </div>
        <div>
          <div class="ix__stage" data-scene></div>
          <div data-question></div>
          <div class="ix__readout" aria-live="polite" data-lecture></div>
        </div>`
    });

    const $ = (s) => element.querySelector(s);
    const scene = $('[data-scene]'), question = $('[data-question]'), lecture = $('[data-lecture]');
    const rendre = contexte.rendreVisuel || (() => '');

    const solution = (s) => `
      <dl>
        <dt>Qui s’écarte</dt><dd><strong>${esc(s.qui)}</strong></dd>
        <dt>Comment</dt><dd>${esc(s.comment)}</dd>
        <dt>Règle</dt><dd>${esc(s.regle)}</dd>
      </dl>`;

    const afficher = () => {
      const s = SITUATIONS[cle];
      const cache = test && repondu === null;
      scene.innerHTML = rendre(`rencontre/${cle}`, { masque: cache });
      if (cache) {
        question.innerHTML = `<fieldset class="choices-group" style="margin-top:var(--e-4)"><legend class="question-prompt" style="font-size:1.125rem">Qui doit s’écarter ?</legend>
          <div class="cluster">${CHOIX.map((c) => `<button type="button" class="btn btn--secondary" data-choix="${c.valeur}"><span>${esc(c.libelle)}</span></button>`).join('')}</div></fieldset>`;
        lecture.innerHTML = '';
        return;
      }
      question.innerHTML = '';
      let verdict = '';
      if (test && repondu !== null) {
        const ok = repondu === REPONSE[cle];
        verdict = `<div class="feedback ${ok ? 'feedback--ok' : 'feedback--ko'}"><p class="feedback__verdict"><strong>${ok ? 'Bonne réponse.' : 'Pas tout à fait.'}</strong></p></div>`;
      }
      lecture.innerHTML = `${verdict}<p class="ix__big">${esc(s.titre)}</p>${solution(s)}
        ${test ? '<p><button type="button" class="btn btn--quiet btn--small" data-encore><span>Recommencer cette situation</span></button></p>' : ''}`;
    };

    element.addEventListener('change', (e) => {
      if (e.target.name === ids.sit) { cle = e.target.value; repondu = null; afficher(); }
      if (e.target.id === ids.test) { test = e.target.checked; repondu = null; afficher(); }
    });
    element.addEventListener('click', (e) => {
      const c = e.target.closest('[data-choix]');
      if (c) { repondu = c.dataset.choix; afficher(); lecture.querySelector('.feedback')?.setAttribute('tabindex', '-1'); lecture.querySelector('.feedback')?.focus(); return; }
      if (e.target.closest('[data-encore]')) { repondu = null; afficher(); question.querySelector('button')?.focus(); }
    });
    afficher();
    return () => { element.innerHTML = ''; };
  }
};
