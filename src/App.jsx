import { useState } from "react";
import MessageList from "./components/MessageList";
import MessageInput from "./components/MessageInput";

function createMessage(role, content) {
  return {
    id: crypto.randomUUID(),
    role,
    content,
  };
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  function handleSend(text) {
    setMessages((current) => [...current, createMessage("user", text)]);
    setIsTyping(true);

    setTimeout(() => {
      const reply = createMessage("assistant", "Bu sahte bir cevap");
      setMessages((current) => [...current, reply]);
      setIsTyping(false);
    }, 1000);
  }

  return (
    <main className="mx-auto flex h-dvh max-w-2xl flex-col bg-white text-gray-900">
      <header className="border-b border-gray-200 p-4">
        <h1 className="text-xl font-semibold"> AI Chat</h1>
      </header>

      <MessageList messages={messages} isTyping={isTyping} />
      <MessageInput onSend={handleSend} disabled={isTyping} />
    </main>
  );
}
