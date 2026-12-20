import type { Conj, Ex, Lesson, Sentence, Unit, Word } from '../types';
import {
  ALL_SENTENCES, ALL_WORDS, UNITS, conjById, fillById, sentenceById, unitWords, wordById,
} from '../data/course';
import { item, state } from './store';
import { rand, sample, shuffle, tokens } from './text';

// ---------- helpers ----------

function distractors(w: Word, pools: Word[][], n: number, by: 'pl' | 'en', needEmoji = false): Word[] {
  const used = new Set([w[by][0].toLowerCase()]);
  const out: Word[] = [];
  for (const pool of pools) {
    for (const c of shuffle(pool)) {
      if (out.length >= n) return out;
      const key = c[by][0].toLowerCase();
      if (used.has(key) || c.id === w.id) continue;
      if (needEmoji && (!c.emoji || c.emoji === w.emoji)) continue;
      used.add(key);
      out.push(c);
    }
  }
  return out;
}

function poolsFor(l: Lesson, u: Unit): Word[][] {
  return [l.words, unitWords(u), ALL_WORDS];
}

function mcq(w: Word, pools: Word[][], mode: 'pl2en' | 'en2pl'): Ex {
  const opts = distractors(w, pools, 3, mode === 'pl2en' ? 'en' : 'pl');
  return { kind: 'mcq', mode, word: w, options: shuffle([w, ...opts]) };
}

function image(w: Word, pools: Word[][]): Ex | null {
  if (!w.emoji) return null;
  const opts = distractors(w, pools, 3, 'pl', true);
  if (opts.length < 3) return null;
  return { kind: 'image', word: w, options: shuffle([w, ...opts]) };
}

function listen(w: Word, pools: Word[][]): Ex {
  const opts = distractors(w, pools, 3, 'pl');
  return { kind: 'listen', word: w, options: shuffle([w, ...opts]) };
}

const isShort = (w: Word) => w.pl[0].length <= 22;

/** Word bank: answer tokens + distractors (prefer sibling verb forms for Polish). */
function bank(s: Sentence, mode: 'pl2en' | 'en2pl' | 'listen'): string[] {
  const lang = mode === 'pl2en' ? 'en' : 'pl';
  const answer = tokens(s[lang][0]);
  const lower = new Set(answer.map((t) => t.toLowerCase()));
  const extras: string[] = [];
  if (lang === 'pl') {
    for (const t of answer) {
      for (const c of conjById.values()) {
        const i = c.forms.findIndex((f) => f.split(' ')[0] === t.toLowerCase());
        if (i >= 0) {
          const alt = c.forms[(i + 1 + Math.floor(Math.random() * 5)) % 6].split(' ')[0];
          if (!lower.has(alt)) extras.push(alt);
          break;
        }
      }
    }
  }
  const others = shuffle(ALL_SENTENCES.filter((x) => x.id !== s.id)).slice(0, 6);
  for (const o of others) {
    for (const t of tokens(o[lang][0])) {
      const tl = t.toLowerCase();
      if (!lower.has(tl) && !extras.includes(tl)) {
        extras.push(lang === "en" ? t : tl);
        break;
      }
    }
  }
  const nExtra = Math.min(answer.length <= 3 ? 3 : 4, extras.length);
  return shuffle([...answer, ...shuffle(extras).slice(0, nExtra)]);
}

function build(s: Sentence, mode: 'pl2en' | 'en2pl' | 'listen'): Ex {
  return { kind: 'build', mode, s, bank: bank(s, mode) };
}

function conjExercises(c: Conj, level: number): Ex[] {
  const persons = shuffle([0, 1, 2, 3, 4, 5]);
  if (level === 0) return [{ kind: 'conjMatch', c }, { kind: 'conjPick', c, person: persons[0] }, { kind: 'conjPick', c, person: persons[1] }];
  if (level === 1) return [{ kind: 'conjPick', c, person: persons[0] }, { kind: 'conjType', c, person: persons[1] }, { kind: 'conjType', c, person: persons[2] }];
  return persons.slice(0, 3).map((p) => ({ kind: 'conjType', c, person: p }) as Ex);
}

function chunk<T>(a: T[], n: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
  return out;
}

