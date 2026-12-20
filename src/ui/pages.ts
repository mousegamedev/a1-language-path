import type { ToolId, Unit, Word } from '../types';
import { ALL_WORDS, UNITS, wordById } from '../data/course';
import { canListen, canSpeak, hasPolishVoice, speak, sfx } from '../engine/audio';
import { buildReview, buildWordPractice } from '../engine/generate';
import {
  INTERVALS, dayKey, dueIds, exportJson, importJson, item, liveStreak, resetAll, review, save, state, strength, todayXp, weakIds,
} from '../engine/store';
import { shuffle } from '../engine/text';
import { ask, h, toast } from './dom';
import { speaker } from './exercises';
import { checkpointUnlocked, lessonUnlocked, ls, nextStep, storyUnlocked, unitPassed, unitProgress, unitUnlocked } from './progress';
import { TOOL_INFO } from './tools';
import { LANG, LI, PH } from '../lang';
import { openCoursePicker } from './course-picker';

const go = (hash: string) => (location.hash = hash);

// ============================================================ PATH

export function renderPath(root: HTMLElement) {
  const next = nextStep();
  const due = dueIds().length;
  const goal = state.settings.dailyGoal;
  const tx = todayXp();
  const page = h('div', { class: 'page path-page' });

  page.append(
    h(
      'div',
      { class: 'hero' },
      h('div', { class: 'hero-mascot' }, LI.mascot),
      h(
        'div',
        null,
        h('h1', null, greeting()),
        h('p', { class: 'muted' }, next ? `Next up: Unit ${next.unit.n} · ${next.lesson?.title ?? (next.kind === 'story' ? 'Story' : 'Unit checkpoint')}` : 'You have finished the A1 path! Keep your memory fresh with reviews.'),
        h(
          'div',
          { class: 'goal' },
          h('div', { class: 'goal-bar' }, h('div', { class: 'goal-fill', style: { width: `${Math.min(100, (tx / goal) * 100)}%` } })),
          h('span', { class: 'small muted' }, `Daily goal: ${tx}/${goal} XP`),
        ),
      ),
    ),
  );

  if (due > 0) {
    page.append(
      h(
        'button',
        { class: 'review-callout', onclick: () => go('#review-start') },
        h('span', { class: 'rc-icon' }, '🧠'),
        h('span', null, h('b', null, `${due} item${due > 1 ? 's' : ''} ready for review`), h('br'), h('span', { class: 'small' }, 'Reviewing right before you forget is the fastest way to remember for good.')),
        h('span', { class: 'rc-go' }, 'Review →'),
      ),
    );
  }

  for (const u of UNITS) page.append(renderUnit(u, next));
  root.replaceChildren(page);
  setTimeout(() => {
    const cur = page.querySelector('.node.current');
    if (cur && cur.getBoundingClientRect().top > window.innerHeight * 0.75) cur.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, 100);
}

function greeting() {
  const hr = new Date().getHours();
  if (hr < 12) return PH.morning;
  if (hr < 18) return PH.day;
  return PH.evening;
}

function renderUnit(u: Unit, next: ReturnType<typeof nextStep>) {
  const unlocked = unitUnlocked(u);
  const prog = unitProgress(u);
  const banner = h(
    'div',
    { class: 'unit-banner', style: { background: u.color } },
    h(
      'div',
      null,
      h('div', { class: 'unit-label' }, LANG === 'ru' ? `UNIT ${u.n} · урок ${u.n}` : `UNIT ${u.n} · Pan Polski lekcja ${u.n}`),
      h('h2', null, u.pl),
      h('div', { class: 'unit-en' }, u.en),
      h('div', { class: 'unit-prog' }, h('div', { style: { width: `${prog * 100}%` } })),
    ),
    h('button', { class: 'guide-btn', onclick: () => go(`#guide-${u.n}`) }, '📘 Guidebook'),
  );
  const nodes = h('div', { class: 'nodes' });
  const items: { icon: string; label: string; sub: string; state: 'locked' | 'open' | 'done'; level?: number; href: string; current: boolean; kind: string }[] = [];
  for (const l of u.lessons) {
    const st = ls(l.id);
    items.push({
      icon: l.icon,
      label: l.title,
      sub: l.goal,
      state: !lessonUnlocked(u, l) ? 'locked' : st.level >= 1 ? 'done' : 'open',
      level: st.level,
      href: `#lesson-${l.id}`,
      current: next?.kind === 'lesson' && next.lesson === l,
      kind: 'lesson',
    });
  }
  if (u.story) {
    items.push({
      icon: '📖',
      label: `Story: ${u.story.title}`,
      sub: 'Read a short text and answer true/false questions',
      state: !storyUnlocked(u) ? 'locked' : state.stories[u.n] ? 'done' : 'open',
      href: `#story-${u.n}`,
      current: next?.kind === 'story' && next.unit === u,
      kind: 'story',
    });
  }
  items.push({
    icon: '🏆',
    label: 'Unit checkpoint',
    sub: 'Mixed test of the whole unit — score 80% to unlock the next unit',
    state: !checkpointUnlocked(u) ? 'locked' : unitPassed(u) ? 'done' : 'open',
    href: `#checkpoint-${u.n}`,
    current: next?.kind === 'checkpoint' && next.unit === u,
    kind: 'checkpoint',
  });

  items.forEach((it, i) => {
    const offset = Math.round(Math.sin(i * 0.95) * 70);
    const crowns = it.kind === 'lesson' && it.level ? '👑'.repeat(Math.min(3, it.level)) : '';
    const pop = h(
      'div',
      { class: 'node-pop' },
      h('b', null, it.label),
      h('div', { class: 'small' }, it.sub),
      it.state === 'locked'
        ? h('div', { class: 'small' }, '🔒 Complete the previous step first')
        : h(
            'button',
            { class: 'btn white', onclick: () => go(it.href) },
            it.state === 'done' ? (it.kind === 'lesson' ? (it.level! >= 3 ? 'Practise again (+XP)' : `Level up → ${['', 'Practice', 'Mastery'][Math.min(2, it.level!)]}`) : 'Do it again') : 'Start',
          ),
      it.kind === 'lesson' && it.state !== 'locked' ? h('div', { class: 'small' }, `Level ${Math.min(3, it.level ?? 0)}/3 — Learn → Practice → Mastery`) : null,
    );
    const node = h(
      'div',
      { class: 'node-wrap', style: { transform: `translateX(${offset}px)` } },
      it.current ? h('div', { class: 'start-tag' }, 'START') : null,
      h(
        'button',
        {
          class: `node ${it.state} ${it.kind}` + (it.current ? ' current' : ''),
          title: it.label,
          onclick: (e: Event) => {
            e.stopPropagation();
            document.querySelectorAll('.node-wrap.open').forEach((x) => x !== node && x.classList.remove('open'));
            node.classList.toggle('open');
            sfx('tap');
          },
        },
        h('span', null, it.state === 'locked' ? '🔒' : it.icon),
        crowns ? h('span', { class: 'crowns' }, crowns) : null,
      ),
      h('div', { class: 'node-label' }, it.label),
      pop,
    );
    nodes.append(node);
  });

  const tools = u.tools.length
    ? h('div', { class: 'unit-tools' }, h('span', { class: 'small muted' }, 'Bonus practice:'), u.tools.map((t) => h('a', { class: 'tool-chip', href: `#tool-${t}` }, `${TOOL_INFO[t].icon} ${TOOL_INFO[t].name}`)))
    : null;

  return h('section', { class: 'unit' + (unlocked ? '' : ' locked'), style: { '--unit': u.color } }, banner, tools, nodes);
}

document.addEventListener('click', () => document.querySelectorAll('.node-wrap.open').forEach((x) => x.classList.remove('open')));

// ============================================================ REVIEW HUB

export function renderReviewHub(root: HTMLElement) {
  const due = dueIds();
  const total = Object.keys(state.items).length;
  const boxes = INTERVALS.map((_, b) => Object.values(state.items).filter((i) => i.box === b).length);
  const maxBox = Math.max(1, ...boxes);
  const labels = ['new / missed', '1 day', '2 days', '4 days', '8 days', '16 days', '5 weeks', '10 weeks'];
  root.replaceChildren(
    h(
      'div',
      { class: 'page' },
      h('h1', null, '🧠 Review'),
      h('p', { class: 'muted' }, 'Spaced repetition: each time you remember something, the gap before you see it again grows (1 → 2 → 4 → 8 days…). Miss it, and it comes back soon. Reviews mix words from all units — this “interleaving” makes memories more flexible.'),
      h(
        'div',
        { class: 'review-cards' },
        reviewCard('⏰', 'Due now', `${due.length} item(s)`, 'Start review', due.length > 0, () => go('#review-start')),
        reviewCard('🎯', 'Weakest items', 'Your trickiest words & forms', 'Practise', total > 0, () => go('#review-weak')),
        reviewCard('🔀', 'Mixed practice', 'Random items you have learned', 'Shuffle', total > 0, () => go('#review-mixed')),
      ),
      h('h2', null, 'Memory strength'),
      total
        ? h(
            'div',
            { class: 'boxes' },
            boxes.map((n, b) =>
              h('div', { class: 'box-col' }, h('div', { class: 'box-bar-wrap' }, h('div', { class: 'box-bar', style: { height: `${(n / maxBox) * 100}%` } })), h('div', { class: 'box-n' }, String(n)), h('div', { class: 'box-label' }, labels[b])),
            ),
          )
        : h('p', { class: 'muted' }, 'Finish your first lesson to start building memories.'),
      h('p', { class: 'small muted' }, `${total} items tracked · ${boxes.slice(4).reduce((a, b) => a + b, 0)} in long-term memory (8+ day interval)`),
    ),
  );
}

function reviewCard(icon: string, t: string, sub: string, btn: string, enabled: boolean, fn: () => void) {
  return h('div', { class: 'card review-card' }, h('div', { class: 'rc-big' }, icon), h('h3', null, t), h('p', { class: 'muted small' }, sub), h('button', { class: 'btn primary', disabled: !enabled, onclick: fn }, btn));
}

export function reviewExercises(kind: string) {
  if (kind === 'weak') return buildReview(weakIds(14), 14);
  if (kind === 'mixed') return buildReview(shuffle(Object.keys(state.items)), 15);
  return buildReview(dueIds(), 16);
}

// ============================================================ WORDS

export function renderWords(root: HTMLElement) {
  let unitFilter = 0;
  let query = '';
  const selected = new Set<string>();
  const list = h('div', { class: 'word-list' });
  const practiceBtn = h('button', { class: 'btn primary', onclick: practise }, 'Practise selected');
  const flashBtn = h('button', { class: 'btn secondary', onclick: () => flashcards(filtered()) }, '🃏 Flashcards');

  function filtered(): Word[] {
    const q = query.toLowerCase();
    return ALL_WORDS.filter((w) => {
      const ref = wordById.get(w.id)!;
      if (unitFilter && ref.unit.n !== unitFilter) return false;
      if (!state.settings.unlockAll && !unitUnlocked(ref.unit)) return false;
      return !q || w.pl.some((p) => p.toLowerCase().includes(q)) || w.en.some((e) => e.toLowerCase().includes(q));
    });
  }
  function draw() {
    const ws = filtered();
    list.replaceChildren(
      ...ws.map((w) => {
        const s = strength(w.id);
        const cb = h('input', { type: 'checkbox', checked: selected.has(w.id) }) as HTMLInputElement;
        cb.addEventListener('change', () => {
          cb.checked ? selected.add(w.id) : selected.delete(w.id);
          practiceBtn.textContent = `Practise selected (${selected.size})`;
        });
        return h(
          'label',
          { class: 'word-row' },
          cb,
          h('span', { class: 'w-emoji' }, w.emoji ?? '•'),
          h('span', { class: 'w-pl' }, w.pl[0]),
          speaker(w.pl[0]),
          h('span', { class: 'w-en muted' }, w.en.slice(0, 2).join(', ')),
          h('span', { class: 'strength', title: item(w.id) ? `Memory strength ${Math.round(s * 100)}%` : 'Not learned yet' }, h('span', { style: { width: `${s * 100}%`, background: s > 0.6 ? 'var(--green)' : s > 0.3 ? 'var(--yellow)' : 'var(--red)' } })),
        );
      }),
    );
    if (!ws.length) list.append(h('p', { class: 'muted' }, 'Nothing here yet — unlock more units on the path.'));
  }
  function practise() {
    const ws = [...selected].map((id) => wordById.get(id)!).filter(Boolean);
    if (ws.length < 2) return toast('Select at least 2 words');
    practiceIds = ws.map((w) => w.id);
    go('#practice');
  }
  const search = h('input', { class: 'search', placeholder: `🔎 Search ${LI.name} or English…` }) as HTMLInputElement;
  search.addEventListener('input', () => {
    query = search.value;
    draw();
  });
  const sel = h('select', { class: 'select' }, h('option', { value: '0' }, 'All units'), UNITS.map((u) => h('option', { value: String(u.n) }, `Unit ${u.n}: ${u.en}`))) as HTMLSelectElement;
  sel.addEventListener('change', () => {
    unitFilter = Number(sel.value);
    draw();
  });
  root.replaceChildren(
    h(
      'div',
      { class: 'page' },
      h('h1', null, '📚 Words'),
      h('p', { class: 'muted' }, 'Every word from the path, with its memory strength. Tap 🔊 to hear it. Select words to build your own practice set, or flip through flashcards.'),
      h('div', { class: 'row wrap' }, search, sel, flashBtn, practiceBtn),
      list,
    ),
  );
  draw();
}

let practiceIds: string[] = [];

export function practiceWords(): Word[] {
  return practiceIds.map((id) => wordById.get(id)!).filter(Boolean);
}

export function wordPracticeExercises() {
  return buildWordPractice(practiceWords());
}

function flashcards(words: Word[]) {
  if (!words.length) return toast('No words to show');
  const deck = shuffle(words);
  let i = 0, known = 0;
  let dir: 'en2pl' | 'pl2en' = 'en2pl';
  const overlay = h('div', { class: 'overlay' });
  function close() {
    overlay.remove();
    save();
    document.removeEventListener('keydown', key);
  }
  function key(e: KeyboardEvent) {
    if (e.key === 'Escape') close();
    if (e.key === ' ') {
      e.preventDefault();
      overlay.querySelector<HTMLElement>('.flash')?.click();
    }
    if (e.key === 'ArrowRight' || e.key === '2') rate(true);
    if (e.key === 'ArrowLeft' || e.key === '1') rate(false);
  }
  function rate(ok: boolean) {
    const card = overlay.querySelector('.flash');
    if (!card?.classList.contains('flipped')) return;
    review(deck[i].id, ok);
    if (ok) known++;
    i++;
    draw();
  }
  function draw() {
    if (i >= deck.length) {
      overlay.replaceChildren(
        h('div', { class: 'flash-wrap' }, h('h2', null, `Done! ${known}/${deck.length} known`), h('p', { class: 'muted' }, 'Your answers updated the review schedule.'), h('button', { class: 'btn primary', onclick: close }, 'Close')),
      );
      return;
    }
    const w = deck[i];
    const front = dir === 'en2pl' ? h('div', null, h('div', { class: 'flash-emoji' }, w.emoji ?? ''), h('div', { class: 'flash-text' }, w.en[0])) : h('div', null, h('div', { class: 'flash-text' }, w.pl[0]));
    const back = h('div', null, h('div', { class: 'flash-emoji' }, w.emoji ?? ''), h('div', { class: 'flash-text' }, w.pl[0]), h('div', { class: 'muted' }, w.en.slice(0, 2).join(' · ')));
    const card = h('div', { class: 'flash', tabindex: '0' }, h('div', { class: 'flash-face' }, front, h('div', { class: 'small muted' }, 'Say the answer in your head, then tap to flip')));
    card.addEventListener('click', () => {
      if (card.classList.contains('flipped')) return;
      card.classList.add('flipped');
      card.replaceChildren(h('div', { class: 'flash-face' }, back));
      speak(w.pl[0]);
      btns.style.visibility = 'visible';
    });
    if (dir === 'pl2en') setTimeout(() => speak(w.pl[0]), 200);
    const btns = h(
      'div',
      { class: 'row center', style: { visibility: 'hidden' } },
      h('button', { class: 'btn danger', onclick: () => rate(false) }, '✖ Didn’t know (1)'),
      h('button', { class: 'btn primary', onclick: () => rate(true) }, '✔ Knew it (2)'),
    );
    overlay.replaceChildren(
      h(
        'div',
        { class: 'flash-wrap' },
        h(
          'div',
          { class: 'row spread' },
          h('span', { class: 'muted' }, `${i + 1} / ${deck.length}`),
          h('button', { class: 'btn ghost small', onclick: () => { dir = dir === 'en2pl' ? 'pl2en' : 'en2pl'; draw(); } }, dir === 'en2pl' ? 'EN → PL' : 'PL → EN'),
          h('button', { class: 'icon-btn', onclick: close }, '✕'),
        ),
        card,
        btns,
      ),
    );
  }
  document.addEventListener('keydown', key);
  document.body.append(overlay);
  draw();
}

// ============================================================ GUIDEBOOK

export function renderGuide(root: HTMLElement, n?: number) {
  if (!n) {
    root.replaceChildren(
      h(
        'div',
        { class: 'page' },
        h('h1', null, '📘 Guidebook'),
        h('p', { class: 'muted' }, 'Grammar explanations and word lists for every unit — your quick reference' + (LANG === 'ru' ? '.' : ', mirroring the “Wyjaśniamy gramatykę” boxes in Pan Polski.')),
        h('div', { class: 'guide-grid' }, UNITS.map((u) => h('a', { class: 'guide-card', href: `#guide-${u.n}`, style: { borderColor: u.color } }, h('div', { class: 'gc-icon' }, u.icon), h('b', null, `${u.n}. ${u.pl}`), h('div', { class: 'small muted' }, u.en)))),
      ),
    );
    return;
  }
  const u = UNITS.find((x) => x.n === n);
  if (!u) return go('#guide');
  root.replaceChildren(
    h(
      'div',
      { class: 'page guide' },
      h('a', { class: 'back', href: '#guide' }, '← All units'),
      h('div', { class: 'unit-banner', style: { background: u.color } }, h('div', null, h('div', { class: 'unit-label' }, `UNIT ${u.n}`), h('h2', null, u.pl), h('div', { class: 'unit-en' }, u.en))),
      h('h2', null, '✅ By the end of this unit you can…'),
      h('ul', { class: 'can-do' }, u.can.map((c) => h('li', null, c))),
      ...u.lessons.map((l) =>
        h(
          'section',
          { class: 'card guide-lesson' },
          h('h2', null, `${l.icon} ${l.title}`),
          h('p', { class: 'muted' }, l.goal),
          ...l.tips.map((t) => h('div', { class: 'guide-tip' }, h('h3', null, '💡 ' + t.title), h('div', { html: t.html }))),
          h('table', { class: 'vocab' }, h('tbody', null, l.words.map((w) => h('tr', null, h('td', null, w.emoji ?? ''), h('td', null, h('b', null, w.pl[0]), ' ', speaker(w.pl[0])), h('td', { class: 'muted' }, w.en.slice(0, 2).join(', ')))))),
          lessonUnlocked(u, l) ? h('a', { class: 'btn secondary small', href: `#lesson-${l.id}` }, ls(l.id).level ? 'Practise this lesson' : 'Start this lesson') : null,
        ),
      ),
    ),
  );
}

// ============================================================ TOOLS INDEX

export function renderTools(root: HTMLElement) {
  root.replaceChildren(
    h(
      'div',
      { class: 'page' },
      h('h1', null, '🧰 Practice gym'),
      h('p', { class: 'muted' }, 'Unlimited, low-pressure drills for the skills that need lots of repetition.'),
      h(
        'div',
        { class: 'guide-grid' },
        (Object.keys(TOOL_INFO) as ToolId[]).map((t) =>
          h('a', { class: 'guide-card', href: `#tool-${t}` }, h('div', { class: 'gc-icon' }, TOOL_INFO[t].icon), h('b', null, TOOL_INFO[t].name), h('div', { class: 'small muted' }, TOOL_INFO[t].desc)),
        ),
      ),
    ),
  );
}

// ============================================================ STATS

export function renderStats(root: HTMLElement) {
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() - (13 - i) * 86_400_000);
    return { d, xp: state.daily[dayKey(d)] ?? 0 };
  });
  const maxXp = Math.max(state.settings.dailyGoal, ...days.map((d) => d.xp));
  const items = Object.values(state.items);
  const learnedWords = Object.entries(state.items).filter(([id, s]) => id.startsWith('w:') && s.right > 0).length;
  const longTerm = items.filter((s) => s.box >= 4).length;
  const acc = state.answers.total ? Math.round((state.answers.correct / state.answers.total) * 100) : 0;
  const mins = Math.round(state.seconds / 60);
  root.replaceChildren(
    h(
      'div',
      { class: 'page' },
      h('h1', null, '📈 Your progress'),
      h(
        'div',
        { class: 'stat-grid' },
        statCard('🔥', String(liveStreak()), 'day streak'),
        statCard('🏅', String(state.bestStreak), 'best streak'),
        statCard('⚡', String(state.xp), 'total XP'),
        statCard('📚', `${learnedWords}/${ALL_WORDS.length}`, 'words learned'),
        statCard('🧠', String(longTerm), 'in long-term memory'),
        statCard('🎯', `${acc}%`, 'accuracy'),
        statCard('⏱️', `${mins} min`, 'time studied'),
        statCard('🏆', `${UNITS.filter(unitPassed).length}/${UNITS.length}`, 'units passed'),
      ),
      h('h2', null, 'XP — last 14 days'),
      h(
        'div',
        { class: 'xp-chart' },
        days.map(({ d, xp }) =>
          h(
            'div',
            { class: 'xp-col', title: `${xp} XP` },
            h('div', { class: 'xp-val small' }, xp ? String(xp) : ''),
            h('div', { class: 'xp-bar-wrap' }, h('div', { class: 'xp-bar' + (xp >= state.settings.dailyGoal ? ' met' : ''), style: { height: `${(xp / maxXp) * 100}%` } })),
            h('div', { class: 'xp-day small muted' }, (LANG === 'ru' ? ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'] : ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'])[d.getDay()]),
          ),
        ),
      ),
      h('p', { class: 'small muted' }, LANG === 'ru' ? 'Day labels are Russian abbreviations: пн = понедельник, вт = вторник, ср = среда, чт = четверг, пт = пятница, сб = суббота, вс = воскресенье.' : 'Day labels are Polish abbreviations: pn = poniedziałek, wt = wtorek, śr = środa, cz = czwartek, pt = piątek, sb = sobota, nd = niedziela.'),
      h('h2', null, 'Units'),
      h(
        'div',
        { class: 'unit-progress-list' },
        UNITS.map((u) =>
          h('div', { class: 'upl' }, h('span', null, `${u.icon} ${u.n}. ${u.pl}`), h('div', { class: 'upl-bar' }, h('div', { style: { width: `${unitProgress(u) * 100}%`, background: u.color } })), h('span', { class: 'small muted' }, state.units[u.n]?.passed ? `✅ ${Math.round(state.units[u.n].score * 100)}%` : '')),
        ),
      ),
    ),
  );
}

