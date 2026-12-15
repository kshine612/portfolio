import { useEffect, useState } from "react";
import { Mail, Github, Linkedin, Sparkles, ChevronDown } from "lucide-react";
import { PROFILE } from "../data/content.js";
import HeroPhoto from "./HeroPhoto.jsx";

export default function Hero({ onScrollTo }) {
  const [loaded, setLoaded] = useState(false);
  const [photoPlays, setPhotoPlays] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <header className="pf-hero">
      <div className={`pf-hero-card pf-glass ${loaded ? "is-in" : ""}`}>
        <div className="pf-hero-grid">
          <HeroPhoto key={photoPlays} onClick={() => setPhotoPlays((p) => p + 1)} />

          <div className="pf-hero-text">
            <p className="pf-eyebrow">
              <Sparkles size={14} /> Welcome to my portfolio
            </p>
            <h1 className="pf-hero-name">{PROFILE.fullName}</h1>
            <p className="pf-hero-role">{PROFILE.role}</p>
            <p className="pf-hero-bio">{PROFILE.bio}</p>
            <div className="pf-hero-actions">
              <button className="pf-btn pf-btn-primary" onClick={() => onScrollTo("projects")}>
                View my work
              </button>
              <button className="pf-btn pf-btn-ghost" onClick={() => onScrollTo("contact")}>
                Get in touch
              </button>
            </div>
            <div className="pf-hero-icons">
              <a href={`mailto:${PROFILE.email}`} className="pf-icon-btn" title="Email" aria-label="Email">
                <Mail size={17} />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="pf-icon-btn" title="GitHub" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="pf-icon-btn" title="LinkedIn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <button className="pf-scroll-cue" onClick={() => onScrollTo("about")} aria-label="Scroll down">
        <ChevronDown size={20} />
      </button>
    </header>
  );
}
