import { useState } from "react";
import { Chapter } from "@/components/Chapter";
import { Chest } from "@/components/Chest";
import { Icon } from "@/components/Icons";
import { projects, profile, ui } from "@/content/site";
import { play } from "@/lib/audio";
import { signal } from "@/lib/fx";

export function Work() {
  const [open, setOpen] = useState(-1);
  const project = projects[open];
  function unlock(index: number, button: HTMLButtonElement) {
    if (index === open) { setOpen(-1); return; }
    setOpen(index);
    play("chest-open");
    // Wait for the detail panel to take up space before aiming at the chest.
    if (projects[index].mimic) requestAnimationFrame(() => {
      const box = button.querySelector("svg")!.getBoundingClientRect();
      signal("mimic", box.x + box.width / 2, box.y + box.height * .52);
    });
    else { play("sparkle"); signal("cast"); }
  }

  return <Chapter index={3}>
    <p>{ui.treasure}</p>
    <div className="treasures">
      {projects.map((p, i) => <button key={p.name} onClick={e => unlock(i, e.currentTarget)}
        aria-controls="treasure" aria-expanded={open === i}
        aria-label={[p.year, p.name].filter(Boolean).join(" ")}
        className={p.mimic && open === i ? "bite" : ""}>
        <Chest index={i} mimic={p.mimic}/>
        <small>{p.year || <Icon name="star" size={15}/>}</small>
        <strong>{p.shortName || p.name}</strong>
      </button>)}
    </div>
    <div id="treasure" aria-live="polite">
      {project && <article key={project.name}>
        <button aria-label={ui.close} className="close" onClick={() => {
          document.querySelector<HTMLButtonElement>(".treasures [aria-expanded=true]")?.focus();
          setOpen(-1);
        }}><Icon name="close"/></button>
        <h3>{project.name}{project.title && " – " + project.title}</h3>
        <div className="topics">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
        {project.details.map(text => <p key={text}>{text}</p>)}
        <a className="profile-link" href={project.repo || profile.github} target="_blank" rel="noreferrer">
          <Icon name="github"/>{project.repo ? ui.repo : ui.github}
        </a>
      </article>}
    </div>
  </Chapter>;
}
