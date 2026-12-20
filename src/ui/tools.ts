import type { ToolId } from '../types';
import { allConj, conjId } from '../data/course';
import { sfx, speak } from '../engine/audio';
import { addXp, review, save } from '../engine/store';
import { grade, rand, shuffle } from '../engine/text';
import { h, toast } from './dom';
import { speaker } from './exercises';
import { LANG, LI } from '../lang';

// ---------- Polish numbers ----------

const ONES = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
const TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];
const HUNDREDS = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];

function below1000(n: number): string {
  const parts: string[] = [];
  const hu = Math.floor(n / 100), rest = n % 100;
  if (hu) parts.push(HUNDREDS[hu]);
  if (rest >= 20) {
    parts.push(TENS[Math.floor(rest / 10)]);
    if (rest % 10) parts.push(ONES[rest % 10]);
  } else if (rest > 0 || !parts.length) parts.push(ONES[rest]);
  return parts.join(' ');
}

export function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const l = n % 10, l2 = n % 100;
  return l >= 2 && l <= 4 && !(l2 >= 12 && l2 <= 14) ? few : many;
}

export function numberToPolish(n: number): string {
  if (n === 1_000_000) return 'milion';
  if (n < 1000) return below1000(n);
  const k = Math.floor(n / 1000), rest = n % 1000;
  const th = k === 1 ? 'tysiąc' : `${below1000(k)} ${plural(k, 'tysiąc', 'tysiące', 'tysięcy')}`;
  return rest ? `${th} ${below1000(rest)}` : th;
}

// ---------- hours ----------

const HOUR_NOM = ['', 'pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta', 'trzynasta', 'czternasta', 'piętnasta', 'szesnasta', 'siedemnasta', 'osiemnasta', 'dziewiętnasta', 'dwudziesta', 'dwudziesta pierwsza', 'dwudziesta druga', 'dwudziesta trzecia'];
const HOUR_GEN = ['', 'pierwszej', 'drugiej', 'trzeciej', 'czwartej', 'piątej', 'szóstej', 'siódmej', 'ósmej', 'dziewiątej', 'dziesiątej', 'jedenastej', 'dwunastej'];

function hour12(hh: number) {
  const x = hh % 12;
  return x === 0 ? 12 : x;
}

export function timeOfficial(hh: number, mm: number) {
  const hourWord = HOUR_NOM[hh === 0 ? 12 : hh];
  if (mm === 0) return hourWord;
  return `${hourWord} ${mm < 10 ? 'zero ' + ONES[mm] : numberToPolish(mm)}`;
}

export function timeInformal(hh: number, mm: number): string | null {
  const h1 = hour12(hh), h2 = hour12(hh + 1);
  if (mm === 0) return HOUR_NOM[h1];
  if (mm === 15) return `kwadrans po ${HOUR_GEN[h1]}`;
  if (mm === 30) return `wpół do ${HOUR_GEN[h2]}`;
  if (mm === 45) return `za kwadrans ${HOUR_NOM[h2]}`;
  return null;
}

function clockSvg(hh: number, mm: number) {
  const ha = ((hh % 12) + mm / 60) * 30, ma = mm * 6;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    return `<line x1="${50 + 38 * Math.sin(a)}" y1="${50 - 38 * Math.cos(a)}" x2="${50 + 43 * Math.sin(a)}" y2="${50 - 43 * Math.cos(a)}" stroke="currentColor" stroke-width="${i % 3 ? 1.5 : 3}" stroke-linecap="round"/>`;
  }).join('');
  const el = h('div', { class: 'clock' });
  el.innerHTML = `<svg viewBox="0 0 100 100" width="180" height="180"><circle cx="50" cy="50" r="47" fill="var(--card)" stroke="currentColor" stroke-width="3"/>${ticks}
    <line x1="50" y1="50" x2="${50 + 24 * Math.sin((ha * Math.PI) / 180)}" y2="${50 - 24 * Math.cos((ha * Math.PI) / 180)}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    <line x1="50" y1="50" x2="${50 + 36 * Math.sin((ma * Math.PI) / 180)}" y2="${50 - 36 * Math.cos((ma * Math.PI) / 180)}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="3.5" fill="var(--accent)"/></svg>`;
  return el;
}

