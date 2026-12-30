import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { PROJECTS } from "../data/content.js";
import Section from "./Section.jsx";

export default function Projects({ registerRef }) {
  const [openProject, setOpenProject] = useState(0);

  return (
    <Section id="projects" registerRef={registerRef}>
      <div className="pf-projects">
        {PROJECTS.map((p, i) => {
          const isOpen = openProject === i;
          return (
            <div className={`pf-project pf-glass ${isOpen ? "is-open" : ""}`} key={p.name}>
              <button
                className="pf-project-head"
                onClick={() => setOpenProject(isOpen ? -1 : i)}
                aria-expanded={isOpen}
              >
                <div>
                  <h3 className="pf-project-name">{p.name}</h3>
                  <p className="pf-project-tagline">{p.tagline}</p>
                </div>
                <ChevronDown className={`pf-chevron ${isOpen ? "is-open" : ""}`} size={18} />
              </button>
              <div className="pf-project-body" style={{ maxHeight: isOpen ? 400 : 0 }}>
                <p className="pf-project-desc">{p.description}</p>
                <div className="pf-pill-row">
                  {p.stack.map((s) => (
                    <span className="pf-pill pf-pill-small" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a className="pf-project-link" href={p.link} target="_blank" rel="noreferrer">
                    View repository <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
