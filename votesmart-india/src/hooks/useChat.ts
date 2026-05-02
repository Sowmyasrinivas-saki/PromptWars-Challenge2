import { useState, useCallback, useRef } from "react";
import { callAI, type Message } from "../lib/api";
import { WELCOME_MESSAGE } from "../lib/constants";

export interface ChatMessage extends Message {
  id: string;
  timestamp: Date;
  isError?: boolean;
}

const makeWelcome = (): ChatMessage => ({
  id: "welcome",
  role: "assistant",
  content: WELCOME_MESSAGE,
  timestamp: new Date(),
});

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([makeWelcome()]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesRef = useRef<ChatMessage[]>(messages);

  const sendMessage = useCallback(async (content: string) => {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date()
    };

    const updated = [...messagesRef.current, userMsg];
    messagesRef.current = updated;
    setMessages(updated);
    setIsLoading(true);

    // Build API history — skip hardcoded welcome message
    const apiHistory: Message[] = updated
      .filter(m => m.id !== "welcome")
      .map(({ role, content: c }) => ({ role, content: c }));

    try {
      const reply = await callAI(apiHistory);
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: reply,
        timestamp: new Date()
      };
      const withReply = [...messagesRef.current, assistantMsg];
      messagesRef.current = withReply;
      setMessages(withReply);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error occurred";
      const errMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `Error: ${message}. Please try again.`,
        timestamp: new Date(),
        isError: true
      };
      const withErr = [...messagesRef.current, errMsg];
      messagesRef.current = withErr;
      setMessages(withErr);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearChat = useCallback(() => {
    const fresh = [makeWelcome()];
    messagesRef.current = fresh;
    setMessages(fresh);
  }, []);

  return { messages, isLoading, sendMessage, clearChat };
}
