import { useState } from "react";
import { Toaster } from "sonner";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { ChatWindow } from "./components/ChatWindow";
import { useChat } from "./hooks/useChat";

export default function App() {
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-full">
      {/* Tricolor bar at very top */}
      <div className="tricolor-bar h-[5px] flex-shrink-0 w-full" />

      {/* Header */}
      <Header
        onClearChat={clearChat}
        onToggleSidebar={() => setSidebarOpen(prev => !prev)}
      />

      {/* Main layout */}
      <div className="flex flex-1 min-h-0 relative overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          onQuery={sendMessage}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Chat area */}
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onSend={sendMessage}
        />
      </div>

      {/* Toast notifications */}
      <Toaster position="bottom-center" richColors />
    </div>
  );
}
