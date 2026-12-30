import { useEffect } from "react";

// 0..1: how far down the page the ribbons are drawn right now.
export function computeDrawProgress() {
  const root = document.documentElement;
  const total = root.scrollHeight;
  const room = Math.max(1, total - window.innerHeight);
  const scrolled = Math.min(1, Math.max(0, window.scrollY / room));
  const y = window.scrollY + window.innerHeight * (0.8 + 0.2 * scrolled);
  return Math.min(1, y / total);
}

// Publishes --draw-p (0..1) on <html>: how far down the page the margin
// ribbons should be drawn. The "pen" sits near the bottom of the
// screen and reaches the very bottom of the page when you reach the bottom.
export default function useDrawProgress() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      root.style.setProperty("--draw-p", computeDrawProgress().toFixed(4));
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
      root.style.removeProperty("--draw-p");
    };
  }, []);
}