/** Interleave groups so that similar exercise types don't come in long runs. */
function interleave(groups: Ex[][]): Ex[] {
  const qs = groups.map((g) => g.slice()).filter((g) => g.length);
  const out: Ex[] = [];
  while (qs.some((q) => q.length)) {
    for (const q of qs) if (q.length) out.push(q.shift()!);
  }
  return out;
}

// ---------- lessons ----------

export function buildLesson(u: Unit, l: Lesson, level: number): Ex[] {
  const pools = poolsFor(l, u);
  const ex: Ex[] = [];
  const speaking = state.settings.speaking;

  if (level === 0) {
    // 1) Presentation in small chunks of 3 (limits cognitive load), each followed by immediate retrieval.
    l.tips.slice(0, 1).forEach((tip) => ex.push({ kind: 'tip', tip }));
    const chunks = chunk(l.words, 3);
    const seen: Word[] = [];
    chunks.forEach((c, ci) => {
      c.forEach((w) => ex.push({ kind: 'teach', word: w }));
      shuffle(c).forEach((w) => ex.push(image(w, pools) ?? mcq(w, pools, 'pl2en')));
      seen.push(...c);
      if (ci > 0 && ci % 2 === 1) ex.push({ kind: 'match', words: sample(seen, Math.min(5, seen.length)) });
    });
    if (l.words.length >= 4) ex.push({ kind: 'match', words: sample(l.words, Math.min(5, l.words.length)) });
    l.tips.slice(1).forEach((tip) => ex.push({ kind: 'tip', tip }));
    // 2) Practice: interleaved mix.
    const grammar: Ex[] = [
      ...l.conj.flatMap((c) => conjExercises(c, 0)),
      ...l.fills.map((fill, idx) => ({ kind: 'fill', fill, lessonId: l.id, idx }) as Ex),
    ];
    const vocab: Ex[] = [
      ...sample(l.words, 2).map((w) => listen(w, pools)),
      ...sample(l.words, 2).map((w) => mcq(w, pools, 'en2pl')),
      ...sample(l.words.filter(isShort), 1).map((w) => ({ kind: 'type', word: w }) as Ex),
    ];
    const sent: Ex[] = l.sentences.map((s, i) => build(s, i % 3 === 2 ? 'listen' : i % 2 === 0 ? 'pl2en' : 'en2pl'));
    ex.push(...interleave([grammar, sent, vocab]));
    ex.push(...l.dialogues.map((d) => ({ kind: 'dialogue', d }) as Ex));
    if (speaking && l.sentences.length) ex.push({ kind: 'speak', s: rand(l.sentences) });
    return ex;
  }

  if (level === 1) {
    l.words.filter((w) => !item(w.id)).forEach((w) => ex.push({ kind: 'teach', word: w }));
    const vocab: Ex[] = [
      { kind: 'match', words: sample(l.words, Math.min(5, l.words.length)) },
      ...shuffle(l.words).map((w, i) =>
        i % 3 === 0 ? mcq(w, pools, 'en2pl') : i % 3 === 1 ? listen(w, pools) : ({ kind: 'type', word: w } as Ex),
      ),
    ];
    const grammar: Ex[] = [
      ...l.conj.flatMap((c) => conjExercises(c, 1)),
      ...l.fills.map((fill, idx) => ({ kind: 'fill', fill, lessonId: l.id, idx }) as Ex),
    ];
    const sent: Ex[] = l.sentences.map((s, i) =>
      i % 3 === 2 ? ({ kind: 'typeSentence', mode: 'en2pl', s } as Ex) : build(s, i % 2 ? 'listen' : 'en2pl'),
    );
    ex.push(...interleave([vocab, sent, grammar]));
    ex.push(...l.dialogues.map((d) => ({ kind: 'dialogue', d }) as Ex));
    if (speaking && l.sentences.length) ex.push({ kind: 'speak', s: rand(l.sentences) });
    return ex;
  }

  // Mastery: production-heavy (generation effect / desirable difficulty).
  const vocab: Ex[] = shuffle(l.words).map((w, i) =>
    i % 2 ? ({ kind: 'listenType', word: w } as Ex) : ({ kind: 'type', word: w } as Ex),
  );
  const grammar: Ex[] = [
    ...l.conj.flatMap((c) => conjExercises(c, 2)),
    ...l.fills.map((fill, idx) => ({ kind: 'fill', fill, lessonId: l.id, idx }) as Ex),
  ];
  const sent: Ex[] = l.sentences.map((s, i) => ({ kind: 'typeSentence', mode: i % 2 ? 'dictation' : 'en2pl', s }) as Ex);
  ex.push(...interleave([vocab, sent, grammar]));
  if (speaking && l.sentences.length) ex.push({ kind: 'speak', s: rand(l.sentences) });
  return ex;
}

