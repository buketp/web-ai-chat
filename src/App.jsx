const messages = [
  { id: "1", role: "user", content: "Merhaba!" },
  {
    id: "2",
    role: "assistant",
    content: "Merhaba, nasıl yardımcı olabilirim?",
  },
];

export default function App() {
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
      <form style={{ marginLeft: 40 }}>
        <input type="text" placeholder="Mesajını yaz..." aria-label="Mesaj" />
        <button type="submit">Gönder</button>
      </form>
    </main>
  );
}
