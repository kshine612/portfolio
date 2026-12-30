import { EDUCATION } from "../data/content.js";
import Section from "./Section.jsx";
import Timeline from "./Timeline.jsx";

export default function Education({ registerRef }) {
  return (
    <Section id="education" registerRef={registerRef}>
      <Timeline rows={EDUCATION} />
    </Section>
  );
}
