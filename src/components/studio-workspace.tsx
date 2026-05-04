"use client";

import { useState } from "react";
import { ChevronDown, History, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CarvingLoader } from "@/components/carving-loader";
import { ChatInput } from "@/components/chat-input";

type Role = "user" | "coach";

interface Block {
  kind: "quote" | "instruction" | "list";
  content: string | string[];
}

interface Message {
  id: string;
  role: Role;
  blocks: Block[];
  timestamp: string;
}

const SEED_MESSAGES: Message[] = [
  {
    id: "m1",
    role: "user",
    timestamp: "10:14",
    blocks: [
      {
        kind: "instruction",
        content:
          "Q2 revenue stalled at $480k. Pipeline looks healthy but conversion dropped from 28% to 17%. What's the one move you'd make this week?",
      },
    ],
  },
  {
    id: "m2",
    role: "coach",
    timestamp: "10:14",
    blocks: [
      {
        kind: "quote",
        content:
          "When the pipe is full but the close rate falls, the problem is rarely the lead — it's the room you're closing in.",
      },
      {
        kind: "instruction",
        content:
          "Your data tells me one thing loud and clear: discovery is doing its job, but the proposal stage is leaking. Before you touch the offer, I'd run a tight diagnostic this week.",
      },
      {
        kind: "list",
        content: [
          "Pull the last 12 lost deals — categorize the stated objection vs. the *actual* trigger event.",
          "Sit in on three live proposal calls. Don't speak. Just watch where the energy drops.",
          "Compare close rates by deal source. There's almost always a channel you've outgrown.",
        ],
      },
      {
        kind: "instruction",
        content:
          "Bring me what you find Friday. We'll either reshape the offer or rebuild the room — but we won't guess.",
      },
    ],
  },
];

export function StudioWorkspace() {
  const [messages] = useState<Message[]>(SEED_MESSAGES);
  const [streaming] = useState(true);

  return (
    <main
      className={cn(
        "relative flex-1 min-w-0 h-full",
        "rounded-[2rem] bg-canvas",
        "shadow-float overflow-hidden",
        "flex flex-col",
      )}
    >
      {/* Header — session breadcrumb */}
      <header className="flex items-center justify-between gap-3 border-b border-border/80 px-6 py-4 sm:px-10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <span className="text-[13px] font-semibold tracking-tight">S</span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>Session 14</span>
              <span aria-hidden="true">·</span>
              <span className="text-primary">Live</span>
            </div>
            <h1 className="text-[15px] sm:text-base font-semibold tracking-tight truncate">
              Diagnosing the Q2 conversion drop
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            History
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Share
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground hover:bg-subtle transition-colors"
          >
            Sully voice
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto scrollbar-clean px-4 sm:px-10 pt-8 pb-56 sm:pb-64">
        <div className="mx-auto max-w-2xl flex flex-col gap-12">
          {/* Day separator */}
          <div className="flex items-center justify-center gap-3 -mt-2">
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Today · Tuesday
            </span>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          {messages.map((msg) => (
            <MessageView key={msg.id} message={msg} />
          ))}

          {streaming && (
            <div className="flex flex-col gap-3">
              <CoachByline />
              <CarvingLoader />
            </div>
          )}
        </div>
      </div>

      <ChatInput />
    </main>
  );
}

function MessageView({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <div className="flex flex-col items-end gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          You · {message.timestamp}
        </span>
        <div className="max-w-[90%]">
          {message.blocks.map((b, i) => (
            <p
              key={i}
              className="text-[15px] leading-7 text-foreground/90 text-right"
            >
              {b.content as string}
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <article className="flex flex-col gap-4">
      <CoachByline timestamp={message.timestamp} />
      <div className="flex flex-col gap-5">
        {message.blocks.map((b, i) => {
          if (b.kind === "quote") {
            return (
              <blockquote
                key={i}
                className={cn(
                  "relative pl-5 sm:pl-6",
                  "before:absolute before:left-0 before:top-1.5 before:bottom-1.5",
                  "before:w-[2px] before:rounded-full before:bg-primary",
                )}
              >
                <p className="font-serif text-2xl sm:text-[26px] leading-snug text-foreground text-balance">
                  &ldquo;{b.content as string}&rdquo;
                </p>
              </blockquote>
            );
          }
          if (b.kind === "list") {
            return (
              <ol key={i} className="flex flex-col gap-3">
                {(b.content as string[]).map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary text-[11px] font-semibold">
                      {idx + 1}
                    </span>
                    <span className="text-[15px] leading-7 text-foreground/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            );
          }
          return (
            <p
              key={i}
              className="text-[15px] leading-7 text-foreground/85 text-pretty"
            >
              {b.content as string}
            </p>
          );
        })}
      </div>
    </article>
  );
}

function CoachByline({ timestamp }: { timestamp?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-canvas">
        <span className="font-serif text-xs">S</span>
      </div>
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="text-foreground font-medium normal-case tracking-tight text-[13px]">
          Stephen O&rsquo;Sullivan
        </span>
        <span className="h-1 w-1 rounded-full bg-border" aria-hidden="true" />
        <span>Coach{timestamp ? ` · ${timestamp}` : ""}</span>
      </div>
    </div>
  );
}
