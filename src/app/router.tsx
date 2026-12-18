import { createBrowserRouter, Navigate } from "react-router";
import { MainLayout } from "../layouts/main-layout/MainLayout";
import { ApiPermissionsPage } from "../pages/api-permissions/ApiPermissionsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/api-permissions" replace /> },
      { path: "api-permissions", element: <ApiPermissionsPage /> },
    ],
  },
  // {path: "*", element: }
]);

export { router };
