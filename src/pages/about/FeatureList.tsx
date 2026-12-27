import { Link } from "react-router";
import { Icon } from "../../common/icon";
import { features } from "./features";
import "./featureList.css";

/** Cards with the features of the library, most of them link to the page that shows the feature */
const FeatureList = () => (
  <ul className="feature-list">
    {features.map(({ icon, title, text, page }) => (
      <li key={title}>
        <h4>
          <Icon src={icon} size={22} />
          {title}
        </h4>
        <p>{text}</p>
        {page && <Link to={page.to}>Try it in {page.title}</Link>}
      </li>
    ))}
  </ul>
);

export { FeatureList };