// ---------- unit checkpoint (mastery test) ----------

export function buildCheckpoint(u: Unit): Ex[] {
  const words = unitWords(u);
  const pools = [words, ALL_WORDS];
  const sentences = u.lessons.flatMap((l) => l.sentences);
  const fills = u.lessons.flatMap((l) => l.fills.map((fill, idx) => ({ kind: 'fill', fill, lessonId: l.id, idx }) as Ex));
  const conj = u.lessons.flatMap((l) => l.conj);
  const ex: Ex[] = [
    ...sample(words, 3).map((w) => mcq(w, pools, 'en2pl')),
    ...sample(words, 2).map((w) => listen(w, pools)),
    ...sample(words.filter(isShort), 3).map((w) => ({ kind: 'type', word: w }) as Ex),
    ...sample(sentences, 2).map((s) => build(s, 'en2pl')),
    ...sample(sentences, 1).map((s) => build(s, 'listen')),
    ...sample(sentences, 1).map((s) => ({ kind: 'typeSentence', mode: 'en2pl', s }) as Ex),
    ...sample(fills, 3),
    ...sample(conj, 2).map((c) => ({ kind: 'conjType', c, person: Math.floor(Math.random() * 6) }) as Ex),
  ];
  return shuffle(ex);
}

export function buildStory(u: Unit): Ex[] {
  if (!u.story) return [];
  return [{ kind: 'story', story: u.story }, ...u.story.checks.map((_, idx) => ({ kind: 'truefalse', story: u.story!, idx }) as Ex)];
}

// ---------- spaced review (interleaved across units) ----------

export function buildReview(ids: string[], max = 16): Ex[] {
  const chosen = ids.slice(0, max);
  const ex: Ex[] = [];
  const words: Word[] = [];
  for (const id of chosen) {
    const box = item(id)?.box ?? 0;
    if (id.startsWith('w:')) {
      const w = wordById.get(id);
      if (!w) continue;
      words.push(w);
      const pools = [unitWords(w.unit), ALL_WORDS];
      if (box <= 1) ex.push(Math.random() < 0.5 ? listen(w, pools) : image(w, pools) ?? mcq(w, pools, 'pl2en'));
      else if (box <= 3) ex.push(Math.random() < 0.5 ? mcq(w, pools, 'en2pl') : listen(w, pools));
      else ex.push(Math.random() < 0.5 || !isShort(w) ? { kind: 'listenType', word: w } : { kind: 'type', word: w });
    } else if (id.startsWith('s:')) {
      const s = sentenceById.get(id);
      if (!s) continue;
      ex.push(box <= 2 ? build(s, Math.random() < 0.5 ? 'en2pl' : 'listen') : { kind: 'typeSentence', mode: Math.random() < 0.5 ? 'en2pl' : 'dictation', s });
    } else if (id.startsWith('f:')) {
      const f = fillById.get(id);
      if (f) ex.push({ kind: 'fill', fill: f.fill, lessonId: f.lesson.id, idx: f.idx });
    } else if (id.startsWith('c:')) {
      const c = conjById.get(id);
      if (c) ex.push({ kind: box <= 1 ? 'conjPick' : 'conjType', c, person: Math.floor(Math.random() * 6) });
    }
  }
  const out = shuffle(ex);
  if (words.length >= 4) out.unshift({ kind: 'match', words: sample(words, Math.min(5, words.length)) });
  return out;
}

/** Practise a hand-picked set of words (from the word list). */
export function buildWordPractice(ws: Word[]): Ex[] {
  const ex: Ex[] = [];
  for (const w of ws) {
    const pools = [ws, ALL_WORDS];
    ex.push(rand([mcq(w, pools, 'en2pl'), listen(w, pools), { kind: 'type', word: w } as Ex]));
  }
  return shuffle(ex);
}

export function unitById(n: number): Unit | undefined {
  return UNITS.find((u) => u.n === n);
}
