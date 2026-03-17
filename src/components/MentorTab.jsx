import { useEffect, useRef, useState, useCallback } from "react";

const STARTER_QUESTIONS = [
  "Explain the key frameworks in this module",
  "Give me a practice exercise",
  "Let's do a simulation",
  "How does this connect to previous modules?",
];

export function MentorTab({ module: mod, messages, isLoading, onSend }) {
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = useCallback(() => {
    if (!inputValue.trim() || isLoading) return;
    onSend(inputValue);
    setInputValue("");
  }, [inputValue, isLoading, onSend]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      role="tabpanel"
      id="panel-mentor"
      aria-labelledby="tab-mentor"
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      {/* Chat messages */}
      <div
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
        style={{ flex: 1, overflow: "auto", padding: "24px 36px" }}
      >
        {messages.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div
              aria-hidden="true"
              style={{ fontSize: 36, marginBottom: 16, color: mod.color }}
            >
              {mod.icon}
            </div>
            <p style={{ fontSize: 16, marginBottom: 8, color: "#888" }}>
              NEXUS AI Mentor
            </p>
            <p
              style={{
                fontSize: 13,
                color: "var(--text-muted)",
                maxWidth: 400,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Ask about any topic in Module {mod.id}, request a practice
              exercise, or start a simulation. I'll push you to think critically
              and produce, not just consume.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 8,
                marginTop: 24,
              }}
            >
              {STARTER_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setInputValue(q);
                    inputRef.current?.focus();
                  }}
                  style={{
                    padding: "8px 14px",
                    background: "#151520",
                    border: "1px solid var(--border-interactive)",
                    borderRadius: 20,
                    color: "#888",
                    fontSize: 12,
                    transition: "border-color 0.2s",
                    font: "inherit",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = mod.color + "66")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor =
                      "var(--border-interactive)")
                  }
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: 20,
              display: "flex",
              flexDirection: "column",
              alignItems: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <p
              className="label-mono"
              style={{
                color: msg.role === "user" ? "var(--text-tertiary)" : mod.color,
                marginBottom: 6,
                letterSpacing: 2,
              }}
            >
              {msg.role === "user" ? "You" : "NEXUS"}
            </p>
            <div
              style={{
                maxWidth: "85%",
                padding: "14px 18px",
                background:
                  msg.role === "user" ? "#1A1A28" : "var(--bg-surface)",
                border: `1px solid ${msg.role === "user" ? "var(--border-interactive)" : mod.color + "22"}`,
                borderRadius:
                  msg.role === "user"
                    ? "12px 12px 4px 12px"
                    : "12px 12px 12px 4px",
                fontSize: 14,
                lineHeight: 1.7,
                color: "#CCC",
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div
            aria-label="NEXUS is thinking"
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0" }}
          >
            <span
              className="label-mono"
              style={{ color: mod.color, letterSpacing: 2 }}
            >
              NEXUS
            </span>
            <div style={{ display: "flex", gap: 4 }}>
              <div className="loading-dot" style={{ background: mod.color }} />
              <div className="loading-dot" style={{ background: mod.color }} />
              <div className="loading-dot" style={{ background: mod.color }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{
          padding: "16px 24px",
          borderTop: "1px solid var(--border-subtle)",
          background: "var(--bg-input)",
          display: "flex",
          gap: 12,
          alignItems: "flex-end",
        }}
      >
        <label htmlFor="chat-input" className="sr-only" style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
        }}>
          Message NEXUS
        </label>
        <textarea
          id="chat-input"
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Ask NEXUS about Module ${mod.id}...`}
          rows={1}
          style={{
            flex: 1,
            padding: "12px 16px",
            background: "var(--bg-surface)",
            border: "1px solid var(--border-interactive)",
            borderRadius: 8,
            color: "var(--text-primary)",
            fontSize: 14,
            fontFamily: "var(--font-serif)",
            resize: "none",
            outline: "none",
            lineHeight: 1.5,
          }}
          onFocus={(e) => (e.target.style.borderColor = mod.color + "66")}
          onBlur={(e) =>
            (e.target.style.borderColor = "var(--border-interactive)")
          }
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          style={{
            padding: "12px 20px",
            background:
              isLoading || !inputValue.trim() ? "#1A1A24" : mod.color,
            border: "none",
            borderRadius: 8,
            color:
              isLoading || !inputValue.trim()
                ? "var(--text-muted)"
                : "var(--bg-base)",
            fontSize: 14,
            fontWeight: 700,
            fontFamily: "var(--font-mono)",
            transition: "all 0.2s",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
