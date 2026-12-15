// Shared list used by Education and Experience.
// Each row: { period, title, place, detail, points[] } (empty fields are skipped).
export default function Timeline({ rows }) {
  return (
    <div className="pf-timeline">
      {rows.map((r, i) => (
        <div className="pf-timeline-row pf-glass" key={i}>
          <div className="pf-timeline-dot" />
          <div className="pf-timeline-body">
            {r.period && <p className="pf-row-period">{r.period}</p>}
            <p className="pf-row-title">{r.title}</p>
            {r.place && <p className="pf-row-place">{r.place}</p>}
            {r.detail && <p className="pf-row-detail">{r.detail}</p>}
            {r.points?.length > 0 && (
              <ul className="pf-row-points">
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
