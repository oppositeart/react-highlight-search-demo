import { license, version } from "react-highlight-search/package.json";
import { CodeExample } from "../../common/code-example";
import { FeatureList } from "./FeatureList";
import exampleCode from "./QuickStartExample.tsx?raw";
import "./aboutPage.css";

const links = [
  {
    title: "npm",
    href: "https://www.npmjs.com/package/react-highlight-search",
  },
  {
    title: "GitHub",
    href: "https://github.com/oppositeart/react-highlight-search",
  },
  {
    title: "Docs and playground",
    href: "https://oppositeart.github.io/react-highlight-search/?path=/docs/overview--docs",
  },
];

/** General description of the library, a short version of its page on npm */
const AboutPage = () => (
  <>
    <div className="about">
      <h2>About</h2>

      <section className="about-intro">
        <h3>React Highlight Search</h3>
        <p className="about-version">
          Version {version} · {license} license
        </p>
        <p>
          Fast search highlighting for React. Finds text anywhere inside your
          components, highlights it without changing the DOM, and lets users
          move between the matches.
        </p>
        <p>
          Wrap any markup in <code>HighlightSearchWrapper</code>, pass a search
          string, and every match is highlighted, however deeply it is nested.
          Put several wrappers, one per accordion section, tab or card, in a{" "}
          <code>HighlightSearchProvider</code> to get one search across all of
          them, with match counts per section and ↑ ↓ navigation.
        </p>

        <pre tabIndex={0} role="region" aria-label="Installation">
          <code>npm install react-highlight-search</code>
        </pre>

        <div className="about-links">
          {links.map(({ title, href }) => (
            <a key={title} href={href} target="_blank" rel="noreferrer">
              {title}
            </a>
          ))}
        </div>
      </section>

      <h3>Features</h3>
      <FeatureList />

      <h3>Browsers</h3>
      <p>
        Matches are painted with the CSS Custom Highlight API in Chrome and Edge
        105+ and Firefox 140+. Safari and older browsers get{" "}
        <code>&lt;span&gt;</code> tags instead, the library chooses it on its
        own.
      </p>
    </div>

    <CodeExample code={exampleCode} />
  </>
);

export { AboutPage };
