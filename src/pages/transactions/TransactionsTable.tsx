import { memo } from "react";
import { HighlightSearchWrapper } from "react-highlight-search";
import type { Transaction } from "../../api/mockTransactions";
import { transactionColumns } from "./transactionColumns";
import { TransactionRow } from "./TransactionRow";
import "./transactionsTable.css";

type TransactionsTableType = { transactions: Transaction[] };

/**
 * Table with a search in its rows, has to be inside HighlightSearchProvider.
 * Doesn't render again while the user types, so the measured time is the time of the search.
 */
const TransactionsTable = memo(({ transactions }: TransactionsTableType) => (
  <div className="transactions-table">
    <div className="transactions-scroller" data-page-scroller>
      <table>
        <thead>
          <tr>
            {transactionColumns.map(({ id, title }) => (
              <th key={id} scope="col" className={`transaction-${id}`}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <HighlightSearchWrapper as="tbody">
          {transactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))}
        </HighlightSearchWrapper>
      </table>
    </div>
  </div>
));

export { TransactionsTable };