// ---------- Russian numbers & time ----------

const ONES_RU = ['ноль', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять', 'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
const TENS_RU = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
const HUNDREDS_RU = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

export function pluralRu(n: number, one: string, few: string, many: string) {
  const l = n % 10, l2 = n % 100;
  if (l === 1 && l2 !== 11) return one;
  return l >= 2 && l <= 4 && !(l2 >= 12 && l2 <= 14) ? few : many;
}

function below1000Ru(n: number, fem = false): string {
  const parts: string[] = [];
  const hu = Math.floor(n / 100), rest = n % 100;
  if (hu) parts.push(HUNDREDS_RU[hu]);
  if (rest >= 20) {
    parts.push(TENS_RU[Math.floor(rest / 10)]);
    if (rest % 10) parts.push(ONES_RU[rest % 10]);
  } else if (rest > 0 || !parts.length) parts.push(ONES_RU[rest]);
  if (fem) {
    const last = parts.length - 1;
    if (parts[last] === 'один') parts[last] = 'одна';
    if (parts[last] === 'два') parts[last] = 'две';
  }
  return parts.join(' ');
}

export function numberToRussian(n: number): string {
  if (n === 1_000_000) return 'миллион';
  if (n < 1000) return below1000Ru(n);
  const k = Math.floor(n / 1000), rest = n % 1000;
  const th = k === 1 ? 'тысяча' : `${below1000Ru(k, true)} ${pluralRu(k, 'тысяча', 'тысячи', 'тысяч')}`;
  return rest ? `${th} ${below1000Ru(rest)}` : th;
}

const ORD_GEN_RU = ['', 'первого', 'второго', 'третьего', 'четвёртого', 'пятого', 'шестого', 'седьмого', 'восьмого', 'девятого', 'десятого', 'одиннадцатого', 'двенадцатого'];

function hoursRu(h: number) {
  return h === 1 ? 'час' : `${numberToRussian(h)} ${pluralRu(h, 'час', 'часа', 'часов')}`;
}

function timeOfficialRu(hh: number, mm: number) {
  if (mm === 0) return hoursRu(hh);
  return `${numberToRussian(hh)} ${mm < 10 ? 'ноль ' + ONES_RU[mm] : numberToRussian(mm)}`;
}

function timeInformalRu(hh: number, mm: number): string | null {
  const h1 = hour12(hh), h2 = hour12(hh + 1);
  if (mm === 0) return hoursRu(h1);
  if (mm === 15) return `четверть ${ORD_GEN_RU[h2]}`;
  if (mm === 30) return `половина ${ORD_GEN_RU[h2]}`;
  if (mm === 45) return `без четверти ${h2 === 1 ? 'час' : numberToRussian(h2)}`;
  return null;
}

const LETTERS_RU: [string, string, string][] = [
  ['А а', 'мама', 'like a in “father”'], ['Б б', 'банан', ''], ['В в', 'вода', 'v, as in “very”'], ['Г г', 'город', 'always hard, as in “go”'],
  ['Д д', 'дом', ''], ['Е е', 'еда', '“ye” as in “yes”'], ['Ё ё', 'ёлка', '“yo” as in “yogurt”; always stressed'], ['Ж ж', 'журнал', 'like s in “pleasure”'],
  ['З з', 'зима', 'z'], ['И и', 'идея', 'like ee in “see”'], ['Й й', 'чай', 'short y, as in “boy”'], ['К к', 'кот', ''],
  ['Л л', 'лампа', ''], ['М м', 'молоко', ''], ['Н н', 'нос', 'n (not h!)'], ['О о', 'окно', 'o when stressed, a when not'],
  ['П п', 'папа', ''], ['Р р', 'рыба', 'rolled r (not p!)'], ['С с', 'сок', 's (not k!)'], ['Т т', 'такси', ''],
  ['У у', 'утро', 'like oo in “book”'], ['Ф ф', 'фото', ''], ['Х х', 'хлеб', 'like ch in “loch”'], ['Ц ц', 'цирк', '“ts” as in “cats”'],
  ['Ч ч', 'чай', 'like ch in “church”'], ['Ш ш', 'шапка', 'hard “sh”'], ['Щ щ', 'борщ', 'long soft “sh”'], ['Ъ ъ', 'объект', 'hard sign: a tiny pause'],
  ['Ы ы', 'сыр', '“i” with the tongue pulled back'], ['Ь ь', 'мать', 'soft sign: softens the consonant before it'], ['Э э', 'это', 'like e in “bet”'], ['Ю ю', 'юбка', '“yu” as in “you”'],
  ['Я я', 'яблоко', '“ya” as in “yard”'],
];
const LOOKALIKES_RU: [string, string, string][] = [
  ['В в', 'вино', 'looks like B, sounds V'], ['Н н', 'нет', 'looks like H, sounds N'], ['Р р', 'рот', 'looks like P, sounds R'],
  ['С с', 'сон', 'looks like C, sounds S'], ['У у', 'ум', 'looks like y, sounds OO'], ['Х х', 'хор', 'looks like X, sounds like “loch”'],
  ['Е е', 'нет', 'looks like E, sounds YE'],
];
const PAIRS_RU: [string, string][] = [
  ['был', 'бил'], ['мыло', 'мило'], ['брат', 'брать'], ['угол', 'уголь'], ['полка', 'полька'], ['шест', 'шесть'],
  ['лук', 'люк'], ['рад', 'ряд'], ['нос', 'нёс'], ['дочка', 'точка'], ['жар', 'шар'], ['ваш', 'наш'],
  ['суп', 'зуб'], ['мал', 'мял'], ['дом', 'дым'],
];

const RU = LANG === 'ru';
const numWords = (n: number) => (RU ? numberToRussian(n) : numberToPolish(n));
const tOfficial = (hh: number, mm: number) => (RU ? timeOfficialRu(hh, mm) : timeOfficial(hh, mm));
const tInformal = (hh: number, mm: number) => (RU ? timeInformalRu(hh, mm) : timeInformal(hh, mm));
const SAY_PREFIX = RU ? 'Сейчас ' : 'Jest ';

// ---------- tool page shell ----------

export const TOOL_INFO: Record<ToolId, { icon: string; name: string; desc: string }> = {
  alphabet: { icon: '🔤', name: 'Alphabet & sounds', desc: `Hear every ${LI.name} letter and train your ear on tricky sound pairs.` },
  numbers: { icon: '🔢', name: 'Number trainer 0–100', desc: 'Listen and type, or read and choose. Unlimited practice.' },
  bignumbers: { icon: '💯', name: 'Big numbers', desc: 'Hundreds, thousands, prices and years up to a million.' },
  clock: { icon: '🕰️', name: 'Clock trainer', desc: RU ? 'Который час? Read clocks the everyday and the official way.' : 'Która jest godzina? Read clocks in official and informal Polish.' },
  conjugation: { icon: '🧩', name: 'Conjugation gym', desc: 'Fill in whole verb tables. Every verb from the course.' },
};

export function renderTool(root: HTMLElement, id: ToolId) {
  const info = TOOL_INFO[id];
  const body = h('div', { class: 'tool-body' });
  root.replaceChildren(
    h('div', { class: 'page' }, h('a', { class: 'back', href: '#tools' }, '← All tools'), h('h1', null, `${info.icon} ${info.name}`), h('p', { class: 'muted' }, info.desc), body),
  );
  if (id === 'alphabet') alphabet(body);
  else if (id === 'numbers') numbers(body, 100);
  else if (id === 'bignumbers') numbers(body, 1_000_000);
  else if (id === 'clock') clock(body);
  else conjugation(body);
}

function scoreBar() {
  let right = 0, total = 0;
  const el = h('div', { class: 'tool-score' });
  const upd = () => (el.textContent = total ? `✅ ${right} / ${total}` : 'Score: —');
  upd();
  return {
    el,
    add(ok: boolean) {
      total++;
      if (ok) right++;
      upd();
      if (ok && right % 5 === 0) {
        addXp(2);
        toast('+2 XP — keep going!');
      }
    },
  };
}

// ---------- alphabet ----------

const LETTERS: [string, string, string][] = [
  ['A a', 'autobus', 'like a in “father”'], ['Ą ą', 'wąsy', 'nasal “on”'], ['B b', 'banan', ''], ['C c', 'cytryna', '“ts” as in “cats”'],
  ['Ć ć', 'ćwiczenie', 'soft “ch” (= ci)'], ['D d', 'dom', ''], ['E e', 'ekran', 'like e in “bed”'], ['Ę ę', 'męski', 'nasal “en”'],
  ['F f', 'film', ''], ['G g', 'grupa', 'always hard, as in “go”'], ['H h', 'herbata', 'like ch in “loch” (= ch)'], ['I i', 'imię', 'like ee in “see”'],
  ['J j', 'jajko', 'like y in “yes”'], ['K k', 'kawa', ''], ['L l', 'lampa', ''], ['Ł ł', 'łatwy', 'like w in “water”'],
  ['M m', 'mama', ''], ['N n', 'noc', ''], ['Ń ń', 'słońce', 'like ny in “canyon” (= ni)'], ['O o', 'okno', 'like o in “pot”'],
  ['Ó ó', 'samochód', 'same as u'], ['P p', 'plan', ''], ['R r', 'rower', 'rolled r'], ['S s', 'sens', ''],
  ['Ś ś', 'śnieg', 'soft “sh” (= si)'], ['T t', 'trzy', ''], ['U u', 'ulica', 'like oo in “book”'], ['W w', 'woda', 'like v in “very”'],
  ['Y y', 'syn', 'like i in “bit”'], ['Z z', 'zegar', 'like z in “zoo”'], ['Ź ź', 'źle', 'soft “zh” (= zi)'], ['Ż ż', 'żona', 'like s in “pleasure” (= rz)'],
];
const DIGRAPHS: [string, string, string][] = [
  ['ch', 'chleb', '= h'], ['cz', 'czekolada', 'like ch in “church”'], ['sz', 'szampon', 'like sh in “shop”'], ['rz', 'rzeka', '= ż'],
  ['dz', 'dzwonek', 'like ds in “kids”'], ['dź', 'dziękuję', 'soft “j” (= dzi)'], ['dż', 'dżem', 'like j in “jam”'],
];
const PAIRS: [string, string][] = [
  ['dziewięć', 'dziesięć'], ['uszy', 'uczy'], ['pisać', 'pytać'], ['sześć', 'cześć'], ['kasa', 'Kasia'], ['oko', 'okno'],
  ['nowy', 'nowe'], ['pić', 'bić'], ['ładny', 'łatwy'], ['jedzą', 'jadą'], ['dobry', 'dobrze'], ['pełny', 'pewny'],
  ['kasza', 'kasa'], ['czasem', 'czasie'], ['szyje', 'sieje'], ['może', 'morze'],
];

function alphabet(body: HTMLElement) {
  const card = ([l, ex, tip]: [string, string, string]) =>
    h('button', { class: 'letter', onclick: () => speak(ex) }, h('div', { class: 'letter-big' }, l), h('div', { class: 'letter-ex' }, ex), tip ? h('div', { class: 'letter-tip' }, tip) : null);
  const score = scoreBar();
  const quiz = h('div', { class: 'card quiz' });
  function next() {
    const [a, b] = rand(RU ? PAIRS_RU : PAIRS);
    const target = Math.random() < 0.5 ? a : b;
    const opts = shuffle([a, b]);
    let answered = false;
    quiz.replaceChildren(
      h('h3', null, 'Which word do you hear?'),
      h('div', { class: 'center' }, speaker(target, { big: true })),
      h(
        'div',
        { class: 'choices two' },
        opts.map((o) =>
          h('button', {
            class: 'choice',
            onclick: (e: Event) => {
              if (answered) return;
              answered = true;
              const ok = o === target;
              sfx(ok ? 'right' : 'wrong');
              score.add(ok);
              (e.currentTarget as HTMLElement).classList.add(ok ? 'right' : 'wrong');
              setTimeout(next, ok ? 700 : 1600);
            },
          }, o),
        ),
      ),
    );
    setTimeout(() => speak(target), 300);
  }
  body.append(
    h('h2', null, 'Letters — tap to hear an example'),
    h('div', { class: 'letters' }, (RU ? LETTERS_RU : LETTERS).map(card)),
    h('h2', null, RU ? 'Look-alikes: letters that fool you' : 'Letter pairs (digraphs)'),
    h('div', { class: 'letters' }, (RU ? LOOKALIKES_RU : DIGRAPHS).map(card)),
    h('div', { class: 'card info' }, h('b', null, 'Stress rule: '), RU ? 'Russian stress can fall on any syllable, so learn it with each word: mo-lo-KO, GO-rod, pri-VET. An unstressed о sounds like а: молоко ≈ “malako”.' : 'Polish words are almost always stressed on the second-to-last syllable: po-ZNA-je-my, KO-le-ga, u-ni-WER-sy-tet.'),
    h('h2', null, '👂 Ear training: minimal pairs'),
    h('p', { class: 'muted' }, RU ? 'Hearing hard vs soft consonants (брат/брать) and ы vs и (был/бил) is the first step to pronouncing them.' : 'Hearing the difference between similar sounds (sz/ś, cz/ć, ł/w…) is the first step to pronouncing them.'),
    score.el,
    quiz,
  );
  next();
}

// ---------- numbers ----------

function randomNumber(max: number) {
  if (max <= 100) return Math.floor(Math.random() * 101);
  const r = Math.random();
  if (r < 0.3) return 100 * (1 + Math.floor(Math.random() * 9)) + Math.floor(Math.random() * 100);
  if (r < 0.6) return 1000 * (1 + Math.floor(Math.random() * 9)) + (Math.random() < 0.5 ? 0 : Math.floor(Math.random() * 1000));
  if (r < 0.9) return 1900 + Math.floor(Math.random() * 130);
  return Math.random() < 0.5 ? 1_000_000 : 10_000 * (1 + Math.floor(Math.random() * 99));
}

function numbers(body: HTMLElement, max: number) {
  const score = scoreBar();
  const card = h('div', { class: 'card quiz' });
  let mode: 'listen' | 'read' = 'listen';
  const tabs = h(
    'div',
    { class: 'tabs' },
    h('button', { class: 'tab active', onclick: (e: Event) => setMode('listen', e) }, '👂 Listen & type'),
    h('button', { class: 'tab', onclick: (e: Event) => setMode('read', e) }, '👀 Read & choose'),
  );
  function setMode(m: typeof mode, e: Event) {
    mode = m;
    tabs.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === e.currentTarget));
    next();
  }
  function next() {
    const n = randomNumber(max);
    const words = numWords(n);
    if (mode === 'listen') {
      const input = h('input', { class: 'answer-input', inputmode: 'numeric', placeholder: 'Type the digits…' }) as HTMLInputElement;
      const fb = h('div', { class: 'tool-fb' });
      const check = () => {
        if (!input.value.trim()) return;
        const ok = Number(input.value.replace(/\s/g, '')) === n;
        sfx(ok ? 'right' : 'wrong');
        score.add(ok);
        fb.className = 'tool-fb ' + (ok ? 'ok' : 'bad');
        fb.textContent = `${ok ? '✔' : '✖'} ${n.toLocaleString(LI.bcp)} = ${words}`;
        input.disabled = true;
        setTimeout(next, ok ? 1200 : 2800);
      };
      input.addEventListener('keydown', (e) => e.key === 'Enter' && check());
      card.replaceChildren(h('h3', null, 'Which number is it?'), h('div', { class: 'center' }, speaker(words, { big: true })), input, h('button', { class: 'btn primary', onclick: check }, 'Check'), fb);
      setTimeout(() => {
        speak(words);
        input.focus();
      }, 300);
    } else {
      const opts = new Set([n]);
      while (opts.size < 4) {
        const d = Math.random() < 0.6 ? n + (Math.floor(Math.random() * 3) + 1) * (Math.random() < 0.5 ? -1 : 1) * (n > 1000 ? 100 : n > 100 ? 10 : 1) : randomNumber(max);
        if (d >= 0 && d <= max) opts.add(d);
      }
      let done = false;
      card.replaceChildren(
        h('h3', null, 'How do you say this number?'),
        h('div', { class: 'big-number' }, n.toLocaleString(LI.bcp)),
        h(
          'div',
          { class: 'choices' },
          shuffle([...opts]).map((o) =>
            h('button', {
              class: 'choice',
              onclick: (e: Event) => {
                if (done) return;
                done = true;
                const ok = o === n;
                sfx(ok ? 'right' : 'wrong');
                score.add(ok);
                (e.currentTarget as HTMLElement).classList.add(ok ? 'right' : 'wrong');
                speak(words);
                setTimeout(next, ok ? 1300 : 2600);
              },
            }, numWords(o)),
          ),
        ),
      );
    }
  }
  const ref = max > 100
    ? RU ? h('div', { class: 'card info' }, h('b', null, 'Remember: '), 'тысяча (1000) · две/три/четыре тысячи · пять тысяч · миллион. Years: 2024 = две тысячи двадцать четыре.') : h('div', { class: 'card info' }, h('b', null, 'Remember: '), 'tysiąc (1000) · dwa/trzy/cztery tysiące · pięć tysięcy · milion. Years: 2024 = dwa tysiące dwadzieścia cztery.')
    : RU ? h('div', { class: 'card info' }, h('b', null, 'Pattern: '), '11–19 end in -надцать · 20, 30 end in -дцать · 40 = сорок · 50–80 end in -десят · 90 = девяносто.') : h('div', { class: 'card info' }, h('b', null, 'Pattern: '), '11–19 end in -naście · 20, 30, 40 end in -dzieści · 50–90 end in -dziesiąt.');
  body.append(tabs, ref, score.el, card);
  next();
}

