import { useState } from "react";

export default function MessageInput({ onSend, disabled }) {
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
