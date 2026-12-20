import { chapters, profile, ui } from "@/content/site";
import { Loader } from "@/components/Loader";
import { Icon } from "@/components/Icons";

type Props = { started: boolean; silent: boolean; enter: (on: boolean) => void };

export function Hero({ started, silent, enter }: Props) {
  const [first, ...last] = profile.name.split(" ");
  return <section id="home" aria-labelledby="name">
    <div className="hero-copy">
      <div className="eyebrow"><i/>{chapters[0].label}<Icon name="star" size={15}/>{chapters[0].title}</div>
      <h1 id="name">{first} <em>{last.join(" ")}
        <svg className="flourish" viewBox="0 0 126 55" aria-hidden="true">
          <path d="M2 44Q65 37 99 12M16 48Q66 38 91 20" stroke="currentColor" fill="none"/>
          <path d="M99 0Q100 14 111 15 100 16 99 30 98 16 87 15 98 14 99 0M77 5l1.5 6 5 1-5 1-1.5 6-1-6-5-1 5-1zM115 24l1 5 5 1-5 1-1 5-1-5-5-1 5-1z" fill="currentColor"/>
        </svg>
      </em></h1>
      <p className="role">{profile.role.split(" · ").map((line,i) =>
        <span key={line}>{i > 0 && <span className="separator"> · </span>}{line}</span>)}</p>
      <p className="tagline">{profile.tagline}</p>
      {!started ? <Loader enter={enter} silent={silent}/> : <div className="actions">
        <a href="#work" className="btn primary"><Icon name="book"/>{ui.work}</a>
        <a href="#contact" className="btn"><Icon name="mail"/>{ui.contact}</a>
      </div>}
    </div>
    <a className="follow" href="#about"><span className="mouse"/>{ui.next}</a>
  </section>;
}
