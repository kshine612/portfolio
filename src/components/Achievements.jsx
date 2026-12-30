import { ACHIEVEMENTS } from "../data/content.js";
import Section from "./Section.jsx";

export default function Achievements({ registerRef }) {
  return (
    <Section id="achievements" registerRef={registerRef}>
      <div className="pf-achieve pf-glass">
        <ul className="pf-achieve-list">
          {ACHIEVEMENTS.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
