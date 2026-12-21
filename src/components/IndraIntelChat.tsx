"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Bolt,
  Bot,
  CalendarCheck,
  FileText,
  Lightbulb,
  Lock,
  Mail,
  Rocket,
  RotateCcw,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import { QUICK_QUERIES, SITE_CONFIG, type QuickQueryItem } from "@/data/portfolio";
import { getFallbackMarkdownReply } from "@/lib/indraintelFallback";
import { ThemeToggle } from "./ThemeToggle";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

function getFormattedTime() {
  return new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/|mailto:)[^\s)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={`${match.index}-b`} className="font-semibold text-[var(--text-primary)]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={`${match.index}-c`}
          className="font-mono-tech rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[0.85em]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        parts.push(
          <a
            key={`${match.index}-a`}
            href={href}
            target="_blank"
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="font-medium text-[var(--accent-strong)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            {label}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-ul`} className="my-2 list-disc space-y-1.5 pl-5">
        {listItems.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {renderInlineMarkdown(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(`b-${index}`);
      return;
    }

    const isBullet =
      trimmed.startsWith("- ") ||
      trimmed.startsWith("* ") ||
      /^\d+[.)]\s/.test(trimmed);

    if (isBullet) {
      listItems.push(trimmed.replace(/^[-*]\s+/, "").replace(/^\d+[.)]\s+/, ""));
    } else {
      flushList(`p-${index}`);
      blocks.push(
        <p key={`p-${index}`} className="my-1.5 first:mt-0 last:mb-0 leading-relaxed">
          {renderInlineMarkdown(trimmed)}
        </p>
      );
    }
  });

  flushList("end");
  return <div className="space-y-1">{blocks}</div>;
}

function QuickQueryIcon({ icon }: { icon: QuickQueryItem["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-[var(--accent)]";
  switch (icon) {
    case "file":
      return <FileText className={cls} />;
    case "lightbulb":
      return <Lightbulb className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "calendar":
      return <CalendarCheck className={cls} />;
    case "star":
      return <Star className={cls} />;
    case "rocket":
      return <Rocket className={cls} />;
    case "mail":
      return <Mail className={cls} />;
  }
}

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: "welcome-1",
  role: "assistant",
  content:
    "Hello! I am **IndraIntel**, an interactive AI copilot configured with verified data on **Indrajit Kumar**.\n\nAsk me anything about his **full-stack architecture**, **flagship projects (Indra-MarketMind, Prago Medical App, VELOCITY X, Promptly-AI)**, **B.Tech CSE degree**, or **hiring availability**—or tap a quick query below.",
  timestamp: "Just now",
};

export function IndraIntelChat({ initialQuery }: { initialQuery?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_ASSISTANT_MESSAGE,
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusLabel, setStatusLabel] = useState("online · candidate copilot");
  const bottomRef = useRef<HTMLDivElement>(null);
  const initialQueryTriggered = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendQuery = async (rawText: string) => {
    const query = rawText.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
      timestamp: getFormattedTime(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);
    setStatusLabel("typing...");

    try {
      const apiTurns = nextHistory
        .filter((m) => m.id !== "welcome-1")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiTurns }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        choices?: Array<{ message?: { content?: string } }>;
      };

      const serverReply =
        data.reply || data.choices?.[0]?.message?.content?.trim();

      if (res.ok && serverReply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "assistant",
            content: serverReply,
            timestamp: getFormattedTime(),
          },
        ]);
      } else {
        const fallback = getFallbackMarkdownReply(query);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "assistant",
            content: fallback,
            timestamp: getFormattedTime(),
          },
        ]);
      }
    } catch {
      const fallback = getFallbackMarkdownReply(query);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: fallback,
          timestamp: getFormattedTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
      setStatusLabel("online · candidate copilot");
    }
  };

  useEffect(() => {
    if (initialQuery && !initialQueryTriggered.current) {
      initialQueryTriggered.current = true;
      void sendQuery(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const handleReset = () => {
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
  };

  return (
    <div className="flex h-[100dvh] flex-col bg-[var(--bg)] text-[var(--text-primary)]">
      <div className="mx-auto flex h-full w-full max-w-[880px] flex-col border-x border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-editorial)]">
        {/* Top Header */}
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-label="Back to portfolio"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <div className="relative h-9 w-9 shrink-0 rounded-full border border-[var(--accent)]/50 p-0.5 sm:h-10 sm:w-10">
              <Image
                src={SITE_CONFIG.aiAvatarPath}
                alt="IndraIntel AI"
                width={40}
                height={40}
                className="h-full w-full rounded-full object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--surface-elevated)] bg-emerald-500" />
            </div>

            <div className="min-w-0">
              <h1 className="font-display truncate text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                IndraIntel AI
              </h1>
              <p className="font-mono-tech truncate text-[11px] text-emerald-600 dark:text-emerald-400">
                {statusLabel}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SITE_CONFIG.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              title="Reset conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <ThemeToggle variant="auto" />
          </div>
        </header>

        {/* Messages Canvas */}
        <main className="flex-1 space-y-4 overflow-y-auto bg-[var(--bg)]/60 px-4 py-5 sm:px-6">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1 text-[11px] text-[var(--text-secondary)]">
              <Lock className="h-3 w-3 text-[var(--accent)]" />
              <span>Server-proxied · Verified dossier on Indrajit Kumar</span>
            </span>
          </div>

          {messages.map((msg) => {
            const isUser = msg.role === "user";

            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-3 text-sm [overflow-wrap:anywhere] sm:max-w-[80%] sm:px-4 ${
                    isUser
                      ? "rounded-tr-sm bg-[var(--text-primary)] text-[var(--bg)]"
                      : "rounded-tl-sm border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)]"
                  }`}
                >
                  {!isUser && (
                    <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>IndraIntel Copilot</span>
                    </div>
                  )}

                  {isUser ? (
                    <p className="whitespace-pre-wrap break-words leading-relaxed">
                      {msg.content}
                    </p>
                  ) : (
                    <div className="text-sm text-[var(--text-primary)]">
                      <FormattedMarkdown content={msg.content} />
                    </div>
                  )}

                  <div
                    className={`mt-1.5 text-right font-mono-tech text-[10px] ${
                      isUser ? "opacity-70" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)] [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)] [animation-delay:300ms]" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </main>

        {/* Quick Queries Strip (Single-row horizontal swipe with clean icon & font polish) */}
        <div
          aria-label="Quick Queries"
          className="no-scrollbar flex shrink-0 snap-x snap-proximity items-center gap-2 overflow-x-auto border-t border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 sm:px-6"
        >
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--text-secondary)]">
            <Bolt className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Quick Queries</span>
          </span>

          {QUICK_QUERIES.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={isLoading}
              onClick={() => void sendQuery(item.query)}
              className="inline-flex min-h-[34px] shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold tracking-[-0.01em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50"
            >
              <QuickQueryIcon icon={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Sticky Input Bar */}
        <footer className="shrink-0 border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuery(input);
            }}
            className="flex items-center gap-2.5"
          >
            <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 focus-within:border-[var(--accent)]">
              <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message IndraIntel AI..."
                aria-label="Message IndraIntel AI"
                autoComplete="off"
                className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none sm:text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[#111110] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}
