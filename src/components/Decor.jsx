// Ambient background: soft drifting color blobs plus a faint fairy-dust
// sparkle field, shared by every page. Positions and delays are fixed
// (not random) so the layout is stable across renders.
const SPARKLES = [
  { top: "8%", left: "12%", delay: "0s" },
  { top: "14%", left: "82%", delay: "1.2s" },
  { top: "22%", left: "48%", delay: "2.4s" },
  { top: "34%", left: "6%", delay: "0.6s" },
  { top: "40%", left: "92%", delay: "3.1s" },
  { top: "52%", left: "28%", delay: "1.8s" },
  { top: "58%", left: "68%", delay: "4s" },
  { top: "66%", left: "14%", delay: "2.9s" },
  { top: "74%", left: "88%", delay: "0.9s" },
  { top: "82%", left: "40%", delay: "3.6s" },
  { top: "90%", left: "60%", delay: "1.4s" },
  { top: "96%", left: "20%", delay: "4.6s" },
];

export default function Decor() {
  return (
    <>
      <div className="pf-blobs" aria-hidden="true">
        <div className="pf-blob pf-blob-a" />
        <div className="pf-blob pf-blob-b" />
        <div className="pf-blob pf-blob-c" />
        <div className="pf-blob pf-blob-d" />
      </div>
      <div className="pf-sparkles" aria-hidden="true">
        {SPARKLES.map((s, i) => (
          <span key={i} style={{ top: s.top, left: s.left, animationDelay: s.delay }} />
        ))}
      </div>
    </>
  );
}
