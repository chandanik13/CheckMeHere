import { ui } from "@/content/site";
import { Icon } from "./Icons";

// This entrance is part of the hero. Visitors can scroll past it immediately.
export function Loader({ enter, silent }: { enter: (on: boolean) => void; silent: boolean }) {
  return <div className="actions">
    {[!silent, silent].map(on => <button key={String(on)} onClick={() => enter(on)}
      className={"btn " + (on !== silent ? "primary" : "")}>
      <Icon name={on ? "music" : "mute"}/>{on ? ui.enter : ui.silent}
    </button>)}
  </div>;
}
