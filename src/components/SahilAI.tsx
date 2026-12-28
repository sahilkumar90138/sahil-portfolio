"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "Who is Sahil Kumar?",
  "Show Sahil's projects",
  "What courses is Sahil taking?",
  "How can I contact Sahil?",
];

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#f4f4f6]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function SahilAI({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: (next: boolean) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I am SAHIL AI. Ask me anything about Sahil Kumar's real projects, courses, skills, or contact links.",
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    msgCounterRef.current += 1;
    const seq = msgCounterRef.current;
    const userMsg: Message = {
      id: `msg-${seq}-u`,
      role: "user",
      content: trimmed,
    };
    const assistantId = `msg-${seq}-a`;

    const history = [...messages, userMsg];
    setMessages([...history, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Chat request failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: m.content + chunk } : m
          )
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "Sorry, I couldn't reach the assistant endpoint right now. Please try again.",
              }
            : m
        )
      );
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-label={open ? "Close SAHIL AI" : "Open SAHIL AI"}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f4f6] text-[#0b0d12] shadow-xl shadow-black/20 hover:bg-[#e07a5f] hover:scale-105 transition-all cursor-pointer"
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            aria-label="SAHIL AI Assistant"
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[72vh] rounded-3xl bg-[#131722]/98 backdrop-blur-2xl border border-white/12 shadow-2xl shadow-black/20 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#131722]/80">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e07a5f]/12 text-[#e07a5f]">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#f4f4f6]">
                    SAHIL AI
                  </p>
                  <p className="text-[11px] font-mono-tech text-[#9ca3af]">
                    Live portfolio assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-[#9ca3af] hover:text-[#f4f4f6] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="flex-1 overflow-y-auto p-4 space-y-3"
              aria-live="polite"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-[#f4f4f6] text-[#0b0d12]"
                        : "bg-[#1a202e] border border-white/10 text-[#e2e8f0]"
                    }`}
                  >
                    {msg.content
                      ? msg.role === "assistant"
                        ? renderFormattedText(msg.content)
                        : msg.content
                      : streaming
                        ? "..."
                        : ""}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={streaming}
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-white/10 bg-[#1a202e] px-3 py-1 text-[11px] font-medium text-[#cbd5e1] hover:border-[#e07a5f]/40 hover:text-[#e07a5f] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-white/10 bg-[#131722]/90 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, courses, skills..."
                className="flex-1 rounded-full bg-[#0b0d12] border border-white/10 px-4 py-2.5 text-sm text-[#f4f4f6] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#e07a5f]/50"
              />
              <button
                type="submit"
                disabled={!input.trim() || streaming}
                aria-label="Send message"
                className="rounded-full bg-[#f4f4f6] p-2.5 text-[#0b0d12] hover:bg-[#e07a5f] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
