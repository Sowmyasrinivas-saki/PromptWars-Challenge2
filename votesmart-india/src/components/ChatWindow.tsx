import { useEffect, useRef } from "react";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { InputArea } from "./InputArea";
import { SUGGESTION_CARDS } from "../lib/constants";
import type { ChatMessage } from "../hooks/useChat";

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSend: (message: string) => void;
}

export function ChatWindow({ messages, isLoading, onSend }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Show "empty state" only when there are no messages at all (after clear)
  const showEmptyState = messages.length === 0;

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#f0f4ff]">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
        {showEmptyState ? (
          <EmptyState onSend={onSend} />
        ) : (
          <>
            {messages.map(msg => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <InputArea onSend={onSend} isLoading={isLoading} />
    </div>
  );
}

function EmptyState({ onSend }: { onSend: (q: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-10 px-4">
      <div className="text-5xl mb-4">🗳️</div>
      <h2 className="font-poppins font-bold text-[#1a3a6b] text-xl mb-2 text-center">
        Welcome to VoteSmart India
      </h2>
      <p className="text-sm text-gray-500 font-inter text-center mb-8 max-w-md">
        Your AI-powered guide to understanding Indian elections. Choose a topic below or type your question.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
        {SUGGESTION_CARDS.map(card => (
          <button
            key={card.title}
            onClick={() => onSend(card.query)}
            className="flex items-start gap-3 p-4 bg-white rounded-xl border border-[#dde3f5] hover:border-[#1a3a6b] hover:shadow-md transition-all duration-200 text-left group min-h-[44px]"
          >
            <span className="text-2xl flex-shrink-0">{card.icon}</span>
            <span className="text-sm font-inter font-medium text-[#1a1a2e] group-hover:text-[#1a3a6b] leading-snug">
              {card.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
