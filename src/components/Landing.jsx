import { MODULES, ASSESSMENT_WEIGHTS } from "../data/modules";
import { ModuleCard } from "./ModuleCard";

export function Landing({ completedModules, onSelectModule }) {
  const completedCount = Object.values(completedModules).filter(Boolean).length;
  const progressPct = Math.round((completedCount / MODULES.length) * 100);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-base)",
        overflow: "auto",
      }}
    >
      {/* Hero */}
      <header style={{ padding: "60px 40px 40px", maxWidth: 900, margin: "0 auto" }}>
        <p
          className="label-mono"
          style={{ color: "var(--text-tertiary)", letterSpacing: 6, marginBottom: 16 }}
        >
          Professional Diploma Program
        </p>
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: -1,
          }}
        >
          <span style={{ color: "#E8C547" }}>NEXUS</span>
          <br />
          <span style={{ fontSize: "0.6em", color: "#888", fontStyle: "italic" }}>
            Ethical Persuasion · Strategic Communication · Influence Defense
          </span>
        </h1>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.8,
            color: "var(--text-secondary)",
            maxWidth: 640,
            marginTop: 24,
          }}
        >
          24 weeks. 12 modules. From Aristotle to AI. Outcome-driven,
          production-heavy, ethics-forward. Built on the same backward-design
          principles used at MIT and Harvard — but integrating rhetoric,
          negotiation, data storytelling, digital persuasion, and influence
          defense into one coherent sequence.
        </p>

        {/* Progress */}
        <div style={{ marginTop: 32 }} role="group" aria-label="Course progress">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "var(--text-tertiary)",
              marginBottom: 6,
            }}
          >
            <span>
              {completedCount} of {MODULES.length} modules completed
            </span>
            <span>{progressPct}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Course progress: ${progressPct}%`}
            style={{
              height: 3,
              background: "var(--border-subtle)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progressPct}%`,
                background: "linear-gradient(90deg, #E8C547, #C45BAA)",
                borderRadius: 2,
                transition: "width 0.5s ease",
              }}
            />
          </div>
        </div>
      </header>

      {/* Module Grid */}
      <main
        style={{ padding: "20px 40px 60px", maxWidth: 900, margin: "0 auto" }}
        id="main-content"
      >
        <div
          role="list"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {MODULES.map((mod, idx) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              isCompleted={!!completedModules[mod.id]}
              onSelect={() => onSelectModule(idx)}
            />
          ))}
        </div>

        {/* Assessment Architecture */}
        <section
          aria-label="Assessment architecture"
          style={{
            marginTop: 48,
            padding: "32px 28px",
            background: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            borderRadius: 8,
          }}
        >
          <h2
            className="label-mono"
            style={{ color: "#E8C547", marginBottom: 16 }}
          >
            Assessment Architecture
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            {ASSESSMENT_WEIGHTS.map(([pct, label]) => (
              <div
                key={label}
                style={{ display: "flex", gap: 10, alignItems: "baseline" }}
              >
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 300,
                    color: "#E8C547",
                    fontFamily: "var(--font-mono)",
                    minWidth: 42,
                  }}
                >
                  {pct}
                </span>
                <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
