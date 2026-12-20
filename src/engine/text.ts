const DIA: Record<string, string> = {
  ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
};

const CONTRACTIONS: [RegExp, string][] = [
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\b(he|she|it|that|what|who|where|how|there)'s\b/g, '$1 is'],
  [/\b(do|does|is|are|was|were|have|has)n't\b/g, '$1 not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bi'd\b/g, 'i would'],
  [/\bi've\b/g, 'i have'],
  [/\bi'll\b/g, 'i will'],
  [/\blet's\b/g, 'let us'],
];

export function stripDiacritics(s: string): string {
  return s.replace(/[ąćęłńóśźż]/g, (c) => DIA[c] ?? c);
}

// ---------- Russian: accept Latin transliteration ----------

const CYR: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sh',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

/** Reduce Cyrillic or any common Latin spelling of Russian to one comparable skeleton. */
export function translitKey(s: string): string {
  return s
    .replace(/[а-яё]/g, (c) => CYR[c] ?? c)
    .replace(/['`]/g, '')
    .replace(/shch|sch/g, 'sh')
    .replace(/kh|x/g, 'h')
    .replace(/tz|ts/g, 'c')
    .replace(/j/g, 'y')
    .replace(/w/g, 'v')
    .replace(/yo|ye/g, 'e')
    .replace(/iy|ii|yy/g, 'y')
    .replace(/([aeiouy])i(?![aeiouy])/g, '$1y')
    .replace(/\s+/g, ' ')
    .trim();
}


export function norm(s: string, lang: 'pl' | 'en'): string {
  let t = s.toLowerCase().replace(/[’‘`]/g, "'").replace(/ё/g, 'е').replace(/\u0301/g, '');
  if (lang === 'en') {
    for (const [re, rep] of CONTRACTIONS) t = t.replace(re, rep);
  }
  t = t.replace(/[.,!?;:„”"“()¿¡…–—\-/]/g, ' ');
  if (lang === 'en') {
    t = t.replace(/'/g, '');
    t = t.replace(/\b(a|an|the)\b/g, ' ');
  }
  return t.replace(/\s+/g, ' ').trim();
}

export function lev(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export interface Grade {
  ok: boolean;
  note?: string;
  best: string;
}

/**
 * Grade a typed answer. Polish: exact, or exact-but-for-diacritics (accepted with a note).
 * No typo tolerance in Polish, because one letter is often a different grammatical form.
 * English: small typos accepted with a note.
 */
export function grade(input: string, accepted: string[], lang: 'pl' | 'en'): Grade {
  const n = norm(input, lang);
  const best = accepted[0];
  if (!n) return { ok: false, best };
  for (const a of accepted) if (norm(a, lang) === n) return { ok: true, best: a };
  for (const a of accepted) {
    if (stripDiacritics(norm(a, lang)) === stripDiacritics(n)) {
      return { ok: true, best: a, note: `Mind the Polish letters: “${a}”` };
    }
  }
  if (lang === 'pl' && /[a-z]/.test(n) && accepted.some((a) => /[а-я]/.test(a))) {
    for (const a of accepted) {
      if (translitKey(norm(a, lang)) === translitKey(n)) return { ok: true, best: a, note: `Accepted. In Cyrillic: “${a}”` };
    }
  }
  if (lang === 'en') {
    for (const a of accepted) {
      const na = norm(a, lang);
      const tol = na.length >= 12 ? 2 : na.length >= 5 ? 1 : 0;
      if (tol && lev(na, n) <= tol) return { ok: true, best: a, note: `Small typo — it's “${a}”` };
    }
  }
  return { ok: false, best };
}

/** Similarity 0..1 used for speech recognition. */
export function similarity(a: string, b: string): number {
  const x = stripDiacritics(norm(a, 'pl'));
  const y = stripDiacritics(norm(b, 'pl'));
  const max = Math.max(x.length, y.length) || 1;
  return 1 - lev(x, y) / max;
}

export function tokens(s: string): string[] {
  return s
    .replace(/[.,!?;:„”"…]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

export function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
