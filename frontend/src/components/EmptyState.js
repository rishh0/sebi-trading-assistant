const EXAMPLE_QUESTIONS = [
  "What is the peak margin rule?",
  "How is F&O turnover calculated for tax audit?",
];

export default function EmptyState({ onSelect }) {
  return (
    <div className="empty-state">
      <p>Try asking:</p>
      {EXAMPLE_QUESTIONS.map((example) => (
        <button key={example} onClick={() => onSelect(example)}>
          {example}
        </button>
      ))}
    </div>
  );
}
