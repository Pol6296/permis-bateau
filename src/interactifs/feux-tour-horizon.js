// Tour d'horizon des feux : choisir un type de navire, tourner autour → feux visibles depuis votre position.
// Secteurs (RIPAM, règle 21) : tête de mât blanc 225°, côté vert (tribord) et rouge (bâbord) 112,5° chacun, poupe blanc 135°.
import { TYPES_FEUX } from '../visuals/feux.js';
import { enveloppe, segmented, uid, esc } from './outils.js';

const BLANC = '#FFF6D8', ROUGE = '#FF4D4D', VERT = '#3DDC84', JAUNE = '#FFD84D';

/** a : position de l'observateur vue du navire, en degrés depuis l'avant, sens des aiguilles d'une montre. */
export function feuxVisibles(type, a) {
  const t = TYPES_FEUX[type];
  const x = ((a % 360) + 360) % 360;
  const avant = x <= 112.5 || x >= 247.5;
  const tribord = x <= 112.5;
  const babord = x >= 247.5 || x === 0;
  const arriere = x >= 112.5 && x <= 247.5;
  const v = [];
  if (avant && t.mat >= 1) v.push({ id: 'mat', nom: 'feu de tête de mât blanc', couleur: BLANC, L: 18, T: 0, h: 92 });
  if (avant && t.mat >= 2) v.push({ id: 'mat2', nom: t.remorquage ? 'second feu de tête de mât blanc (remorquage)' : 'feu de tête de mât arrière blanc, plus haut', couleur: BLANC, L: t.remorquage ? 18 : -34, T: 0, h: t.remorquage ? 118 : 70 });
  if (tribord && t.cote) v.push({ id: 'vert', nom: 'feu de côté vert (tribord)', couleur: VERT, L: 6, T: 15, h: 168 });
  if (babord && t.cote) v.push({ id: 'rouge', nom: 'feu de côté rouge (bâbord)', couleur: ROUGE, L: 6, T: -15, h: 168 });
  if (arriere && t.poupe) v.push({ id: 'poupe', nom: 'feu de poupe blanc', couleur: BLANC, L: -52, T: 0, h: 176 });
  if (arriere && t.remorquage) v.push({ id: 'remorque', nom: 'feu de remorquage jaune, au-dessus du feu de poupe', couleur: JAUNE, L: -52, T: 0, h: 156 });
  return v;
}

function deduction(a) {
  const x = ((a % 360) + 360) % 360;
  if (x <= 6 || x >= 354) return 'Vous voyez ses deux feux de côté : il vient droit sur vous. Danger de collision : réagissez.';
  if (x < 112.5) return 'Vous voyez son flanc tribord (vert) : il passe de votre gauche vers votre droite.';
  if (x > 247.5) return 'Vous voyez son flanc bâbord (rouge) : il passe de votre droite vers votre gauche.';
  return 'Vous ne voyez que l’arrière : il s’éloigne de vous, ou c’est vous qui le rattrapez.';
}

const COTE = (a) => {
  const x = ((a % 360) + 360) % 360;
  if (x <= 6 || x >= 354) return 'droit devant lui';
  if (x < 84) return 'sur son avant, côté tribord';
  if (x <= 96) return 'par son travers tribord';
  if (x < 174) return 'sur son arrière, côté tribord';
  if (x <= 186) return 'droit derrière lui';
  if (x < 264) return 'sur son arrière, côté bâbord';
  if (x <= 276) return 'par son travers bâbord';
  return 'sur son avant, côté bâbord';
};

