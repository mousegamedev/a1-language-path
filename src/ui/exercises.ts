import type { Ex, Result, Sentence, Word } from '../types';
import { conjId, fillId, gloss, ALL_SENTENCES } from '../data/course';
import { canListen, listen, sfx, speak } from '../engine/audio';
import { state } from '../engine/store';
import { grade, norm, shuffle, similarity } from '../engine/text';
import { h } from './dom';
import { LANG, LI } from '../lang';

export interface ExCtx {
  setReady(r: boolean): void;
  submit(): void;
}

export interface ExView {
  el: HTMLElement;
  /** graded: Check button; info: Continue; self: Continue enabled by the exercise. */
  mode: 'graded' | 'info' | 'self';
  check(): Result;
  onKey?(e: KeyboardEvent): boolean;
  focus?(): void;
}

const PRONOUNS = LI.personsShort;

// ---------- shared widgets ----------

export function speaker(text: string, opts: { big?: boolean; slow?: boolean } = {}) {
  const wrap = h('span', { class: 'speakers' });
  const b = h(
    'button',
    {
      class: 'speak-btn' + (opts.big ? ' big' : ''),
      title: 'Listen',
      onclick: (e: Event) => {
        e.stopPropagation();
        b.classList.add('playing');
        speak(text).then(() => b.classList.remove('playing'));
      },
    },
    '🔊',
  );
  wrap.append(b);
  if (opts.slow !== false && opts.big) {
    wrap.append(
      h(
        'button',
        {
          class: 'speak-btn slow',
          title: 'Listen slowly',
          onclick: (e: Event) => {
            e.stopPropagation();
            speak(text, true);
          },
        },
        '🐢',
      ),
    );
  }
  return wrap;
}

/** Polish text where each word shows a hint on hover/tap. */
export function hinted(text: string) {
  const wrap = h('span', { class: 'hinted' });
  text.split(/(\s+)/).forEach((tok) => {
    if (/^\s+$/.test(tok)) return wrap.append(tok);
    const g = gloss(tok);
    if (!g) return wrap.append(h('span', { class: 'tok' }, tok));
    const t = h('span', { class: 'tok has-hint', tabindex: '0' }, tok, h('span', { class: 'hint' }, g));
    t.addEventListener('click', (e) => {
      e.stopPropagation();
      t.classList.toggle('open');
    });
    wrap.append(t);
  });
  return wrap;
}

function title(text: string, sub?: string) {
  return h('div', { class: 'ex-title' }, h('h2', null, text), sub ? h('p', { class: 'ex-sub' }, sub) : null);
}

function mascot(text: Node | string, audio?: string) {
  return h('div', { class: 'mascot-row' }, h('div', { class: 'mascot' }, LI.mascot), h('div', { class: 'bubble' }, audio ? speaker(audio) : null, text));
}

function autoplay(text: string) {
  if (state.settings.autoplay) setTimeout(() => speak(text), 250);
}

const PL_LETTERS = LI.keys;
let kbOpen = false;

function textInput(ctx: ExCtx, placeholder: string, multiline = false) {
  const input = (multiline
    ? h('textarea', { class: 'answer-input', rows: 2, placeholder, spellcheck: false, autocapitalize: 'off' })
    : h('input', { class: 'answer-input', placeholder, spellcheck: false, autocomplete: 'off', autocapitalize: 'off' })) as
    | HTMLInputElement
    | HTMLTextAreaElement;
  input.addEventListener('input', () => ctx.setReady(input.value.trim().length > 0));
  input.addEventListener('keydown', (e: Event) => {
    if ((e as KeyboardEvent).key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      if (input.value.trim()) ctx.submit();
    }
  });
  const keys = h(
    'div',
    { class: 'pl-keys' },
    PL_LETTERS.map((ch) =>
      h(
        'button',
        {
          class: 'pl-key',
          tabindex: '-1',
          onmousedown: (e: Event) => e.preventDefault(),
          onclick: () => {
            const s = input.selectionStart ?? input.value.length;
            const en = input.selectionEnd ?? s;
            input.value = input.value.slice(0, s) + ch + input.value.slice(en);
            input.selectionStart = input.selectionEnd = s + 1;
            input.focus();
            ctx.setReady(true);
          },
        },
        ch,
      ),
    ),
  );
  if (LANG === 'ru') {
    // Full Cyrillic keyboard, folded away by default (phones can also add a Russian keyboard).
    keys.classList.add('cyr');
    keys.style.display = kbOpen ? '' : 'none';
    const toggle = h('button', {
      class: 'kb-toggle',
      tabindex: '-1',
      onmousedown: (e: Event) => e.preventDefault(),
      onclick: () => {
        kbOpen = keys.style.display === 'none';
        keys.style.display = kbOpen ? '' : 'none';
        toggle.textContent = kbOpen ? '⌨ Hide АБВ' : '⌨ АБВ keyboard';
      },
    }, kbOpen ? '⌨ Hide АБВ' : '⌨ АБВ keyboard');
    return { input, el: h('div', { class: 'input-wrap' }, input, h('div', { class: 'kb-row' }, toggle, h('span', { class: 'small muted' }, 'Latin letters work too: privet = привет')), keys) };
  }
  return { input, el: h('div', { class: 'input-wrap' }, input, keys) };
}

