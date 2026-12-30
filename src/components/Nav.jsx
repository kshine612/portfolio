import { Link, useLocation } from "react-router-dom";
import { NAV, PROFILE } from "../data/content.js";

// Shared navbar. Every item is a real link (so it can be opened, copied and
// shared). NAV in data/content.js drives it:
//   type "section" -> /#<id>  (scrolls to that section of the Home page)
//   type "route"   -> its own page, like /gallery
// On Home a click scrolls smoothly; from any other page it routes to Home and
// Home scrolls to the section when it loads.
export default function Nav({ active, onSectionClick }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className="pf-nav" aria-label="Main">
      <div className="pf-nav-inner pf-glass">
        <Link to="/" className="pf-nav-name">
          {PROFILE.name}
        </Link>
        <div className="pf-nav-links">
          {NAV.map((n) => {
            const isActive =
              n.type === "route" ? location.pathname === n.path : isHome && active === n.id;
            const to = n.type === "route" ? n.path : { pathname: "/", hash: `#${n.id}` };
            return (
              <Link
                key={n.id}
                to={to}
                className={`pf-nav-link ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => {
                  if (n.type === "section" && isHome) {
                    e.preventDefault();
                    onSectionClick?.(n.id);
                  }
                }}
              >
                {n.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
