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
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 border-t border-gray-200 p-4"
    >
      <input
        maxLenght={4000}
        className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2 focus:outline-2 focus:outline-blue-600"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Mesajını yaz..."
        aria-label="Mesaj"
      />
      <button
        className="rounded-full bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        type="submit"
        disabled={disabled}
      >
        Gönder
      </button>
    </form>
  );
}
