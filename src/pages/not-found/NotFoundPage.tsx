import { Link, useLocation } from "react-router";
import { NotFoundIllustration } from "./NotFoundIllustration";
import "./notFoundPage.css";

const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <main className="not-found">
      <NotFoundIllustration />

      {/* Non-breaking hyphens keep "hide-and-seek" on one line */}
      <h1>This page is a hide&#8209;and&#8209;seek champion</h1>
      <p>
        We searched every section and found no match for{" "}
        <mark className="not-found-path">{pathname}</mark>
      </p>

      <Link to="/" className="not-found-home">
        Back to the main page
      </Link>
    </main>
  );
};

export { NotFoundPage };
