import "./searchExamples.css";

type SearchExamplesType<T> = {
  examples: T[];
  onSelect: (example: T) => void;
};

/**
 * Buttons with ready searches that show the features of the library
 */
const SearchExamples = <T extends { title: string }>({
  examples,
  onSelect,
}: SearchExamplesType<T>) => (
  <div className="search-examples">
    <span>Try:</span>
    {examples.map((example) => (
      <button
        key={example.title}
        type="button"
        onClick={() => onSelect(example)}
      >
        {example.title}
      </button>
    ))}
  </div>
);

export { SearchExamples };
