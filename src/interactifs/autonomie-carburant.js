// Autonomie en carburant : réservoir, consommation, vitesse → durée et distance, avec la règle prudente des tiers.
import { enveloppe, uid, nombre } from './outils.js';

export function autonomie({ reservoir, conso, vitesse }) {
  const heures = reservoir / conso;
  const distance = heures * vitesse;
  return { heures, distance, aller: distance / 3, reserve: reservoir / 3 };
}

const duree = (h) => {
  const min = Math.round(h * 60);
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
};

export default {
  titre: 'Jusqu’où puis-je aller avec mon carburant ?',
  monter(element) {
    const ids = { r: uid('r'), c: uid('c'), v: uid('v'), err: uid('err') };

    element.innerHTML = enveloppe({
      titre: this.titre,
      aide: 'Indiquez le carburant à bord, la consommation de votre moteur (notice ou expérience) et votre vitesse habituelle. Les valeurs proposées sont un exemple.',
      corps: `
        <form class="ix__controls" novalidate>
          <div class="grille-champs">
            <div class="field"><label for="${ids.r}">Carburant à bord (litres)</label><input id="${ids.r}" type="number" inputmode="decimal" min="1" max="2000" step="1" value="60"></div>
            <div class="field"><label for="${ids.c}">Consommation (litres par heure)</label><input id="${ids.c}" type="number" inputmode="decimal" min="0.5" max="200" step="0.5" value="12"></div>
            <div class="field"><label for="${ids.v}">Vitesse (nœuds)</label><input id="${ids.v}" type="number" inputmode="decimal" min="1" max="60" step="0.5" value="15"></div>
          </div>
          <p class="field-error" id="${ids.err}" hidden></p>
        </form>
        <div class="ix--cote ix">
          <div class="ix__stage" data-schema></div>
          <div class="ix__readout" aria-live="polite" data-lecture></div>
        </div>`
    });

    const $ = (s) => element.querySelector(s);
    const err = $(`#${ids.err}`), schema = $('[data-schema]'), lecture = $('[data-lecture]');
    const lire = (id) => Number(String($(`#${id}`).value).replace(',', '.'));

    const calculer = () => {
      const reservoir = lire(ids.r), conso = lire(ids.c), vitesse = lire(ids.v);
      const ok = reservoir > 0 && conso > 0 && vitesse > 0;
      err.hidden = ok;
      err.textContent = ok ? '' : 'Indiquez trois nombres positifs.';
      if (!ok) { lecture.innerHTML = ''; schema.innerHTML = ''; return; }
      const a = autonomie({ reservoir, conso, vitesse });

      // Jauge en trois tiers : aller, retour, réserve (texte + motif, jamais la couleur seule)
      const seg = (x, w, fond, motif, l1, l2) => `<rect x="${x}" y="40" width="${w}" height="56" fill="${fond}" stroke="#102A3C" stroke-width="1.5"/>${motif}<text x="${x + w / 2}" y="118" text-anchor="middle" font-size="15" font-weight="700" fill="#102A3C">${l1}</text><text x="${x + w / 2}" y="138" text-anchor="middle" font-size="13" fill="#46596A">${l2}</text>`;
      const hachures = `<defs><pattern id="${ids.err}-h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#7A4A00" stroke-width="3"/></pattern></defs>`;
      const s = `${hachures}<rect width="360" height="170" fill="#FFFFFF"/>
        ${seg(14, 110, '#17466E', '', 'Aller', `${nombre(a.aller, 0)} milles`)}
        ${seg(124, 110, '#4F8BA6', '', 'Retour', `${nombre(a.aller, 0)} milles`)}
        ${seg(234, 112, '#FBF0D6', `<rect x="234" y="40" width="112" height="56" fill="url(#${ids.err}-h)" opacity="0.35"/>`, 'Réserve', `${nombre(a.reserve, 0)} litres`)}
        <text x="14" y="26" font-size="13" fill="#46596A">Le carburant partagé en trois tiers</text>`;
      schema.innerHTML = `<svg viewBox="0 0 360 160" role="img" aria-label="Carburant partagé en trois tiers : un tiers pour l’aller, soit ${nombre(a.aller, 0)} milles ; un tiers pour le retour ; un tiers de réserve, soit ${nombre(a.reserve, 0)} litres.">${s}</svg>`;

      lecture.innerHTML = `
        <p class="ix__big">Ne vous éloignez pas de plus de ${nombre(a.aller, 0)} milles</p>
        <dl>
          <dt>Autonomie totale</dt><dd>${duree(a.heures)} de navigation (${nombre(reservoir, 0)} L ÷ ${nombre(conso, 1)} L/h)</dd>
          <dt>Distance totale</dt><dd>${nombre(a.distance, 0)} milles (${duree(a.heures)} × ${nombre(vitesse, 1)} nœuds), sans aucune marge</dd>
          <dt>Règle des tiers</dt><dd>Un tiers pour l’aller, un tiers pour le retour, un tiers en réserve : ${nombre(a.aller, 0)} milles au plus vers le large, ${nombre(a.reserve, 0)} litres gardés de côté.</dd>
        </dl>
        <p class="ix__note"><span class="ix__tag">Convention pédagogique, pas une règle</span> La règle des tiers est une habitude de prudence. Le vent contre vous, la mer formée, une charge lourde ou un moteur mal réglé augmentent la consommation.</p>`;
    };

    element.addEventListener('input', calculer);
    element.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
    calculer();
    return () => { element.innerHTML = ''; };
  }
};
