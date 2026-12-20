import { state } from './store';
import { LANG, LI } from '../lang';

let voice: SpeechSynthesisVoice | null = null;

function pickVoice() {
  if (!canSpeak()) return;
  const voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(LANG));
  // Prefer natural/online voices when present.
  voice =
    voices.find((v) => /natural|online|neural/i.test(v.name)) ??
    voices.find((v) => /google/i.test(v.name)) ??
    voices[0] ??
    null;
}

try {
  if (canSpeak()) {
    pickVoice();
    speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
  }
} catch {
  /* no speech support */
}

export function hasPolishVoice(): boolean {
  return !!voice;
}

export function canSpeak(): boolean {
  return 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
}

export function stopSpeech() {
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch {
    /* ignore */
  }
}

export function speak(text: string, slow = false): Promise<void> {
  return new Promise((resolve) => {
    if (!canSpeak()) return resolve();
    try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LI.bcp;
    if (voice) u.voice = voice;
    u.rate = slow ? Math.max(0.45, state.settings.rate * 0.6) : state.settings.rate;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
    } catch {
      return resolve();
    }
    setTimeout(resolve, 8000);
  });
}

// ---------- Sound effects (WebAudio, no files) ----------

let ctx: AudioContext | null = null;
function ac(): AudioContext {
  ctx ??= new AudioContext();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  const c = ac();
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start);
  o.stop(c.currentTime + start + dur + 0.05);
}

export function sfx(kind: 'right' | 'wrong' | 'done' | 'tap' | 'pop') {
  if (!state.settings.sound) return;
  try {
    if (kind === 'right') {
      tone(660, 0, 0.12, 'triangle');
      tone(990, 0.1, 0.22, 'triangle');
    } else if (kind === 'wrong') {
      tone(220, 0, 0.18, 'sawtooth', 0.06);
      tone(180, 0.12, 0.25, 'sawtooth', 0.06);
    } else if (kind === 'done') {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle'));
    } else if (kind === 'pop') {
      tone(880, 0, 0.08, 'sine', 0.08);
    } else {
      tone(500, 0, 0.05, 'sine', 0.05);
    }
  } catch {
    /* audio blocked */
  }
}

// ---------- Speech recognition ----------

type SR = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
};

function SRClass(): (new () => SR) | null {
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function canListen(): boolean {
  // The artifact frame blocks the microphone, so speaking becomes "repeat aloud" there.
  if (import.meta.env.VITE_ARTIFACT) return false;
  return !!SRClass();
}

/** Resolve with candidate transcripts (may be empty). */
export function listen(): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const C = SRClass();
    if (!C) return reject(new Error('Speech recognition is not supported in this browser.'));
    const r = new C();
    r.lang = LI.bcp;
    r.interimResults = false;
    r.maxAlternatives = 5;
    let done = false;
    r.onresult = (e) => {
      done = true;
      const alts: string[] = [];
      const res = e.results[0];
      for (let i = 0; i < res.length; i++) alts.push(res[i].transcript);
      resolve(alts);
    };
    r.onerror = (e) => {
      done = true;
      reject(new Error(e.error));
    };
    r.onend = () => {
      if (!done) resolve([]);
    };
    r.start();
    setTimeout(() => r.stop(), 7000);
  });
}
