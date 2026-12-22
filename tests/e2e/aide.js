// Outils communs des tests de bout en bout.
import { expect } from '@playwright/test';
import { questions, modules } from '../../src/data/index.js';

export const parId = new Map(questions.map(q => [q.id, q]));
export { questions, modules };
export const CLE = 'cap-au-large.v2';

export const etat = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), CLE);

/** Erreurs JavaScript de la page : le test échoue s’il y en a. */
export function surveiller(page) {
  const erreurs = [];
  page.on('pageerror', e => erreurs.push(e.message));
  page.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()); });
  return erreurs;
}

/** Profil déjà créé (évite l’écran de bienvenue). */
export async function profilPret(page, { niveau = 1, prenom = 'Jean' } = {}) {
  // Passer d’abord par l’accueil arrête une éventuelle série (et son chronomètre) avant d’écrire l’état.
  await page.goto('/#/accueil');
  await page.evaluate(([k, niveau, prenom]) => {
    localStorage.setItem(k, JSON.stringify({
      version: 2, creeLe: Date.now(),
      profil: { prenom, niveau, niveauChoisi: true, diagnosticFait: false, accueilVu: true, chronoExamen: 'aucun' },
      lecons: {}, reponses: {}, favoris: [], revuGlossaire: {}, historique: [], session: null, derniere: null, suggestionNiveau: null
    }));
  }, [CLE, niveau, prenom]);
  await page.goto('/#/accueil');
  await page.reload();
}

/** Question affichée (d’après l’état enregistré). */
export async function questionCourante(page) {
  const s = (await etat(page)).session;
  return parId.get(s.ids[s.position]);
}

/** Répond à la question affichée, juste ou faux. Pour un scénario, valide chaque étape. */
export async function repondre(page, juste = true) {
  const q = await questionCourante(page);
  if (q.type === 'association') {
    for (let i = 0; i < q.paires.length; i++) {
      const cible = juste ? i : (i + 1) % q.paires.length;
      await page.locator(`select#m${i}`).selectOption(String(cible));
    }
    return q;
  }
  if (q.type === 'scenario') {
    for (let k = 0; k < q.etapes.length; k++) {
      const e = q.etapes[k];
      const indices = juste ? e.correct : [e.options.findIndex((_, i) => !e.correct.includes(i))];
      for (const i of indices) await page.locator(`input[name="etape${k}"][value="${i}"]`).check();
      await page.getByRole('button', { name: /Valider (cette|la dernière) étape/ }).click();
    }
    return q;
  }
  const indices = juste ? q.correct : [q.options.findIndex((_, i) => !q.correct.includes(i))];
  for (const i of indices) await page.locator(`input[name="reponse"][value="${i}"]`).check();
  return q;
}

/** Répond et valide en mode entraînement. */
export async function repondreEtValider(page, juste = true) {
  const q = await repondre(page, juste);
  if (q.type !== 'scenario') await page.getByRole('button', { name: 'Valider ma réponse' }).click();
  await expect(page.locator('.feedback').last()).toBeVisible();
  return q;
}

export async function suivante(page) {
  const fin = page.getByRole('button', { name: 'Voir le bilan de la série' });
  if (await fin.count()) { await fin.click(); return false; }
  await page.getByRole('button', { name: 'Question suivante' }).click();
  return true;
}