function choiceGrid<T>(
  items: T[],
  render: (t: T, i: number) => (Node | string | null)[],
  onPick: (t: T, i: number) => void,
  cls = 'choices',
) {
  let selected = -1;
  const btns = items.map((t, i) =>
    h(
      'button',
      {
        class: 'choice',
        onclick: () => select(i),
      },
      h('span', { class: 'kbd' }, String(i + 1)),
      ...render(t, i),
    ),
  );
  function select(i: number) {
    selected = i;
    btns.forEach((b, j) => b.classList.toggle('selected', j === i));
    sfx('tap');
    onPick(items[i], i);
  }
  return {
    el: h('div', { class: cls }, btns),
    get selected() {
      return selected;
    },
    select,
    mark(correct: number) {
      btns.forEach((b, j) => {
        b.disabled = true;
        if (j === correct) b.classList.add('right');
        else if (j === selected) b.classList.add('wrong');
      });
    },
    onKey(e: KeyboardEvent) {
      const n = Number(e.key);
      if (n >= 1 && n <= items.length) {
        select(n - 1);
        return true;
      }
      return false;
    },
  };
}

function wordItem(w: Word, ok: boolean) {
  return [{ id: w.id, ok }];
}

function exampleFor(w: Word): Sentence | undefined {
  const k = w.pl[0].toLowerCase().replace(/[?.!…]/g, '');
  if (k.length < 3) return undefined;
  return ALL_SENTENCES.find((s) => s.pl[0].toLowerCase().includes(k));
}

// ---------- renderers ----------

