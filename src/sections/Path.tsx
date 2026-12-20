import { Chapter } from "@/components/Chapter";
import { milestones } from "@/content/site";

export function Path() {
  return <Chapter index={4}>
    <ol className="road">
      {milestones.map(({ date, name, where, notes }) => <li key={name}>
        <small>{date}</small>
        <h3>{name}</h3>
        {where && <p>{where}</p>}
        {notes && <ul>{notes.map(note => <li key={note}>{note}</li>)}</ul>}
      </li>)}
    </ol>
  </Chapter>;
}
