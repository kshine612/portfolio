import { PROFILE } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="pf-footer">
      <p>&#10084; {PROFILE.fullName} &#10084;</p>
    </footer>
  );
}

