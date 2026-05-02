import { Trash2, Menu } from "lucide-react";

interface HeaderProps {
  onClearChat: () => void;
  onToggleSidebar: () => void;
}

export function Header({ onClearChat, onToggleSidebar }: HeaderProps) {
  return (
    <header className="bg-[#1a3a6b] h-[62px] flex items-center px-4 gap-3 shadow-lg flex-shrink-0 z-20 relative">
      {/* Mobile hamburger */}
      <button
        onClick={onToggleSidebar}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors"
        title="Toggle menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <div className="w-9 h-9 rounded-full bg-white/10 border-2 border-[#FF9933] flex items-center justify-center text-xl flex-shrink-0">
          🗳️
        </div>
        <div className="min-w-0">
          <h1 className="text-white font-poppins font-bold text-base leading-tight truncate">
            VoteSmart India
          </h1>
          <p className="text-blue-200 text-xs font-inter truncate">
            AI Election Companion
          </p>
        </div>
      </div>

      {/* ECI Badge */}
      <div className="hidden sm:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5 border border-white/20">
        <span className="text-base">🏛️</span>
        <div className="text-right">
          <p className="text-white text-xs font-poppins font-semibold leading-tight">ECI</p>
          <p className="text-blue-200 text-[10px] font-inter leading-tight">Powered</p>
        </div>
      </div>

      {/* Clear chat button */}
      <button
        onClick={onClearChat}
        title="Clear chat"
        className="flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20 text-sm font-inter"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline text-xs">Clear</span>
      </button>
    </header>
  );
}
