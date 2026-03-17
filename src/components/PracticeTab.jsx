import { EXERCISE_MODES } from "../data/modules";

export function PracticeTab({ module: mod, onStartExercise }) {
  return (
    <div
      role="tabpanel"
      id="panel-practice"
      aria-labelledby="tab-practice"
      style={{ padding: "32px 36px", maxWidth: 720 }}
    >
      <h2
        className="label-mono"
        style={{ color: mod.color, marginBottom: 20 }}
      >
        Practice Prompt
      </h2>
      <blockquote
        style={{
          padding: "28px 24px",
          background: "var(--bg-surface)",
          border: `1px solid ${mod.color}33`,
          borderRadius: 8,
          fontSize: 16,
          lineHeight: 1.8,
          color: "#CCC",
          borderLeft: `3px solid ${mod.color}`,
          margin: 0,
        }}
      >
        {mod.practicePrompt}
      </blockquote>

      <div style={{ marginTop: 40 }}>
        <h2
          className="label-mono"
          style={{ color: "#888", marginBottom: 16 }}
        >
          Exercise Modes
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          {EXERCISE_MODES.map((mode) => (
            <button
              key={mode.key}
              onClick={() => onStartExercise(mode.key)}
              style={{
                padding: "20px 18px",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: 8,
                textAlign: "left",
                color: "inherit",
                font: "inherit",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = mod.color + "66")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "var(--border-default)")
              }
            >
              <span
                style={{
                  display: "block",
                  fontSize: 14,
                  fontWeight: 700,
                  color: mod.color,
                  marginBottom: 6,
                }}
              >
                {mode.title}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: 13,
                  color: "var(--text-secondary)",
                  lineHeight: 1.5,
                }}
              >
                {mode.desc}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: 11,
                  color: "var(--text-tertiary)",
                  marginTop: 4,
                  fontStyle: "italic",
                }}
              >
                {mode.sub}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
