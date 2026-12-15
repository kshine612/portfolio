import { PROFILE } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="pf-footer">
      <p>{PROFILE.fullName}</p>
    </footer>
  );
}
