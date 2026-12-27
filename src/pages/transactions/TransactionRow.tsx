import type { Transaction } from "../../api/mockTransactions";
import { transactionColumns } from "./transactionColumns";

type TransactionRowType = { transaction: Transaction };

const TransactionRow = ({ transaction }: TransactionRowType) => (
  <tr data-status={transaction.status}>
    {transactionColumns.map(({ id }) => (
      <td key={id} className={`transaction-${id}`}>
        {transaction[id]}
      </td>
    ))}
  </tr>
);

export { TransactionRow };
