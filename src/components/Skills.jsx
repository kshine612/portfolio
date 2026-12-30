import { useState } from "react";
import { SKILLS } from "../data/content.js";
import Section from "./Section.jsx";

// "All" shows every category at once (default); the other tabs show one category.
export default function Skills({ registerRef }) {
  const [tab, setTab] = useState(0);
  const tabs = ["All", ...SKILLS.map((g) => g.category)];
  const groups = tab === 0 ? SKILLS : [SKILLS[tab - 1]];

  return (
    <Section id="skills" registerRef={registerRef}>
      <div className="pf-tabs pf-glass">
        {tabs.map((name, i) => (
          <button
            key={name}
            className={`pf-tab ${tab === i ? "is-active" : ""}`}
            onClick={() => setTab(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="pf-skill-panel pf-glass" key={tab}>
        {groups.map((g) => (
          <div className="pf-skill-group" key={g.category}>
            {tab === 0 && <p className="pf-skill-group-label">{g.category}</p>}
            <div className="pf-pill-row">
              {g.items.map((item, idx) => (
                <span className="pf-pill" style={{ animationDelay: `${idx * 45}ms` }} key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
