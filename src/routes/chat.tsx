import { createFileRoute } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Suggestion } from "@/components/ai-elements/suggestion";
import { AppShell } from "@/components/AppShell";
import { LogoMark } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { useSessionValue } from "@/lib/session";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chatbot – BuildWise AI Assistant" },
      { name: "description", content: "Ask the BuildWise AI Assistant about building materials, prices and construction budgets." },
      { property: "og:title", content: "BuildWise AI Assistant" },
      { property: "og:description", content: "Simple, beginner-friendly answers to construction questions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChatPage,
});

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  error?: boolean;
}
type Status = "ready" | "submitted" | "streaming";

const SUGGESTIONS = [
  "What is M-Sand?",
  "What is the difference between river sand and M-Sand?",
  "Which cement is suitable for house construction?",
  "How much steel is required for a 2 BHK house?",
  "What is the difference between AAC blocks and red bricks?",
  "How can I reduce construction costs?",
  "What is the current price of cement?",
  "How much will it cost to construct a 3 BHK house?",
];

function ChatPage() {
  const [messages, setMessages] = useSessionValue<ChatMessage[]>("buildwise.chat", []);
  const [status, setStatus] = useState<Status>("ready");
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, 4000);
      if (!text || abortRef.current) return;
      const history: ChatMessage[] = [
        ...messagesRef.current.filter((m) => !m.error && m.text),
        { id: crypto.randomUUID(), role: "user", text },
      ];
      const replyId = crypto.randomUUID();
      let reply = "";
      const show = (error?: string) => {
        const next: ChatMessage[] = [...history];
        if (reply) next.push({ id: replyId, role: "assistant", text: reply });
        if (error) next.push({ id: `${replyId}-error`, role: "assistant", text: error, error: true });
        messagesRef.current = next;
        setMessages(next);
      };
      show();
      setStatus("submitted");
      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.slice(-40).map((m) => ({ role: m.role, content: m.text })) }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) throw new Error("request failed");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let failure: string | undefined;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line) continue;
            const part = JSON.parse(line) as { t: "d" | "e"; v: string };
            if (part.t === "d") {
              reply += part.v;
              setStatus("streaming");
            } else failure = part.v;
          }
          show(failure);
        }
        if (!reply && !failure) show("The assistant did not return an answer. Please try again.");
      } catch {
        if (!controller.signal.aborted) show("Could not reach the BuildWise AI Assistant. Please check your connection and try again.");
      } finally {
        abortRef.current = null;
        setStatus("ready");
      }
    },
    [setMessages],
  );

  const stop = () => abortRef.current?.abort();
  const clear = () => {
    stop();
    messagesRef.current = [];
    setMessages([]);
  };
  const busy = status !== "ready";

  return (
    <AppShell fill>
      <div className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col px-3 sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b py-3">
          <div className="flex min-w-0 items-center gap-3">
            <LogoMark className="size-10" />
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold">BuildWise AI Assistant</h1>
              <p className="truncate text-xs text-muted-foreground">Construction questions, answered simply</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={clear} disabled={messages.length === 0}>
            <Trash2 /> Clear<span className="sr-only sm:not-sr-only"> conversation</span>
          </Button>
        </div>

        <Conversation className="min-h-0">
          <ConversationContent className="gap-6 px-0 py-5">
            {messages.length === 0 && (
              <div className="mx-auto max-w-xl py-6 text-center">
                <LogoMark className="mx-auto size-14" />
                <h2 className="mt-4 text-xl font-bold">How can I help with your home?</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ask about materials, prices, quantities or budgets. Pick a question below to start.
                </p>
              </div>
            )}
            {messages.map((m) => (
              <Message key={m.id} from={m.role}>
                <MessageContent
                  className={
                    m.error
                      ? "rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3"
                      : "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                  }
                >
                  {m.role === "assistant" && !m.error ? (
                    <MessageResponse>{m.text}</MessageResponse>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.text}</p>
                  )}
                </MessageContent>
              </Message>
            ))}
            {status === "submitted" && <Shimmer className="text-sm">Thinking…</Shimmer>}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <div className="space-y-2 pb-3">
          <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <Suggestion key={s} suggestion={s} onClick={(q) => void send(q)} disabled={busy} className="shrink-0" />
            ))}
          </div>
          <PromptInput onSubmit={(message: PromptInputMessage) => void send(message.text)}>
            <PromptInputTextarea autoFocus placeholder="Ask a construction question…" maxLength={4000} />
            <PromptInputFooter className="justify-end">
              <PromptInputSubmit status={status} onStop={stop} aria-label={busy ? "Stop" : "Send"} />
            </PromptInputFooter>
          </PromptInput>
          <p className="text-center text-xs text-muted-foreground">
            AI answers are general guidance. Prices mentioned are sample figures, not live market rates.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
