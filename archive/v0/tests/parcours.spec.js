import { test, expect } from '@playwright/test';
import { questions, modules, glossary } from '../content.js';
const byId = new Map(questions.map(q=>[q.id,q]));
const current = page=>page.evaluate(()=>JSON.parse(localStorage.getItem('cap-au-large.v1')));
const choose = async(page,correct=true)=>{
  const state=await current(page),q=byId.get(state.session.ids[state.session.position]);
  const indices=correct?q.correct:[q.options.findIndex((_,index)=>!q.correct.includes(index))];
  for(const index of indices)await page.locator(`input[name="answer"][value="${index}"]`).check();
  return q;
};
test('parcours novice, correction, reprise, révision, examens et historique',async({page})=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');await expect(page.getByRole('heading',{name:'Prenez le large, à votre rythme.'})).toBeVisible();
  await page.getByRole('link',{name:'Choisir mon niveau'}).click();await page.getByLabel('Votre prénom').fill('Jean');await page.getByRole('button',{name:'Enregistrer'}).click();
  await expect(page.getByRole('heading',{name:'Bonjour Jean.'})).toBeVisible();
  await page.getByRole('link',{name:'Continuer mon parcours'}).click();await page.getByRole('button',{name:'Marquer comme terminée'}).click();await expect(page.getByRole('button',{name:'Leçon terminée'})).toBeVisible();
  await page.goto('/#exercices');await page.getByRole('button',{name:'Commencer',exact:true}).click();
  const wrong=await choose(page,false);await page.getByRole('button',{name:'Valider ma réponse'}).click();await expect(page.getByRole('heading',{name:'À retenir',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Question suivante'}).click();await choose(page);await page.reload();await expect(page.locator('input[name="answer"]:checked')).not.toHaveCount(0);
  await page.getByRole('button',{name:'Quitter et reprendre plus tard'}).click();await page.getByRole('link',{name:'Reprendre ma session'}).click();await expect(page.getByText('Question 2 / 10')).toBeVisible();
  page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:'Abandonner',exact:true}).click();
  await page.getByRole('button',{name:'Réviser mes erreurs'}).click();const revision=await current(page);expect(revision.session.ids).toContain(wrong.id);await choose(page);await page.getByRole('button',{name:'Valider ma réponse'}).click();await page.getByRole('button',{name:'Remettre mes réponses'}).click();await expect(page.getByRole('heading',{name:'1 / 1'})).toBeVisible();
  for(const mode of ['Examen blanc','Bilan final']){await page.goto('/#examens');await page.getByRole('button',{name:mode==='Examen blanc'?'Commencer un examen blanc':'Commencer le bilan final'}).click();for(let i=0;i<40;i++){await choose(page,i<35);await page.getByRole('button',{name:i===39?'Remettre mes réponses':'Question suivante'}).click();}await expect(page.getByRole('heading',{name:'35 / 40'})).toBeVisible();await expect(page.getByText('Objectif de 35/40 atteint.')).toBeVisible();}
  await page.reload();expect((await current(page)).history).toHaveLength(3);await page.goto('/#progression');await expect(page.getByRole('heading',{name:'1 / '+modules.flatMap(m=>m.lessons).length+' leçons terminées'})).toBeVisible();expect(errors).toEqual([]);
});
test('niveaux, glossaire, clavier et absence de débordement à trois tailles',async({page})=>{
 await page.goto('/#profil');for(const level of ['Initié','Expert']){await page.getByRole('radio',{name:new RegExp(level)}).check();await page.getByRole('button',{name:'Enregistrer'}).click();await page.goto('/#exercices');await page.getByRole('button',{name:'Commencer',exact:true}).click();expect((await current(page)).session.ids.every(id=>byId.get(id).difficulty===(level==='Initié'?2:3))).toBeTruthy();page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:'Abandonner',exact:true}).click();await page.goto('/#profil');}
 await page.goto('/#glossaire');await page.getByRole('searchbox').fill(glossary[0].term);await page.getByRole('button',{name:'Favori'}).first().click();await page.getByLabel('Mes favoris uniquement').check();await expect(page.getByRole('button',{name:'Retirer'})).toBeVisible();await page.reload();await page.getByLabel('Mes favoris uniquement').check();await expect(page.getByRole('button',{name:'Retirer'})).toBeVisible();
 for(const width of [375,768,1440]){await page.setViewportSize({width,height:900});for(const url of ['accueil','cours','exercices','examens','glossaire','progression','demarches',`lecon/${modules[0].lessons[0].id}`]){await page.goto('/#'+url);await expect(page.locator('main')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);}await page.goto('/#accueil');await page.screenshot({path:`test-results/accueil-${width}.png`,fullPage:true});}
 await page.goto('/#accueil');await page.keyboard.press('Tab');expect(await page.evaluate(()=>document.activeElement?.tagName)).toBeTruthy();
});