export default {
  titre: 'Tour d’horizon : quels feux voyez-vous ?',
  monter(element) {
    const ids = { type: uid('type'), angle: uid('angle'), sortie: uid('sortie'), titre: uid('t'), desc: uid('d') };
    let type = 'moteur', angle = 0;

    element.innerHTML = enveloppe({
      titre: this.titre,
      aide: 'Choisissez un navire, puis faites le tour de lui avec le curseur (ou les flèches du clavier). Le dessin montre ce que vous voyez la nuit depuis votre position.',
      classe: 'ix--cote',
      corps: `
        <div class="ix__controls">
          ${segmented({ nom: ids.type, legende: 'Type de navire', options: Object.entries(TYPES_FEUX).map(([k, t]) => ({ valeur: k, libelle: t.nom })), choisi: type })}
        </div>
        <div>
          <div class="ix__stage ix__stage--nuit" data-scene></div>
          <div class="ix__controls" style="margin-top:var(--e-4)">
          <div class="range">
            <label for="${ids.angle}">Votre position autour du navire</label>
            <div class="range__row"><input type="range" id="${ids.angle}" min="0" max="355" step="5" value="0" aria-describedby="${ids.sortie}"><output for="${ids.angle}" id="${ids.sortie}">0°</output></div>
            <div class="range__bornes" aria-hidden="true"><span>0° : devant lui</span><span>180° : derrière</span><span>355°</span></div>
          </div>
          <div class="cluster" role="group" aria-label="Positions rapides">
            <button type="button" class="btn btn--quiet btn--small" data-angle="0"><span>Devant</span></button>
            <button type="button" class="btn btn--quiet btn--small" data-angle="90"><span>Côté tribord</span></button>
            <button type="button" class="btn btn--quiet btn--small" data-angle="180"><span>Derrière</span></button>
            <button type="button" class="btn btn--quiet btn--small" data-angle="270"><span>Côté bâbord</span></button>
          </div>
          </div>
          <div class="ix__readout" aria-live="polite" data-lecture></div>
        </div>`
    });

    const $ = (s) => element.querySelector(s);
    const curseur = $(`#${ids.angle}`), sortie = $(`#${ids.sortie}`), scene = $('[data-scene]'), lecture = $('[data-lecture]');

    const dessiner = () => {
      const r = (angle * Math.PI) / 180, sin = Math.sin(r), cos = Math.cos(r);
      const px = (L, T) => 180 + L * sin * 1.6 - T * cos * 1.6;
      const feux = feuxVisibles(type, angle);
      const t = TYPES_FEUX[type];
      // Silhouette sombre (projection simple de la coque et du mât)
      const xs = [px(46, 0), px(-56, 16), px(-56, -16), px(0, 18), px(0, -18)];
      const g = Math.min(...xs), d = Math.max(...xs);
      let s = `<rect width="360" height="240" fill="#0B1E2D"/><rect y="196" width="360" height="44" fill="#0E2A44"/><line x1="0" y1="196" x2="360" y2="196" stroke="#2A4A66" stroke-width="1.5"/>`;
      s += `<path d="M${g} 196 L${g + 4} 180 L${d - 4} 180 L${d} 196 Z" fill="#22405A" stroke="#3A5E7C" stroke-width="1.5"/>`;
      if (t.mat === 0) s += `<line x1="${px(4, 0)}" y1="180" x2="${px(4, 0)}" y2="60" stroke="#3A5E7C" stroke-width="2.5"/>`;
      else s += `<rect x="${Math.min(px(-20, 12), px(-20, -12), px(10, 12), px(10, -12))}" y="160" width="${Math.max(8, Math.abs(px(10, 0) - px(-20, 0)) + Math.abs(24 * cos * 1.6))}" height="20" fill="#22405A" stroke="#3A5E7C" stroke-width="1.2"/>`;
      for (const f of feux) {
        const x = px(f.L, f.T).toFixed(1);
        s += `<circle cx="${x}" cy="${f.h}" r="16" fill="${f.couleur}" opacity="0.28"/><circle cx="${x}" cy="${f.h}" r="7" fill="${f.couleur}"/>`;
      }
      // Pictogramme d'orientation (vue du dessus, vous en bas)
      s += `<g transform="translate(326 42)"><circle r="26" fill="#0E2A44" stroke="#3A5E7C" stroke-width="1.5"/><g transform="rotate(${180 - angle})"><path d="M0 -15 C6 -9 7 -3 7 8 Q7 13 4 13 H-4 Q-7 13 -7 8 C-7 -3 -6 -9 0 -15Z" fill="#DCE7EF"/></g><text y="44" text-anchor="middle" font-size="12" fill="#DCE7EF" font-family="Segoe UI, system-ui, sans-serif">vous ↓</text></g>`;
      const liste = feux.length ? feux.map((f) => f.nom).join(', ') : 'aucun feu';
      scene.innerHTML = `<svg viewBox="0 0 360 240" role="img" aria-labelledby="${ids.titre} ${ids.desc}"><title id="${ids.titre}">${esc(t.nom)}, vu de nuit</title><desc id="${ids.desc}">Vous êtes ${COTE(angle)} (${angle}°). Vous voyez : ${esc(liste)}.</desc>${s}</svg>`;
      sortie.textContent = `${angle}°`;
      curseur.setAttribute('aria-valuetext', `${angle} degrés, ${COTE(angle)}`);
      lecture.innerHTML = `
        <p class="ix__big">${feux.length} feu${feux.length > 1 ? 'x' : ''} visible${feux.length > 1 ? 's' : ''}</p>
        <dl>
          <dt>Votre position</dt><dd>${COTE(angle)} (${angle}°)</dd>
          <dt>Vous voyez</dt><dd>${esc(liste.charAt(0).toUpperCase() + liste.slice(1))}.</dd>
          <dt>Ce que ça veut dire</dt><dd>${deduction(angle)}</dd>
        </dl>`;
    };

    curseur.addEventListener('input', () => { angle = Number(curseur.value); dessiner(); });
    element.addEventListener('change', (e) => { if (e.target.name === ids.type) { type = e.target.value; dessiner(); } });
    element.addEventListener('click', (e) => {
      const b = e.target.closest('[data-angle]');
      if (!b) return;
      angle = Number(b.dataset.angle); curseur.value = String(angle); dessiner();
    });
    dessiner();
    return () => { element.innerHTML = ''; };
  }
};
