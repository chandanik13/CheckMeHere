import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile, ui } from "@/content/site";
import { play } from "@/lib/audio";

export function IntroCurtain({ done }: { done: () => void }) {
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = veil.current!;
    const skip = (e: KeyboardEvent) => { if (e.key === "Escape") done(); };
    window.addEventListener("keydown", skip);
    const ctx = gsap.context(() => {
      const scene = gsap.timeline({ onComplete: done });
      play("intro-ambience");
      scene.from(el, { opacity: 0, duration: .24 })
        .call(() => play("meteor-whoosh"))
        .fromTo(".meteor", { x: "32vw", y: "-22vw", opacity: .85 },
          { x: "-44vw", y: "30vw", opacity: 0, duration: 1.12, stagger: .056 })
        .call(() => play("name-reveal"), [], .57)
        .from(".rune", { opacity: 0, y: 18, stagger: .045, duration: .75 }, .57)
        .to(".curtain-half", { xPercent: (i) => i ? 125 : -125, duration: 1.2, ease: "power2.inOut" }, 1.94)
        .to(el, { opacity: 0, duration: .82 }, 2.38);
    }, el);
    return () => { ctx.revert(); window.removeEventListener("keydown", skip); };
  }, [done]);
  return <div className="intro" ref={veil}>
    {Array.from({length: 11}, (_,i) => <i key={i} className="meteor"
      style={{left: (i * 39) % 96 + "%", top: (i * 17) % 43 + "%"}}/>)}
    <div className="script" aria-label={profile.name}>
      {[...profile.name].map((char,i) => <span aria-hidden="true" className="rune" key={i}>
        {char === " " ? " " : char}
      </span>)}
    </div>
    {[0,1].map(side => <div key={side} className="curtain-half">
      {Array.from({length: 65}, (_,i) => <i key={i} style={{ top: (i*27)%100 + "%",
        left: (i*61)%100 + "%", transform: "rotate(" + i*31 + "deg) scale(" + (.4 + i%5/4) + ")" }}/>)}
    </div>)}
    <button autoFocus className="btn" onClick={done}>{ui.skipIntro}</button>
  </div>;
}
