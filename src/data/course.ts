import type { Conj, Fill, Lesson, Sentence, Unit, Word } from '../types';
import { units1 } from './units1';
import { units2 } from './units2';
import { units3 } from './units3';
import { ru1 } from './ru1';
import { ru2 } from './ru2';
import { ru3 } from './ru3';
import { LANG } from '../lang';

const MAX_NEW_WORDS = 6;

function split<T>(a: T[], parts: number): T[][] {
  const out: T[][] = Array.from({ length: parts }, () => []);
  a.forEach((x, i) => out[Math.floor((i * parts) / a.length)].push(x));
  return out;
}

/**
 * Keep every session small: a book lesson with many new words becomes
 * several short parts (at most 6 new words each).
 */
function splitLesson(l: Lesson): Lesson[] {
  const n = Math.ceil(l.words.length / MAX_NEW_WORDS);
  if (n <= 1) return [l];
  const words = split(l.words, n);
  const sentences = split(l.sentences, n);
  const fills = split(l.fills, n);
  const conjFirst = l.tips.length <= 1;
  return words.map((w, i) => ({
    ...l,
    id: `${l.id}${'abcd'[i]}`,
    title: `${l.title} (${i + 1}/${n})`,
    words: w,
    sentences: sentences[i],
    fills: fills[i],
    tips: i === n - 1 ? l.tips.slice(i) : l.tips[i] ? [l.tips[i]] : [],
    conj: (conjFirst ? i === 0 : i === n - 1) ? l.conj : [],
    dialogues: i === n - 1 ? l.dialogues : [],
  }));
}

const SOURCE = LANG === 'ru' ? [...ru1, ...ru2, ...ru3] : [...units1, ...units2, ...units3];

export const UNITS: Unit[] = SOURCE.map((u) => ({ ...u, lessons: u.lessons.flatMap(splitLesson) }));

export interface Ref {
  unit: Unit;
  lesson: Lesson;
}

export const wordById = new Map<string, Word & Ref>();
export const sentenceById = new Map<string, Sentence & Ref>();
export const fillById = new Map<string, { fill: Fill; idx: number } & Ref>();
export const conjById = new Map<string, Conj & Ref>();
export const lessonById = new Map<string, Ref>();

export const ALL_WORDS: Word[] = [];
export const ALL_SENTENCES: Sentence[] = [];

for (const unit of UNITS) {
  for (const lesson of unit.lessons) {
    lessonById.set(lesson.id, { unit, lesson });
    for (const w of lesson.words) {
      if (!wordById.has(w.id)) {
        wordById.set(w.id, { ...w, unit, lesson });
        ALL_WORDS.push(w);
      }
    }
    for (const s of lesson.sentences) {
      if (!sentenceById.has(s.id)) {
        sentenceById.set(s.id, { ...s, unit, lesson });
        ALL_SENTENCES.push(s);
      }
    }
    lesson.fills.forEach((fill, idx) => fillById.set(fillId(lesson.id, idx), { fill, idx, unit, lesson }));
    for (const c of lesson.conj) if (!conjById.has(conjId(c))) conjById.set(conjId(c), { ...c, unit, lesson });
  }
}

export function fillId(lessonId: string, idx: number) {
  return `f:${lessonId}:${idx}`;
}
export function conjId(c: Conj) {
  return `c:${c.verb}`;
}

export function unitWords(u: Unit): Word[] {
  return u.lessons.flatMap((l) => l.words);
}

export function allConj(): Conj[] {
  return [...conjById.values()];
}

// ---------- Glossary for tap-to-hint ----------

const PERSONS = ['I', 'you', 'he/she/it', 'we', 'you (pl.)', 'they'];

