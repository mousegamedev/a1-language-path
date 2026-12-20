// ---------- Course content ----------

export interface Word {
  id: string;
  /** Polish forms; [0] is shown, all are accepted when typing. */
  pl: string[];
  /** English meanings; [0] is shown, all are accepted when typing. */
  en: string[];
  emoji?: string;
  note?: string;
}

export interface Sentence {
  id: string;
  pl: string[];
  en: string[];
}

export interface Fill {
  /** Text containing ___ where the answer goes. */
  text: string;
  answer: string;
  options: string[];
  en?: string;
}

export interface Conj {
  verb: string;
  en: string;
  /** ja, ty, on/ona/ono, my, wy, oni/one */
  forms: [string, string, string, string, string, string];
}

export interface DialogueLine {
  who: string;
  pl: string;
  en: string;
  /** If present, the learner must pick this line from options. */
  wrong?: string[];
}

export interface Dialogue {
  title: string;
  lines: DialogueLine[];
}

export interface Tip {
  title: string;
  html: string;
}

export interface Story {
  title: string;
  lines: { pl: string; en: string }[];
  /** True/false statements about the story. */
  checks: { pl: string; en: string; answer: boolean }[];
}

export type ToolId = 'alphabet' | 'numbers' | 'bignumbers' | 'clock' | 'conjugation';

export interface Lesson {
  id: string;
  title: string;
  goal: string;
  icon: string;
  words: Word[];
  sentences: Sentence[];
  fills: Fill[];
  conj: Conj[];
  dialogues: Dialogue[];
  tips: Tip[];
}

export interface Unit {
  n: number;
  pl: string;
  en: string;
  color: string;
  icon: string;
  can: string[];
  lessons: Lesson[];
  story?: Story;
  tools: ToolId[];
}

// ---------- Exercises ----------

export type Ex =
  | { kind: 'tip'; tip: Tip }
  | { kind: 'teach'; word: Word }
  | { kind: 'mcq'; mode: 'pl2en' | 'en2pl'; word: Word; options: Word[] }
  | { kind: 'image'; word: Word; options: Word[] }
  | { kind: 'listen'; word: Word; options: Word[] }
  | { kind: 'listenType'; word: Word }
  | { kind: 'type'; word: Word }
  | { kind: 'match'; words: Word[] }
  | { kind: 'build'; mode: 'pl2en' | 'en2pl' | 'listen'; s: Sentence; bank: string[] }
  | { kind: 'typeSentence'; mode: 'en2pl' | 'dictation'; s: Sentence }
  | { kind: 'fill'; fill: Fill; lessonId: string; idx: number }
  | { kind: 'conjMatch'; c: Conj }
  | { kind: 'conjPick'; c: Conj; person: number }
  | { kind: 'conjType'; c: Conj; person: number }
  | { kind: 'dialogue'; d: Dialogue }
  | { kind: 'speak'; s: Sentence | Word }
  | { kind: 'story'; story: Story }
  | { kind: 'truefalse'; story: Story; idx: number };

export interface Result {
  correct: boolean;
  /** e.g. "Mind the accents: ..." */
  note?: string;
  /** Correct answer to show. */
  answer?: string;
  answerAudio?: string;
  explain?: string;
  /** SRS item ids touched, with whether each was right. */
  items: { id: string; ok: boolean }[];
  skipped?: boolean;
}

// ---------- Saved progress ----------

export interface ItemState {
  box: number;
  due: number;
  seen: number;
  right: number;
  wrong: number;
  last: number;
}

export interface LessonState {
  level: number; // 0..3 completions counted toward crowns
  best: number; // best accuracy 0..1
}

export interface Settings {
  sound: boolean;
  rate: number;
  speaking: boolean;
  unlockAll: boolean;
  dailyGoal: number;
  autoplay: boolean;
}

export interface SaveState {
  version: 1;
  xp: number;
  daily: Record<string, number>;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  lessons: Record<string, LessonState>;
  units: Record<number, { passed: boolean; score: number }>;
  stories: Record<number, boolean>;
  items: Record<string, ItemState>;
  answers: { total: number; correct: number };
  seconds: number;
  settings: Settings;
}
