# Pan Polski A1 — guided learning path

An interactive, Duolingo-style TypeScript web app that turns the A1 part of
**Pan Polski** (Bajerska & Sochacka, lessons 1–14) into a slow, step-by-step path.

## Run it

```powershell
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` makes a static site in `dist/`.
Progress is saved in the browser (localStorage); export or import it from Settings.

## What's inside

- **14 units = book lessons 1–14**, split into 124 short lessons (at most 6 new words each),
  plus a reading **story** and an 80% **checkpoint** per unit.
- **18 exercise types**: picture choice, multiple choice, listening, type-what-you-hear,
  translation, word-bank sentence building, fill-in-the-blank, verb-table matching and typing,
  branching conversations, true/false reading checks, speaking (microphone), and more.
- **Levels per lesson** (👑 Learn → Practice → Mastery), moving from recognising words to producing them.
- **Spaced repetition review** for every word, sentence, verb and grammar item, mixed across units.
- **Practice gym**: alphabet & minimal-pair ear training, number trainer (0–100 and up to a million),
  clock trainer (official and informal time), conjugation gym, flashcards.
- **Guidebook** with grammar tables and word lists for every unit; XP, streaks, daily goal, stats.

## Adding or editing content

All course content lives in `src/data/units1.ts`, `units2.ts`, `units3.ts` in a compact format:

```ts
words: `
  dzień dobry | hello (formal);good morning | 🌞 | optional note
`,
sentences: `Polish sentence | English;alternative English`,
fills: `Ja ___ z Polski. | jestem | jest;jesteś | I am from Poland.`,
```

Exercises are generated automatically from that data (`src/engine/generate.ts`).

Audio uses the browser's speech synthesis. For the best Polish voice use Edge or Chrome,
or add the Polish voice in Windows: Settings → Time & language → Speech.

## Two courses: Polish and Russian

Tap the flag at the top (or **Settings → Switch course**) to switch between the Polish and Russian A1 courses.
Each course keeps its own progress, streak and reviews (storage keys `panpolski-a1-v1` and `russian-a1-v1`).

- `src/lang.ts`: the active language, its labels, keyboard letters and the small phrases used in the app.
- `src/data/units1–3.ts`: Polish content. `src/data/ru1–3.ts`: Russian content (same DSL, `conjTableRu` for verb tables).
- In the Russian course, typed answers may use Cyrillic (on-screen keyboard) or Latin letters (`privet` = `привет`).
