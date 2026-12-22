// Échelle de Beaufort : force 0–12 → vent en nœuds, état de la mer, conseil prudent pour un petit bateau.
import { BEAUFORT, vitesseBeaufort } from '../visuals/meteo.js';
import { enveloppe, uid, esc } from './outils.js';

/** Conseil pédagogique pour un petit bateau de plaisance (moins de 6 m) piloté par un débutant. Pas une règle. */
const CONSEIL = [
  'Aucun vent : sortie possible à moteur. Un voilier n’avancera pas.',
  'Très calme : bonnes conditions pour s’exercer.',
  'Conditions idéales pour débuter.',
  'Agréable. Surveillez l’évolution du vent dans la journée.',
  'Un petit bateau commence à être secoué. Débutant : restez près d’un abri.',
  'Mer agitée pour un petit bateau. Débutant : renoncez ou rentrez au port.',
  'Trop fort pour un petit bateau : ne sortez pas.',
  'Dangereux : restez au port.',
  'Coup de vent : restez au port.',
  'Fort coup de vent : restez au port.',
  'Tempête : restez au port.',
  'Violente tempête : restez au port.',
  'Ouragan : restez au port.'
];
const NIVEAU = (f) => (f <= 3 ? 'Favorable' : f === 4 ? 'Prudence' : f === 5 ? 'Déconseillé' : 'À éviter');

export default {
  titre: 'L’échelle de Beaufort',
  monter(element) {
    const ids = { force: uid('force'), sortie: uid('sortie'), t: uid('t') };
    let force = 3;

    element.innerHTML = enveloppe({
      titre: this.titre,
      aide: 'Déplacez le curseur pour voir le vent, l’état de la mer et ce qu’il est prudent de faire avec un petit bateau.',
      classe: 'ix--cote',
      corps: `
        <div class="ix__controls">
          <div class="range">
            <label for="${ids.force}">Force du vent (Beaufort)</label>
            <div class="range__row"><input type="range" id="${ids.force}" min="0" max="12" step="1" value="${force}"><output for="${ids.force}" id="${ids.sortie}">${force}</output></div>
            <div class="range__bornes" aria-hidden="true"><span>0 : calme</span><span>12 : ouragan</span></div>
          </div>
          <div class="ix__stage" data-mer></div>
        </div>
        <div class="ix__readout" aria-live="polite" data-lecture></div>`
    });

    const $ = (s) => element.querySelector(s);
    const curseur = $(`#${ids.force}`), sortie = $(`#${ids.sortie}`), mer = $('[data-mer]'), lecture = $('[data-lecture]');

    const afficher = () => {
      const b = BEAUFORT[force];
      const kmh = b.max === null ? `${Math.round(b.min * 1.852)} km/h et plus` : `${Math.round(b.min * 1.852)} à ${Math.round(b.max * 1.852)} km/h`;
      // Dessin : hauteur des vagues et nombre de moutons croissent avec la force
      const amp = 2 + force * 2.4, lg = 70 - force * 2.5;
      let vagues = '';
      for (let r = 0; r < 3; r++) {
        const y = 120 + r * 34;
        let d = `M0 ${y}`;
        for (let x = 0; x <= 360; x += lg) d += ` q${lg / 4} ${-amp} ${lg / 2} 0 t${lg / 2} 0`;
        vagues += `<path d="${d}" fill="none" stroke="${r === 0 ? '#2F6A85' : '#4F8BA6'}" stroke-width="${3 - r * 0.6}"/>`;
        if (force >= 3) for (let x = lg / 4 + r * 20; x < 360; x += lg * Math.max(1, 6 - force)) vagues += `<path d="M${x.toFixed(1)} ${y - amp * 0.9} l6 -3 l6 3" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>`;
      }
      const fleches = Math.min(force, 8);
      let vent = '';
      for (let i = 0; i < fleches; i++) vent += `<path d="M${20 + i * 40} ${40 + (i % 2) * 18} h28" stroke="#102A3C" stroke-width="2" marker-end="url(#${ids.t}-m)"/>`;
      mer.innerHTML = `<svg viewBox="0 0 360 220" role="img" aria-label="Force ${force} : ${esc(b.mer)}"><defs><marker id="${ids.t}-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#102A3C"/></marker></defs><rect width="360" height="220" fill="#F1F6F8"/><rect y="104" width="360" height="116" fill="#C6DDE7"/>${vent}${vagues}</svg>`;
      sortie.textContent = String(force);
      curseur.setAttribute('aria-valuetext', `Force ${force}, ${b.nom}`);
      lecture.innerHTML = `
        <p class="ix__big">Force ${force} · ${esc(b.nom)}</p>
        <dl>
          <dt>Vent moyen</dt><dd>${vitesseBeaufort(b)} (${kmh})</dd>
          <dt>État de la mer</dt><dd>${esc(b.mer)}</dd>
          <dt>Petit bateau</dt><dd><strong>${NIVEAU(force)}.</strong> ${esc(CONSEIL[force])}</dd>
        </dl>
        <p class="ix__note"><span class="ix__tag">Conseil pédagogique, pas une règle</span> Il vaut pour un bateau de moins de 6 m mené par un débutant. Les rafales dépassent le vent moyen : consultez toujours le bulletin météo marine avant de partir.</p>`;
    };

    curseur.addEventListener('input', () => { force = Number(curseur.value); afficher(); });
    afficher();
    return () => { element.innerHTML = ''; };
  }
};

