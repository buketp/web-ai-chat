export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <li className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      {/* <strong>{isUser ? "Sen" : "Asistan"}: </strong>
      {message.content} */}
      <p
        className={`max-w-[80%] rounded-2xl px-4 py-2 wrap-anywhere whitespace-pre-wrap ${isUser ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"}`}
      >
        <span className="sr-only"> {isUser ? "Sen: " : "Asistan: "}</span>
        {message.content}
      </p>
    </li>
  );
}
