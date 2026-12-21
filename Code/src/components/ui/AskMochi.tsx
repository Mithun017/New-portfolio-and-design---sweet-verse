"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Trash2, Send } from "lucide-react";
import {
  ASSISTANT_SUGGESTED_QUESTIONS,
  ASSISTANT_FALLBACK,
  findFAQAnswer,
} from "@/data/assistantFAQ";
import { scrollToSection } from "@/lib/utils";

interface ChatMessage {
  id: string;
  sender: "mochi" | "user";
  text: string;
  sectionId?: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "mochi",
  text: "Hi! I'm Mochi, Dhivya's little portfolio assistant. What would you like to know about her?",
};

export function AskMochi() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const handleAsk = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const match = findFAQAnswer(trimmed);
    const botMsg: ChatMessage = {
      id: `m-${Date.now() + 1}`,
      sender: "mochi",
      text: match ? match.answer : ASSISTANT_FALLBACK,
      sectionId: match?.sectionId,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {open ? (
        <div className="flex h-[460px] w-[330px] flex-col overflow-hidden rounded-3xl border border-[#FFB7CE] bg-[#FFF9F5] shadow-pastel-lg sm:w-[360px] dark:border-[#C6A7FF]/40 dark:bg-[#251D35]">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#FFD6E5] px-4 py-3 dark:bg-[#30263F]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B98460] text-xs font-bold text-white">
                M
              </div>
              <div>
                <p className="font-fredoka text-sm font-bold text-[#382C35] dark:text-[#FFF7FA]">
                  Ask Mochi
                </p>
                <p className="font-dm text-[11px] text-[#705F69] dark:text-[#D3C4DA]">
                  Portfolio Assistant
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_MESSAGE])}
                aria-label="Clear conversation"
                className="rounded-full p-1.5 text-[#694437] hover:bg-white/60 dark:text-[#FFF7FA] dark:hover:bg-[#251D35]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask Mochi"
                className="rounded-full p-1.5 text-[#694437] hover:bg-white/60 dark:text-[#FFF7FA] dark:hover:bg-[#251D35]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            data-lenis-prevent
            className="flex-1 space-y-3 overflow-y-auto p-4 font-dm text-xs"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#A83D68] text-white"
                      : "bg-[#FFF0F3] text-[#382C35] dark:bg-[#30263F] dark:text-[#FFF7FA]"
                  }`}
                >
                  {m.text}
                </div>
                {m.sectionId && (
                  <button
                    type="button"
                    onClick={() => scrollToSection(m.sectionId!)}
                    className="mt-1 font-jakarta text-[11px] font-semibold text-[#A83D68] hover:underline dark:text-[#FF9BC1]"
                  >
                    Jump to section →
                  </button>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          <div
            data-lenis-prevent
            className="flex gap-1.5 overflow-x-auto border-t border-[#FFD6E5]/60 px-3 py-2 dark:border-[#30263F]"
          >
            {ASSISTANT_SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleAsk(q)}
                className="shrink-0 rounded-full bg-[#FFF0F3] px-2.5 py-1 font-dm text-[11px] text-[#694437] transition hover:bg-[#FFD6E5] dark:bg-[#30263F] dark:text-[#D3C4DA]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk(input);
            }}
            className="flex items-center gap-2 border-t border-[#FFD6E5] p-3 dark:border-[#30263F]"
          >
            <input
              id="ask-mochi-input"
              name="ask-mochi"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Dhivya..."
              aria-label="Ask Mochi a question"
              className="flex-1 rounded-full border border-[#FFD6E5] bg-white px-3.5 py-2 font-dm text-xs text-[#382C35] outline-none focus:border-[#A83D68] dark:border-[#30263F] dark:bg-[#171324] dark:text-[#FFF7FA]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="rounded-full bg-[#A83D68] p-2 text-white transition hover:opacity-90"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Ask Mochi assistant"
          className="flex items-center gap-2 rounded-full border border-[#FFB7CE] bg-[#FFD6E5] px-4 py-3 font-fredoka text-sm font-semibold text-[#382C35] shadow-pastel-lg transition hover:scale-105 dark:border-[#C6A7FF]/40 dark:bg-[#30263F] dark:text-[#FFF7FA]"
        >
          <MessageCircle className="h-5 w-5 text-[#A83D68] dark:text-[#FF9BC1]" />
          <span>Ask Mochi</span>
        </button>
      )}
    </div>
  );
}
