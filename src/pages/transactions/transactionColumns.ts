import type { Transaction } from "../../api/mockTransactions";

type TransactionColumn = { id: keyof Transaction; title: string };

/** The header and the rows of the table are both built from this list */
const transactionColumns: TransactionColumn[] = [
  { id: "id", title: "Number" },
  { id: "date", title: "Date" },
  { id: "merchant", title: "Merchant" },
  { id: "customer", title: "Customer" },
  { id: "method", title: "Method" },
  { id: "amount", title: "Amount" },
  { id: "status", title: "Status" },
];

export { transactionColumns };
