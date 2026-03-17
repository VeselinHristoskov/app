export function ModuleCard({ module: mod, isCompleted, onSelect }) {
  return (
    <button
      role="listitem"
      onClick={onSelect}
      aria-label={`Module ${mod.id}: ${mod.title}${isCompleted ? " (completed)" : ""}`}
      className="module-card"
      style={{
        borderColor: isCompleted ? mod.color + "44" : undefined,
        textAlign: "left",
        width: "100%",
        background: "var(--bg-surface)",
        color: "var(--text-primary)",
        font: "inherit",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = mod.color + "88";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isCompleted
          ? mod.color + "44"
          : "var(--border-default)";
      }}
    >
      {isCompleted && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: mod.color + "33",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            color: mod.color,
          }}
        >
          ✓
        </span>
      )}
      <span
        aria-hidden="true"
        style={{
          display: "block",
          fontSize: 28,
          marginBottom: 12,
          color: mod.color,
          filter: `drop-shadow(0 0 8px ${mod.color}44)`,
        }}
      >
        {mod.icon}
      </span>
      <span
        className="label-mono"
        style={{
          display: "block",
          color: "var(--text-muted)",
          letterSpacing: 3,
          marginBottom: 6,
        }}
      >
        Module {mod.id} · Weeks {mod.weeks}
      </span>
      <span
        style={{
          display: "block",
          fontSize: 17,
          fontWeight: 600,
          marginBottom: 4,
        }}
      >
        {mod.title}
      </span>
      <span
        style={{
          display: "block",
          fontSize: 13,
          color: "var(--text-secondary)",
          fontStyle: "italic",
        }}
      >
        {mod.subtitle}
      </span>
    </button>
  );
}
