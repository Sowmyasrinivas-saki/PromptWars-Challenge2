import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { parseResponse } from "../lib/formatter";
import { StepCard } from "./StepCard";
import { FollowUpBox } from "./FollowUpBox";
import type { ChatMessage } from "../hooks/useChat";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isBot = message.role === "assistant";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success("Copied to clipboard ✓", {
        duration: 2000,
        style: { background: "#1a3a6b", color: "#fff", border: "none" }
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  if (!isBot) {
    return (
      <div className="flex flex-row-reverse gap-3 message-enter">
        <div className="w-9 h-9 rounded-full bg-[#138808] border-2 border-[#16a34a] flex items-center justify-center text-lg flex-shrink-0 mt-0.5">
          👤
        </div>
        <div className="max-w-lg bg-[#1a3a6b] text-white rounded-xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed font-inter">
          {message.content}
        </div>
      </div>
    );
  }

  const blocks = parseResponse(message.content);

  return (
    <div className="flex gap-3 group message-enter">
      <div className="w-9 h-9 rounded-full bg-[#1a3a6b] border-2 border-[#FF9933] flex items-center justify-center text-lg flex-shrink-0 mt-0.5">
        🏛️
      </div>
      <div className="flex-1 relative">
        <div
          className={`max-w-2xl bg-white border rounded-xl rounded-tl-sm shadow-sm px-4 py-3 text-sm leading-relaxed font-inter ${
            message.isError ? "border-red-300 bg-red-50" : "border-gray-200"
          }`}
        >
          {blocks.map((block, i) => {
            if (block.type === "step")
              return <StepCard key={i} number={block.stepNumber!} content={block.content} />;
            if (block.type === "bullet-list")
              return (
                <ul key={i} className="my-2 space-y-1">
                  {block.items!.map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm">
                      <span className="text-[#FF9933] mt-0.5 flex-shrink-0">•</span>
                      <span className="text-[#1a1a2e]">{item}</span>
                    </li>
                  ))}
                </ul>
              );
            if (block.type === "followup")
              return <FollowUpBox key={i} content={block.content} />;
            return (
              <p key={i} className="mb-1 text-[#1a1a2e]">
                {block.content}
              </p>
            );
          })}
        </div>

        {/* Copy button — appears on hover */}
        <button
          onClick={handleCopy}
          title="Copy message"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1.5 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-600" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Timestamp */}
        <p className="text-xs text-gray-400 mt-1 ml-1">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </div>
  );
}