function statCard(icon: string, v: string, l: string) {
  return h('div', { class: 'card stat-card' }, h('div', { class: 'sc-icon' }, icon), h('div', { class: 'sc-val' }, v), h('div', { class: 'sc-label muted small' }, l));
}

// ============================================================ SCIENCE

export function renderScience(root: HTMLElement) {
  const items: [string, string, string][] = [
    ['🔁', 'Spaced repetition', 'Every word, sentence, verb table and grammar item gets its own review schedule (1, 2, 4, 8, 16, 35, 70 days). Reviewing just before you would forget produces far better long-term retention than cramming (Ebbinghaus; Cepeda et al., 2006).'],
    ['🧪', 'Retrieval practice (the testing effect)', 'Almost every screen asks you to recall something rather than re-read it. Actively pulling information out of memory strengthens it more than studying it again (Roediger & Karpicke, 2006).'],
    ['🔀', 'Interleaving', 'Lessons and reviews mix vocabulary, grammar and sentences, and reviews mix all units. Mixing makes practice feel harder but improves long-term learning and transfer (Rohrer & Taylor, 2007).'],
    ['🪜', 'Small chunks & low cognitive load', 'New words arrive three at a time, each immediately followed by a quick check. Grammar is introduced one pattern per lesson, with a “spotlight” card before practice (Sweller’s cognitive load theory; Miller’s “chunking”).'],
    ['📈', 'Desirable difficulty: recognise → recall → produce', 'Level 1 is mostly recognition (multiple choice, pictures), level 2 adds recall (word banks, typing), level 3 “Mastery” is production (typing, dictation). Effortful generation boosts memory (Bjork, 1994; the generation effect).'],
    ['🖼️', 'Dual coding', 'Words are paired with pictures (emoji) and sound. Encoding information both visually and verbally creates more retrieval paths (Paivio).'],
    ['👂', 'Audio first & shadowing', `Every ${LI.name} word and sentence can be heard (with a slow 🐢 mode). Speaking exercises ask you to repeat aloud, and ear-training games target hard sound contrasts like ${LANG === 'ru' ? 'ы/и or hard/soft consonants' : 'sz/ś or cz/ć'}.`],
    ['⚡', 'Immediate, explanatory feedback', 'You instantly see whether you were right, the correct answer, and often the full verb table. Mistakes come back at the end of the lesson and sooner in your reviews (error-correction feedback, Hattie & Timperley, 2007).'],
    ['📖', 'Comprehensible input', 'Each unit ends with a short story using only what you have learned (+ a little more), with tap-to-translate support — reading just above your level drives acquisition (Krashen’s i+1).'],
    ['🎯', 'Mastery learning', 'A checkpoint at the end of each unit (80% to pass) makes sure the foundation is solid before you build on it (Bloom, 1968).'],
    ['🗣️', 'Chunks before rules', (LANG === 'ru' ? 'Phrases like “У меня есть” or “Меня зовут” are taught' : 'Phrases like “Jestem z Polski” or “na basen” are taught') + ' as ready-to-use chunks before the grammar behind them — the way native speakers actually store language (lexical approach).'],
    ['🔥', 'Habit & motivation', 'Short sessions, a daily goal, streaks and XP make a little practice every day easy. Frequent short sessions beat rare long ones (distributed practice).'],
  ];
  root.replaceChildren(
    h(
      'div',
      { class: 'page' },
      h('h1', null, '🔬 How this course works'),
      h('p', { class: 'muted' }, (LANG === 'ru' ? 'This path covers Russian at A1 level in 14 units, built the same way as the Polish course.' : 'This path follows the A1 part of Pan Polski (lessons 1–14).') + ' Its exercises are built around learning techniques with strong research support:'),
      h('div', { class: 'science' }, items.map(([i, t, d]) => h('div', { class: 'card sci' }, h('div', { class: 'sci-icon' }, i), h('div', null, h('h3', null, t), h('p', null, d))))),
      h(
        'div',
        { class: 'card info' },
        h('h3', null, '💡 Tips for best results'),
        h(
          'ul',
          null,
          h('li', null, 'Do a little every day (10–15 minutes) rather than a lot once a week.'),
          h('li', null, 'Clear your Review queue before starting a new lesson.'),
          h('li', null, 'Always say words out loud — even when the app does not ask you to.'),
          h('li', null, 'Take each lesson to Mastery (👑👑👑) before the unit checkpoint if it felt hard.'),
          LANG === 'ru' ? h('li', null, 'Learn the stress of each word with it: listen with 🐢 and copy the rhythm.') : h('li', null, 'Use the book alongside: listen to the Pan Polski recordings and do its exercises after the matching unit here.'),
        ),
      ),
    ),
  );
}

