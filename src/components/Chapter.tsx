import type { ReactNode } from "react";
import { chapters } from "@/content/site";
import { Icon } from "./Icons";

export function Chapter({ index, children }: { index: number; children: ReactNode }) {
  const { id, label, title } = chapters[index];
  return <section id={id} aria-labelledby={id + "-heading"}>
    <div className="page">
      <div className="eyebrow"><i/>{label}<Icon name="star" size={15}/></div>
      <h2 id={id + "-heading"}>{title}</h2>
      {children}
    </div>
  </section>;
}
