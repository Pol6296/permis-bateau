export const LEVELS = {
  1: {name:'Débutant', advice:'Prenez le temps de lire les leçons, puis consolidez les repères essentiels.'},
  2: {name:'Initié', advice:'Enchaînez les situations concrètes et revenez sur les thèmes qui vous résistent.'},
  3: {name:'Expert', advice:'Travaillez les situations complexes et la précision de vos décisions.'}
};
export const STORAGE_KEY = 'cap-au-large.v1';
export function freshState() {
  return {version:1, name:'', level:1, chosen:false, completed:{}, answers:{}, favorites:[], history:[], session:null, lastLesson:null};
}
export function readState(storage) {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    if (saved?.version === 1 && [1,2,3].includes(saved.level) && Array.isArray(saved.history) && Array.isArray(saved.favorites) && saved.answers && saved.completed) return {...freshState(), ...saved};
  } catch { /* a fresh profile remains usable */ }
  return freshState();
}
export function writeState(storage, state) { storage.setItem(STORAGE_KEY, JSON.stringify(state)); }
export function isCorrect(answer, correct) {
  return Array.isArray(answer) && answer.length === correct.length && new Set(answer).size === correct.length && correct.every(index => answer.includes(index));
}
export function shuffled(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function stats(state, moduleId) {
  const records = Object.values(state.answers).filter(record => record.module === moduleId);
  return {count:records.length, correct:records.filter(record => record.correct).length, percent:records.length ? Math.round(records.filter(record => record.correct).length / records.length * 100) : null};
}
export function recommendedModule(state, modules) {
  const weak = modules.flatMap(module => {
    const result = stats(state,module.id);
    return result.count && result.percent < 75 ? [{module,result}] : [];
  }).sort((a,b) => a.result.percent - b.result.percent);
  if (weak.length) return weak[0].module;
  return modules.find(module => module.lessons.some(lesson => !state.completed[lesson.id])) || modules.slice().sort((a,b) => (stats(state,a.id).percent ?? -1) - (stats(state,b.id).percent ?? -1))[0];
}
export function makeQuestionSet({questions, modules, state, mode, moduleId, difficulty, random = Math.random}) {
  const pool = moduleId ? questions.filter(question => question.module === moduleId) : questions;
  if (mode === 'review') {
    return shuffled(pool.filter(question => state.answers[question.id]?.correct === false), random).slice(0,20);
  }
  if (mode === 'practice') {
    const target = difficulty || state.level;
    return shuffled(pool,random).sort((a,b) => {
      const priority = question => Math.abs(question.difficulty-target)*3 + (state.answers[question.id]?.correct === false ? -2 : state.answers[question.id]?.correct ? 1 : 0);
      return priority(a) - priority(b);
    }).slice(0,10);
  }
  const size = mode === 'diagnostic' ? modules.length : 40;
  const previous = [...state.history].reverse().find(entry => entry.mode === mode);
  const previousIds = new Set(previous?.ids || []);
  const ordered = shuffled(pool,random).sort((a,b) => Number(previousIds.has(a.id))-Number(previousIds.has(b.id)));
  const selected = [];
  // Every theme contributes before additional questions are drawn.
  for (const module of shuffled(modules,random)) {
    const candidates = ordered.filter(question => question.module === module.id);
    if (mode === 'diagnostic') candidates.sort((a,b) => Math.abs(a.difficulty-2)-Math.abs(b.difficulty-2));
    if (candidates.length) selected.push(candidates[0]);
  }
  if (mode !== 'diagnostic') {
    const tiers = [1,2,3];
    for (let i = selected.length; i < size; i++) {
      const remaining = ordered.filter(question => !selected.includes(question));
      const next = remaining.find(question => question.difficulty === tiers[i % 3]) || remaining[0];
      if (!next) break;
      selected.push(next);
    }
  }
  return shuffled(selected,random).slice(0,size);
}
export function createSession(mode, questions, moduleId = null, difficulty = null) {
  return {mode,moduleId,difficulty,ids:questions.map(question=>question.id),answers:{},position:0,checked:{},startedAt:Date.now()};
}
export function recordAnswer(state, question, answer) {
  const correct = isCorrect(answer,question.correct);
  const previous = state.answers[question.id];
  state.answers[question.id] = {module:question.module,correct,attempts:(previous?.attempts || 0)+1,date:Date.now()};
  return correct;
}
export function scoreSession(session, questions) {
  const byId = new Map(questions.map(question=>[question.id,question]));
  const results = session.ids.map(id=>({id, correct:isCorrect(session.answers[id],byId.get(id).correct),module:byId.get(id).module}));
  return {correct:results.filter(result=>result.correct).length,total:results.length,results};
}
export function finishSession(state, questions) {
  const session = state.session;
  const score = scoreSession(session,questions);
  const byId = new Map(questions.map(question=>[question.id,question]));
  for (const id of session.ids) if (!session.checked[id]) recordAnswer(state,byId.get(id),session.answers[id] || []);
  const entry = {...score,mode:session.mode,ids:[...session.ids],answers:structuredClone(session.answers),date:Date.now(),duration:Math.floor((Date.now()-session.startedAt)/1000)};
  if (session.mode === 'diagnostic') {
    const ratio = score.correct/score.total;
    state.level = ratio >= .85 ? 3 : ratio >= .55 ? 2 : 1;
    state.chosen = true;
  }
  state.history.push(entry);
  state.session = null;
  return entry;
}
export function validateContent({modules,glossary,questions,sources,demarches,visuals}) {
  const errors = [];
  const seen = new Set();
  const checkId = id => { if (!id || seen.has(id)) errors.push(`Identifiant manquant ou doublon : ${id}`); seen.add(id); };
  const checkSource = source => { for (const key of Array.isArray(source) ? source : [source]) if (!sources[key]) errors.push(`Source inconnue : ${key}`); };
  const checkVisual = visual => { if (visual && !visuals[visual]) errors.push(`Visuel inconnu : ${visual}`); };
  const moduleIds = new Set(modules.map(module=>module.id));
  for (const module of modules) {
    checkId(module.id);
    if (!module.lessons?.length) errors.push(`Module vide : ${module.id}`);
    for (const lesson of module.lessons) {checkId(lesson.id);checkSource(lesson.source);checkVisual(lesson.visual);if(!lesson.sections?.length) errors.push(`Leçon vide : ${lesson.id}`);}
  }
  for (const term of glossary) { if (!moduleIds.has(term.module) || !term.definition) errors.push(`Glossaire : ${term.term}`); checkVisual(term.visual); }
  for (const question of questions) {
    checkId(question.id); checkSource(question.source); checkVisual(question.visual);
    if (!moduleIds.has(question.module) || ![1,2,3].includes(question.difficulty) || !question.prompt || !question.explanation || !Array.isArray(question.options) || question.options.length < 2 || !question.correct?.length || new Set(question.correct).size !== question.correct.length || question.correct.some(index => !Number.isInteger(index) || index < 0 || index >= question.options.length)) errors.push(`Question incorrecte : ${question.id}`);
  }
  for (const item of demarches) checkSource(item.source);
  if (questions.length < 80) errors.push('La banque doit contenir au moins 80 questions.');
  for (const module of modules) if (!questions.some(question=>question.module===module.id)) errors.push(`Thème sans question : ${module.id}`);
  if (errors.length) throw new Error(errors.join('\n'));
}
