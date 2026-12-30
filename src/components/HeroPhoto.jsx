import { useEffect, useState } from "react";
import { PROFILE } from "../data/content.js";

// The clickable, replayable ribbon-and-sparkle photo reveal in the hero.
export default function HeroPhoto({ onClick }) {
  const [in_, setIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIn(true), 70);
    return () => clearTimeout(t);
  }, []);

  return (
    <button
      type="button"
      className={`pf-hero-photo ${in_ ? "is-in" : ""}`}
      onClick={onClick}
      aria-label="Replay the photo animation"
      title="Click for a little magic"
    >
      <svg className="pf-ribbon pf-ribbon-a" viewBox="0 0 240 240" aria-hidden="true">
        <path
          d="M 14 168 C 26 82, 96 22, 176 40 C 234 54, 232 118, 168 122 C 118 125, 104 168, 146 196 C 178 216, 220 202, 226 162"
          pathLength="1"
        />
      </svg>
      <svg className="pf-ribbon pf-ribbon-b" viewBox="0 0 240 240" aria-hidden="true">
        <path
          d="M 226 74 C 200 26, 122 8, 66 42 C 18 70, 24 128, 82 132 C 128 135, 146 176, 108 206 C 82 226, 40 214, 24 182"
          pathLength="1"
        />
      </svg>
      <span className="pf-dust pf-dust-1" />
      <span className="pf-dust pf-dust-2" />
      <span className="pf-dust pf-dust-3" />
      <span className="pf-dust pf-dust-4" />
      <span className="pf-dust pf-dust-5" />
      <div className="pf-photo-frame">
        <img src={PROFILE.photo} alt="Krissa Jiyani" className="pf-photo-img" />
      </div>
    </button>
  );
}
