// One small set of messages lets chapters talk to the guide and the canvas.
export type Action = "cast" | "wave" | "bow" | "ready" | "mimic" | "bloom" | "trail" | "petals";
export type Signal = { action: Action; x?: number; y?: number };
export function signal(action: Action, x?: number, y?: number) {
  window.dispatchEvent(new CustomEvent<Signal>("magic", { detail: { action, x, y } }));
}
export function listen(fn: (detail: Signal) => void) {
  const receive = (e: Event) => fn((e as CustomEvent<Signal>).detail);
  window.addEventListener("magic", receive);
  return () => window.removeEventListener("magic", receive);
}

export const tones = {
  "intro-ambience": [220, 330, 440], "meteor-whoosh": [430, 280, 155],
  "name-reveal": [587, 740, 880, 1175], wake: [494, 659], sleep: [370, 247],
  "walk-step": [115], "magic-cast": [659, 988, 1319], "spellbook-open": [440, 659],
  "chest-open": [196, 294, 392], "mimic-chomp": [550, 165, 90], sparkle: [988, 1480],
  "wave-hello": [659, 880], grab: [330, 523], "drop-thud": [98], bow: [392, 294],
  "secret-spell": [294, 440, 588, 740, 880, 1175], click: [660], hover: [880],
};
export type Cue = keyof typeof tones;
