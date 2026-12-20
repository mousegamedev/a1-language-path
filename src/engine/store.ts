import type { ItemState, SaveState } from '../types';
import { LI } from '../lang';

const KEY = LI.saveKey;
const DAY = 86_400_000;

/** Leitner-style expanding intervals in days, by box. */
export const INTERVALS = [0, 1, 2, 4, 8, 16, 35, 70];

function fresh(): SaveState {
  return {
    version: 1,
    xp: 0,
    daily: {},
    streak: 0,
    bestStreak: 0,
    lastDay: null,
    lessons: {},
    units: {},
    stories: {},
    items: {},
    answers: { total: 0, correct: 0 },
    seconds: 0,
    settings: { sound: true, rate: 0.9, speaking: true, unlockAll: false, dailyGoal: 30, autoplay: true },
  };
}

function load(): SaveState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const s = JSON.parse(raw) as SaveState;
    const f = fresh();
    return { ...f, ...s, settings: { ...f.settings, ...s.settings } };
  } catch {
    return fresh();
  }
}

export const state: SaveState = load();
const listeners = new Set<() => void>();

export function onChange(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: progress lives for this visit only */
  }
  listeners.forEach((f) => f());
}

export function dayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function todayXp(): number {
  return state.daily[dayKey()] ?? 0;
}

/** Streak that is still alive (today or yesterday was active). */
export function liveStreak(): number {
  if (!state.lastDay) return 0;
  const today = dayKey();
  const y = dayKey(new Date(Date.now() - DAY));
  return state.lastDay === today || state.lastDay === y ? state.streak : 0;
}

export function addXp(n: number) {
  const today = dayKey();
  const y = dayKey(new Date(Date.now() - DAY));
  if (state.lastDay !== today) {
    state.streak = state.lastDay === y ? state.streak + 1 : 1;
    state.lastDay = today;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  }
  state.xp += n;
  state.daily[today] = (state.daily[today] ?? 0) + n;
  save();
}

export function item(id: string): ItemState | undefined {
  return state.items[id];
}

/** Record a retrieval attempt (spaced repetition update). */
export function review(id: string, ok: boolean) {
  const now = Date.now();
  const it: ItemState = state.items[id] ?? { box: 0, due: 0, seen: 0, right: 0, wrong: 0, last: 0 };
  it.seen++;
  state.answers.total++;
  if (ok) {
    it.right++;
    state.answers.correct++;
    // Only a retrieval at/after the due date counts as a spaced repetition.
    if (now >= it.due) {
      it.box = Math.min(it.box + 1, INTERVALS.length - 1);
      it.due = now + INTERVALS[it.box] * DAY - 3_600_000; // 1h slack so "tomorrow" means tomorrow
    }
  } else {
    it.wrong++;
    it.box = Math.max(0, it.box - 2);
    it.due = now; // due again right away
  }
  it.last = now;
  state.items[id] = it;
}

export function dueIds(now = Date.now()): string[] {
  return Object.entries(state.items)
    .filter(([, s]) => s.due <= now)
    .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)
    .map(([id]) => id);
}

export function weakIds(n: number): string[] {
  return Object.entries(state.items)
    .sort((a, b) => a[1].box - b[1].box || b[1].wrong / (b[1].seen || 1) - a[1].wrong / (a[1].seen || 1))
    .slice(0, n)
    .map(([id]) => id);
}

export function strength(id: string): number {
  const it = state.items[id];
  if (!it) return 0;
  return Math.max(0.08, it.box / (INTERVALS.length - 1));
}

export function resetAll() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  location.reload();
}

export function exportJson(): string {
  return JSON.stringify(state);
}

export function importJson(raw: string) {
  const s = JSON.parse(raw) as SaveState;
  if (s.version !== 1) throw new Error('Unknown save format');
  localStorage.setItem(KEY, raw);
  location.reload();
}
