import { Howl, Howler } from "howler";
import files from "./sounds.json";
import { tones, type Cue } from "./fx";

// One engine, one volume slider. Nothing is loaded or played until opt-in.
let enabled = false;
let volume = 0.48;
let music: Howl | undefined;
let synth: GainNode | undefined;
let fallbackLoop = 0;
let fadeTimer = 0;
const clips = new Map<Cue, Howl>();
const failed = new Set<string>();

export function preference() {
  try {
    const value = Number(localStorage.getItem("journey-volume") ?? .48);
    if (value >= 0 && value <= 1) volume = value;
    return { volume, silent: localStorage.getItem("journey-sound") === "off" };
  } catch { return { volume, silent: false }; }
}

function remember(key: string, value: string) {
  try { localStorage.setItem("journey-" + key, value); } catch { /* private browsing */ }
}
export function setVolume(value: number) {
  volume = value;
  remember("volume", String(value));
  if (enabled) Howler.volume(volume);
}

function sources(name: string) {
  return files.filter(file => file.startsWith(name + ".")).map(f => "/audio/" + f);
}

// Howler's master gain also controls these quiet Web Audio notes.
function notes(pitches: number[], gain: number, duration = .35, step = .082, bed = false) {
  const ctx = Howler.ctx;
  if (!ctx || !enabled) return;
  synth ??= ctx.createGain();
  if (bed) synth.connect(Howler.masterGain);
  pitches.forEach((pitch, i) => {
    const oscillator = ctx.createOscillator();
    const amp = ctx.createGain();
    const t = ctx.currentTime + i * step;
    oscillator.frequency.value = pitch;
    amp.gain.setValueAtTime(.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + .024);
    amp.gain.exponentialRampToValueAtTime(.0001, t + duration);
    oscillator.connect(amp).connect(bed ? synth! : Howler.masterGain);
    oscillator.start(t);
    oscillator.stop(t + duration + .03);
  });
}

function playFallback() {
  failed.add("theme");
  if (!enabled || fallbackLoop) return;
  // A bouncing major-key phrase keeps the playful mood if the MP3 is missing.
  const melody = () => {
    notes([523,659,784,880,784,659,587,784,698,880,1047,880,784,587,659,523], .11, .39, .25, true);
    notes([131,196,165,196,175,262,196,147], .075, .32, .5, true);
  };
  melody();
  fallbackLoop = window.setInterval(melody, 4000);
}

export function sound(on: boolean) {
  enabled = on;
  remember("sound", on ? "on" : "off");
  if (!on) {
    Howler.mute(true);
    music?.pause();
    window.clearInterval(fallbackLoop);
    fallbackLoop = 0;
    synth?.disconnect();
    synth = undefined;
    return;
  }
  // This call is made from a button click, including after a page reload.
  Howler.volume(volume);
  Howler.mute(false);
  void Howler.ctx?.resume();
  const src = sources("theme").map(url => url + "?v=petal-hop");
  if (!src.length || failed.has("theme")) return playFallback();
  music ??= new Howl({ src, loop: true, volume: 0, onloaderror: playFallback, onplayerror: playFallback });
  if (!music.playing()) music.play();
  music.fade(0, .58, 1300);
}

export function chapterFade() {
  if (!enabled) return;
  if (synth && Howler.ctx) {
    const t = Howler.ctx.currentTime;
    synth.gain.cancelScheduledValues(t);
    synth.gain.setTargetAtTime(.25, t, .12);
    synth.gain.setTargetAtTime(1, t + .35, .4);
  }
  if (!music?.playing()) return;
  window.clearTimeout(fadeTimer);
  music.fade(music.volume(), .22, 350);
  fadeTimer = window.setTimeout(() => {
    if (enabled && music) music.fade(music.volume(), .58, 900);
  }, 360);
}

export function play(cue: Cue, level = .65) {
  if (!enabled) return;
  const fallback = () => {
    failed.add(cue);
    notes(tones[cue], .095 * level, cue === "secret-spell" ? 1.6 : .38);
  };
  const src = sources(cue);
  if (!src.length || failed.has(cue)) return fallback();
  let clip = clips.get(cue);
  if (!clip) {
    clip = new Howl({ src, onloaderror: fallback, onplayerror: fallback });
    clips.set(cue, clip);
  }
  clip.volume(level);
  clip.play();
}
