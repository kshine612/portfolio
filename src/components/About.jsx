import { PROFILE } from "../data/content.js";
import Section from "./Section.jsx";

export default function About({ registerRef }) {
  return (
    <Section id="about" registerRef={registerRef}>
      <div className="pf-about-card pf-glass">
        {PROFILE.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
