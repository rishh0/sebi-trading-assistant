import ReactMarkdown from "react-markdown";

import SourceList from "@/components/SourceList";

export default function Message({ message }) {
  return (
    <div className="message-pair">
      <div className="user-bubble">{message.question}</div>
      <div className={`assistant-bubble ${message.error ? "error-bubble" : ""}`}>
        <div className="bubble-label">Assistant</div>
        <div className="markdown-body">
          <ReactMarkdown>{message.answer}</ReactMarkdown>
        </div>
        <SourceList sources={message.sources} />
      </div>
    </div>
  );
}
