import { motion } from "framer-motion";
import "./Footer.css";

const Footer = ({ scrollTo }) => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-top">

        <div className="footer-brand">
          <div className="footer-logo">
            <span>🇮🇳</span>
            <div>
              <div className="footer-logo-top">INCREDIBLE</div>
              <div className="footer-logo-bottom">INDIA</div>
            </div>
          </div>
          <p className="footer-tagline">Atithi Devo Bhava</p>
          <p className="footer-tagline-sub">The Guest is God</p>
          <p className="footer-desc">
            Your complete guide to exploring every corner of India — 28 states, 8 union territories, 2000+ places.
          </p>
          <div className="footer-socials">
            {["🌐", "📘", "📸", "🐦"].map((s, i) => (
              <button key={i} className="social-btn">{s}</button>
            ))}
          </div>
        </div>

        <div className="footer-links-group">
          <h4>Regions</h4>
          {["North India", "South India", "East India", "North East", "West India", "Islands"].map(r => (
            <button key={r} onClick={() => scrollTo("destinations")}>{r}</button>
          ))}
        </div>

        <div className="footer-links-group">
          <h4>Popular States</h4>
          {["Rajasthan", "Kerala", "Ladakh", "Goa", "Uttarakhand", "Tamil Nadu"].map(s => (
            <button key={s} onClick={() => scrollTo("destinations")}>{s}</button>
          ))}
        </div>

        <div className="footer-links-group">
          <h4>Experiences</h4>
          {["Wildlife Safari", "Pilgrimage", "Beach Holidays", "Adventure", "Heritage Tours", "Hill Stations"].map(e => (
            <button key={e} onClick={() => scrollTo("destinations")}>{e}</button>
          ))}
        </div>

      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p>© 2025 Incredible India Tourism Guide. Ministry of Tourism, Government of India.</p>
        <div className="footer-bottom-links">
          <button>Privacy</button>
          <button>Terms</button>
          <button>Contact</button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;