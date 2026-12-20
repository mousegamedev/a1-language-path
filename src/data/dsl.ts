// Tiny DSL so course content stays compact and readable.
import type { Conj, Dialogue, Fill, Lesson, Sentence, Story, Tip, Word } from '../types';

const lines = (s: string) =>
  s
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('//'));

const alts = (s: string) =>
  s
    .split(';')
    .map((x) => x.trim())
    .filter(Boolean);

/** "pl;alt | en;alt | emoji | note" per line */
export function W(src: string): Word[] {
  return lines(src).map((l) => {
    const [pl, en, emoji, note] = l.split('|').map((x) => x?.trim());
    const plA = alts(pl);
    return { id: 'w:' + plA[0].toLowerCase(), pl: plA, en: alts(en), emoji: emoji || undefined, note: note || undefined };
  });
}

/** "pl;alt | en;alt" per line */
export function S(src: string): Sentence[] {
  return lines(src).map((l) => {
    const [pl, en] = l.split('|').map((x) => x.trim());
    const plA = alts(pl);
    return { id: 's:' + plA[0], pl: plA, en: alts(en) };
  });
}

/** "Text with ___ | answer | wrong;wrong | english" per line */
export function F(src: string): Fill[] {
  return lines(src).map((l) => {
    const [text, answer, wrong, en] = l.split('|').map((x) => x?.trim());
    return { text, answer, options: [answer, ...alts(wrong)], en: en || undefined };
  });
}

/** Conjugation: forms comma-separated in order ja, ty, on, my, wy, oni. */
export function C(verb: string, en: string, forms: string): Conj {
  const f = forms.split(',').map((x) => x.trim());
  if (f.length !== 6) throw new Error('Conj needs 6 forms: ' + verb);
  return { verb, en, forms: f as Conj['forms'] };
}

/**
 * Dialogue lines:  "Who: polish | english"
 * Learner choice:  "?Who: correct polish | english # wrong 1 # wrong 2"
 */
export function D(title: string, src: string): Dialogue {
  return {
    title,
    lines: lines(src).map((l) => {
      const choose = l.startsWith('?');
      const body = choose ? l.slice(1) : l;
      const colon = body.indexOf(':');
      const who = body.slice(0, colon).trim();
      const [main, ...wrong] = body.slice(colon + 1).split('#').map((x) => x.trim());
      const [pl, en] = main.split('|').map((x) => x.trim());
      return { who, pl, en, wrong: choose ? wrong : undefined };
    }),
  };
}

export function T(title: string, html: string): Tip {
  return { title, html };
}

/** Story text "pl | en" per line; checks "+ pl | en" (true) or "- pl | en" (false). */
export function R(title: string, text: string, checks: string): Story {
  return {
    title,
    lines: lines(text).map((l) => {
      const [pl, en] = l.split('|').map((x) => x.trim());
      return { pl, en };
    }),
    checks: lines(checks).map((l) => {
      const [pl, en] = l.slice(1).split('|').map((x) => x.trim());
      return { pl, en, answer: l.startsWith('+') };
    }),
  };
}

export function L(
  id: string,
  icon: string,
  title: string,
  goal: string,
  p: { words?: string; sentences?: string; fills?: string; conj?: Conj[]; dialogues?: Dialogue[]; tips?: Tip[] },
): Lesson {
  return {
    id,
    icon,
    title,
    goal,
    words: p.words ? W(p.words) : [],
    sentences: p.sentences ? S(p.sentences) : [],
    fills: p.fills ? F(p.fills) : [],
    conj: p.conj ?? [],
    dialogues: p.dialogues ?? [],
    tips: p.tips ?? [],
  };
}

/** Small HTML helper for conjugation tables in tips. */
export function table(head: string[], rows: string[][]): string {
  return `<table class="gtable"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
}

const P = ['ja', 'ty', 'on / ona / ono', 'my', 'wy', 'oni / one'];
export function conjTable(...cs: Conj[]): string {
  return table(
    ['', ...cs.map((c) => `<b>${c.verb}</b><br><small>${c.en}</small>`)],
    P.map((p, i) => [p, ...cs.map((c) => c.forms[i])]),
  );
}

const P_RU = ['я', 'ты', 'он / она / оно', 'мы', 'вы', 'они'];
export function conjTableRu(...cs: Conj[]): string {
  return table(
    ['', ...cs.map((c) => `<b>${c.verb}</b><br><small>${c.en}</small>`)],
    P_RU.map((p, i) => [p, ...cs.map((c) => c.forms[i])]),
  );
}
