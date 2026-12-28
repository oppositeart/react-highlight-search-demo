import { createBrowserRouter, Navigate } from "react-router";
import { MainLayout } from "../layouts/main-layout/MainLayout";
import { AboutPage } from "../pages/about/AboutPage";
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
      { index: true, element: <Navigate to="/about" replace /> },
      { path: "about", element: <AboutPage /> },
      { path: "api-permissions", element: <ApiPermissionsPage /> },
      { path: "user-settings", element: <UserSettingsPage /> },
      { path: "help-center", element: <HelpCenterPage /> },
      { path: "transactions", element: <TransactionsPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
], { basename: import.meta.env.BASE_URL });

export { router };
