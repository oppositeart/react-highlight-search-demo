import { memo, useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  type Renderer,
} from "react-highlight-search";

type Row = { id: string; customer: string; status: string };

const rows: Row[] = Array.from({ length: 1000 }, (_, index) => ({
  id: `TX-${index + 1}`,
  customer: index % 7 ? "Olga Weber" : "Maria Rossi",
  status: index % 3 ? "Paid" : "Refunded",
}));

// memo: the rows don't render again while the user types
const Table = memo(({ rows }: { rows: Row[] }) => (
  <table>
    <thead>
      <tr>
        <th>Number</th>
        <th>Customer</th>
        <th>Status</th>
      </tr>
    </thead>
    {/* The wrapper is the <tbody> itself, so the header isn't searched */}
    <HighlightSearchWrapper as="tbody">
      {rows.map(({ id, customer, status }) => (
        <tr key={id}>
          <td>{id}</td>
          <td>{customer}</td>
          <td>{status}</td>
        </tr>
      ))}
    </HighlightSearchWrapper>
  </table>
));

const TableExample = () => {
  const [value, setValue] = useState("");
  // Without a renderer the library chooses the best one for the browser
  const [renderer, setRenderer] = useState<Renderer>();

  return (
    <HighlightSearchProvider
      searchString={value}
      searchMinLength={3}
      renderer={renderer}
      // Scroll to the first match of every new search
      scrollOnSearch
      scrollToActive={{ block: "center" }}
    >
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <button onClick={() => setRenderer("highlight")}>Highlight API</button>
      <button onClick={() => setRenderer("span")}>Span tags</button>

      <Table rows={rows} />
    </HighlightSearchProvider>
  );
};

export { TableExample };
