import { profile, ui } from "@/content/site";
import { Chapter } from "@/components/Chapter";
import { Icon } from "@/components/Icons";

export function About() {
  return <Chapter index={1}>
    <p className="location"><Icon name="pin" size={17}/>{profile.location}</p>
    <p className="story">{profile.bio}</p>
    <div className="education">
      <h3><Icon name="book"/>{ui.education}</h3>
      <p>{profile.education}<br/>{profile.college}</p>
      <span>{profile.graduation} · {profile.grade}</span>
    </div>
    <h3><Icon name="star"/>{ui.quest}</h3>
    <p>{profile.quest}</p>
  </Chapter>;
}