// ---------- clock ----------

function clock(body: HTMLElement) {
  const score = scoreBar();
  const card = h('div', { class: 'card quiz' });
  let style: 'official' | 'informal' = 'informal';
  const tabs = h(
    'div',
    { class: 'tabs' },
    h('button', { class: 'tab active', onclick: (e: Event) => setStyle('informal', e) }, RU ? '🗣️ Everyday (четверть, половина)' : '🗣️ Informal (kwadrans, wpół do)'),
    h('button', { class: 'tab', onclick: (e: Event) => setStyle('official', e) }, '🚉 Official (timetables)'),
  );
  function setStyle(s: typeof style, e: Event) {
    style = s;
    tabs.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === e.currentTarget));
    next();
  }
  function randTime(): [number, number] {
    if (style === 'informal') return [1 + Math.floor(Math.random() * 12), rand([0, 15, 30, 45])];
    return [Math.floor(Math.random() * 23) + 1, Math.floor(Math.random() * 12) * 5];
  }
  const say = (hh: number, mm: number) => (style === 'informal' ? tInformal(hh, mm)! : tOfficial(hh, mm));
  function next() {
    const [hh, mm] = randTime();
    const answer = say(hh, mm);
    const opts = new Set([answer]);
    while (opts.size < 4) {
      const [a, b] = Math.random() < 0.5 ? [hh, rand([0, 15, 30, 45])] : randTime();
      opts.add(say(a, b));
    }
    let done = false;
    card.replaceChildren(
      h('h3', null, RU ? 'Который час?' : 'Która jest godzina?'),
      h('div', { class: 'clock-row' }, clockSvg(hh, mm), h('div', { class: 'digital' }, `${style === 'official' ? hh : hh}:${String(mm).padStart(2, '0')}`)),
      h(
        'div',
        { class: 'choices' },
        shuffle([...opts]).map((o) =>
          h('button', {
            class: 'choice',
            onclick: (e: Event) => {
              if (done) return;
              done = true;
              const ok = o === answer;
              sfx(ok ? 'right' : 'wrong');
              score.add(ok);
              (e.currentTarget as HTMLElement).classList.add(ok ? 'right' : 'wrong');
              speak(SAY_PREFIX + answer);
              if (!ok) card.append(h('div', { class: 'tool-fb bad' }, `${SAY_PREFIX}${answer}.`));
              setTimeout(next, ok ? 1500 : 3000);
            },
          }, SAY_PREFIX + o),
        ),
      ),
    );
  }
  body.append(
    tabs,
    RU ? h('div', { class: 'card info' }, h('b', null, 'Everyday: '), 'четверть девятого (8:15) · половина девятого (8:30!) · без четверти девять (8:45). ', h('b', null, 'Official: '), 'hour + minutes — восемнадцать сорок (18:40).') : h('div', { class: 'card info' }, h('b', null, 'Informal: '), 'kwadrans po ósmej (8:15) · wpół do dziewiątej (8:30!) · za kwadrans dziewiąta (8:45). ', h('b', null, 'Official: '), 'hour + minutes — osiemnasta czterdzieści (18:40).'),
    score.el,
    card,
  );
  next();
}

