import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import Decor from "../components/Decor.jsx";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import { GALLERY, GALLERY_CATEGORIES, PROFILE } from "../data/content.js";

// Fully data-driven: everything shown here comes from the GALLERY array in
// src/data/content.js. To add a photo, add an entry there — nothing on this
// page needs to change (that's the "scalable" part).
export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = useMemo(
    () => (category === "All" ? GALLERY : GALLERY.filter((g) => g.category === category)),
    [category]
  );

  const close = () => setOpenIndex(null);
  const prev = () => setOpenIndex((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setOpenIndex((i) => (i + 1) % filtered.length);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, filtered.length]);

  return (
    <div className="pf theme-light">
      <Decor />
      <Nav />

      <div className="pf-page-header">
        <Link to="/" className="pf-back-link">
          <ArrowLeft size={14} /> Back to portfolio
        </Link>
        <h1 className="pf-page-title">Gallery</h1>
<<<<<<< HEAD
        <p className="pf-page-sub">A few photos of {PROFILE.name.split(" ")[0]} — more get added over time.</p>
=======
        <p className="pf-page-sub">A few photos of me — more get added over time.</p>
>>>>>>> 055b3cdcb9bebd3b761799874f31166126af164b
      </div>

      <div className="pf-gallery-wrap">
        <div className="pf-tabs pf-glass">
          {GALLERY_CATEGORIES.map((c) => (
            <button
              key={c}
              className={`pf-tab ${category === c ? "is-active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="pf-gallery-empty pf-glass">
            <p>No photos in this category yet.</p>
            <p>Add entries to the GALLERY array in src/data/content.js.</p>
          </div>
        ) : (
          <div className="pf-gallery-grid">
            {filtered.map((item, i) => (
              <button
                key={item.caption + i}
                className="pf-gallery-card pf-glass"
                onClick={() => setOpenIndex(i)}
              >
                <img src={item.src} alt={item.caption} loading="lazy" />
                <span className="pf-gallery-caption">{item.caption}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <Footer />

      {openIndex !== null && filtered[openIndex] && (
        <div className="pf-lightbox" onClick={close}>
          <div className="pf-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="pf-lightbox-close" onClick={close} aria-label="Close">
              <X size={18} />
            </button>
            {filtered.length > 1 && (
              <>
                <button className="pf-lightbox-prev" onClick={prev} aria-label="Previous photo">
                  <ChevronLeft size={18} />
                </button>
                <button className="pf-lightbox-next" onClick={next} aria-label="Next photo">
                  <ChevronRight size={18} />
                </button>
              </>
            )}
            <img src={filtered[openIndex].src} alt={filtered[openIndex].caption} />
            <p className="pf-lightbox-caption">{filtered[openIndex].caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
