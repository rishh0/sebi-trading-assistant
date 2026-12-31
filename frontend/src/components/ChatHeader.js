export default function ChatHeader({ showNewChat, onNewChat, disabled }) {
  return (
    <div className="header-row">
      <h1>SEBI Trading Compliance Assistant</h1>
      {showNewChat && (
        <button className="new-chat-btn" onClick={onNewChat} disabled={disabled}>
          New chat
        </button>
      )}
    </div>
  );
}
