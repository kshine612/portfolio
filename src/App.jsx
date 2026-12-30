import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Gallery from "./pages/Gallery.jsx";

// HashRouter is used (URLs look like /#/gallery) so this deploys cleanly on
// any static host — GitHub Pages, a plain S3 bucket, Netlify/Vercel without
// extra rewrite config — with no server-side route handling required.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </HashRouter>
  );
}