// ---------- conjugation ----------

function conjugation(body: HTMLElement) {
  const verbs = allConj();
  const sel = h('select', { class: 'select' }, verbs.map((c, i) => h('option', { value: String(i) }, `${c.verb} — ${c.en}`))) as HTMLSelectElement;
  const table = h('div', { class: 'card quiz' });
  const P = LI.persons;
  function render() {
    const c = verbs[Number(sel.value)];
    const inputs = c.forms.map(() => h('input', { class: 'answer-input small', autocomplete: 'off', spellcheck: false, autocapitalize: 'off' }) as HTMLInputElement);
    const fb = h('div', { class: 'tool-fb' });
    const check = () => {
      let right = 0;
      inputs.forEach((inp, i) => {
        const g = grade(inp.value, [c.forms[i], c.forms[i].replace(' się', '')], 'pl');
        inp.classList.toggle('ok', g.ok);
        inp.classList.toggle('bad', !g.ok);
        if (!g.ok) inp.value = `${inp.value} → ${c.forms[i]}`;
        if (g.ok) right++;
      });
      const ok = right === 6;
      review(conjId(c), ok);
      save();
      sfx(ok ? 'right' : 'wrong');
      if (ok) addXp(3);
      fb.className = 'tool-fb ' + (ok ? 'ok' : 'bad');
      fb.textContent = ok ? '✔ Perfect table! +3 XP' : `${right}/6 correct — look at the corrections, then try again.`;
    };
    inputs.forEach((inp, i) =>
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') (i < 5 ? inputs[i + 1].focus() : check());
      }),
    );
    table.replaceChildren(
      h('h3', null, `${c.verb} `, h('span', { class: 'muted' }, `(${c.en})`)),
      h('div', { class: 'conj-grid' }, P.map((p, i) => [h('label', null, p), inputs[i], h('span', null, speaker(c.forms[i]))])),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: check }, 'Check'), h('button', { class: 'btn ghost', onclick: render }, 'Reset'), h('button', { class: 'btn ghost', onclick: () => { sel.value = String(Math.floor(Math.random() * verbs.length)); render(); } }, '🎲 Random verb')),
      fb,
    );
    inputs[0].focus();
  }
  sel.addEventListener('change', render);
  body.append(h('div', { class: 'row' }, h('label', null, 'Verb: '), sel), table);
  render();
}
