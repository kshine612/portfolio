import { useEffect, useRef, useState } from "react";
import { NAV } from "../data/content.js";
import { computeDrawProgress } from "../hooks/useDrawProgress.js";

// Thin ribbons and glowing dust running down both side margins, in the same
// brown/grey/gold as the hero photo. They are revealed as you scroll
// (see useDrawProgress and the .pf-margin rules in global.css) and only
// appear on wide screens, where the margins are empty.
//
// Three layers:
//   1. .pf-margins  - the ribbons + dust (masked, drawn as you scroll)
//   2. .pf-glitter  - glitter that slides down the ribbons with the scroll
//   3. .pf-marks    - section marks on the left ribbon (the timeline)

// A smooth wavy line from top to bottom of a 100 x 1000 box.
function wave({ segments, centerX, amplitude, phase }) {
  const points = Array.from({ length: segments + 1 }, (_, i) => ({
    x: centerX + amplitude * Math.sin(i * 1.9 + phase),
    y: (i * 1000) / segments,
  }));
  let d = `M ${points[0].x.toFixed(1)} 0`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const mid = (b.y - a.y) / 2;
    d += ` C ${a.x.toFixed(1)} ${(a.y + mid).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - mid).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return { d, points };
}

const RIBBON_A = wave({ segments: 9, centerX: 52, amplitude: 36, phase: 0.4 });
const RIBBON_B = wave({ segments: 7, centerX: 62, amplitude: 28, phase: 2.6 });
const RIBBONS = { a: RIBBON_A, b: RIBBON_B };

// x (0..100) of a ribbon at a given y (0..1000): solve the cubic for t.
function xAtY(points, y) {
  const n = points.length - 1;
  const i = Math.min(n - 1, Math.max(0, Math.floor((y / 1000) * n)));
  const a = points[i];
  const b = points[i + 1];
  const mid = (b.y - a.y) / 2;
  const cy = [a.y, a.y + mid, b.y - mid, b.y];
  const cx = [a.x, a.x, b.x, b.x];
  const bez = (v, t) => v[0] * (1 - t) ** 3 + 3 * v[1] * (1 - t) ** 2 * t + 3 * v[2] * (1 - t) * t ** 2 + v[3] * t ** 3;
  let lo = 0;
  let hi = 1;
  for (let k = 0; k < 24; k++) {
    const m = (lo + hi) / 2;
    if (bez(cy, m) < y) lo = m;
    else hi = m;
  }
  return bez(cx, (lo + hi) / 2);
}

// dust sits on every other bend of the main ribbon
const DUST = RIBBON_A.points.filter((_, i) => i % 2 === 1);

const SECTIONS = NAV.filter((n) => n.type === "section");

// ---- Glitter: a few sparkles per ribbon, a head and a fading trail
const GLITTER_SPACING = 26; // px between sparkles in the trail
const GLITTER = [
  ...Array.from({ length: 6 }, (_, k) => ({ ribbon: "a", k })),
  ...Array.from({ length: 4 }, (_, k) => ({ ribbon: "b", k })),
];

function useGlitter(layerRef) {
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const dots = Array.from(layer.querySelectorAll(".pf-glitter-dot"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const total = root.scrollHeight;
      const p = computeDrawProgress();
      // sit just behind the tip of the drawn ribbon, where it is still visible
      const head = p * total - 0.45 * 160 * (1 - p);
      for (const el of dots) {
        const k = Number(el.dataset.k);
        const ypx = head - k * GLITTER_SPACING - (el.dataset.ribbon === "b" ? 40 : 0);
        const y = Math.min(1000, Math.max(0, (ypx / total) * 1000));
        el.style.top = `${y / 10}%`;
        el.style.left = `${xAtY(RIBBONS[el.dataset.ribbon].points, y)}%`;
        el.style.visibility = ypx < 0 ? "hidden" : "visible";
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [layerRef]);
}

// ---- Section marks: where each section starts, as a fraction of page height
function useSectionMarks() {
  const [marks, setMarks] = useState([]);
  useEffect(() => {
    const measure = () => {
      const total = document.documentElement.scrollHeight;
      setMarks(
        SECTIONS.map((s) => {
          const el = document.getElementById(s.id);
          if (!el) return null;
          const y = ((el.getBoundingClientRect().top + window.scrollY) / total) * 1000;
          return { ...s, y, x: xAtY(RIBBON_A.points, y) };
        }).filter(Boolean)
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  return marks;
}

function Margin({ side }) {
  return (
    <div className={`pf-margin pf-margin-${side}`}>
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none">
        <path className="pf-margin-ribbon-a" d={RIBBON_A.d} />
        <path className="pf-margin-ribbon-b" d={RIBBON_B.d} />
      </svg>
      {DUST.map((p, i) => (
        <span
          key={i}
          className={`pf-margin-dust ${i % 2 ? "is-gold" : ""}`}
          style={{ top: `${p.y / 10}%`, left: `${p.x}%`, animationDelay: `${(i * 0.7).toFixed(1)}s` }}
        />
      ))}
    </div>
  );
}

function GlitterSide({ side }) {
  return (
    <div className={`pf-glitter-side pf-glitter-${side}`}>
      {GLITTER.map(({ ribbon, k }) => (
        <span
          key={ribbon + k}
          className={`pf-glitter-dot ${k === 0 ? "is-head" : ""}`}
          data-ribbon={ribbon}
          data-k={k}
          style={{
            "--s": `${Math.max(2.5, 7 - k)}px`,
            "--o": Math.max(0.25, 1 - k * 0.15),
            transitionDuration: `${0.15 + k * 0.1}s`,
            animationDelay: `${(k * 0.23).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function MarginRibbons({ active, onSectionClick }) {
  const marks = useSectionMarks();
  const glitterRef = useRef(null);
  useGlitter(glitterRef);
  const activeIndex = marks.findIndex((m) => m.id === active);

  return (
    <>
      <div className="pf-margins" aria-hidden="true">
        <Margin side="left" />
        <Margin side="right" />
        <div className="pf-glitter" ref={glitterRef}>
          <GlitterSide side="left" />
          <GlitterSide side="right" />
        </div>
      </div>

      {/* Timeline: its own un-masked layer so the labels are never clipped.
          Each mark fades in as the ribbon is drawn down to it. */}
      <nav className="pf-marks" aria-label="Sections">
        {marks.map((m, i) => (
          <a
            key={m.id}
            href={`#/#${m.id}`}
            className={`pf-mark ${m.id === active ? "is-active" : ""} ${i <= activeIndex ? "is-done" : ""}`}
            style={{
              top: `${m.y / 10}%`,
              left: `${m.x}%`,
              "--reveal": `clamp(0, calc((var(--draw-p, 0.2) - ${(m.y / 1000).toFixed(4)}) * 60), 1)`,
            }}
            aria-label={m.label}
            aria-current={m.id === active ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onSectionClick?.(m.id);
            }}
          >
            <span className="pf-mark-dot" />
            <span className="pf-mark-label">{m.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
