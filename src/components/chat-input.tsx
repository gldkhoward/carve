"use client";

import { useRef, useState } from "react";
import { ArrowUp, Paperclip, Mic, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend?: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const SUGGESTIONS = [
  "What's blocking my Q3 revenue target?",
  "Draft a hiring plan for Ops Lead",
  "Review my pricing model",
];

export function ChatInput({
  onSend,
  disabled,
  placeholder = "Ask Stephen anything — strategy, hiring, pricing, growth…",
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend?.(trimmed);
    setValue("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-5 sm:px-8 sm:pb-7">
      {/* Suggestion chips */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setValue(s);
              textareaRef.current?.focus();
            }}
            className={cn(
              "rounded-full bg-canvas/80 backdrop-blur",
              "px-3.5 py-1.5 text-xs font-medium tracking-tight text-muted-foreground",
              "border border-border/80 shadow-float",
              "hover:text-foreground hover:bg-canvas transition-colors",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Floating input pill */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className={cn(
          "pointer-events-auto w-full max-w-3xl",
          "rounded-[2rem] bg-canvas border border-border",
          "shadow-float-lg",
          "focus-within:ring-2 focus-within:ring-ring/40 transition-shadow",
        )}
      >
        <div className="flex items-end gap-2 px-3 py-2.5 sm:px-4 sm:py-3">
          <button
            type="button"
            aria-label="Attach file"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Paperclip className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <label htmlFor="carve-chat-input" className="sr-only">
            Message Stephen
          </label>
          <textarea
            id="carve-chat-input"
            ref={textareaRef}
            value={value}
            onChange={autoResize}
            onKeyDown={onKeyDown}
            rows={1}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              "flex-1 resize-none bg-transparent",
              "px-1 py-2 text-[15px] leading-6",
              "placeholder:text-muted-foreground/80",
              "focus:outline-none",
              "max-h-[200px] scrollbar-clean",
            )}
          />

          <button
            type="button"
            aria-label="Voice input"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Mic className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <button
            type="submit"
            disabled={!value.trim() || disabled}
            aria-label="Send message"
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
              "transition-all duration-150",
              value.trim() && !disabled
                ? "bg-primary text-primary-foreground shadow-float hover:scale-[1.03]"
                : "bg-muted text-muted-foreground/60",
            )}
          >
            <ArrowUp className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Footer cue */}
        <div className="flex items-center justify-between gap-2 px-5 pb-3 pt-0.5">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
            <span>
              Stephen draws from your BGB plays, Drive, and prior sessions.
            </span>
          </div>
          <span className="hidden sm:inline text-[11px] text-muted-foreground/70">
            Enter to send · Shift + Enter for new line
          </span>
        </div>
      </form>
    </div>
  );
}
