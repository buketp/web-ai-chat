import { useEffect, useRef, useState } from "react";

function createMessage(role, content) {
  return {
    id: crypto.randomUUID(),
    role,
    content,
  };
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <li>
      <strong>{isUser ? "Sen" : "Asistan"}: </strong>
      {message.content}
    </li>
  );
}

function MessageList({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div role="log">
      <ul>
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </ul>
      {isTyping && <p>Yazıyor...</p>}
      <div ref={bottomRef} />
    </div>
  );
}

function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = text.trim();
    if (!trimmed || disabled) return;

    onSend(trimmed);
    setText("");
  }
  return (
    <form onSubmit={handleSubmit} style={{ marginLeft: 40 }}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Mesajını yaz..."
        aria-label="Mesaj"
      />
      <button type="submit" disabled={disabled}>
        Gönder
      </button>
    </form>
  );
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
