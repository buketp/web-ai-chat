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
    <main>
      <h1> AI Chat</h1>
      <MessageList messages={messages} isTyping={isTyping} />
      <MessageInput onSend={handleSend} disabled={isTyping} />
    </main>
  );
}
