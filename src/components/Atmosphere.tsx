import { useEffect, useRef } from "react";
import { ui } from "@/content/site";
import { listen, signal } from "@/lib/fx";
import { play } from "@/lib/audio";

type Spark = { x: number; y: number; dx: number; dy: number; life: number; size: number; flower: boolean };

export function Atmosphere({ still }: { still: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx || still) return;
    const c = ctx;
    let frame = 0, last = 0, lastMove = 0, lastHover = 0, secret = "";
    const rand = Math.random;
    const dust: Spark[] = [];
    const seeds = Array.from({length: innerWidth < 700 ? 36 : 81}, () => [rand(),rand(),rand()]);
    function resize() {
      const dpr = Math.min(1.5, devicePixelRatio);
      el.width = innerWidth * dpr;
      el.height = innerHeight * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function burst(x: number, y: number, count: number, flower = false) {
      for (let i = 0; i < count; i++) {
        const a = rand() * Math.PI * 2, speed = rand() * 3 + .3;
        dust.push({ x, y, dx: Math.cos(a)*speed, dy: Math.sin(a)*speed - 1,
          life: 1, size: flower ? rand()*8+4 : rand()*4+2, flower });
      }
      if (dust.length > 440) dust.splice(0, dust.length - 440);
    }
    function bloom(x:number, y:number, r:number, angle:number, petals:number) {
      c.save(); c.translate(x,y); c.rotate(angle);
      c.fillStyle = "#ffc3d7";
      for (let i = 0; i < petals; i++) {
        c.rotate(2*Math.PI/petals);
        c.beginPath(); c.ellipse(0,-r*.6,r*.36,r*.61,0,0,Math.PI*2); c.fill();
      }
      if (petals > 1) {
        c.fillStyle="#fff0a8"; c.beginPath(); c.arc(0,0,r*.28,0,Math.PI*2); c.fill();
      }
      c.restore();
    }
    function draw(ms: number) {
      frame = requestAnimationFrame(draw);
      if (ms-last < 29) return;
      last = ms;
      const t = ms * .001;
      c.clearRect(0,0,innerWidth,innerHeight);
      seeds.forEach(([x,y,r],i) => {
        const a = t*(.4+r)+i;
        c.globalAlpha = .54+.39*Math.sin(a);
        const left = x*innerWidth + Math.sin(a*.5)*42;
        if (i%4===0) {
          bloom(left, (y*innerHeight + t*(13+18*r)) % (innerHeight+30)-15, 4+6*r, a, 1);
        } else {
          const top = innerHeight*(.55+.45*y)+Math.cos(a)*20;
          c.fillStyle = "#fff8ac"; c.shadowColor="#ffb11f"; c.shadowBlur=8;
          c.beginPath(); c.arc(left,top,.8+1.65*r,0,6.3); c.fill(); c.shadowBlur=0;
        }
      });
      for (let i=dust.length-1;i>=0;i--) {
        const p = dust[i];
        p.x+=p.dx; p.y+=p.dy; p.life-=p.flower ? .016 : .049;
        if (p.life<=0) { dust.splice(i,1); continue; }
        c.globalAlpha = Math.min(p.life*2,1);
        if (p.flower) bloom(p.x,p.y,p.size,p.life*4,5);
        else { c.fillStyle="#ffeda4"; c.font=p.size*3+"px serif"; c.fillText("✦",p.x,p.y); }
      }
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || performance.now()-lastMove < 38) return;
      lastMove = performance.now(); burst(e.clientX,e.clientY,1);
    }
    function click(e: MouseEvent) {
      if (e.detail) burst(e.clientX,e.clientY,12,true);
      if ((e.target as Element).closest("a,button")) play("click", .28);
    }
    function hover(e: PointerEvent) {
      if (!(e.target as Element).closest("a,button") || performance.now()-lastHover < 330) return;
      lastHover = performance.now(); play("hover", .12);
    }
    function key(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.key.length!==1) return;
      secret=(secret+e.key.toLowerCase()).slice(-ui.secret.length);
      if (secret===ui.secret) { play("secret-spell"); signal("bloom"); }
    }
    const off = listen(({action,x,y}) => {
      if (action==="trail" && x!=null && y!=null) burst(x,y,3);
      if (action==="petals" && x!=null && y!=null) { burst(x,y,14,true); burst(x,y,16); }
      if (action==="bloom") for(let i=0;i<180;i++) burst(rand()*innerWidth,rand()*innerHeight,2,true);
    });
    resize(); frame=requestAnimationFrame(draw);
    window.addEventListener("resize",resize);
    window.addEventListener("click",click);
    window.addEventListener("pointermove",move);
    window.addEventListener("pointerover",hover);
    window.addEventListener("keydown",key);
    return () => {
      off(); cancelAnimationFrame(frame);
      window.removeEventListener("resize",resize);
      window.removeEventListener("click",click);
      window.removeEventListener("pointermove",move);
      window.removeEventListener("pointerover",hover);
      window.removeEventListener("keydown",key);
    };
  }, [still]);

  return <>
    <div className="landscape" aria-hidden="true">
      <div className="night"/><div className="morning"/><div className="dusk"/><div className="field"/>
    </div>
    <canvas ref={canvas} className="particles" aria-hidden="true"/>
  </>;
}
