export default function SourceList({ sources }) {
  if (sources.length === 0) return null;

  return (
    <div className="sources">
      <strong>Sources:</strong>
      <div className="sources-list">
        {sources.map((src, i) => (
          <details key={i} className="source-item">
            <summary>{src.source}</summary>
            <p className="source-excerpt">{src.excerpt}...</p>
          </details>
        ))}
      </div>
    </div>
  );
}
