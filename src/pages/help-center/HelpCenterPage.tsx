import { useCallback, useState } from "react";
import {
  HighlightSearchProvider,
  type SearchResult,
} from "react-highlight-search";
import { CodeExample } from "../../common/code-example";
import {
  SEARCH_SETTINGS,
  SearchExamples,
  SearchPanel,
  useSearchField,
} from "../../common/search";
import exampleCode from "./ArticleExample.tsx?raw";
import { HelpArticle } from "./HelpArticle";
import { MatchList } from "./MatchList";
import { getMatchSnippet, type MatchSnippet } from "./matchSnippet";
import { OptionList } from "./OptionList";
import { defaultOptions, type SearchOptions } from "./searchOptions";
import { TermList } from "./TermList";
import "./helpCenterPage.css";

/** Ready searches, each one shows a feature of the library */
const examples: {
  title: string;
  value: string;
  options?: Partial<SearchOptions>;
}[] = [
  { title: "A color per word", value: "invoice, refund, payout" },
  {
    title: "cafe finds café",
    value: "cafe, jose",
    options: { ignoreAccents: true },
  },
  {
    title: "view, but not review",
    value: "view",
    options: { wholeWords: true },
  },
  {
    title: "Dates by a pattern",
    value: String.raw`\d{4}-\d{2}-\d{2}`,
    options: { isRegExp: true },
  },
];

// Every snippet reads the range of its match, the browser then has to keep these ranges up to date
const MAX_SNIPPETS = 100;

const HelpCenterPage = () => {
  const [options, setOptions] = useState(defaultOptions);
  const { matchCase, ignoreAccents, wholeWords, isRegExp } = options;

  const {
    value,
    setValue,
    selectValue,
    debounceMs,
    terms,
    status,
    markSearched,
  } = useSearchField({
    isRegExp,
    ignoreCase: !matchCase,
  });

  const [snippets, setSnippets] = useState<MatchSnippet[]>([]);
  // Number of matches of every term, the index is the termIndex
  const [matchesByTerm, setMatchesByTerm] = useState<number[]>([]);

  const handleMatchData = useCallback(
    ({ matches }: SearchResult) => {
      const counts: number[] = [];
      matches.forEach(({ termIndex }) => {
        counts[termIndex] = (counts[termIndex] ?? 0) + 1;
      });

      setMatchesByTerm(counts);
      setSnippets(matches.slice(0, MAX_SNIPPETS).map(getMatchSnippet));
      markSearched();
    },
    [markSearched],
  );

  return (
    <>
      <div className="help-center">
        <h2>Help Center</h2>

        <HighlightSearchProvider
          {...SEARCH_SETTINGS}
          debounceMs={debounceMs}
          searchString={terms}
          ignoreCase={!matchCase}
          ignoreAccents={ignoreAccents}
          wordMatch={wholeWords ? "word" : "anywhere"}
          onMatchData={handleMatchData}
        >
          <SearchPanel
            value={value}
            status={status}
            label="Search the article"
            placeholder="Search the article, e.g. invoice, refund"
            hint={
              isRegExp
                ? "The whole field is one regular expression"
                : "Separate several terms with commas"
            }
            onChange={setValue}
          >
            <OptionList options={options} onChange={setOptions} />
          </SearchPanel>

          <SearchExamples
            examples={examples}
            onSelect={(example) => {
              selectValue(example.value);
              setOptions({ ...defaultOptions, ...example.options });
            }}
          />

          <div className="help-content">
            <div className="help-columns">
              <div className="help-side">
                {terms.length > 0 && (
                  <TermList terms={terms} counts={matchesByTerm} />
                )}
                <MatchList snippets={snippets} />
              </div>

              <HelpArticle />
            </div>
          </div>
        </HighlightSearchProvider>
      </div>

      <CodeExample code={exampleCode} />
    </>
  );
};

export { HelpCenterPage };
