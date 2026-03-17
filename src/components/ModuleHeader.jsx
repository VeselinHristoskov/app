export function ModuleHeader({
  module: mod,
  isCompleted,
  sidebarOpen,
  onToggleSidebar,
  onToggleComplete,
}) {
  return (
    <header
      style={{
        padding: "16px 24px",
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "var(--bg-overlay)",
      }}
    >
      <button
        onClick={onToggleSidebar}
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        aria-expanded={sidebarOpen}
        style={{
          background: "none",
          border: "1px solid var(--border-interactive)",
          color: "#888",
          padding: "4px 8px",
          borderRadius: 4,
          fontSize: 14,
        }}
      >
        {sidebarOpen ? "◁" : "▷"}
      </button>
      <div>
        <p
          className="label-mono"
          style={{ color: mod.color, letterSpacing: 3 }}
        >
          Module {mod.id} · Weeks {mod.weeks}
        </p>
        <h1 style={{ fontSize: 20, fontWeight: 600, margin: 0 }}>
          {mod.title}
        </h1>
      </div>
      <div style={{ marginLeft: "auto" }}>
        <button
          onClick={onToggleComplete}
          aria-pressed={isCompleted}
          style={{
            background: isCompleted ? mod.color + "22" : "transparent",
            border: `1px solid ${isCompleted ? mod.color : "var(--border-interactive)"}`,
            color: isCompleted ? mod.color : "#888",
            padding: "6px 14px",
            borderRadius: 20,
            fontSize: 12,
            fontFamily: "var(--font-mono)",
            transition: "all 0.2s",
          }}
        >
          {isCompleted ? "✓ Completed" : "Mark Complete"}
        </button>
      </div>
    </header>
  );
}
