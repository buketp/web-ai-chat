import MessageBubble from "./MessageBubble";
import { useEffect, useRef } from "react";

export default function MessageList({ messages, isTyping }) {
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
