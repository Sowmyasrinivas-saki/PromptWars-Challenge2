export function TypingIndicator() {
  return (
    <div className="flex gap-3 items-center message-enter">
      <div className="w-9 h-9 rounded-full bg-[#1a3a6b] border-2 border-[#FF9933] flex items-center justify-center text-lg flex-shrink-0">
        🏛️
      </div>
      <div className="bg-white border border-gray-200 rounded-xl rounded-tl-sm shadow-sm px-4 py-3 flex gap-1.5 items-center">
        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce bounce-1" />
        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce bounce-2" />
        <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce bounce-3" />
      </div>
    </div>
  );
}
