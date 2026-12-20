import { useEffect, useRef } from "react";
import { listen } from "@/lib/fx";
import { ui } from "@/content/site";
import { ElfArt } from "./ElfArt";
import { createElf } from "./Elf2D";
import type { CharacterSlot } from "./types";

// Feet coordinates in fractions of the viewport, one for each chapter.
const stops = [[.735,.894], [.815,.85], [.753,.90], [.83,.86], [.756,.81], [.805,.90]];
function anchor(i: number, node: HTMLElement) {
  const [x, y] = stops[i];
  const narrow = innerWidth <= 820;
  if (narrow && i !== 0) {
    return { x: innerWidth - node.offsetWidth/2 - 6, y: innerHeight - 12 };
  }
  return { x: innerWidth * (narrow ? .69 : x), y: innerHeight * (narrow ? .90 : y) };
}

export function Guide({ active, started, still }: { active: number; started: boolean; still: boolean }) {
  const node = useRef<HTMLButtonElement>(null);
  const slot = useRef<CharacterSlot | null>(null);
  const chapter = useRef(active);
  const awake = useRef(started);

  useEffect(() => {
    const el = node.current!;
    const elf = createElf(el, still);
    slot.current = elf;
    const home = () => anchor(chapter.current, el);
    const resize = () => elf.place(home());
    resize();
    if (!awake.current && !still) elf.sleep();
    let nap = 0, hello = 0, nextCheck = 0;
    let held = false;

    function activity() {
      if (still || !awake.current) return;
      if (elf.state === "sleep") elf.ready();
      if (performance.now() < nextCheck) return;
      nextCheck = performance.now() + 100;
      clearTimeout(nap);
      nap = window.setTimeout(() => {
        if (!held && !el.matches(":hover")) elf.sleep();
        else activity();
      }, 8100);
    }
    function hover(e: PointerEvent) {
      if (still || held || e.pointerType === "touch") return;
      elf.look({x:e.clientX,y:e.clientY});
      hello = window.setTimeout(() => elf.wave(), 830);
    }
    function leave() { clearTimeout(hello); }
    function point(e: PointerEvent) {
      const h = el.offsetHeight;
      return {x: Math.max(0, Math.min(innerWidth, e.clientX)), y: Math.max(h, e.clientY + .43*h)};
    }
    function pickup(e: PointerEvent) {
      if (e.button !== 0 || still) return;
      leave(); held = true; el.setPointerCapture(e.pointerId);
      elf.grab(point(e));
    }
    function move(e: PointerEvent) {
      if (held) elf.drag(point(e));
      else if (e.pointerType !== "touch") elf.look({ x:e.clientX, y:e.clientY });
    }
    function release() {
      if (!held) return;
      held = false;
      elf.drop(home());
      activity();
    }
    const unlisten = listen(({action, x, y}) => {
      if (held || action === "trail" || action === "petals") return;
      activity();
      if (action === "mimic" && x !== undefined && y !== undefined) elf.mimic({x,y}, home());
      if (action === "cast" || action === "bloom") elf.cast();
      if (action === "wave") elf.wave();
      if (action === "bow") elf.bow();
      if (action === "ready") elf.ready();
    });
    const events = ["keydown","pointermove","scroll","pointerdown","journey-start"];
    events.forEach(key => window.addEventListener(key, activity, { passive: true }));
    window.addEventListener("resize", resize);
    el.onpointerenter = hover;
    el.onpointerleave = leave;
    el.onpointerdown = pickup;
    el.onpointermove = move;
    el.onlostpointercapture = release;
    activity();
    return () => {
      clearTimeout(nap); leave(); unlisten(); elf.dispose();
      window.removeEventListener("resize",resize);
      events.forEach(key => window.removeEventListener(key,activity));
      el.onpointerdown = el.onpointermove = el.onpointerenter = el.onpointerleave = el.onlostpointercapture = null;
    };
  }, [still]);

  useEffect(() => {
    const changed = chapter.current !== active;
    chapter.current = active;
    const opening = !awake.current && started;
    awake.current = started;
    if (opening) {
      slot.current?.ready();
      window.dispatchEvent(new Event("journey-start"));
    }
    if (!changed || !slot.current || slot.current.state === "grab") return;
    slot.current.walk(anchor(active, node.current!));
    if (still) return;
    const timer = setTimeout(() => {
      if (slot.current?.state === "idle") slot.current.cast();
    }, 1000);
    return () => clearTimeout(timer);
  }, [active, started, still]);

  return <button ref={node} aria-label={ui.guide} className={"guide " + (active ? "travelling" : "")}
    onClick={e => { if (e.detail === 0) slot.current?.wave(); }}>
    <span className="circle" aria-hidden="true"/>
    <ElfArt/>
    <span className="nap" aria-hidden="true">{ui.nap} <sup>{ui.nap}</sup></span>
  </button>;
}