export function renderEx(ex: Ex, ctx: ExCtx): ExView {
  switch (ex.kind) {
    case 'tip': {
      return {
        mode: 'info',
        el: h('div', { class: 'ex tip-card' }, h('div', { class: 'tip-badge' }, '💡 Grammar spotlight'), h('h2', null, ex.tip.title), h('div', { class: 'tip-body', html: ex.tip.html })),
        check: () => ({ correct: true, items: [] }),
      };
    }

    case 'teach': {
      const w = ex.word;
      const sample = exampleFor(w);
      autoplay(w.pl[0]);
      return {
        mode: 'info',
        el: h(
          'div',
          { class: 'ex teach' },
          h('div', { class: 'new-badge' }, '✨ New word'),
          h(
            'div',
            { class: 'teach-card' },
            w.emoji ? h('div', { class: 'teach-emoji' }, w.emoji) : null,
            h('div', { class: 'teach-pl' }, w.pl[0], speaker(w.pl[0], { big: true })),
            w.pl.length > 1 ? h('div', { class: 'teach-alt' }, 'also: ' + w.pl.slice(1).join(', ')) : null,
            h('div', { class: 'teach-en' }, w.en[0]),
            w.en.length > 1 ? h('div', { class: 'teach-alt' }, w.en.slice(1, 3).join(' · ')) : null,
            w.note ? h('div', { class: 'teach-note' }, 'ℹ️ ' + w.note) : null,
            sample
              ? h('div', { class: 'teach-example' }, h('div', null, speaker(sample.pl[0]), ' ', hinted(sample.pl[0])), h('div', { class: 'muted' }, sample.en[0]))
              : null,
          ),
          h('p', { class: 'muted center small' }, '🗣️ Say it out loud — producing the sound helps memory.'),
        ),
        check: () => ({ correct: true, items: [] }),
      };
    }

    case 'mcq': {
      const w = ex.word;
      const pl2en = ex.mode === 'pl2en';
      if (pl2en) autoplay(w.pl[0]);
      const grid = choiceGrid(
        ex.options,
        (o) => [h('span', null, pl2en ? o.en[0] : o.pl[0])],
        (o) => {
          ctx.setReady(true);
          if (!pl2en) speak(o.pl[0]);
        },
      );
      return {
        mode: 'graded',
        el: h(
          'div',
          { class: 'ex' },
          title(pl2en ? 'What does this mean?' : `How do you say “${w.en[0]}”?`),
          pl2en ? mascot(hinted(w.pl[0]), w.pl[0]) : mascot(w.emoji ? `${w.emoji}  ${w.en[0]}` : w.en[0]),
          grid.el,
        ),
        onKey: (e) => grid.onKey(e),
        check: () => {
          const pick = ex.options[grid.selected];
          const ok = pick.id === w.id;
          grid.mark(ex.options.indexOf(w));
          return { correct: ok, answer: `${w.pl[0]} = ${w.en[0]}`, answerAudio: w.pl[0], items: wordItem(w, ok) };
        },
      };
    }

    case 'image': {
      const w = ex.word;
      const grid = choiceGrid(
        ex.options,
        (o) => [h('span', { class: 'img-emoji' }, o.emoji ?? '❔'), h('span', { class: 'img-label' }, o.pl[0])],
        (o) => {
          ctx.setReady(true);
          speak(o.pl[0]);
        },
        'choices images',
      );
      return {
        mode: 'graded',
        el: h('div', { class: 'ex' }, title(`Which one is “${w.en[0]}”?`), grid.el),
        onKey: (e) => grid.onKey(e),
        check: () => {
          const ok = ex.options[grid.selected].id === w.id;
          grid.mark(ex.options.indexOf(w));
          return { correct: ok, answer: `${w.pl[0]} = ${w.en[0]}`, answerAudio: w.pl[0], items: wordItem(w, ok) };
        },
      };
    }

    case 'listen': {
      const w = ex.word;
      autoplay(w.pl[0]);
      const grid = choiceGrid(ex.options, (o) => [h('span', null, o.pl[0])], () => ctx.setReady(true));
      return {
        mode: 'graded',
        el: h('div', { class: 'ex' }, title('What do you hear?'), h('div', { class: 'center big-speaker' }, speaker(w.pl[0], { big: true })), grid.el),
        onKey: (e) => grid.onKey(e),
        check: () => {
          const ok = ex.options[grid.selected].id === w.id;
          grid.mark(ex.options.indexOf(w));
          return { correct: ok, answer: `${w.pl[0]} = ${w.en[0]}`, answerAudio: w.pl[0], items: wordItem(w, ok) };
        },
      };
    }

    case 'listenType': {
      const w = ex.word;
      autoplay(w.pl[0]);
      const inp = textInput(ctx, `Type in ${LI.name}…`);
      return {
        mode: 'graded',
        el: h('div', { class: 'ex' }, title('Type what you hear'), h('div', { class: 'center big-speaker' }, speaker(w.pl[0], { big: true })), inp.el),
        focus: () => inp.input.focus(),
        check: () => {
          const g = grade(inp.input.value, w.pl, 'pl');
          inp.input.disabled = true;
          return { correct: g.ok, note: g.note, answer: `${w.pl[0]} = ${w.en[0]}`, answerAudio: w.pl[0], items: wordItem(w, g.ok) };
        },
      };
    }

    case 'type': {
      const w = ex.word;
      const inp = textInput(ctx, `Type in ${LI.name}…`);
      return {
        mode: 'graded',
        el: h('div', { class: 'ex' }, title(`Write this in ${LI.name}`), mascot(w.emoji ? `${w.emoji}  ${w.en[0]}` : w.en[0]), inp.el),
        focus: () => inp.input.focus(),
        check: () => {
          const g = grade(inp.input.value, w.pl, 'pl');
          inp.input.disabled = true;
          return { correct: g.ok, note: g.note, answer: w.pl[0], answerAudio: w.pl[0], items: wordItem(w, g.ok) };
        },
      };
    }

    case 'match':
      return matchView(
        ex.words.map((w) => ({ id: w.id, left: w.pl[0], right: w.en[0] })),
        ctx,
        'Tap the matching pairs',
      );

    case 'conjMatch':
      return matchView(
        ex.c.forms.map((f, i) => ({ id: conjId(ex.c), left: PRONOUNS[i], right: f, speakRight: true })),
        ctx,
        `Match the forms of “${ex.c.verb}” (${ex.c.en})`,
        true,
      );

    case 'conjPick': {
      const c = ex.c;
      const correct = c.forms[ex.person];
      const opts = shuffle([correct, ...shuffle(c.forms.filter((f) => f !== correct)).slice(0, 3)]);
      const grid = choiceGrid(opts, (o) => [h('span', null, o)], (o) => {
        ctx.setReady(true);
        speak(o);
      });
      return {
        mode: 'graded',
        el: h(
          'div',
          { class: 'ex' },
          title('Choose the right form', `${c.verb} — ${c.en}`),
          h('div', { class: 'conj-prompt' }, h('span', { class: 'pron' }, PRONOUNS[ex.person]), h('span', { class: 'blank' }, '____')),
          grid.el,
        ),
        onKey: (e) => grid.onKey(e),
        check: () => {
          const ok = opts[grid.selected] === correct;
          grid.mark(opts.indexOf(correct));
          return { correct: ok, answer: `${PRONOUNS[ex.person]} ${correct}`, answerAudio: correct, explain: conjLine(c), items: [{ id: conjId(c), ok }] };
        },
      };
    }

    case 'conjType': {
      const c = ex.c;
      const correct = c.forms[ex.person];
      const inp = textInput(ctx, 'Type the verb form…');
      return {
        mode: 'graded',
        el: h(
          'div',
          { class: 'ex' },
          title('Conjugate the verb', `${c.verb} — ${c.en}`),
          h('div', { class: 'conj-prompt' }, h('span', { class: 'pron' }, PRONOUNS[ex.person]), h('span', { class: 'blank' }, '____'), h('span', { class: 'muted' }, ` (${c.verb})`)),
          inp.el,
        ),
        focus: () => inp.input.focus(),
        check: () => {
          let g = grade(inp.input.value, [correct], 'pl');
          // accept the form without "się" or with pronoun typed
          if (!g.ok) {
            const v = norm(inp.input.value, 'pl').replace(/^(ja|ty|on|ona|ono|my|wy|oni|one|я|ты|он|она|оно|мы|вы|они)\s+/, '');
            g = grade(v, [correct, correct.replace(' się', '')], 'pl');
          }
          inp.input.disabled = true;
          return { correct: g.ok, note: g.note, answer: `${PRONOUNS[ex.person]} ${correct}`, answerAudio: correct, explain: conjLine(c), items: [{ id: conjId(c), ok: g.ok }] };
        },
      };
    }

    case 'fill': {
      const f = ex.fill;
      const [before, after] = f.text.split('___');
      const blank = h('span', { class: 'fill-blank' }, '\u00a0');
      const opts = shuffle(f.options);
      const grid = choiceGrid(opts, (o) => [h('span', null, o)], (o) => {
        blank.textContent = o;
        blank.classList.add('filled');
        ctx.setReady(true);
      });
      const full = f.text.replace('___', f.answer).replace(/\s*\([^)]*\)\s*$/, '');
      return {
        mode: 'graded',
        el: h(
          'div',
          { class: 'ex' },
          title('Fill in the blank'),
          h('div', { class: 'fill-sentence' }, before, blank, after ?? ''),
          f.en ? h('p', { class: 'muted center' }, '💬 ' + f.en) : null,
          grid.el,
        ),
        onKey: (e) => grid.onKey(e),
        check: () => {
          const ok = opts[grid.selected] === f.answer;
          grid.mark(opts.indexOf(f.answer));
          return { correct: ok, answer: full, answerAudio: full, items: [{ id: fillId(ex.lessonId, ex.idx), ok }] };
        },
      };
    }

    case 'build':
      return buildView(ex.s, ex.mode, ex.bank, ctx);

    case 'typeSentence': {
      const s = ex.s;
      const dict = ex.mode === 'dictation';
      if (dict) autoplay(s.pl[0]);
      const inp = textInput(ctx, `Type in ${LI.name}…`, true);
      return {
        mode: 'graded',
        el: h(
          'div',
          { class: 'ex' },
          title(dict ? 'Type what you hear' : `Translate into ${LI.name}`),
          dict ? h('div', { class: 'center big-speaker' }, speaker(s.pl[0], { big: true })) : mascot(s.en[0]),
          inp.el,
        ),
        focus: () => inp.input.focus(),
        check: () => {
          const g = grade(inp.input.value, s.pl, 'pl');
          inp.input.disabled = true;
          return { correct: g.ok, note: g.note, answer: s.pl[0], answerAudio: s.pl[0], explain: dict ? s.en[0] : undefined, items: [{ id: s.id, ok: g.ok }] };
        },
      };
    }

    case 'dialogue':
      return dialogueView(ex, ctx);

    case 'speak':
      return speakView(ex.s, ctx);

    case 'story': {
      const st = ex.story;
      const lines = st.lines.map((l) => {
        const en = h('div', { class: 'story-en' }, l.en);
        return h(
          'div',
          { class: 'story-line', onclick: () => en.classList.toggle('show') },
          speaker(l.pl),
          h('div', null, hinted(l.pl), en),
        );
      });
      let playing = false;
      const playAll = h(
        'button',
        {
          class: 'btn secondary small',
          onclick: async () => {
            if (playing) return;
            playing = true;
            for (const [i, l] of st.lines.entries()) {
              lines[i].classList.add('reading');
              await speak(l.pl);
              lines[i].classList.remove('reading');
            }
            playing = false;
          },
        },
        '▶ Read it to me',
      );
      return {
        mode: 'info',
        el: h(
          'div',
          { class: 'ex story' },
          h('div', { class: 'tip-badge' }, '📖 Story'),
          h('h2', null, st.title),
          h('p', { class: 'muted small' }, 'Read slowly. Tap a line to see its translation, tap a word for a hint. Try to understand first, then check.'),
          playAll,
          h('div', { class: 'story-lines' }, lines),
        ),
        check: () => ({ correct: true, items: [] }),
      };
    }

    case 'truefalse': {
      const c = ex.story.checks[ex.idx];
      const grid = choiceGrid([true, false], (v) => [h('span', null, v ? '✅ Prawda (true)' : '❌ Fałsz (false)')], () => ctx.setReady(true), 'choices two');
      return {
        mode: 'graded',
        el: h('div', { class: 'ex' }, title('Prawda czy fałsz?', `About “${ex.story.title}”`), mascot(hinted(c.pl), c.pl), grid.el),
        onKey: (e) => grid.onKey(e),
        check: () => {
          const ok = (grid.selected === 0) === c.answer;
          grid.mark(c.answer ? 0 : 1);
          return { correct: ok, answer: `${c.answer ? 'Prawda' : 'Fałsz'} — “${c.en}”`, items: [] };
        },
      };
    }
  }
}

