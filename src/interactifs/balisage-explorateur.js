// Explorateur du balisage : choisir une marque → forme, couleurs, voyant, côté de passage, feu de nuit animé.
import { MARQUES } from '../visuals/balisage.js';
import { enveloppe, segmented, uid, esc, mouvementReduit } from './outils.js';

const LIBELLES = {
  'lateral-babord-a': 'Bâbord (A)', 'lateral-tribord-a': 'Tribord (A)',
  'lateral-babord-b': 'Bâbord (B)', 'lateral-tribord-b': 'Tribord (B)',
  'bifurcation-tribord-a': 'Bifurcation, chenal à tribord', 'bifurcation-babord-a': 'Bifurcation, chenal à bâbord',
  'cardinal-n': 'Cardinale nord', 'cardinal-e': 'Cardinale est', 'cardinal-s': 'Cardinale sud', 'cardinal-o': 'Cardinale ouest',
  'danger-isole': 'Danger isolé', 'eaux-saines': 'Eaux saines', speciale: 'Spéciale', 'danger-nouveau': 'Danger nouveau'
};
const COULEURS_ALT = { bleu: '#4D8DFF', jaune: '#FFD84D' };

export default {
  titre: 'Explorer les marques du balisage',
  monter(element, contexte = {}) {
    const ids = { nom: uid('marque'), lecture: uid('lecture'), feu: uid('feu') };
    const cles = Object.keys(MARQUES).filter((k) => LIBELLES[k]);
    let cle = cles[0];
    let enPause = mouvementReduit();
    let minuteur = null;

    element.innerHTML = enveloppe({
      titre: this.titre,
      aide: 'Choisissez une marque : vous verrez son allure de jour, son feu de nuit et de quel côté passer. Les marques B concernent l’Amérique et une partie de l’Asie.',
      classe: 'ix--cote',
      corps: `
        <div class="ix__controls">
          ${segmented({ nom: ids.nom, legende: 'Marque', options: cles.map((k) => ({ valeur: k, libelle: LIBELLES[k] })), choisi: cle })}
          <div class="ix__nuit">
            <p class="interactif__titre" style="margin-top:var(--e-2)">Le feu, de nuit</p>
            <div class="ix__stage ix__stage--nuit">
              <svg viewBox="0 0 360 120" role="img" aria-labelledby="${ids.feu}"><title id="${ids.feu}">Feu de nuit de la marque choisie</title>
                <rect width="360" height="120" fill="#0B1E2D"/>
                <circle data-halo cx="180" cy="54" r="26" fill="#FFF" opacity="0"/>
                <circle data-lampe cx="180" cy="54" r="11" fill="#1F3448" stroke="#3A5E7C" stroke-width="1.5"/>
                <g data-chrono></g>
              </svg>
            </div>
            <p class="cluster" style="margin-top:var(--e-3)"><button type="button" class="btn btn--secondary btn--small" data-lecture-feu><span>Pause</span></button><span class="ix__note" data-etat-feu></span></p>
          </div>
        </div>
        <div>
          <div class="ix__stage" data-jour></div>
          <div class="ix__readout" aria-live="polite" id="${ids.lecture}" data-lecture></div>
        </div>`
    });

    const $ = (sel) => element.querySelector(sel);
    const zoneJour = $('[data-jour]');
    const lecture = $('[data-lecture]');
    const lampe = $('[data-lampe]');
    const halo = $('[data-halo]');
    const chrono = $('[data-chrono]');
    const bouton = $('[data-lecture-feu]');
    const etat = $('[data-etat-feu]');

    const allumer = (couleur) => {
      lampe.setAttribute('fill', couleur || '#1F3448');
      halo.setAttribute('fill', couleur || '#FFF');
      halo.setAttribute('opacity', couleur ? '0.35' : '0');
    };

    // Chronogramme fixe d'une période, toujours visible (lisible sans animation)
    const dessinerChrono = (m) => {
      const seq = m.feu.sequence;
      const total = seq.reduce((t, [on, off]) => t + on + off, 0);
      const x0 = 30, larg = 300, ech = larg / total;
      let x = x0, s = `<rect x="${x0}" y="92" width="${larg}" height="12" fill="#14324A" stroke="#3A5E7C"/>`;
      for (const [on, off, nomCouleur] of seq) {
        const c = nomCouleur ? COULEURS_ALT[nomCouleur] : m.feu.couleur;
        s += `<rect x="${x.toFixed(1)}" y="92" width="${Math.max(on * ech, 1.5).toFixed(1)}" height="12" fill="${c}"/>`;
        x += (on + off) * ech;
      }
      s += `<text x="${x0}" y="86" font-size="12" fill="#DCE7EF" font-family="Segoe UI, system-ui, sans-serif">Une période : ${(total / 1000).toLocaleString('fr-FR')} s</text>`;
      chrono.innerHTML = s;
    };

    const arreter = () => { clearTimeout(minuteur); minuteur = null; };
    const jouer = (m) => {
      arreter();
      if (enPause) { allumer(null); return; }
      const seq = m.feu.sequence;
      let i = 0;
      const pas = () => {
        const [on, off, nomCouleur] = seq[i % seq.length];
        allumer(nomCouleur ? COULEURS_ALT[nomCouleur] : m.feu.couleur);
        minuteur = setTimeout(() => {
          allumer(null);
          i += 1;
          minuteur = setTimeout(pas, off);
        }, on);
      };
      pas();
    };

    const majBouton = () => {
      bouton.querySelector('span').textContent = enPause ? 'Lancer le feu' : 'Pause';
      etat.textContent = enPause ? 'Feu arrêté : le chronogramme montre son rythme.' : 'Le feu clignote à son vrai rythme.';
    };

    const afficher = () => {
      const m = MARQUES[cle];
      const rendre = contexte.rendreVisuel;
      zoneJour.innerHTML = rendre ? rendre(`bouee/${cle}`) : '';
      lecture.innerHTML = `
        <p class="ix__big">${esc(m.titre)}</p>
        <dl>
          <dt>De jour</dt><dd>${esc(m.apparence)}</dd>
          <dt>Que faire</dt><dd><strong>${esc(m.passage.join(' '))}.</strong> ${esc(m.sens)}</dd>
          <dt>De nuit</dt><dd>Feu ${esc(m.feu.nom)}, ${esc(m.feu.rythme)}. ${esc(m.feu.description)}</dd>
        </dl>`;
      $('.ix__stage--nuit title').textContent = `Feu de nuit : ${m.feu.description}`;
      dessinerChrono(m);
      jouer(m);
    };

    element.addEventListener('change', (e) => {
      if (e.target.name === ids.nom) { cle = e.target.value; afficher(); }
    });
    bouton.addEventListener('click', () => { enPause = !enPause; majBouton(); jouer(MARQUES[cle]); });

    majBouton();
    afficher();
    return () => { arreter(); element.innerHTML = ''; };
  }
};