// ============================================================ SETTINGS

export function renderSettings(root: HTMLElement) {
  const s = state.settings;
  const toggle = (label: string, key: 'sound' | 'speaking' | 'unlockAll' | 'autoplay', desc: string) => {
    const cb = h('input', { type: 'checkbox', checked: s[key] }) as HTMLInputElement;
    cb.addEventListener('change', () => {
      s[key] = cb.checked;
      save();
    });
    return h('label', { class: 'setting' }, h('div', null, h('b', null, label), h('div', { class: 'small muted' }, desc)), cb);
  };
  const rate = h('input', { type: 'range', min: '0.5', max: '1.2', step: '0.05', value: String(s.rate) }) as HTMLInputElement;
  const rateVal = h('span', null, `${s.rate.toFixed(2)}×`);
  rate.addEventListener('input', () => {
    s.rate = Number(rate.value);
    rateVal.textContent = `${s.rate.toFixed(2)}×`;
    save();
  });
  const goal = h('select', { class: 'select' }, [10, 20, 30, 50, 80].map((g) => h('option', { value: String(g), selected: s.dailyGoal === g }, `${g} XP / day — ${{ 10: 'casual', 20: 'regular', 30: 'serious', 50: 'intense', 80: 'insane' }[g]}`))) as HTMLSelectElement;
  goal.addEventListener('change', () => {
    s.dailyGoal = Number(goal.value);
    save();
  });
  const box = h('textarea', { class: 'answer-input small', rows: 4, style: { display: 'none', marginTop: '10px' } }) as HTMLTextAreaElement;
  const file = h('input', { type: 'file', accept: '.json', style: { display: 'none' } }) as HTMLInputElement;
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    if (!f) return;
    try {
      importJson(await f.text());
    } catch (e) {
      toast('Import failed: ' + (e as Error).message);
    }
  });
  const voiceInfo = !canSpeak()
    ? '❌ This browser has no speech synthesis.'
    : hasPolishVoice()
      ? `✅ A ${LI.name} voice is available.`
      : `⚠️ No ${LI.name} voice found — audio may sound wrong. On Android: Settings → Text-to-speech → Google → install ${LI.name}. On Windows: Settings → Time & language → Speech → Add voices → ${LI.name}.`;
  root.replaceChildren(
    h(
      'div',
      { class: 'page' },
      h('h1', null, '⚙️ Settings'),
      h('div', { class: 'card' }, h('h3', null, '🌍 Course'), h('p', { class: 'small' }, `You are learning ${LI.flag} ${LI.name}. Each course keeps its own progress.`), h('button', { class: 'btn secondary small', onclick: openCoursePicker }, 'Switch course')),
      h('div', { class: 'card' }, h('h3', null, '🔊 Audio'), h('p', { class: 'small' }, voiceInfo), h('button', { class: 'btn secondary small', onclick: () => speak(LI.sample) }, 'Test voice'), h('label', { class: 'setting' }, h('div', null, h('b', null, 'Speech speed'), h('div', { class: 'small muted' }, 'Slower helps at the start. The 🐢 button is always slower still.')), h('div', null, rate, ' ', rateVal)), toggle('Auto-play audio', 'autoplay', `Play ${LI.name} automatically when a word or sentence appears.`), toggle('Sound effects', 'sound', 'Dings and pops for right and wrong answers.'), toggle('Speaking exercises', 'speaking', canListen() ? 'Use your microphone to practise pronunciation.' : 'Your browser can’t recognise speech, so these become “repeat aloud” exercises (try Chrome or Edge).')),
      h('div', { class: 'card' }, h('h3', null, '🎯 Goals'), h('label', { class: 'setting' }, h('div', null, h('b', null, 'Daily goal')), goal), toggle('Unlock everything', 'unlockAll', 'Skip the order — useful if you already studied some units in class.')),
      h(
        'div',
        { class: 'card' },
        h('h3', null, '💾 Your data'),
        h('p', { class: 'small muted' }, 'Progress is saved on this device only. To move it between your phone and computer, tap Copy progress, send the text to yourself, then Paste progress on the other device.'),
        h(
          'div',
          { class: 'row wrap' },
          h('button', {
            class: 'btn secondary small',
            onclick: async () => {
              box.value = exportJson();
              box.style.display = 'block';
              try {
                await navigator.clipboard.writeText(box.value);
                toast('Progress copied — paste it on your other device');
              } catch {
                box.select();
                toast('Copy the text in the box below');
              }
            },
          }, '📋 Copy progress'),
          h('button', {
            class: 'btn secondary small',
            onclick: () => {
              if (box.style.display !== 'block' || !box.value.trim()) {
                box.value = '';
                box.style.display = 'block';
                box.placeholder = 'Paste copied progress here, then tap “Paste progress” again';
                box.focus();
                return;
              }
              try {
                importJson(box.value.trim());
              } catch (e) {
                toast('Import failed: ' + (e as Error).message);
              }
            },
          }, '📥 Paste progress'),
          h('button', { class: 'btn ghost small', onclick: () => file.click() }, '📂 Import file'),
          h('button', { class: 'btn danger small', onclick: async () => (await ask('Delete ALL progress? This cannot be undone.', 'Delete everything')) && resetAll() }, '🗑 Reset everything'),
          file,
        ),
        box,
      ),
    ),
  );
}
