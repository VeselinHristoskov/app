export function OverviewTab({ module: mod }) {
  return (
    <div
      role="tabpanel"
      id="panel-overview"
      aria-labelledby="tab-overview"
      style={{ padding: "32px 36px", maxWidth: 720 }}
    >
      {/* Outcomes */}
      <section style={{ marginBottom: 36 }} aria-label="Learning outcomes">
        <h2
          className="label-mono"
          style={{ color: mod.color, marginBottom: 12 }}
        >
          Learning Outcomes
        </h2>
        <ol style={{ listStyle: "none", padding: 0 }}>
          {mod.outcomes.map((o, i) => (
            <li
              key={i}
              style={{
                padding: "10px 0",
                borderBottom: "1px solid #141420",
                fontSize: 15,
                lineHeight: 1.6,
                color: "#CCC",
                display: "flex",
                gap: 12,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  color: mod.color,
                  fontSize: 12,
                  marginTop: 3,
                  fontFamily: "monospace",
                }}
              >
                0{i + 1}
              </span>
              <span>{o}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Topics */}
      <section style={{ marginBottom: 36 }} aria-label="Topics covered">
        <h2
          className="label-mono"
          style={{ color: "#888", marginBottom: 12 }}
        >
          Topics Covered
        </h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {mod.topics.map((t, i) => (
            <li
              key={i}
              style={{ padding: "8px 0", fontSize: 14, lineHeight: 1.6, color: "#999" }}
            >
              <span aria-hidden="true" style={{ color: "#555", marginRight: 8 }}>
                —
              </span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Key Frameworks */}
      <section style={{ marginBottom: 36 }} aria-label="Key frameworks">
        <h2
          className="label-mono"
          style={{ color: "#888", marginBottom: 12 }}
        >
          Key Frameworks
        </h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          {mod.keyFrameworks.map((f, i) => (
            <li
              key={i}
              style={{
                padding: "5px 12px",
                background: mod.color + "11",
                border: `1px solid ${mod.color}33`,
                borderRadius: 20,
                fontSize: 12,
                color: mod.color,
              }}
            >
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Deliverables */}
      <section aria-label="Deliverables">
        <h2
          className="label-mono"
          style={{ color: "#888", marginBottom: 12 }}
        >
          Deliverables
        </h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {mod.deliverables.map((d, i) => (
            <li
              key={i}
              style={{
                padding: "10px 14px",
                marginBottom: 8,
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: 6,
                fontSize: 14,
                lineHeight: 1.5,
                color: "#BBB",
              }}
            >
              <span
                aria-hidden="true"
                style={{ color: mod.color, fontWeight: 700, marginRight: 8 }}
              >
                →
              </span>
              {d}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
