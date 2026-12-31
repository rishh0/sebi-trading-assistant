import { useState } from "react";

import {
  API_URL,
  MAX_HISTORY_ANSWER_CHARS,
  MAX_HISTORY_TURNS,
} from "@/lib/constants";

const REVEAL_INTERVAL_MS = 15;
const REVEAL_CHARS = 3;

// Recent completed turns, so follow-ups like "what about options?" make sense
function buildHistory(messages) {
  return messages
    .filter((m) => !m.error && !m.streaming && m.answer)
    .slice(-MAX_HISTORY_TURNS)
    .map((m) => ({
      question: m.question,
      answer: m.answer.slice(0, MAX_HISTORY_ANSWER_CHARS),
    }));
}

export function useChat({ sessionId, onSessionExpired }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  function updateLastMessage(changes) {
    setMessages((prev) => {
      if (prev.length === 0) return prev; // chat was cleared meanwhile
      return [...prev.slice(0, -1), { ...prev[prev.length - 1], ...changes }];
    });
  }

  async function askQuestion() {
    if (!question.trim()) return;

    setLoading(true);
    const currentQuestion = question;
    setQuestion("");

    const history = buildHistory(messages);

    setMessages((prev) => [
      ...prev,
      { question: currentQuestion, answer: "", sources: [], streaming: true },
    ]);

    let revealInterval;

    try {
      const res = await fetch(`${API_URL}/query-stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: currentQuestion, session_id: sessionId, history }),
      });

      if (res.status === 410) {
        const data = await res.json().catch(() => ({}));
        onSessionExpired(data.detail);
        throw new Error("Session expired");
      }

      if (res.status === 429) {
        const data = await res.json().catch(() => ({}));
        const err = new Error("Rate limited");
        err.userMessage = data.detail || "You're asking questions too quickly. Please wait a moment and try again.";
        throw err;
      }

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      let fullText = "";       // everything received so far
      let revealedLength = 0;  // how much we've actually shown on screen
      let streamDone = false;

      // Reveal a few characters at a steady pace, independent of network speed
      revealInterval = setInterval(() => {
        if (revealedLength < fullText.length) {
          revealedLength = Math.min(revealedLength + REVEAL_CHARS, fullText.length);
          updateLastMessage({ answer: fullText.slice(0, revealedLength) });
        } else if (streamDone) {
          clearInterval(revealInterval);
          updateLastMessage({ streaming: false });
          setLoading(false);
        }
      }, REVEAL_INTERVAL_MS);

      let sources = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        fullText += decoder.decode(value, { stream: true });

        const sourceMatch = fullText.match(/::SOURCES::(.*?)::END_SOURCES::/s);
        if (sourceMatch) {
          sources = JSON.parse(sourceMatch[1]);
          fullText = fullText.replace(/::SOURCES::.*?::END_SOURCES::/s, "");
        }
      }

      updateLastMessage({ sources });
      streamDone = true;
    } catch (err) {
      // If the stream broke midway, stop revealing text over the error message
      clearInterval(revealInterval);
      console.error(err);
      updateLastMessage({
        answer: err.userMessage || "Something went wrong reaching the assistant. Please try again in a moment.",
        streaming: false,
        error: true,
      });
      setLoading(false);
    }
  }

  function startNewChat() {
    setMessages([]);
    setQuestion("");
  }

  return { question, setQuestion, messages, loading, askQuestion, startNewChat };
}
