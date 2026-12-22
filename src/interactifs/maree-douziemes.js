// Règle des douzièmes : heures et hauteurs de BM / PM → courbe et hauteur d'eau à une heure donnée, calcul détaillé.
import { DOUZIEMES } from '../visuals/meteo.js';
import { enveloppe, uid, esc, nombre } from './outils.js';

const enMinutes = (hhmm) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};
const enHeure = (min) => {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
};
const duree = (min) => `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, '0')}`;

/** Douzièmes cumulés après f heures-marée (0 à 6), avec interpolation linéaire dans l'heure en cours. */
export function douziemesCumules(f) {
  const n = Math.max(0, Math.min(6, f));
  const entier = Math.floor(n);
  let total = 0;
  for (let i = 0; i < entier; i++) total += DOUZIEMES[i];
  if (entier < 6) total += (n - entier) * DOUZIEMES[entier];
  return total;
}

export default {
  titre: 'Calculer une hauteur d’eau avec la règle des douzièmes',
  monter(element) {
    const id = (p) => uid(p);
    const ids = { h1: id('h1'), z1: id('z1'), h2: id('h2'), z2: id('z2'), hq: id('hq'), err: id('err') };

    element.innerHTML = enveloppe({
      titre: this.titre,
      aide: 'Recopiez les heures et hauteurs de basse mer et de pleine mer lues dans l’annuaire des marées, puis l’heure qui vous intéresse. Les valeurs proposées sont un exemple.',
      corps: `
        <form class="ix__controls" novalidate>
          <div class="grille-champs">
            <div class="field"><label for="${ids.h1}">Heure de la basse mer</label><input id="${ids.h1}" type="time" value="08:12" required></div>
            <div class="field"><label for="${ids.z1}">Hauteur à la basse mer (m)</label><input id="${ids.z1}" type="number" inputmode="decimal" step="0.05" min="0" max="15" value="1.10" required></div>
            <div class="field"><label for="${ids.h2}">Heure de la pleine mer</label><input id="${ids.h2}" type="time" value="14:22" required></div>
            <div class="field"><label for="${ids.z2}">Hauteur à la pleine mer (m)</label><input id="${ids.z2}" type="number" inputmode="decimal" step="0.05" min="0" max="15" value="5.30" required></div>
            <div class="field"><label for="${ids.hq}">Heure qui vous intéresse</label><input id="${ids.hq}" type="time" value="11:00" required></div>
          </div>
          <p class="field-error" id="${ids.err}" hidden></p>
        </form>
        <div class="ix--cote ix">
          <div class="ix__stage" data-courbe></div>
          <div class="ix__readout" aria-live="polite" data-lecture></div>
        </div>`
    });

    const $ = (s) => element.querySelector(s);
    const err = $(`#${ids.err}`), courbe = $('[data-courbe]'), lecture = $('[data-lecture]');

    const calculer = () => {
      const t1 = enMinutes($(`#${ids.h1}`).value), t2 = enMinutes($(`#${ids.h2}`).value), tq = enMinutes($(`#${ids.hq}`).value);
      const zBM = Number($(`#${ids.z1}`).value.replace(',', '.')), zPM = Number($(`#${ids.z2}`).value.replace(',', '.'));
      const erreurs = [];
      if ([t1, t2, tq].some(Number.isNaN)) erreurs.push('Indiquez les trois heures.');
      if (!(zPM > zBM)) erreurs.push('La hauteur de pleine mer doit être plus grande que celle de basse mer.');
      // Durée de la marée, de l'extrême le plus ancien au suivant (passe minuit si besoin)
      let r = (((t2 - t1) % 1440) + 1440) % 1440;
      if (r > 720) r -= 1440;
      const montante = r > 0;
      const D = Math.abs(r);
      if (!erreurs.length && (D < 240 || D > 480)) erreurs.push('Entre une basse mer et la pleine mer suivante (ou l’inverse), il s’écoule environ 6 heures. Vérifiez les heures.');
      const debut = montante ? t1 : t2;
      let ecoule = tq - debut;
      if (ecoule < -720) ecoule += 1440;
      if (!erreurs.length && (ecoule < 0 || ecoule > D)) erreurs.push(`L’heure choisie doit se situer entre ${enHeure(debut)} et ${enHeure(debut + D)}.`);

      err.hidden = !erreurs.length;
      err.textContent = erreurs.join(' ');
      if (erreurs.length) { lecture.innerHTML = '<p class="ix__note">Corrigez les valeurs pour voir le calcul.</p>'; courbe.innerHTML = ''; return; }

      const marnage = zPM - zBM, douzieme = marnage / 12, heureMaree = D / 6;
      const f = ecoule / heureMaree;
      const cumul = douziemesCumules(f);
      const hauteur = montante ? zBM + cumul * douzieme : zPM - cumul * douzieme;
      const entier = Math.floor(Math.min(f, 6));

      // Courbe : 6 heures-marée, hauteur en douzièmes cumulés
      const x0 = 40, x1 = 340, yb = 210, yh = 40;
      const X = (k) => x0 + (k / 6) * (x1 - x0);
      const Y = (z) => yb - ((z - zBM) / marnage) * (yb - yh);
      const pts = [];
      for (let k = 0; k <= 60; k++) {
        const c = douziemesCumules(k / 10);
        pts.push(`${X(k / 10).toFixed(1)} ${Y(montante ? zBM + c * douzieme : zPM - c * douzieme).toFixed(1)}`);
      }
      const xq = X(f), yq = Y(hauteur);
      let s = `<rect width="360" height="250" fill="#FFFFFF"/>`;
      for (let k = 0; k <= 6; k++) s += `<line x1="${X(k)}" y1="${yh - 6}" x2="${X(k)}" y2="${yb}" stroke="#D5DDE2"/><text x="${X(k)}" y="${yb + 18}" text-anchor="middle" font-size="12" fill="#46596A">${k} h</text>`;
      s += `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="#102A3C" stroke-width="1.5"/>`;
      s += `<path d="M${pts.join(' L')}" fill="none" stroke="#17466E" stroke-width="3"/>`;
      s += `<line x1="${xq}" y1="${yb}" x2="${xq}" y2="${yq}" stroke="#A3256B" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${xq}" cy="${yq}" r="7" fill="#A3256B" stroke="#FFF" stroke-width="2"/>`;
      s += `<text x="${x0}" y="${yb + 36}" font-size="12" fill="#46596A">${montante ? 'BM' : 'PM'} ${enHeure(debut)}</text><text x="${x1}" y="${yb + 36}" font-size="12" text-anchor="end" fill="#46596A">${montante ? 'PM' : 'BM'} ${enHeure(debut + D)}</text>`;
      s += `<text x="${Math.min(Math.max(xq, 80), 280)}" y="${Math.max(yq - 14, 18)}" text-anchor="middle" font-size="14" font-weight="700" fill="#A3256B">${nombre(hauteur, 2)} m</text>`;
      courbe.innerHTML = `<svg viewBox="0 0 360 250" role="img" aria-label="Courbe de marée selon la règle des douzièmes. À ${enHeure(tq)}, la hauteur d’eau calculée est de ${nombre(hauteur, 2)} mètres.">${s}</svg>`;

      const parts = DOUZIEMES.slice(0, entier).join(' + ') || '0';
      lecture.innerHTML = `
        <p class="ix__big">${nombre(hauteur, 2)} m à ${enHeure(tq)}</p>
        <ol class="steps steps--numbered">
          <li><strong>Durée de la marée</strong> : ${duree(D)}, donc une « heure-marée » dure ${duree(heureMaree)}.</li>
          <li><strong>Marnage</strong> : ${nombre(zPM, 2)} − ${nombre(zBM, 2)} = ${nombre(marnage, 2)} m, donc 1 douzième = ${nombre(douzieme, 3)} m.</li>
          <li><strong>Temps écoulé</strong> depuis la ${montante ? 'basse' : 'pleine'} mer : ${duree(ecoule)}, soit ${nombre(f, 2)} heures-marée.</li>
          <li><strong>Douzièmes</strong> : ${parts}${entier < 6 && f > entier ? ` + ${nombre(f - entier, 2)} × ${DOUZIEMES[entier]}` : ''} = ${nombre(cumul, 2)} douzièmes.</li>
          <li><strong>Hauteur</strong> : ${montante ? `${nombre(zBM, 2)} + ` : `${nombre(zPM, 2)} − `}${nombre(cumul, 2)} × ${nombre(douzieme, 3)} = <strong>${nombre(hauteur, 2)} m</strong> au-dessus du zéro des cartes.</li>
        </ol>
        <p class="ix__note">La règle des douzièmes est une approximation pour une marée régulière. Ajoutez la sonde de la carte pour obtenir la hauteur d’eau à un endroit, et gardez une marge sous la quille.</p>`;
    };

    element.addEventListener('input', calculer);
    element.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
    calculer();
    return () => { element.innerHTML = ''; };
  }
};