function conjLine(c: { verb: string; forms: string[] }) {
  return `${c.verb}: ${c.forms.map((f, i) => `${PRONOUNS[i].split(' ')[0]} ${f}`).join(' · ')}`;
}

// ---------- match ----------

function matchView(
  pairs: { id: string; left: string; right: string; speakRight?: boolean }[],
  ctx: ExCtx,
  heading: string,
  speakRight = false,
): ExView {
  const mistakes = new Set<number>();
  let selL = -1, selR = -1, done = 0;
  const rightOrder = shuffle(pairs.map((_, i) => i));
  const leftOrder = shuffle(pairs.map((_, i) => i));
  const lBtns: HTMLButtonElement[] = [];
  const rBtns: HTMLButtonElement[] = [];
  function tryPair() {
    if (selL < 0 || selR < 0) return;
    const lb = lBtns[selL], rb = rBtns[selR];
    if (selL === selR || pairs[selL].right === pairs[selR].right) {
      sfx('pop');
      [lb, rb].forEach((b) => {
        b.classList.remove('selected');
        b.classList.add('matched');
        b.disabled = true;
      });
      done++;
      if (done === pairs.length) {
        sfx('right');
        ctx.setReady(true);
      }
    } else {
      sfx('wrong');
      mistakes.add(selL);
      [lb, rb].forEach((b) => {
        b.classList.add('shake', 'wrong');
        setTimeout(() => b.classList.remove('shake', 'wrong', 'selected'), 450);
      });
    }
    selL = selR = -1;
  }
  pairs.forEach((p, i) => {
    lBtns[i] = h('button', {
      class: 'choice match-btn',
      onclick: () => {
        selL = i;
        lBtns.forEach((b, j) => b.classList.toggle('selected', j === i));
        if (!speakRight) speak(p.left);
        tryPair();
      },
    }, p.left);
    rBtns[i] = h('button', {
      class: 'choice match-btn',
      onclick: () => {
        selR = i;
        rBtns.forEach((b, j) => b.classList.toggle('selected', j === i));
        if (speakRight) speak(p.right);
        tryPair();
      },
    }, p.right);
  });
  return {
    mode: 'self',
    el: h(
      'div',
      { class: 'ex' },
      title(heading),
      h('div', { class: 'match-grid' }, h('div', { class: 'match-col' }, leftOrder.map((i) => lBtns[i])), h('div', { class: 'match-col' }, rightOrder.map((i) => rBtns[i]))),
    ),
    check: () => {
      const seen = new Set<string>();
      const items: { id: string; ok: boolean }[] = [];
      pairs.forEach((p, i) => {
        const ok = !mistakes.has(i);
        if (seen.has(p.id)) {
          if (!ok) items.forEach((it) => it.id === p.id && (it.ok = false));
          return;
        }
        seen.add(p.id);
        items.push({ id: p.id, ok });
      });
      return { correct: mistakes.size === 0, items };
    },
  };
}

