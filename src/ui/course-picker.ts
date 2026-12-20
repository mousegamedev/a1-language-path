import { LANG, LANGS, setLang, type LangCode } from '../lang';
import { h } from './dom';

/** XP saved for a course, read straight from storage (0 if none or blocked). */
function savedXp(code: LangCode): number {
  try {
    const raw = localStorage.getItem(LANGS[code].saveKey);
    return raw ? Number(JSON.parse(raw).xp) || 0 : 0;
  } catch {
    return 0;
  }
}

const BLURB: Record<LangCode, string> = {
  pl: 'Guided path through Pan Polski, lessons 1–14',
  ru: 'Same method for Russian: Cyrillic, greetings to birthdays',
};

/** Overlay to switch between the Polish and Russian courses. Each keeps its own progress. */
export function openCoursePicker() {
  const close = () => ov.remove();
  const ov = h(
    'div',
    { class: 'overlay', onclick: (e: Event) => e.target === ov && close() },
    h(
      'div',
      { class: 'flash-wrap course-picker' },
      h('h2', null, 'Choose your course'),
      h('p', { class: 'small muted' }, 'Each language keeps its own progress, streak and reviews.'),
      (Object.keys(LANGS) as LangCode[]).map((code) => {
        const L = LANGS[code];
        const active = code === LANG;
        const xp = savedXp(code);
        return h(
          'button',
          {
            class: 'course-option' + (active ? ' active' : ''),
            onclick: () => (active ? close() : setLang(code)),
          },
          h('span', { class: 'course-flag' }, L.flag),
          h(
            'span',
            { class: 'course-text' },
            h('b', null, `${L.name} A1`),
            h('span', { class: 'small muted' }, BLURB[code]),
            h('span', { class: 'small' }, active ? '✓ Current course' : xp ? `⚡ ${xp} XP saved` : 'Not started yet'),
          ),
        );
      }),
      h('button', { class: 'btn ghost wide', onclick: close }, 'Close'),
    ),
  );
  document.body.append(ov);
}
