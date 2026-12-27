import { createBrowserRouter, Navigate } from "react-router";
import { MainLayout } from "../layouts/main-layout/MainLayout";
import { ApiPermissionsPage } from "../pages/api-permissions/ApiPermissionsPage";
import { HelpCenterPage } from "../pages/help-center/HelpCenterPage";
import { NotFoundPage } from "../pages/not-found/NotFoundPage";
import { TransactionsPage } from "../pages/transactions/TransactionsPage";
import { UserSettingsPage } from "../pages/user-settings/UserSettingsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/api-permissions" replace /> },
      { path: "api-permissions", element: <ApiPermissionsPage /> },
      { path: "user-settings", element: <UserSettingsPage /> },
      { path: "help-center", element: <HelpCenterPage /> },
      { path: "transactions", element: <TransactionsPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);

export { router };
