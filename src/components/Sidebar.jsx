import { MODULES } from "../data/modules";

export function Sidebar({
  activeModuleIndex,
  completedModules,
  onSelectModule,
  onGoHome,
}) {
  return (
    <nav
      aria-label="Module navigation"
      style={{
        width: 240,
        minWidth: 240,
        background: "var(--bg-sidebar)",
        borderRight: "1px solid var(--border-subtle)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <button
        onClick={onGoHome}
        style={{
          display: "block",
          width: "100%",
          textAlign: "left",
          padding: "20px 16px 12px",
          fontSize: 11,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "#E8C547",
          fontFamily: "var(--font-mono)",
          background: "none",
          border: "none",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        ← NEXUS Home
      </button>
      <div style={{ flex: 1, overflow: "auto", padding: "8px 0" }} role="list">
        {MODULES.map((m, idx) => {
          const isActive = idx === activeModuleIndex;
          return (
            <button
              key={m.id}
              role="listitem"
              onClick={() => onSelectModule(idx)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Module ${m.id}: ${m.title}${completedModules[m.id] ? " (completed)" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
                textAlign: "left",
                padding: "10px 16px",
                background: isActive ? "#151520" : "transparent",
                border: "none",
                borderLeft: `2px solid ${isActive ? m.color : "transparent"}`,
                color: isActive ? "var(--text-primary)" : "var(--text-tertiary)",
                fontSize: 12,
                lineHeight: 1.3,
                font: "inherit",
                transition: "all 0.2s",
              }}
            >
              <span aria-hidden="true" style={{ fontSize: 14, color: m.color }}>
                {m.icon}
              </span>
              <span style={{ flex: 1 }}>
                {m.id}. {m.title}
              </span>
              {completedModules[m.id] && (
                <span
                  aria-hidden="true"
                  style={{ fontSize: 10, color: m.color }}
                >
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
