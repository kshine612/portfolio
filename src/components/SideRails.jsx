import { Mail, Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/content.js";

// Slim rail in the right margin (wide screens only): email, GitHub and LinkedIn,
// with the email written sideways. The section timeline lives on the left
// ribbon (see MarginRibbons.jsx).
export default function SideRails() {
  return (
    <>
      <aside className="pf-rail pf-rail-right" aria-label="Contact links">
        <a href={`mailto:${PROFILE.email}`} className="pf-icon-btn" aria-label="Email" title="Email">
          <Mail size={15} />
        </a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="pf-icon-btn" aria-label="GitHub" title="GitHub">
          <Github size={15} />
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="pf-icon-btn" aria-label="LinkedIn" title="LinkedIn">
          <Linkedin size={15} />
        </a>
        <a href={`mailto:${PROFILE.email}`} className="pf-rail-email">
          {PROFILE.email}
        </a>
        <span className="pf-rail-line" />
      </aside>
    </>
  );
}
