import gsap from "gsap";
import { play } from "@/lib/audio";
import { signal } from "@/lib/fx";
import type { CharacterSlot, Point, Pose } from "./types";

export function createElf(node: HTMLElement, still: boolean): CharacterSlot {
  let state: Pose = "idle";
  let timeout = 0;
  let last = 0;
  let swing = 0;
  let chomp: gsap.core.Timeline | undefined;
  const tip = node.querySelector(".crystal")!;
  const eyes = node.querySelectorAll(".iris");
  const head = node.querySelector(".head");
  gsap.set(node, { xPercent: -50, yPercent: -100 });
  function pose(next: Pose, ms = 0) {
    clearTimeout(timeout);
    state = still ? "idle" : next;
    node.dataset.pose = state;
    if (state !== "look") {
      gsap.set(eyes, { x: 0, y: 0 });
      gsap.set(head, { rotation: 0 });
    }
    if (!still && ms) timeout = window.setTimeout(() => pose("idle"), ms);
  }
  function trail() {
    if (performance.now() - last < 38) return;
    last = performance.now();
    const rect = tip.getBoundingClientRect();
    signal("trail", rect.x + rect.width/2, rect.y + rect.height/2);
  }
  // Interrupt a previous movement before starting another one.
  function stop() {
    chomp?.kill();
    gsap.killTweensOf(node);
    gsap.set(node, { scale: 1, opacity: 1, rotation: 0 });
  }
  function place(to: Point) {
    stop();
    gsap.set(node, { ...to });
    pose("idle");
  }
  function gesture(next: Pose, ms: number, cue: Parameters<typeof play>[0]) {
    if (["grab","drop","caught"].includes(state)) return;
    pose(next, ms);
    play(cue);
  }
  return {
    get state() { return state; },
    sleep() { pose("sleep"); play("sleep", .28); },
    ready() { gesture("ready", 650, "wake"); },
    place,
    walk(to) {
      if (still) return place(to);
      stop(); pose("walk"); play("walk-step", .35);
      gsap.to(node, { ...to, duration: .95, ease: "power2.inOut", onUpdate: trail,
        onComplete: () => { if (state === "walk") pose("idle"); play("walk-step", .35); } });
    },
    look(cursor) {
      if (still || !["look","idle","sleep","ready"].includes(state)) return;
      pose("look", 1600);
      const box = node.getBoundingClientRect();
      const x = (cursor.x - box.x) / box.width - .5;
      const y = (cursor.y - box.y) / box.height - .42;
      gsap.set(eyes, { x: x * 5, y: y * 4 });
      gsap.set(head, { rotation: x * 12 });
    },
    wave() { gesture("wave", 1150, "wave-hello"); },
    bow() { gesture("bow", 970, "bow"); },
    cast() {
      gesture("cast", 1100, "magic-cast");
      if (!still && state === "cast") {
        const box = tip.getBoundingClientRect();
        signal("petals", box.x + box.width/2, box.y + box.height/2);
      }
    },
    grab(at) {
      if (still) return;
      stop(); pose("grab"); play("grab");
      swing = at.x;
      gsap.set(node, { ...at });
    },
    drag(at) {
      const tilt = gsap.utils.clamp(-25, 25, (at.x - swing) * 1.7);
      swing = at.x;
      gsap.to(node, { ...at, rotation: -tilt, duration: .13, overwrite: true, onUpdate: trail });
    },
    drop(floor) {
      const height = Math.max(0, floor.y - node.getBoundingClientRect().bottom);
      stop(); pose("drop");
      gsap.to(node, { ...floor, duration: .25 + .45 * height / innerHeight, ease: "power2.in",
        onComplete() {
          play("drop-thud", Math.min(1, .22 + height / innerHeight));
          pose("ready", 650);
        } });
    },
    mimic(chest, home) {
      if (still) return play("mimic-chomp");
      stop(); pose("caught");
      chomp = gsap.timeline()
        .to(node, { ...chest, scale: .22, rotation: -32, duration: .44, ease: "power2.in", onUpdate: trail })
        .to(node, { scale: 0, duration: .12, onStart: () => play("mimic-chomp") })
        .to(node, { y: chest.y - 90, scale: .6, rotation: 18, delay: .32, duration: .22 })
        .to(node, { ...home, scale: 1, rotation: 0, duration: .6, ease: "back.out(1.4)",
          onStart: () => pose("dizzy", 2600), onUpdate: trail });
    },
    dispose() { clearTimeout(timeout); stop(); },
  };
}
