import { useState } from "react";
import { Chapter } from "@/components/Chapter";
import { Icon } from "@/components/Icons";
import { schools, ratings, ui } from "@/content/site";
import { signal } from "@/lib/fx";
import { play } from "@/lib/audio";

export function Skills() {
  const [open, setOpen] = useState(0);
  const longest = Math.max(...schools.map(s => s.topics.length));
  return <Chapter index={2}>
    <p>{ui.spell}</p>
    <div className="grimoire">
      {schools.map(({ name, topics }, i) => {
        const selected = i === open;
        return <div className="school" key={name}>
          <button aria-controls={"book-" + i} aria-expanded={selected} onClick={() => {
            setOpen(selected ? -1 : i);
            if (!selected) { play("spellbook-open"); signal("cast"); }
          }}>
            <span className="spine"><Icon name="book" size={22}/></span>
            {name}<span className="plus" aria-hidden="true">{selected ? "−" : "+"}</span>
          </button>
          <div id={"book-" + i} hidden={!selected}>
            {selected && <div className="pages">
              <div className="topics">
                {topics.map(topic => <span key={topic}>{topic}</span>)}
              </div>
              {/* By default, count entries. Only show a self-rating when one was provided. */}
              <div className="meter"><small>{topics.length} {ui.skillCount}</small>
                <span><i style={{width: topics.length / longest * 100 + "%"}}/></span>
              </div>
              {topics.filter(t => Number.isFinite(ratings[t])).map(topic => {
                const value = Math.min(100, Math.max(0, ratings[topic]));
                return <div key={topic} className="meter">
                  <small>{topic} · {ui.score} {value}%</small>
                  <span><i style={{width: value + "%"}}/></span>
                </div>;
              })}
            </div>}
          </div>
        </div>;
      })}
    </div>
  </Chapter>;
}
