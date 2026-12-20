"use client";

import { useCallback, useEffect, useState } from "react";
import { ui } from "@/content/site";
import { chapterFade, preference, setVolume, sound } from "@/lib/audio";
import { Guide } from "@/character/Guide";
import { Atmosphere } from "@/components/Atmosphere";
import { SmoothScroll } from "@/components/SmoothScroll";
import { HudNav } from "@/components/HudNav";
import { IntroCurtain } from "@/components/IntroCurtain";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Work } from "@/sections/Work";
import { Path } from "@/sections/Path";
import { Contact } from "@/sections/Contact";

export default function Home() {
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(true);
  const [stage, setStage] = useState<"gate" | "intro" | "read">("gate");
  const [audible, setAudible] = useState(false);
  const [silent, setSilent] = useState(false);
  const [level, setLevel] = useState(.48);
  const finish = useCallback(() => setStage("read"), []);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setStill(media.matches);
      if (media.matches) setStage(s => s === "intro" ? "read" : s);
    };
    sync();
    const saved = preference();
    setLevel(saved.volume);
    setSilent(saved.silent);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const update = useCallback((index: number) => {
    setActive(index);
    if (index > 0) finish(); // Scrolling past the entrance never starts music.
  }, [finish]);
  useEffect(chapterFade, [active]);
  function toggle(on: boolean) {
    sound(on);
    setAudible(on);
  }
  function enter(on: boolean) {
    window.scrollTo(0, 0);
    toggle(on);
    setStage(still ? "read" : "intro");
  }
  const intro = stage === "intro" && !still;
  return <div className="world" data-chapter={active}>
    <SmoothScroll still={still} update={update}/>
    <Atmosphere still={still}/>
    <div inert={intro}>
      <a className="skip" href="#about">{ui.skip}</a>
      <HudNav gate={stage === "gate"} active={active} audible={audible} volume={level}
        toggle={() => stage === "gate" ? enter(true) : toggle(!audible)}
        change={n => { setLevel(n); setVolume(n); }}/>
      <main>
        <Hero started={stage !== "gate"} silent={silent} enter={enter}/>
        <About/><Skills/><Work/><Path/><Contact/>
      </main>
      <Guide active={active} started={stage === "read"} still={still}/>
    </div>
    {intro && <IntroCurtain done={finish}/>}
  </div>;
}
