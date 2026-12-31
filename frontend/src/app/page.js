"use client";

import ChatHeader from "@/components/ChatHeader";
import ChatInput from "@/components/ChatInput";
import DocumentStatus from "@/components/DocumentStatus";
import EmptyState from "@/components/EmptyState";
import Message from "@/components/Message";
import ScrollToBottomButton from "@/components/ScrollToBottomButton";
import ServerBanner from "@/components/ServerBanner";
import { useChat } from "@/hooks/useChat";
import { useDocumentUpload } from "@/hooks/useDocumentUpload";
import { useScrollToBottom } from "@/hooks/useScrollToBottom";
import { useServerStatus } from "@/hooks/useServerStatus";

export default function Home() {
  const serverStatus = useServerStatus();
  const doc = useDocumentUpload();
  const { question, setQuestion, messages, loading, askQuestion, startNewChat } = useChat({
    sessionId: doc.sessionId,
    onSessionExpired: doc.expireDocument,
  });
  const { chatEndRef, showScrollButton, scrollToBottom } = useScrollToBottom(messages);

  return (
    <div className="container">
      <ChatHeader
        showNewChat={messages.length > 0}
        onNewChat={startNewChat}
        disabled={loading}
      />

      <ServerBanner status={serverStatus} />

      <div className="chat-window">
        {messages.length === 0 && <EmptyState onSelect={setQuestion} />}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}

        {loading && <div className="assistant-bubble loading">Thinking...</div>}
        <div ref={chatEndRef} />
      </div>

      <div className="input-area">
        <DocumentStatus
          fileName={doc.uploadedFileName}
          error={doc.uploadError}
          onRemove={doc.clearDocument}
          onDismissError={doc.dismissUploadError}
        />
        <ChatInput
          question={question}
          onQuestionChange={setQuestion}
          onAsk={askQuestion}
          loading={loading}
          uploading={doc.uploading}
          onUpload={doc.uploadFile}
        />
      </div>

      {showScrollButton && <ScrollToBottomButton onClick={scrollToBottom} />}
    </div>
  );
}