// ---------- sentence builder ----------

function buildView(s: Sentence, mode: 'pl2en' | 'en2pl' | 'listen', bankWords: string[], ctx: ExCtx): ExView {
  const lang = mode === 'pl2en' ? 'en' : 'pl';
  const answer = h('div', { class: 'build-answer' });
  const bankEl = h('div', { class: 'build-bank' });
  const chosen: number[] = [];
  const chips = bankWords.map((t, i) => {
    const chip = h('button', { class: 'chip' }, t);
    chip.addEventListener('click', () => {
      if (chip.disabled) return;
      const pos = chosen.indexOf(i);
      sfx('tap');
      if (pos >= 0) {
        chosen.splice(pos, 1);
      } else {
        chosen.push(i);
        if (lang === 'pl') speak(t);
      }
      layout();
    });
    return chip;
  });
  const ghosts = bankWords.map((t) => h('span', { class: 'chip ghost' }, t));
  function layout() {
    answer.replaceChildren(...chosen.map((i) => chips[i]));
    bankEl.replaceChildren(...bankWords.map((_, i) => (chosen.includes(i) ? ghosts[i] : chips[i])));
    ctx.setReady(chosen.length > 0);
  }
  layout();
  if (mode !== 'en2pl') autoplay(s.pl[0]);
  const prompt =
    mode === 'pl2en'
      ? mascot(hinted(s.pl[0]), s.pl[0])
      : mode === 'en2pl'
        ? mascot(s.en[0])
        : h('div', { class: 'center big-speaker' }, speaker(s.pl[0], { big: true }));
  return {
    mode: 'graded',
    el: h(
      'div',
      { class: 'ex' },
      title(mode === 'listen' ? 'Tap what you hear' : mode === 'pl2en' ? 'Translate into English' : `Translate into ${LI.name}`),
      prompt,
      answer,
      bankEl,
    ),
    onKey: (e) => {
      if (e.key === 'Backspace' && chosen.length) {
        chosen.pop();
        layout();
        return true;
      }
      return false;
    },
    check: () => {
      const text = chosen.map((i) => bankWords[i]).join(' ');
      const g = grade(text, s[lang], lang);
      chips.forEach((c) => (c.disabled = true));
      return {
        correct: g.ok,
        note: g.note,
        answer: s[lang][0],
        answerAudio: s.pl[0],
        explain: mode === 'listen' ? s.en[0] : undefined,
        items: [{ id: s.id, ok: g.ok }],
      };
    },
  };
}

