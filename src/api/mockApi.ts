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

export type SettingValue = boolean | string;
export type Setting = {
  id: string;
  name: string;
  description: string;
  /** A setting with options is a select, without them it is a checkbox */
  options?: string[];
  value: SettingValue;
};
export type SettingsTab = { id: string; title: string; settings: Setting[] };

export const dataSettings: SettingsTab[] = [
  {
    id: "security",
    title: "Security",
    settings: [
      {
        id: "two-factor",
        name: "Two-factor authentication",
        description: "Ask for a code from your phone every time you sign in",
        value: true,
      },
      {
        id: "login-alerts",
        name: "Login alerts",
        description: "Send an email when someone signs in from a new device",
        value: true,
      },
      {
        id: "mask-data",
        name: "Mask banking details",
        description: "Hide account numbers in merchant and client profiles",
        value: false,
      },
      {
        id: "session-timeout",
        name: "Session timeout",
        description: "Sign out automatically after a period of inactivity",
        options: ["15 minutes", "30 minutes", "1 hour"],
        value: "30 minutes",
      },
      {
        id: "password-expiration",
        name: "Password expiration",
        description: "Ask to change the password regularly",
        options: ["Never", "Every 90 days", "Every 180 days"],
        value: "Every 90 days",
      },
    ],
  },
  {
    id: "performance",
    title: "Performance",
    settings: [
      {
        id: "preload",
        name: "Preload pages",
        description: "Load the next page in advance to open it faster",
        value: true,
      },
      {
        id: "cache-reports",
        name: "Cache reports",
        description: "Keep generated reports on this device",
        value: true,
      },
      {
        id: "rows-per-page",
        name: "Rows per page",
        description: "Shorter tables with transactions open faster",
        options: ["25", "50", "100"],
        value: "50",
      },
      {
        id: "auto-refresh",
        name: "Auto refresh",
        description: "Update transactions without reloading the page",
        options: ["Off", "Every 30 seconds", "Every minute"],
        value: "Every minute",
      },
    ],
  },
  {
    id: "appearance",
    title: "Appearance",
    settings: [
      {
        id: "theme",
        name: "Theme",
        description: "Dark, light or the same as on your device",
        options: ["Dark", "Light", "Same as device"],
        value: "Dark",
      },
      {
        id: "font-size",
        name: "Font size",
        description: "Size of the text in menus, tables and reports",
        options: ["Small", "Medium", "Large"],
        value: "Medium",
      },
      {
        id: "compact-mode",
        name: "Compact mode",
        description: "Reduce spacing to fit more rows on the page",
        value: false,
      },
      {
        id: "animations",
        name: "Animations",
        description: "Animate menus, tabs and sections",
        value: true,
      },
    ],
  },
  {
    id: "general",
    title: "General",
    settings: [
      {
        id: "language",
        name: "Language",
        description: "Language of the interface and email messages",
        options: ["English", "Ukrainian", "Polish"],
        value: "English",
      },
      {
        id: "date-format",
        name: "Date format",
        description: "How dates look in tables and reports",
        options: ["31.12.2026", "12/31/2026", "2026-12-31"],
        value: "31.12.2026",
      },
      {
        id: "daily-summary",
        name: "Daily summary",
        description: "Send an email with new transactions every morning",
        value: false,
      },
      {
        id: "product-news",
        name: "Product news",
        description: "Show a message when new features are available",
        value: true,
      },
    ],
  },
];
