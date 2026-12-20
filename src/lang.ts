// Which course is active. The choice is read once at start-up; switching reloads the page,
// so every module simply reads LANG. Each course keeps its own progress.

export type LangCode = 'pl' | 'ru';

const STORE_KEY = 'pp-course';

function readLang(): LangCode {
  try {
    const v = localStorage.getItem(STORE_KEY);
    if (v === 'pl' || v === 'ru') return v;
  } catch {
    /* storage blocked */
  }
  // Fallback for sandboxed frames without storage: window.name survives a reload.
  const m = /pp-course=(pl|ru)/.exec(window.name || '');
  return (m?.[1] as LangCode) ?? 'pl';
}

export const LANG: LangCode = readLang();

export interface LangInfo {
  code: LangCode;
  /** BCP-47 tag for speech. */
  bcp: string;
  name: string;
  native: string;
  flag: string;
  mascot: string;
  logo: [string, string];
  book: string;
  saveKey: string;
  persons: string[];
  personsShort: string[];
  /** Extra letters offered under text boxes. */
  keys: string[];
  sample: string;
}

export const LANGS: Record<LangCode, LangInfo> = {
  pl: {
    code: 'pl',
    bcp: 'pl-PL',
    name: 'Polish',
    native: 'polski',
    flag: '🇵🇱',
    mascot: '🦬',
    logo: ['pan', 'polski'],
    book: 'Pan Polski',
    saveKey: 'panpolski-a1-v1',
    persons: ['ja', 'ty', 'on / ona / ono', 'my', 'wy', 'oni / one'],
    personsShort: ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'],
    keys: ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'],
    sample: 'Dzień dobry! Jak się masz? Szczęśliwego nowego roku!',
  },
  ru: {
    code: 'ru',
    bcp: 'ru-RU',
    name: 'Russian',
    native: 'русский',
    flag: '🇷🇺',
    mascot: '🐻',
    logo: ['po-', 'russki'],
    book: 'Russian A1',
    saveKey: 'russian-a1-v1',
    persons: ['я', 'ты', 'он / она / оно', 'мы', 'вы', 'они'],
    personsShort: ['я', 'ты', 'он / она', 'мы', 'вы', 'они'],
    keys: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split(''),
    sample: 'Здравствуйте! Как дела? С Новым годом!',
  },
};

export const LI: LangInfo = LANGS[LANG];

export function setLang(code: LangCode) {
  try {
    localStorage.setItem(STORE_KEY, code);
  } catch {
    /* storage blocked */
  }
  window.name = (window.name || '').replace(/pp-course=(pl|ru);?/, '') + `pp-course=${code};`;
  location.hash = '#learn';
  location.reload();
}

/** Little target-language phrases used around the app (greetings, praise, end screens). */
export const PH = LANG === 'ru'
  ? {
      morning: 'Доброе утро! ☀️', day: 'Добрый день! 👋', evening: 'Добрый вечер! 🌙',
      praise: [['Отлично!', 'Excellent!'], ['Молодец!', 'Well done!'], ['Супер!', 'Super!'], ['Прекрасно!', 'Wonderful!'], ['Хорошо!', 'Good!'], ['Здорово!', 'Awesome!'], ['Правильно!', 'That’s right!'], ['Браво!', 'Bravo!']] as [string, string][],
      comfort: [['Почти!', 'Almost!'], ['Ничего!', 'No worries!'], ['Не сдавайся!', 'Don’t give up!']] as [string, string][],
      perfect: 'Идеально!', great: 'Отличная работа!', lessonDone: 'Урок пройден!', storyDone: 'Прочитано!',
      unitDone: (n: number) => `Модуль ${n} пройден!`, congrats: 'Поздравляем!', notYet: 'Ещё не совсем…', reviewDone: 'Повторение готово!',
    }
  : {
      morning: 'Dzień dobry! ☀️', day: 'Cześć! 👋', evening: 'Dobry wieczór! 🌙',
      praise: [['Świetnie!', 'Great!'], ['Brawo!', 'Well done!'], ['Doskonale!', 'Excellent!'], ['Super!', 'Super!'], ['Dobrze!', 'Good!'], ['Ekstra!', 'Awesome!'], ['Wspaniale!', 'Wonderful!'], ['Tak jest!', 'That’s it!']] as [string, string][],
      comfort: [['Prawie!', 'Almost!'], ['Nie szkodzi!', 'No worries!'], ['Głowa do góry!', 'Chin up!']] as [string, string][],
      perfect: 'Perfekcyjnie!', great: 'Świetna robota!', lessonDone: 'Lekcja ukończona!', storyDone: 'Przeczytane!',
      unitDone: (n: number) => `Unit ${n} zaliczony!`, congrats: 'Gratulacje!', notYet: 'Jeszcze nie…', reviewDone: 'Powtórka zrobiona!',
    };

try {
  document.title = LANG === 'ru' ? 'Russian A1 · Learning Path' : 'Pan Polski A1 · Learning Path';
} catch {
  /* ignore */
}
