import { useState } from "react";
import { Github, Linkedin, Copy, Check } from "lucide-react";
import { PROFILE } from "../data/content.js";
import Section from "./Section.jsx";

export default function Contact({ registerRef }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch (e) {
      /* clipboard unavailable — still show feedback via mailto fallback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Section id="contact" registerRef={registerRef}>
      <div className="pf-contact-card pf-glass">
        <p className="pf-contact-text">
          Whether it's a project, an internship, or just a hello — my inbox is open.
        </p>
        <div className="pf-contact-row">
          <span className="pf-contact-email">{PROFILE.email}</span>
          <button className="pf-btn pf-btn-primary pf-copy-btn" onClick={copyEmail}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <div className="pf-contact-links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="pf-btn pf-btn-ghost">
            <Github size={15} /> GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="pf-btn pf-btn-ghost">
            <Linkedin size={15} /> LinkedIn
          </a>
<<<<<<< HEAD
=======
          <a href={PROFILE.twitter} target="_blank" rel="noreferrer" className="pf-btn pf-btn-ghost">
            <img src="https://img.icons8.com/ios/50/twitterx--v2.png" alt="Twitter" width={15} height={15} /> Twitter
          </a>
>>>>>>> 055b3cdcb9bebd3b761799874f31166126af164b
        </div>
      </div>
    </Section>
  );
}
