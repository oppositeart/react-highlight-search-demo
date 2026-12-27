// Generates mock transactions for the demo purposes

export type TransactionStatus = "Paid" | "Pending" | "Refunded" | "Failed";
export type Transaction = {
  id: string;
  date: string;
  merchant: string;
  customer: string;
  method: string;
  amount: string;
  status: TransactionStatus;
};

const merchants = [
  "Café Aurora",
  "Müller Architects",
  "Kraków Design Week",
  "Hôtel du Lac",
  "Northside Books",
  "Green Fork Market",
  "Atlas Bike Repair",
  "Studio Lumen",
];
const firstNames = [
  "Anna",
  "José",
  "Maria",
  "Peter",
  "Chloé",
  "Viktor",
  "Olga",
  "Daniel",
  "Zoë",
  "Marcus",
];
const lastNames = [
  "Keller",
  "Novak",
  "García",
  "Lindström",
  "Moreau",
  "Rossi",
  "Shevchenko",
  "Baker",
  "Jansen",
  "Weber",
];
const methods = ["Card", "Card", "Bank transfer", "Direct debit", "Wallet"];
const statuses: TransactionStatus[] = [
  "Paid",
  "Paid",
  "Paid",
  "Pending",
  "Refunded",
  "Failed",
];

const FIRST_DATE = Date.UTC(2026, 10, 3, 8);
const MINUTES_BETWEEN = 47;

const amountFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EUR",
});

/** Looks random, but always gives the same value from 0 to 1 for the same number (mulberry32) */
const pseudoRandom = (seed: number) => {
  let t = Math.imul(seed, 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
};

const createTransaction = (number: number): Transaction => {
  // Every column gets its own random value
  const pick = <T>(items: T[], column: number) =>
    items[Math.floor(pseudoRandom(number * 10 + column) * items.length)];

  const date = new Date(FIRST_DATE + number * MINUTES_BETWEEN * 60_000);

  return {
    id: `TX-${100_000 + number}`,
    date: date.toISOString().slice(0, 10),
    merchant: pick(merchants, 1),
    customer: `${pick(firstNames, 2)} ${pick(lastNames, 3)}`,
    method: pick(methods, 4),
    amount: amountFormat.format(4 + pseudoRandom(number * 10 + 5) ** 3 * 2400),
    status: pick(statuses, 6),
  };
};

/** Transactions from the newest to the oldest one */
export const createTransactions = (count: number) =>
  Array.from({ length: count }, (_, index) => createTransaction(count - index));
