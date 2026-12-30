import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Decor from "../components/Decor.jsx";
import Nav from "../components/Nav.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Education from "../components/Education.jsx";
import Skills from "../components/Skills.jsx";
import Projects from "../components/Projects.jsx";
import Experience from "../components/Experience.jsx";
import Achievements from "../components/Achievements.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
<<<<<<< HEAD
import MarginRibbons from "../components/MarginRibbons.jsx";
import SideRails from "../components/SideRails.jsx";
import useDrawProgress from "../hooks/useDrawProgress.js";
=======
>>>>>>> 055b3cdcb9bebd3b761799874f31166126af164b
import { NAV } from "../data/content.js";

export default function Home() {
  const [active, setActive] = useState("");
  const sectionRefs = useRef({});
  const location = useLocation();
<<<<<<< HEAD
  useDrawProgress();
=======
>>>>>>> 055b3cdcb9bebd3b761799874f31166126af164b

  const registerRef = (id, el) => {
    sectionRefs.current[id] = el;
  };

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Scroll-spy: the active section is the last one whose top has passed the
  // navbar. At the very bottom of the page the last section wins, because short
  // final sections can never scroll up to the navbar.
  useEffect(() => {
    const ids = NAV.filter((n) => n.type === "section").map((n) => n.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const id of ids) {
        const el = sectionRefs.current[id];
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      if (atBottom) current = ids[ids.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Land on the right section when arriving here as /#about from another page.
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const t = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [location.hash]);

  return (
    <div className="pf theme-light">
      <Decor />
<<<<<<< HEAD
      <MarginRibbons active={active} onSectionClick={scrollTo} />
      <Nav active={active} onSectionClick={scrollTo} />
      <SideRails />
=======
      <Nav active={active} onSectionClick={scrollTo} />
>>>>>>> 055b3cdcb9bebd3b761799874f31166126af164b
      <Hero onScrollTo={scrollTo} />
      <About registerRef={registerRef} />
      <Education registerRef={registerRef} />
      <Skills registerRef={registerRef} />
      <Projects registerRef={registerRef} />
      <Experience registerRef={registerRef} />
      <Achievements registerRef={registerRef} />
      <Contact registerRef={registerRef} />
      <Footer />
    </div>
  );
}
