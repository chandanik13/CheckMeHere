import { Chapter } from "@/components/Chapter";
import { Icon } from "@/components/Icons";
import { links, profile, ui } from "@/content/site";
import { signal } from "@/lib/fx";

export function Contact() {
  return <Chapter index={5}>
    <div className="letter">
      <span className="seal"><Icon name="star" size={28}/></span>
      <p>{ui.letter}</p>
      <span className="signature">{profile.name}</span>
      <div className="actions">
        {links.map(({ label, href, icon }) => <a key={href} className="btn" href={href}
          target={icon === "mail" ? undefined : "_blank"} rel="noreferrer"
          onMouseEnter={() => signal("wave")} onFocus={() => signal("wave")}
          onClick={() => signal("bow")}>
          <Icon name={icon}/>{label}
        </a>)}
      </div>
      <p className="address">{profile.email}</p>
    </div>
    <p className="ending">{ui.end}</p>
  </Chapter>;
}
