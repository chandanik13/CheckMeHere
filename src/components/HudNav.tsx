import { useState } from "react";
import { chapters, links, profile, ui } from "@/content/site";
import { Icon, Moon } from "./Icons";

type Props = {
  gate: boolean; active: number; audible: boolean; volume: number;
  toggle: () => void; change: (n: number) => void;
};

export function HudNav({ gate, active, audible, volume, toggle, change }: Props) {
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const close = () => { setMenu(false); setPanel(false); };
  return <div className="hud" onKeyDown={e => { if (e.key === "Escape") close(); }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
    <header>
      <a href="#home" aria-label={ui.back} className="brand" onClick={close}>
        <Moon />{profile.name.split(" ").map(s => s[0]).join("")}
      </a>
      <div className="controls">
        {links.slice(1).map(link =>
          <a className="social" key={link.icon} href={link.href} target="_blank"
            rel="noreferrer" aria-label={link.label}><Icon name={link.icon} size={21}/></a>)}
        <div className="mixer">
          <button onClick={toggle} aria-pressed={audible} aria-label={gate ? ui.enter : ui.sound}>
            <Icon name={audible ? "sound" : "mute"} size={18} />
            <span>{ui.sound} {audible ? ui.on : ui.off}</span>
          </button>
          <button onClick={() => {setPanel(!panel); setMenu(false);}}
            aria-label={ui.volume} aria-expanded={panel}><Icon name="volume" size={15}/></button>
          {panel && <label className="volume">{ui.volume}
            <input type="range" min={0} max={1} step={.01} value={volume}
              onChange={e => change(Number(e.target.value))}/>
          </label>}
        </div>
        <button className="menu" aria-label={ui.menu} aria-expanded={menu}
          onClick={() => {setMenu(!menu);setPanel(false);}}><Icon name={menu ? "close" : "menu"}/></button>
      </div>
    </header>
    <nav className={menu ? "rail expanded" : "rail"} aria-label={ui.nav}>
      {chapters.map(({ id, label, title }, i) =>
        <a key={id} href={"#" + id} aria-label={label + " · " + title} onClick={close}
          aria-current={i === active ? "location" : undefined}>
          <i/><span>{label}<b>{title}</b></span>
        </a>)}
    </nav>
  </div>;
}
