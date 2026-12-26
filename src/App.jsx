import { useState } from "react";

const initialMessages = [
  { id: "1", role: "user", content: "Merhaba!" },
  {
    id: "2",
    role: "assistant",
    content: "Merhaba, nasıl yardımcı olabilirim?",
  },
];

export default function App() {
  const [messages, setMessages] = useState(initialMessages);
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return;

    const newMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };
    setMessages((current) => [...current, newMessage]);
    setText("");

    setTimeout(() => {
      const reply = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Bu sahte bir cevap.",
      };
      setMessages((current) => [...current, reply]);
    }, 1000);
  }

  return (
    <main>
      <h1> AI Chat</h1>
      <ul>
        {messages.map((message) => (
          <li key={message.id}>
            <strong>{message.role === "user" ? "Sen" : "Asistan"}:</strong>{" "}
            {message.content}
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} style={{ marginLeft: 40 }}>
        <input
          type="text"
          placeholder="Mesajını yaz..."
          aria-label="Mesaj"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Gönder</button>
      </form>
    </main>
  );
}
