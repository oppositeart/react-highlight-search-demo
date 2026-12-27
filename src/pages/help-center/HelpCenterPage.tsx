import { useCallback, useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  type SearchResult,
} from "react-highlight-search";
import { Checkbox } from "../../common/checkbox";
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
import "./helpCenterPage.css";

type SearchOptions = {
  matchCase: boolean;
  ignoreAccents: boolean;
  wholeWords: boolean;
  isRegExp: boolean;
};

const defaultOptions: SearchOptions = {
  matchCase: false,
  ignoreAccents: false,
  wholeWords: false,
  isRegExp: false,
};

const optionList: {
  id: keyof SearchOptions;
  title: string;
  /** The library applies it to plain text only, a regular expression describes it itself */
  isTextOnly?: boolean;
}[] = [
  { id: "matchCase", title: "Match case" },
  { id: "ignoreAccents", title: "Ignore accents", isTextOnly: true },
  { id: "wholeWords", title: "Whole words", isTextOnly: true },
  { id: "isRegExp", title: "RegExp" },
];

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
            <div
              className="help-options"
              role="group"
              aria-label="Search options"
            >
              {optionList.map(({ id, title, isTextOnly }) => (
                <label key={id}>
                  <Checkbox
                    checked={options[id]}
                    disabled={isTextOnly && isRegExp}
                    onChange={(e) =>
                      setOptions({ ...options, [id]: e.currentTarget.checked })
                    }
                  />
                  {title}
                </label>
              ))}
            </div>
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
                  <ul className="help-terms" aria-label="Matches of every term">
                    {terms.map((term, index) => (
                      <li key={index} data-term={index}>
                        <span className="help-term">{String(term)}</span>{" "}
                        <span className="help-term-count">
                          {matchesByTerm[index] ?? 0}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <MatchList snippets={snippets} />
              </div>

              <HighlightSearchWrapper as="article" className="help-article">
                <HelpArticle />
              </HighlightSearchWrapper>
            </div>
          </div>
        </HighlightSearchProvider>
      </div>

      <CodeExample code={exampleCode} />
    </>
  );
};

export { HelpCenterPage };
