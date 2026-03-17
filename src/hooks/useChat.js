import { useState, useRef, useCallback } from "react";
import { SYSTEM_PROMPT } from "../data/system-prompt";
import { MODULES } from "../data/modules";

/**
 * Chat hook that manages messages, loading state, and API communication.
 * Fixes from the original:
 * - Uses `moduleIndex !== null` instead of truthy check (fixes Module 1 / index 0)
 * - Uses AbortController to cancel in-flight requests on module change
 * - Tracks request generation to prevent stale responses from landing
 */
export function useChat(moduleIndex) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const abortRef = useRef(null);
  const generationRef = useRef(0);

  const resetChat = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    generationRef.current += 1;
    setMessages([]);
    setIsLoading(false);
  }, []);

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      const generation = generationRef.current;

      setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const moduleContext =
          moduleIndex !== null
            ? `\n\nCURRENT MODULE: ${MODULES[moduleIndex].id}. ${MODULES[moduleIndex].title}\nTopics: ${MODULES[moduleIndex].topics.join(", ")}\nKey Frameworks: ${MODULES[moduleIndex].keyFrameworks.join(", ")}`
            : "";

        const conversationHistory = messages.slice(-10).map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            system: SYSTEM_PROMPT + moduleContext,
            messages: [
              ...conversationHistory,
              { role: "user", content: trimmed },
            ],
          }),
        });

        // Stale response guard: if module changed while waiting, discard
        if (generation !== generationRef.current) return;

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const errorMsg =
            response.status === 429
              ? "Rate limited — please wait a moment and try again."
              : errorData.error || `Request failed (${response.status})`;
          throw new Error(errorMsg);
        }

        const data = await response.json();
        if (generation !== generationRef.current) return;

        const assistantText =
          data.text ||
          "I couldn't process that. Try rephrasing your question.";
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: assistantText },
        ]);
      } catch (err) {
        if (err.name === "AbortError" || generation !== generationRef.current)
          return;
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: err.message || "Connection error. Please try again.",
          },
        ]);
      } finally {
        if (generation === generationRef.current) {
          setIsLoading(false);
          abortRef.current = null;
        }
      }
    },
    [isLoading, moduleIndex, messages]
  );

  return { messages, isLoading, sendMessage, resetChat };
}
