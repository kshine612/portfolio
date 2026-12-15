import { SECTION_HEADINGS } from "../data/content.js";

// Every Home section uses this wrapper, so all headings look the same:
// a small grey label (matches the navbar) above a brown title.
// The words come from SECTION_HEADINGS in data/content.js.
export default function Section({ id, children, registerRef }) {
  const { label, title } = SECTION_HEADINGS[id];
  return (
    <section id={id} ref={(el) => registerRef?.(id, el)} className="pf-section">
      <p className="pf-section-label">{label}</p>
      <h2 className="pf-section-title">{title}</h2>
      {children}
    </section>
  );
}