const BASE: Record<string, string> = {
  i: 'and', a: 'and / while', ale: 'but', w: 'in', we: 'in', z: 'from / with', ze: 'from / with', na: 'on / to / for',
  do: 'to', to: 'this / it', nie: 'no / not', tak: 'yes', czy: 'question word / or', jak: 'how', co: 'what',
  kto: 'who', gdzie: 'where', skąd: 'where from', się: 'oneself (reflexive)', bardzo: 'very', też: 'also / too',
  on: 'he', ona: 'she', ono: 'it', my: 'we', wy: 'you (plural)', oni: 'they (m.)', one: 'they', ja: 'I', ty: 'you',
  moja: 'my', moje: 'my', mój: 'my', moi: 'my', twoja: 'your', twoje: 'your', twój: 'your', jego: 'his', jej: 'her',
  nasz: 'our', nasza: 'our', nasze: 'our', ich: 'their', dla: 'for', bez: 'without', po: 'after / in (a language)',
  od: 'from', o: 'at / about', za: 'too / for / behind', więc: 'so', że: 'that', żeby: 'in order to', bo: 'because',
  dzisiaj: 'today', jutro: 'tomorrow', teraz: 'now', tu: 'here', tam: 'there', pan: 'sir / you (m.)', pani: 'madam / you (f.)',
  państwo: 'ladies and gentlemen', jest: 'is', są: 'are', ten: 'this (m.)', ta: 'this (f.)', te: 'these', tamten: 'that',
  dużo: 'a lot', mało: 'little', trochę: 'a bit', może: 'maybe / can', proszę: 'please', dziękuję: 'thank you',
  ulubiony: 'favourite', ulubiona: 'favourite', ulubione: 'favourite', mam: 'I have', masz: 'you have', ma: 'has',
  imię: 'first name', rano: 'in the morning', wieczorem: 'in the evening', często: 'often', nigdy: 'never', zawsze: 'always',
  jeszcze: 'still / more', raz: 'once', razy: 'times', polsku: 'Polish (po polsku)', polskiego: 'Polish (genitive)',
  ulica: 'street', numer: 'number', lekcję: 'lesson (acc.)', mamy: 'we have / mum’s', wszystko: 'everything',
};

const BASE_RU: Record<string, string> = {
  и: 'and', а: 'and / but / while', но: 'but', в: 'in / to', во: 'in / to', на: 'on / at / to', с: 'with / from', со: 'with',
  к: 'to (someone)', у: 'at / by (у меня = I have)', из: 'from', о: 'about', об: 'about', по: 'along / in (a language)', для: 'for', без: 'without',
  это: 'this / it is', не: 'not', нет: 'no / there is no', да: 'yes', как: 'how', что: 'what / that', кто: 'who', где: 'where',
  куда: 'where to', откуда: 'where from', когда: 'when', почему: 'why', потому: 'because (потому что)', очень: 'very', тоже: 'also / too', ещё: 'still / more',
  я: 'I', ты: 'you', он: 'he', она: 'she', оно: 'it', мы: 'we', вы: 'you (pl. / formal)', они: 'they',
  меня: 'me', тебя: 'you', его: 'him / his', её: 'her', нас: 'us', вас: 'you', их: 'them / their', мне: 'to me', тебе: 'to you',
  мой: 'my', моя: 'my', моё: 'my', мои: 'my', твой: 'your', твоя: 'your', наш: 'our', наша: 'our', ваш: 'your', ваша: 'your',
  сегодня: 'today', завтра: 'tomorrow', вчера: 'yesterday', сейчас: 'now', здесь: 'here', тут: 'here', там: 'there',
  есть: 'there is / to eat', много: 'a lot', мало: 'little', немного: 'a bit', пожалуйста: 'please', спасибо: 'thank you',
  любимый: 'favourite', любимая: 'favourite', любимое: 'favourite', часто: 'often', никогда: 'never', всегда: 'always', иногда: 'sometimes',
  утром: 'in the morning', вечером: 'in the evening', днём: 'in the afternoon', ночью: 'at night', всё: 'everything', все: 'everyone',
  уже: 'already', только: 'only', или: 'or', если: 'if', чтобы: 'in order to', так: 'so', хорошо: 'well / good', плохо: 'badly',
  русски: 'Russian (по-русски)', русский: 'Russian', этот: 'this (m.)', эта: 'this (f.)', эти: 'these',
};

export const glossary = new Map<string, string>(Object.entries(LANG === 'ru' ? BASE_RU : BASE));

function addGloss(form: string, gloss: string) {
  const k = form.toLowerCase();
  if (!glossary.has(k)) glossary.set(k, gloss);
}

for (const w of ALL_WORDS) {
  for (const p of w.pl) {
    const clean = p.replace(/[?.!…,]/g, '').trim().toLowerCase();
    if (!clean.includes(' ')) addGloss(clean, w.en[0]);
  }
}
for (const c of conjById.values()) {
  c.forms.forEach((f, i) => {
    const main = f.split(' ')[0];
    addGloss(main, `${PERSONS[i]} — ${c.en.replace(/^to /, '')} (${c.verb})`);
  });
}

export function gloss(token: string): string | undefined {
  const k = token.replace(/[?.!…,„”"():;«»]/g, '').toLowerCase();
  return glossary.get(k);
}
