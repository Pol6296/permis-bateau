// Parcours complets d’un apprenant : novice, révision adaptative, reprise, examens, niveaux, diagnostic.
import { test, expect } from '@playwright/test';
import { etat, surveiller, profilPret, repondre, repondreEtValider, suivante, questionCourante, parId, modules, questions } from './aide.js';

test('novice : bienvenue, première leçon, exercice avec erreur, bilan, révision adaptative', async ({ page }) => {
  const erreurs = surveiller(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Apprendre à naviguer, pas à pas.' })).toBeVisible();
  await page.getByLabel(/Votre prénom/).fill('Jean');
  await page.getByRole('radio', { name: /Je découvre la navigation/ }).check();
  await page.getByRole('button', { name: 'Commencer mon parcours' }).click();

  // Première leçon du premier module.
  const l1 = modules[0].lecons[0];
  await expect(page.getByRole('heading', { level: 1, name: l1.titre })).toBeVisible();
  expect(page.url()).toContain(`#/lecon/${l1.id}`);
  // Un terme du glossaire s’ouvre sans quitter la page, s’il y en a un.
  const terme = page.locator('.lesson-body a.term').first();
  if (await terme.count()) {
    await terme.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('dialog').getByRole('button', { name: 'Fermer' }).click();
    expect(page.url()).toContain('#/lecon/');
  }
  await page.getByRole('button', { name: /Je m’exerce/ }).click();
  await expect(page.getByText(/Question 1 sur \d+/)).toBeVisible();

  // Valider sans réponse : message d’erreur.
  if ((await questionCourante(page)).type !== 'scenario') {
    await page.getByRole('button', { name: 'Valider ma réponse' }).click();
    await expect(page.locator('.field-error:visible')).toBeVisible();
  }
  // Une erreur volontaire, puis des bonnes réponses.
  const ratee = await repondreEtValider(page, false);
  await expect(page.locator('.feedback--ko').last()).toContainText('Pas tout à fait');
  let encore = await suivante(page);
  while (encore) { await repondreEtValider(page, true); encore = await suivante(page); }

  await expect(page.getByRole('heading', { level: 1, name: /Série terminée/ })).toBeVisible();
  const e1 = await etat(page);
  expect(e1.lecons[l1.id].terminee).toBe(true);
  expect(e1.reponses[ratee.id].dernier).toBe(false);
  expect(e1.historique).toHaveLength(1);

  // Révision : la question ratée revient et se corrige.
  await page.getByRole('button', { name: /Revoir mes 1 erreur/ }).click();
  const s = (await etat(page)).session;
  expect(s.mode).toBe('revision');
  expect(s.ids).toEqual([ratee.id]);
  await repondreEtValider(page, true);
  await page.getByRole('button', { name: 'Voir le bilan de la série' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Série terminée : 1 sur 1' })).toBeVisible();
  expect((await etat(page)).reponses[ratee.id].dernier).toBe(true);

  // Le cours montre la leçon lue ; l’accueil propose la suite du parcours.
  await page.goto(`/#/cours/${modules[0].id}`);
  await expect(page.locator('.lesson-item.is-done')).toHaveCount(1);
  await page.goto('/#/accueil');
  await expect(page.getByRole('heading', { level: 1, name: 'Bonjour Jean.' })).toBeVisible();
  await expect(page.getByRole('link', { name: `Lire : ${modules[0].lecons[1].titre}` })).toBeVisible();
  expect(erreurs).toEqual([]);
});

test('reprise : rechargement, quitter et reprendre, abandon', async ({ page }) => {
  const erreurs = surveiller(page);
  await profilPret(page);
  await page.goto('/#/exercices');
  await page.getByRole('button', { name: 'Commencer' }).click();
  await repondreEtValider(page, true);
  await suivante(page);
  const q2 = await repondre(page, true);
  await page.reload();
  await expect(page.getByText('Question 2 sur 10')).toBeVisible();
  await page.getByRole('button', { name: 'Quitter et reprendre plus tard' }).click();
  await expect(page.getByText('Reprendre là où vous en étiez')).toBeVisible();
  await page.getByRole('link', { name: 'Reprendre ma série' }).click();
  await expect(page.getByText('Question 2 sur 10')).toBeVisible();
  expect((await questionCourante(page)).id).toBe(q2.id);
  await page.getByRole('button', { name: 'Abandonner la série' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Abandonner' }).click();
  await expect(page).toHaveURL(/#\/exercices/);
  expect((await etat(page)).session).toBeNull();
  // La question corrigée avant l’abandon reste comptée.
  expect(Object.keys((await etat(page)).reponses)).toHaveLength(1);
  expect(erreurs).toEqual([]);
});

async function passerExamen(page, { bonnes, total = 40, bouton = 'Commencer un examen blanc', sansRetour = false }) {
  await page.goto('/#/examens');
  await page.getByRole('button', { name: bouton }).click();
  for (let i = 0; i < total; i++) {
    await expect(page.getByText(`Question ${i + 1} sur ${total}`)).toBeVisible();
    if (sansRetour) await expect(page.getByRole('button', { name: 'Question précédente' })).toHaveCount(0);
    if (i < bonnes) await repondre(page, true); else await repondre(page, false);
    await page.getByRole('button', { name: i === total - 1 ? 'Remettre mes réponses' : 'Question suivante' }).click();
  }
}

test('examen blanc : 40 questions, correction à la remise, seuil 35/40, bilan et historique', async ({ page }) => {
  const erreurs = surveiller(page);
  await profilPret(page, { niveau: 2 });
  await page.goto('/#/examens');
  await expect(page.getByText(/outils d’entraînement/)).toBeVisible();
  await page.getByRole('radio', { name: /Sans chronomètre/ }).first().check();

  // Navigation arrière et remise avec une question vide : confirmation.
  await page.getByRole('button', { name: 'Commencer un examen blanc' }).click();
  const s0 = (await etat(page)).session;
  expect(s0.ids).toHaveLength(40);
  expect(new Set(s0.ids.map(id => parId.get(id).type)).size).toBeLessThanOrEqual(3);
  await page.getByRole('button', { name: 'Abandonner l’examen' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Abandonner' }).click();

  await passerExamen(page, { bonnes: 35 });
  await expect(page.getByRole('heading', { level: 1, name: /Réussi/ })).toBeVisible();
  await expect(page.locator('.lede')).toContainText('35 bonnes réponses sur 40');
  await expect(page.getByRole('heading', { name: 'Thèmes à retravailler' })).toBeVisible();
  await expect(page.locator('section:has(#err) .review-item.is-ko')).toHaveCount(5);

  await passerExamen(page, { bonnes: 34 });
  await expect(page.getByRole('heading', { level: 1, name: /Pas encore réussi/ })).toBeVisible();
  await expect(page.locator('.lede')).toContainText('34 bonnes réponses sur 40');
  // Revoir les erreurs depuis le bilan lance une révision des 6 erreurs.
  await page.getByRole('button', { name: /Revoir mes 6 erreurs/ }).click();
  expect((await etat(page)).session.ids).toHaveLength(6);
  await page.getByRole('button', { name: 'Abandonner la série' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Abandonner' }).click();

  const e = await etat(page);
  expect(e.historique.filter(h => h.mode === 'examen').map(h => [h.juste, h.reussi])).toEqual([[35, true], [34, false]]);
  await page.goto('/#/tableau');
  await expect(page.getByRole('img', { name: /Vos scores aux examens/ })).toBeVisible();
  expect(erreurs).toEqual([]);
});

test('examen final : sans retour, chronomètre par question, remise automatique au temps écoulé', async ({ page }) => {
  const erreurs = surveiller(page);
  await page.clock.install();
  await profilPret(page, { niveau: 3 });
  await page.goto('/#/examens');
  await page.getByRole('radio', { name: /20 secondes par question/ }).last().check();
  await page.getByRole('button', { name: 'Commencer l’examen final' }).click();
  await expect(page.getByText('Question 1 sur 40')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Question précédente' })).toHaveCount(0);
  await expect(page.locator('#chrono')).toContainText('pour cette question');
  await repondre(page, true);
  await page.clock.runFor(21_000);
  await expect(page.getByText('Question 2 sur 40')).toBeVisible();
  const s = (await etat(page)).session;
  expect(Object.keys(s.reponses)).toHaveLength(1);
  // Reprise après rechargement : on reste sur la même question.
  await page.reload();
  await expect(page.getByText('Question 2 sur 40')).toBeVisible();
  expect(erreurs).toEqual([]);
});

test('examen blanc chronométré : le temps restant est conservé au rechargement', async ({ page }) => {
  await page.clock.install();
  await profilPret(page, { niveau: 2 });
  await page.goto('/#/examens');
  await page.getByRole('radio', { name: /30 minutes/ }).first().check();
  await page.getByRole('button', { name: 'Commencer un examen blanc' }).click();
  await page.clock.runFor(65_000);
  await expect(page.locator('#chrono')).toContainText('28:5');
  await page.reload();
  await expect(page.locator('#chrono')).toContainText('28:5');
  // Temps écoulé : remise automatique.
  await page.clock.runFor(30 * 60_000);
  await expect(page.getByRole('heading', { level: 1, name: /Pas encore réussi/ })).toBeVisible();
});

test('niveaux : la difficulté des séries et les aides changent vraiment', async ({ page }) => {
  const moyennes = {};
  for (const niveau of [1, 2, 3]) {
    let somme = 0, n = 0;
    await profilPret(page, { niveau });
    for (let essai = 0; essai < 3; essai++) {
      await page.goto('/#/exercices');
      await page.getByRole('button', { name: 'Commencer' }).click();
      const s = (await etat(page)).session;
      for (const id of s.ids) { somme += parId.get(id).difficulte; n++; }
      const q = await questionCourante(page);
      const aide = page.getByText(/Besoin d’un rappel/);
      if (niveau === 1 && q.lecon) await expect(aide).toBeVisible(); else await expect(aide).toHaveCount(0);
      await page.evaluate(k => { const e = JSON.parse(localStorage.getItem(k)); e.session = null; localStorage.setItem(k, JSON.stringify(e)); }, 'cap-au-large.v2');
    }
    moyennes[niveau] = somme / n;
  }
  expect(moyennes[1]).toBeLessThan(moyennes[2]);
  expect(moyennes[2]).toBeLessThan(moyennes[3]);
  // Le profil modifie le niveau.
  await page.goto('/#/profil');
  await page.getByRole('radio', { name: /^Initié/ }).check();
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page.getByText('Enregistré sur cet appareil.')).toBeVisible();
  expect((await etat(page)).profil.niveau).toBe(2);
});

test('diagnostic facultatif : bilan par module et niveau conseillé appliqué', async ({ page }) => {
  const erreurs = surveiller(page);
  await page.goto('/');
  await page.getByRole('button', { name: /court diagnostic/ }).click();
  await page.getByRole('button', { name: 'Commencer le diagnostic' }).click();
  const s = (await etat(page)).session;
  expect(new Set(s.ids.map(id => parId.get(id).module)).size).toBe(modules.length);
  for (let i = 0; i < s.ids.length; i++) {
    await repondre(page, true);
    await page.getByRole('button', { name: i === s.ids.length - 1 ? 'Voir mon bilan' : 'Question suivante' }).click();
  }
  await expect(page.getByRole('heading', { level: 1, name: 'Votre diagnostic' })).toBeVisible();
  await expect(page.getByText(/Niveau conseillé\s:\s*expert/)).toBeVisible();
  const e = await etat(page);
  expect(e.profil.niveau).toBe(3);
  expect(e.profil.diagnosticFait).toBe(true);
  expect(erreurs).toEqual([]);
});

test('scénarios et associations : correction étape par étape', async ({ page }) => {
  await profilPret(page);
  for (const format of ['scenario', 'association']) {
    if (!questions.some(q => q.type === format)) continue;
    await page.goto('/#/exercices');
    await page.getByLabel('Format').selectOption(format);
    await page.getByRole('button', { name: 'Commencer' }).click();
    const q = await questionCourante(page);
    expect(q.type).toBe(format);
    await repondre(page, false);
    if (format === 'association') await page.getByRole('button', { name: 'Valider ma réponse' }).click();
    await expect(page.locator('.feedback--ko').first()).toBeVisible();
    expect((await etat(page)).reponses[q.id].dernier).toBe(false);
    await page.getByRole('button', { name: 'Abandonner la série' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Abandonner' }).click();
  }
});
