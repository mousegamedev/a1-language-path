import type { Ex, Result } from '../types';
import { sfx, speak, stopSpeech } from '../engine/audio';
import { review, save, state } from '../engine/store';
import { rand } from '../engine/text';
import { ask, confetti, h } from './dom';
import { LI, PH } from '../lang';
import { renderEx, type ExView } from './exercises';

export interface SessionStats {
  graded: number;
  firstTryRight: number;
  accuracy: number;
  maxCombo: number;
  seconds: number;
  missed: string[];
}

export interface SessionEnd {
  xp: number;
  heading: string;
  message: string;
  passed?: boolean;
}

export interface SessionOpts {
  title: string;
  color?: string;
  exercises: Ex[];
  finish(stats: SessionStats): SessionEnd;
  done(): void;
  exit(): void;
}

const PRAISE = PH.praise;
const COMFORT = PH.comfort;

const SPEAK_AFTER = new Set<Ex['kind']>(['type', 'fill', 'conjPick', 'conjType', 'image']);

export function runSession(root: HTMLElement, opts: SessionOpts) {
  const queue = opts.exercises.slice();
  const total = queue.length;
  const retries = new Map<Ex, number>();
  const missed = new Set<string>();
  let idx = 0, solved = 0, graded = 0, firstTryRight = 0, combo = 0, maxCombo = 0;
  const started = Date.now();
  let view: ExView | null = null;
  let phase: 'answer' | 'feedback' = 'answer';
  let ready = false;

  const bar = h('div', { class: 'progress-fill' });
  const comboEl = h('div', { class: 'combo' });
  const top = h(
    'div',
    { class: 'session-top' },
    h('button', { class: 'icon-btn', title: 'Quit', onclick: quit }, '✕'),
    h('div', { class: 'progress' }, bar),
    comboEl,
  );
  const stage = h('div', { class: 'stage' });
  const feedback = h('div', { class: 'feedback' });
  const skipBtn = h('button', { class: 'btn ghost', onclick: skipExercise }, 'Skip');
  const mainBtn = h('button', { class: 'btn primary', onclick: primary }, 'Check');
  const footer = h('div', { class: 'session-footer' }, h('div', { class: 'footer-inner' }, feedback, h('div', { class: 'footer-btns' }, skipBtn, mainBtn)));
  const wrap = h('div', { class: 'session' }, top, stage, footer);
  if (opts.color) wrap.style.setProperty('--unit', opts.color);
  root.replaceChildren(wrap);

  const onKey = (e: KeyboardEvent) => {
    if (!document.body.contains(wrap)) return document.removeEventListener('keydown', onKey);
    const tag = (e.target as HTMLElement).tagName;
    if (e.key === 'Enter' && tag !== 'TEXTAREA' && tag !== 'INPUT') {
      e.preventDefault();
      if (!mainBtn.disabled) primary();
      return;
    }
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (phase === 'answer' && view?.onKey?.(e)) e.preventDefault();
  };
  document.addEventListener('keydown', onKey);

  async function quit() {
    if (solved === 0 || (await ask('Quit this session? Words you already answered stay saved for review.', 'Quit', 'Keep going'))) {
      document.removeEventListener('keydown', onKey);
      stopSpeech();
      save();
      opts.exit();
    }
  }

  function setProgress() {
    bar.style.width = `${Math.min(100, (solved / total) * 100)}%`;
    comboEl.textContent = combo >= 3 ? `🔥 ${combo}` : '';
    comboEl.classList.toggle('hot', combo >= 3);
  }

  function show() {
    if (idx >= queue.length) return end();
    const ex = queue[idx];
    phase = 'answer';
    ready = false;
    feedback.replaceChildren();
    footer.className = 'session-footer';
    view = renderEx(ex, {
      setReady: (r) => {
        ready = r;
        updateBtn();
      },
      submit: () => {
        if (ready) primary();
      },
    });
    stage.replaceChildren(view.el);
    view.el.classList.add('enter');
    stage.scrollTop = 0;
    skipBtn.style.display = view.mode === 'graded' && /listen|build|typeSentence|speak/.test(ex.kind) ? '' : 'none';
    if (ex.kind === 'build' && ex.mode !== 'listen') skipBtn.style.display = 'none';
    if (ex.kind === 'typeSentence' && ex.mode !== 'dictation') skipBtn.style.display = 'none';
    skipBtn.textContent = 'Can’t listen now';
    updateBtn();
    setTimeout(() => view?.focus?.(), 50);
    setProgress();
  }

  function updateBtn() {
    if (!view) return;
    if (phase === 'feedback') {
      mainBtn.textContent = 'Continue';
      mainBtn.disabled = false;
    } else if (view.mode === 'info') {
      mainBtn.textContent = 'Continue';
      mainBtn.disabled = false;
    } else if (view.mode === 'self') {
      mainBtn.textContent = 'Continue';
      mainBtn.disabled = !ready;
    } else {
      mainBtn.textContent = 'Check';
      mainBtn.disabled = !ready;
    }
  }

  function skipExercise() {
    // Skipping an audio exercise is free: no penalty, not repeated.
    solved++;
    idx++;
    show();
  }

  function primary() {
    if (!view) return;
    if (phase === 'feedback' || view.mode === 'info') {
      idx++;
      if (phase !== 'feedback') solved++;
      return show();
    }
    if (view.mode === 'self') {
      const r = view.check();
      record(r);
      if (!r.skipped) {
        graded++;
        if (r.correct) firstTryRight++;
      }
      solved++;
      idx++;
      return show();
    }
    if (!ready) return;
    const ex = queue[idx];
    const r = view.check();
    record(r);
    const isRetry = retries.has(ex);
    if (!isRetry) {
      graded++;
      if (r.correct) firstTryRight++;
    }
    if (r.correct) {
      combo++;
      maxCombo = Math.max(maxCombo, combo);
      solved++;
      sfx('right');
    } else {
      combo = 0;
      sfx('wrong');
      r.items.forEach((it) => missed.add(it.id));
      const n = retries.get(ex) ?? 0;
      if (n < 1) {
        retries.set(ex, n + 1);
        queue.push(ex); // see it again at the end of this session
      } else solved++;
    }
    if (r.answerAudio && (!r.correct || SPEAK_AFTER.has(ex.kind) || (ex.kind === 'mcq' && ex.mode === 'en2pl') || (ex.kind === 'build' && ex.mode === 'en2pl') || (ex.kind === 'typeSentence' && ex.mode === 'en2pl'))) {
      setTimeout(() => speak(r.answerAudio!), 150);
    }
    showFeedback(r, !r.correct && (retries.get(ex) ?? 0) === 1 && !isRetry);
    phase = 'feedback';
    updateBtn();
    setProgress();
    skipBtn.style.display = 'none';
  }

  function record(r: Result) {
    for (const it of r.items) review(it.id, it.ok);
    save();
  }

  function showFeedback(r: Result, willRepeat: boolean) {
    footer.className = 'session-footer ' + (r.correct ? 'ok' : 'bad');
    const [pl, en] = r.correct ? rand(PRAISE) : rand(COMFORT);
    feedback.replaceChildren(
      h(
        'div',
        { class: 'fb' },
        h('div', { class: 'fb-icon' }, r.correct ? '✔' : '✖'),
        h(
          'div',
          null,
          h('div', { class: 'fb-head' }, pl, h('span', { class: 'fb-en' }, ` ${en}`)),
          !r.correct && r.answer ? h('div', { class: 'fb-answer' }, h('b', null, 'Correct answer: '), r.answer) : null,
          r.correct && r.note ? h('div', { class: 'fb-note' }, r.note) : null,
          r.correct && !r.note && r.answer && combo % 4 === 0 ? h('div', { class: 'fb-note' }, r.answer) : null,
          r.explain ? h('div', { class: 'fb-explain' }, r.explain) : null,
          willRepeat ? h('div', { class: 'fb-explain' }, '🔁 We’ll come back to this one at the end.') : null,
        ),
      ),
    );
  }

  function end() {
    document.removeEventListener('keydown', onKey);
    const seconds = Math.round((Date.now() - started) / 1000);
    state.seconds += seconds;
    const stats: SessionStats = {
      graded,
      firstTryRight,
      accuracy: graded ? firstTryRight / graded : 1,
      maxCombo,
      seconds,
      missed: [...missed],
    };
    const res = opts.finish(stats);
    save();
    sfx('done');
    if (res.passed !== false) confetti();
    const mm = Math.floor(seconds / 60), ss = seconds % 60;
    root.replaceChildren(
      h(
        'div',
        { class: 'session-end' },
        h('div', { class: 'end-mascot bounce' }, res.passed === false ? LI.mascot + '💪' : LI.mascot + '🎉'),
        h('h1', null, res.heading),
        h('p', { class: 'muted' }, res.message),
        h(
          'div',
          { class: 'end-stats' },
          stat('⚡', `+${res.xp}`, 'XP'),
          stat('🎯', `${Math.round(stats.accuracy * 100)}%`, 'accuracy'),
          stat('⏱️', `${mm}:${String(ss).padStart(2, '0')}`, 'time'),
          stat('🔥', String(maxCombo), 'best combo'),
        ),
        stats.missed.length
          ? h('p', { class: 'muted small' }, `🧠 ${stats.missed.length} item(s) you missed will come back sooner in your Review — that’s spaced repetition at work.`)
          : null,
        h('button', { class: 'btn primary wide', onclick: () => opts.done() }, 'Continue'),
      ),
    );
  }

  show();
}

function stat(icon: string, value: string, label: string) {
  return h('div', { class: 'end-stat' }, h('div', { class: 'end-stat-icon' }, icon), h('div', { class: 'end-stat-val' }, value), h('div', { class: 'end-stat-label' }, label));
}
