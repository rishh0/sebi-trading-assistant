export default function DocumentStatus({ fileName, error, onRemove, onDismissError }) {
  return (
    <>
      {error && (
        <div className="upload-error" role="alert">
          <span>{error}</span>
          <button onClick={onDismissError} className="clear-doc-btn" aria-label="Dismiss error">
            ✕
          </button>
        </div>
      )}

      {fileName && (
        <div className="active-document-chip">
          <span className="chip-text">📄 {fileName}</span>
          <button onClick={onRemove} className="clear-doc-btn" aria-label="Remove document">
            ✕
          </button>
        </div>
      )}
    </>
  );
}
