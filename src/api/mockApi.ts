// File contains mock data for the demo purposes

export type DataCategories = { id: number; name: string }[];
export type DataPermissions = {
  id: number;
  categoryId: number;
  name: string;
  enabled: boolean;
}[];

export const dataCategories = [
  { id: 1, name: "Agents" },
  { id: 2, name: "Merchants" },
  { id: 3, name: "Clients" },
  { id: 4, name: "Reports" },
  { id: 5, name: "Transactions" },
];

export const dataPermissions = [
  // Agents
  { id: 1, categoryId: 1, name: "View Agents", enabled: true },
  { id: 2, categoryId: 1, name: "Create Agent", enabled: true },
  { id: 3, categoryId: 1, name: "Edit Agent", enabled: true },
  { id: 4, categoryId: 1, name: "Delete Agent", enabled: false },
  { id: 5, categoryId: 1, name: "Assign Merchants to Agent", enabled: false },
  { id: 6, categoryId: 1, name: "View Agent Commissions", enabled: false },

  // Merchants
  { id: 7, categoryId: 2, name: "View Merchants", enabled: true },
  { id: 8, categoryId: 2, name: "Create Merchant", enabled: true },
  { id: 9, categoryId: 2, name: "Edit Merchant", enabled: true },
  { id: 10, categoryId: 2, name: "Delete Merchant", enabled: false },
  {
    id: 11,
    categoryId: 2,
    name: "Approve Merchant Application",
    enabled: false,
  },
  { id: 12, categoryId: 2, name: "Suspend Merchant", enabled: true },
  {
    id: 13,
    categoryId: 2,
    name: "View Merchant Banking Details",
    enabled: false,
  },

  // Clients
  { id: 14, categoryId: 3, name: "View Clients", enabled: true },
  { id: 15, categoryId: 3, name: "Create Client", enabled: true },
  { id: 16, categoryId: 3, name: "Edit Client", enabled: true },
  { id: 17, categoryId: 3, name: "Delete Client", enabled: false },
  { id: 18, categoryId: 3, name: "View Client Personal Data", enabled: false },
  { id: 19, categoryId: 3, name: "Export Clients", enabled: true },

  // Reports
  { id: 20, categoryId: 4, name: "View Reports", enabled: true },
  { id: 21, categoryId: 4, name: "Generate Report", enabled: true },
  { id: 22, categoryId: 4, name: "Export Reports", enabled: true },
  { id: 23, categoryId: 4, name: "Schedule Reports", enabled: false },

  // Transactions
  { id: 24, categoryId: 5, name: "View Transactions", enabled: true },
  { id: 25, categoryId: 5, name: "View Transaction Details", enabled: true },
  { id: 26, categoryId: 5, name: "Refund Transaction", enabled: true },
  { id: 27, categoryId: 5, name: "Void Transaction", enabled: true },
  { id: 28, categoryId: 5, name: "Capture Transaction", enabled: true },
  { id: 29, categoryId: 5, name: "Export Transactions", enabled: true },
];
