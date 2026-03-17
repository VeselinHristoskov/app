import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 4000;

export async function chatHandler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { system, messages } = req.body ?? {};

  if (typeof system !== "string" || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid request payload" });
  }

  if (messages.length > MAX_MESSAGES) {
    return res
      .status(400)
      .json({ error: `Too many messages (max ${MAX_MESSAGES})` });
  }

  for (const msg of messages) {
    if (
      typeof msg.role !== "string" ||
      !["user", "assistant"].includes(msg.role) ||
      typeof msg.content !== "string" ||
      msg.content.length > MAX_MESSAGE_LENGTH
    ) {
      return res.status(400).json({ error: "Invalid message format" });
    }
  }

  try {
    const message = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6",
      max_tokens: 1024,
      system,
      messages,
    });

    const text = message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("");

    return res.json({ text });
  } catch (error) {
    console.error("Anthropic API error:", error.status, error.message);

    if (error.status === 429) {
      return res.status(429).json({ error: "Rate limited. Please wait." });
    }
    if (error.status === 401) {
      return res.status(502).json({ error: "API authentication failed." });
    }

    return res.status(502).json({ error: "Upstream AI request failed." });
  }
}
