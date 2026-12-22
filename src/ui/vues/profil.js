import { esc, icone, bouton, confirmer } from '../dom.js';
import { NIVEAUX } from '../../core/engine.js';
import { exporter, importer, etatInitial } from '../../core/store.js';

const EFFETS = {
  1: 'Questions surtout faciles, rappel de la leçon avant de répondre, parcours leçon par leçon dans l\'ordre, examens sans chronomètre par défaut.',
  2: 'Questions variées, ordre des leçons libre, priorité aux thèmes fragiles, chronomètre global proposé en examen.',
  3: 'Questions surtout difficiles, priorité aux examens blancs et aux points faibles, chronomètre par question proposé.'
};
const TAILLES = { normal: 'Normale', grand: 'Grande', 'tres-grand': 'Très grande' };

export function appliquerTaille(taille) {
  document.documentElement.style.fontSize = taille === 'grand' ? '112.5%' : taille === 'tres-grand' ? '125%' : '';
}

export function profil(ctx) {
  const { etat } = ctx;
  const p = etat.profil;
  const html = `
    <header class="page-head">
      <h1>Mon profil</h1>
      <p class="lede">Votre niveau, l'affichage et la sauvegarde de votre progression.</p>
    </header>
    <div class="stack measure">
      <form id="profil" class="stack form" novalidate>
        <div class="field">
          <label for="prenom">Prénom <span class="muted">(facultatif)</span></label>
          <input id="prenom" name="prenom" type="text" maxlength="40" autocomplete="given-name" value="${esc(p.prenom)}">
        </div>
        <fieldset class="field">
          <legend>Niveau</legend>
          <p class="hint">Le niveau change la difficulté des exercices, les conseils et l'ordre du parcours.${p.diagnosticFait ? ' Il a été proposé par votre diagnostic.' : ''}</p>
          <div class="choices">${[1, 2, 3].map(n => `<label class="choice choice--rich"><input type="radio" name="niveau" value="${n}" ${p.niveau === n ? 'checked' : ''}>
            <span class="choice__text"><strong>${esc(NIVEAUX[n].nom)}</strong><span class="muted">${esc(EFFETS[n])}</span></span></label>`).join('')}</div>
        </fieldset>
        <fieldset class="field">
          <legend>Taille du texte</legend>
          <div class="cluster">${Object.entries(TAILLES).map(([k, t]) => `<label class="choice choice--inline"><input type="radio" name="taille" value="${k}" ${(p.taille || 'normal') === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
        </fieldset>
        <div class="cluster"><button type="submit" class="btn btn--primary">${icone('ok')}<span>Enregistrer</span></button><span id="enregistre" class="muted" role="status"></span></div>
      </form>

      <section class="stack" aria-labelledby="diag">
        <h2 id="diag">Diagnostic</h2>
        <p>${p.diagnosticFait ? 'Vous pouvez refaire le diagnostic pour mesurer vos progrès et réajuster votre niveau.' : 'Une quinzaine de questions pour vous proposer le niveau qui vous convient.'}</p>
        <div><a class="btn btn--secondary" href="#/diagnostic">${icone('cible')}<span>${p.diagnosticFait ? 'Refaire le diagnostic' : 'Faire le diagnostic'}</span></a></div>
      </section>

      <section class="stack" aria-labelledby="sauv">
        <h2 id="sauv">Sauvegarder ou transférer ma progression</h2>
        <p>Votre progression est enregistrée automatiquement dans ce navigateur, sur cet appareil. Pour la conserver en lieu sûr ou la reprendre sur un autre appareil, enregistrez-la dans un fichier, puis ouvrez ce fichier sur l'autre appareil.</p>
        <div class="cluster">
          ${bouton('Enregistrer ma progression dans un fichier', 'exporter', { style: 'secondary', icon: 'telecharger' })}
          <label class="btn btn--secondary file-btn">${icone('reprendre')}<span>Reprendre depuis un fichier</span><input type="file" id="importer" accept="application/json,.json" class="visually-hidden"></label>
        </div>
        <p id="import-statut" role="status"></p>
      </section>

      <section class="stack" aria-labelledby="raz">
        <h2 id="raz">Tout recommencer</h2>
        <p>Efface les leçons lues, les réponses, l’historique et les favoris enregistrés sur cet appareil. Pensez à enregistrer un fichier de sauvegarde avant.</p>
        <div>${bouton('Effacer ma progression', 'effacer', { style: 'danger' })}</div>
      </section>
    </div>`;

  return {
    titre: 'Mon profil', nav: 'profil', html,
    apres(page) {
      const form = page.querySelector('#profil');
      form.addEventListener('change', e => { if (e.target.name === 'taille') appliquerTaille(e.target.value); });
      form.addEventListener('submit', e => {
        e.preventDefault();
        const ancien = p.niveau;
        p.prenom = form.prenom.value.trim().slice(0, 40);
        p.niveau = Number(form.querySelector('[name="niveau"]:checked')?.value || 1);
        p.taille = form.querySelector('[name="taille"]:checked')?.value || 'normal';
        p.niveauChoisi = true; p.accueilVu = true;
        if (ancien !== p.niveau) { etat.suggestionNiveau = null; p.chronoExamen = p.niveau === 1 ? 'aucun' : p.niveau === 2 ? 'global' : 'question'; }
        appliquerTaille(p.taille);
        const ok = ctx.sauver();
        const s = page.querySelector('#enregistre');
        s.textContent = ok ? 'Enregistré sur cet appareil.' : 'L\'enregistrement a échoué.';
      });
      page.addEventListener('click', async e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (b.dataset.action === 'exporter') {
          const blob = new Blob([exporter(etat)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = Object.assign(document.createElement('a'), { href: url, download: `cap-au-large-progression-${new Date().toISOString().slice(0, 10)}.json` });
          document.body.append(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          ctx.annoncer('Fichier de sauvegarde créé.');
        }
        if (b.dataset.action === 'effacer') {
          const ok = await confirmer({ titre: 'Effacer toute votre progression ?', message: 'Leçons lues, réponses, historique d\'examens et favoris seront effacés de cet appareil. Cette action est définitive.', oui: 'Tout effacer', non: 'Annuler', danger: true });
          if (!ok) return;
          Object.assign(etat, etatInitial());
          appliquerTaille('normal');
          ctx.sauver();
          ctx.aller('/accueil');
        }
      });
      page.querySelector('#importer').addEventListener('change', async e => {
        const f = e.target.files[0];
        const statut = page.querySelector('#import-statut');
        if (!f) return;
        try {
          const nouvel = importer(await f.text());
          const ok = await confirmer({ titre: 'Remplacer votre progression ?', message: 'La progression de ce fichier remplacera celle de cet appareil.', oui: 'Remplacer', non: 'Annuler' });
          if (!ok) { e.target.value = ''; return; }
          for (const k of Object.keys(etat)) delete etat[k];
          Object.assign(etat, nouvel);
          appliquerTaille(etat.profil.taille);
          ctx.sauver();
          ctx.annoncer('Progression reprise depuis le fichier.');
          ctx.aller('/accueil');
        } catch {
          statut.innerHTML = `<span class="notice notice--error">${icone('alerte')}Ce fichier n'est pas une sauvegarde de Cap au large. Aucune donnée n'a été modifiée.</span>`;
          e.target.value = '';
        }
      });
    }
  };
}
