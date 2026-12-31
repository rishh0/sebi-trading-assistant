import { MAX_QUESTION_CHARS } from "@/lib/constants";

export default function ChatInput({ question, onQuestionChange, onAsk, loading, uploading, onUpload }) {
  function handleFileChange(e) {
    const file = e.target.files[0];
    e.target.value = ""; // allow re-selecting the same file after an error
    if (file) onUpload(file);
  }

  return (
    <div className="input-row">
      <div className="input-wrapper">
        <label className="attach-icon-btn" title="Upload a PDF">
          {uploading ? "…" : "+"}
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            disabled={uploading}
            style={{ display: "none" }}
          />
        </label>

        <input
          className="main-input"
          maxLength={MAX_QUESTION_CHARS}
          value={question}
          onChange={(e) => onQuestionChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onAsk()}
          placeholder="Ask a question about SEBI rules or F&O taxation..."
        />
      </div>
      <button onClick={onAsk} disabled={loading}>
        {loading ? "..." : "Ask"}
      </button>
    </div>
  );
}
