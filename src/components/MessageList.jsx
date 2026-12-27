import MessageBubble from "./MessageBubble";
import { useEffect, useRef } from "react";

export default function MessageList({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div role="log" className="relative flex-1 overflow-y-auto p-4">
      {messages.length === 0 && (
        <p className="mt-10 text-center text-gray-500">
          Merhaba, sana nasıl yardımcı olabilirim?
        </p>
      )}
      <ul className="space-y-3">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </ul>
      {isTyping && (
        <p className="mt-3 animate-pulse text-sm text-gray-500">Yazıyor...</p>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
