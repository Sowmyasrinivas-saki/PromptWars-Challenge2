import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

interface InputAreaProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export function InputArea({ onSend, isLoading }: InputAreaProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const maxHeight = 4 * 24 + 24; // ~4 lines
    el.style.height = Math.min(el.scrollHeight, maxHeight) + "px";
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue("");
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const charCount = value.length;
  const showCharCount = charCount > 100;

  return (
    <div className="border-t border-gray-200 bg-white px-4 py-3">
      <div className="flex gap-3 items-end max-w-4xl mx-auto">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about voter registration, eligibility, election day..."
            disabled={isLoading}
            rows={1}
            className="w-full bg-[#f8faff] border border-[#dde3f5] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a3a6b] focus:border-transparent transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed font-inter leading-6 pr-4"
            style={{ minHeight: "48px", maxHeight: "120px" }}
          />
          {showCharCount && (
            <span className={`absolute bottom-2 right-3 text-xs ${charCount > 500 ? "text-red-400" : "text-gray-400"}`}>
              {charCount}
            </span>
          )}
        </div>
        <button
          onClick={handleSend}
          disabled={!value.trim() || isLoading}
          className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#1a3a6b] hover:bg-[#0f2560] disabled:bg-gray-300 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
          title="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <p className="text-center text-xs text-gray-400 mt-2 font-inter">
        Press <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Enter</kbd> to send · <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Shift+Enter</kbd> for new line
      </p>
    </div>
  );
}
