import type { Lesson, LessonState, Unit } from '../types';
import { UNITS } from '../data/course';
import { state } from '../engine/store';

export function ls(id: string): LessonState {
  return state.lessons[id] ?? { level: 0, best: 0 };
}

export function unitLessonsDone(u: Unit) {
  return u.lessons.every((l) => ls(l.id).level >= 1);
}

export function unitPassed(u: Unit) {
  return !!state.units[u.n]?.passed;
}

export function unitUnlocked(u: Unit) {
  if (state.settings.unlockAll || u.n === UNITS[0].n) return true;
  const prev = UNITS[UNITS.indexOf(u) - 1];
  return !!prev && unitPassed(prev);
}

export function lessonUnlocked(u: Unit, l: Lesson) {
  if (!unitUnlocked(u)) return false;
  if (state.settings.unlockAll) return true;
  const i = u.lessons.indexOf(l);
  return i === 0 || ls(u.lessons[i - 1].id).level >= 1;
}

export function storyUnlocked(u: Unit) {
  return unitUnlocked(u) && (state.settings.unlockAll || unitLessonsDone(u));
}

export function checkpointUnlocked(u: Unit) {
  return storyUnlocked(u);
}

/** The next thing to do on the path. */
export function nextStep(): { unit: Unit; kind: 'lesson' | 'story' | 'checkpoint'; lesson?: Lesson } | null {
  for (const u of UNITS) {
    if (!unitUnlocked(u)) return null;
    for (const l of u.lessons) if (ls(l.id).level < 1) return { unit: u, kind: 'lesson', lesson: l };
    if (u.story && !state.stories[u.n]) return { unit: u, kind: 'story' };
    if (!unitPassed(u)) return { unit: u, kind: 'checkpoint' };
  }
  return null;
}

export function unitProgress(u: Unit) {
  const parts = u.lessons.length + (u.story ? 1 : 0) + 1;
  const done = u.lessons.filter((l) => ls(l.id).level >= 1).length + (u.story && state.stories[u.n] ? 1 : 0) + (unitPassed(u) ? 1 : 0);
  return done / parts;
}
