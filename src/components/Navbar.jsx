import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";

const links = [
  { label: "Destinations", id: "destinations" },
  { label: "States", id: "destinations" },
  { label: "Culture", id: "featured" },
  { label: "Adventure", id: "destinations" },
  { label: "Plan Trip", id: "tips" },
];

const Navbar = ({ scrollTo }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="logo-icon">🇮🇳</div>
          <div>
            <div className="logo-top">INCREDIBLE</div>
            <div className="logo-bottom">INDIA</div>
          </div>
        </div>

        <div className="nav-links">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href="#"
              className="nav-link"
              onClick={(e) => { e.preventDefault(); scrollTo(l.id); }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ color: "#E8520A" }}
            >
              {l.label}
            </motion.a>
          ))}
        </div>

        <button className="nav-cta" onClick={() => scrollTo("destinations")}>
          🗺️ Explore Now
        </button>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? "open" : ""} />
          <span className={menuOpen ? "open" : ""} />
          <span className={menuOpen ? "open" : ""} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {links.map(l => (
              <a
                key={l.label}
                href="#"
                className="mobile-link"
                onClick={(e) => { e.preventDefault(); scrollTo(l.id); setMenuOpen(false); }}
              >
                {l.label}
              </a>
            ))}
            <button className="mobile-cta" onClick={() => { scrollTo("destinations"); setMenuOpen(false); }}>
              🗺️ Explore Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;