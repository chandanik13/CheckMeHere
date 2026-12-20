import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";

type Props = { still: boolean; update: (index: number) => void };

export function SmoothScroll({ still, update }: Props) {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main > section")];
    const root = document.documentElement;
    let current = -1;
    function scroll() {
      const middle = innerHeight * .5;
      let active = 0;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= middle) active = i; });
      if (active !== current) {
        current = active;
        update(current);
      }
      // The flowers drift faster than the mountains and sky.
      const offset = still ? 0 : Math.sin(scrollY / innerHeight * 2.4);
      root.style.setProperty("--sky", offset * 11 + "px");
      root.style.setProperty("--field", offset * 29 + "px");
    }
    scroll();
    window.addEventListener("resize", scroll);
    window.addEventListener("scroll", scroll, { passive: true });
    const lenis = still ? null : new Lenis({ autoRaf: true, anchors: true, lerp: .11 });
    const seen = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || still) continue;
        gsap.fromTo(entry.target, { y: 24, opacity: .15 },
          { y: 0, opacity: 1, duration: .78, ease: "power2.out", clearProps: "transform,opacity" });
        seen.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -5%" });
    document.querySelectorAll(".page > :not(.road), .road > li").forEach(el => seen.observe(el));
    return () => {
      seen.disconnect();
      lenis?.destroy();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [still, update]);
  return null;
}
