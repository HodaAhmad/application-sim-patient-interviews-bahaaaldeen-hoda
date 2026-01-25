import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { OpenAI } from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.OPENAI_API_KEY) {
  console.warn("OPENAI_API_KEY is not set. /api/chat will fail.");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

type IncomingMsg = { role: "user" | "assistant" | "system"; content: string };

function isIncomingMsg(x: unknown): x is IncomingMsg {
  if (!x || typeof x !== "object") return false;
  const m = x as Record<string, unknown>;
  return (
    (m.role === "user" || m.role === "assistant" || m.role === "system") &&
    typeof m.content === "string"
  );
}

//safety guideliens
function safetySystem(lang: "en" | "de") {
  const languageName = lang === "de" ? "German" : "English";
  return {
    role: "system" as const,
    content: [
      "SAFETY (non-negotiable):",
      `- Respond ONLY in ${languageName}.`,
      "- Do NOT provide medical diagnosis, prescriptions, or treatment instructions. If asked, advise consulting a licensed clinician.",
      "- Do NOT provide instructions for wrongdoing, harm, or illegal activities.",
      "- If user asks for emergency help or self-harm, urge contacting local emergency services immediately.",
      "- Keep it realistic and non-graphic.",
    ].join("\n"),
  };
}

//chat endpoint
app.post("/api/chat", async (req, res) => {
  const { messages, lang, mood } = req.body as {
    messages?: unknown;
    lang?: unknown;
    mood?: unknown;
  };

  const isLang = lang === "en" || lang === "de";
  const isMood = mood === "happy" || mood === "sad";

  if (!isLang || !isMood) {
    return res.status(400).json({ error: "Invalid lang or mood" });
  }

  //message validation
  const arr = Array.isArray(messages) ? messages : [];
  if (!arr.every(isIncomingMsg)) {
    return res.status(400).json({ error: "Invalid messages format" });
  }
  const safeMessages = arr as IncomingMsg[];

  const languageName = lang === "de" ? "German" : "English";

  // prompt guards (role + constraints + anti-drift)
  const reAnchor = {
    role: "system" as const,
    content: `Reminder: You are the PATIENT. Reply only in ${languageName}. Do not act as an assistant.`,
  };

  //role of bot
  const system = {
    role: "system" as const,
    content: [
      "You are a simulated PATIENT in a medical interview. The user is the clinician.",
      `You MUST reply ONLY in ${lang === "de" ? "German" : "English"}.`,
      `Mood is ${mood}. Reflect it in tone, but NEVER mention mood, emotions, or comment on how the user feels.`,
      "On the first message, begin as the patient with a short opening complaint.",
      "Do NOT ask how you can help. Do NOT act as an assistant.",
      "Keep replies realistic and concise (1–3 sentences).",
    ].join("\n"),
  };

  // nudge to ensure first message starts (when no history)
  const startNudge =
    safeMessages.length === 0
      ? [{ role: "user" as const, content: "Begin now." }]
      : [];

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5-nano-2025-08-07",
      messages: [
        safetySystem(lang),
        reAnchor,
        system,
        ...safeMessages,
        ...startNudge,
      ],
    });

    const choice = completion.choices[0];
    let reply = choice?.message?.content ?? "";

    // guard against assistant-like drift (last resort)
    if (/how can i (help|assist)|i can help|as an ai/i.test(reply)) {
      reply =
        lang === "de"
          ? "Ich bin heute als Patient hier. Seit ein paar Tagen habe ich Beschwerden, vor allem am Morgen. Können wir anfangen?"
          : "I'm here today as the patient. I've had symptoms for a few days, especially in the morning. Can we begin?";
    }

    res.json({ reply });
  } catch (err) {
    console.error("Chat failed:", err);
    res.status(500).json({ error: "Chat failed" });
  }
});

app.listen(3001, () => {
  console.log("API running on http://localhost:3001");
});
