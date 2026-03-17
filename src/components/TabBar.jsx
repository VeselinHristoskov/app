const TABS = [
  { key: "overview", label: "Overview" },
  { key: "practice", label: "Practice" },
  { key: "mentor", label: "AI Mentor" },
];

export function TabBar({ activeTab, moduleColor, onTabChange }) {
  return (
    <div
      role="tablist"
      aria-label="Module sections"
      style={{
        display: "flex",
        gap: 0,
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--bg-input)",
      }}
    >
      {TABS.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          id={`tab-${tab.key}`}
          aria-selected={activeTab === tab.key}
          aria-controls={`panel-${tab.key}`}
          onClick={() => onTabChange(tab.key)}
          style={{
            padding: "12px 24px",
            background: "none",
            border: "none",
            borderBottom:
              activeTab === tab.key
                ? `2px solid ${moduleColor}`
                : "2px solid transparent",
            color:
              activeTab === tab.key
                ? "var(--text-primary)"
                : "var(--text-tertiary)",
            fontSize: 13,
            fontFamily: "var(--font-serif)",
            transition: "all 0.2s",
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
