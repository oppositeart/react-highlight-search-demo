import { Outlet, ScrollRestoration } from "react-router";

import { StartTour } from "../../tour";
import { ScrollTopButton } from "./ScrollTopButton";
import { SideMenu } from "./SideMenu";
import "./mainLayout.css";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <SideMenu />
      {/* Before the page, so after a jump to the top Tab goes to the first control of the page */}
      <ScrollTopButton />
      <StartTour />
      <main className="main-layout-outlet">
        <Outlet />
      </main>
      {/* A new page opens at its top, "back" returns to the place it was left at */}
      <ScrollRestoration />
    </div>
  );
};

export { MainLayout };