// ---------- dialogue ----------

function dialogueView(ex: Extract<Ex, { kind: 'dialogue' }>, ctx: ExCtx): ExView {
  const d = ex.d;
  let mistakes = 0;
  const log = h('div', { class: 'chat' });
  const opts = h('div', { class: 'chat-options' });
  const people = [...new Set(d.lines.map((l) => l.who))];
  const avatar = (who: string) => (who === 'Ty' ? '🧑' : ['👩', '👨', '🧑‍🦱', '👵'][people.indexOf(who) % 4]);

  function bubble(line: (typeof d.lines)[number]) {
    const me = line.who === 'Ty';
    const en = h('div', { class: 'bubble-en' }, line.en);
    const b = h(
      'div',
      { class: 'chat-row' + (me ? ' me' : '') },
      h('div', { class: 'chat-avatar' }, avatar(line.who)),
      h('div', { class: 'chat-bubble', onclick: () => en.classList.toggle('show') }, h('div', { class: 'chat-who' }, me ? 'You' : line.who), h('div', null, speaker(line.pl), ' ', line.pl), en),
    );
    log.append(b);
    b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  async function run(i: number) {
    if (i >= d.lines.length) {
      opts.replaceChildren(h('div', { class: 'muted center' }, '🎉 Conversation complete! Tap any bubble to see its translation.'));
      ctx.setReady(true);
      return;
    }
    const line = d.lines[i];
    if (!line.wrong) {
      bubble(line);
      await speak(line.pl);
      return run(i + 1);
    }
    const choices = shuffle([line.pl, ...line.wrong]);
    opts.replaceChildren(
      h('div', { class: 'muted small' }, 'Your turn — choose what to say:'),
      ...choices.map((c) =>
        h(
          'button',
          {
            class: 'choice',
            onclick: async (e: Event) => {
              const btn = e.currentTarget as HTMLButtonElement;
              if (c === line.pl) {
                sfx('right');
                opts.replaceChildren();
                bubble(line);
                await speak(line.pl);
                run(i + 1);
              } else {
                mistakes++;
                sfx('wrong');
                btn.classList.add('shake', 'wrong');
                btn.disabled = true;
                btn.append(h('span', { class: 'hint-inline' }, ' — not quite'));
              }
            },
          },
          c,
        ),
      ),
    );
  }
  setTimeout(() => run(0), 200);
  return {
    mode: 'self',
    el: h('div', { class: 'ex' }, title('Conversation', d.title), log, opts),
    check: () => ({ correct: mistakes === 0, items: [] }),
  };
}

// ---------- speaking ----------

function speakView(s: Sentence | Word, ctx: ExCtx): ExView {
  const pl = s.pl[0];
  const en = s.en[0];
  let result: Result = { correct: true, items: [], skipped: true };
  const status = h('div', { class: 'speak-status muted' });
  const supported = canListen();
  const mic = h(
    'button',
    {
      class: 'mic-btn',
      onclick: async () => {
        if (!supported) return;
        mic.classList.add('listening');
        status.textContent = 'Listening… speak now 🎙️';
        try {
          const alts = await listen();
          mic.classList.remove('listening');
          if (!alts.length) {
            status.textContent = 'I didn’t catch that. Try again!';
            return;
          }
          const best = Math.max(...alts.map((a) => similarity(a, pl)));
          if (best >= 0.75) {
            sfx('right');
            status.innerHTML = `✅ Great pronunciation! I heard: “${alts[0]}”`;
            result = { correct: true, items: [] };
            ctx.setReady(true);
          } else {
            sfx('wrong');
            status.innerHTML = `I heard: “${alts[0]}”. Listen again (🐢 helps) and retry.`;
          }
        } catch (err) {
          mic.classList.remove('listening');
          status.textContent = 'Microphone problem: ' + (err as Error).message + '. You can skip this one.';
        }
      },
    },
    '🎤',
  );
  const skip = h(
    'button',
    {
      class: 'btn ghost small',
      onclick: () => {
        result = { correct: true, items: [], skipped: true };
        ctx.setReady(true);
        ctx.submit();
      },
    },
    supported ? 'Can’t speak now' : 'I said it out loud ✓',
  );
  autoplay(pl);
  return {
    mode: 'self',
    el: h(
      'div',
      { class: 'ex' },
      title('Speak this sentence', supported ? 'Listen, then tap the microphone and say it.' : 'Your browser can’t check speech — listen and repeat aloud (shadowing).'),
      mascot(hinted(pl), pl),
      h('p', { class: 'muted center' }, en),
      supported ? h('div', { class: 'center' }, mic) : null,
      status,
      h('div', { class: 'center' }, skip),
    ),
    check: () => result,
  };
}

