export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <li>
      <strong>{isUser ? "Sen" : "Asistan"}: </strong>
      {message.content}
    </li>
  );
}
