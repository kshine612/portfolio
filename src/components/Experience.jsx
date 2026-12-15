import { EXPERIENCE } from "../data/content.js";
import Section from "./Section.jsx";
import Timeline from "./Timeline.jsx";

export default function Experience({ registerRef }) {
  return (
    <Section id="experience" registerRef={registerRef}>
      <Timeline rows={EXPERIENCE} />
    </Section>
  );
}
