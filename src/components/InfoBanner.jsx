import { motion } from "framer-motion";
import "./InfoBanner.css";

const InfoBanner = ({ scrollTo }) => (
  <section className="info-banner">
    <div className="info-inner">
      <motion.div
        className="info-img-wrap"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <img src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80" alt="India Culture" className="info-img" />
        <div className="info-img-overlay" />
        <div className="info-float-card">
          <div className="info-float-num">5,000+</div>
          <div className="info-float-text">Years of Living Culture</div>
        </div>
        <div className="info-float-badge">
          <span>🏆</span>
          <span>40 UNESCO Sites</span>
        </div>
      </motion.div>

      <motion.div
        className="info-content"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="section-tag">✦ ABOUT INCREDIBLE INDIA</p>
        <h2 className="section-title">
          Full-Service Travel Planning<br />
          <em>Across All of India</em>
        </h2>
        <p className="info-script">A journey crafted just for you!</p>
        <p className="section-sub" style={{ marginBottom: 16 }}>
          India doesn't just show you sights — it transforms you. Every corner holds thousands of years of civilization, every meal tells a story, every face carries a warmth that reaches deep into the soul.
        </p>
        <p className="section-sub" style={{ marginBottom: 32 }}>
          From the snow-capped peaks of Ladakh to the tropical shores of Kerala — we cover every state, every hidden gem, every unforgettable experience.
        </p>

        <div className="info-features">
          {[
            { icon: "🛕", text: "2 Million+ Temples & Heritage Sites", color: "#C0392B" },
            { icon: "🍛", text: "30+ Regional Cuisines to Savour", color: "#E67E22" },
            { icon: "🎭", text: "3,000+ Festivals Celebrated Every Year", color: "#8E44AD" },
            { icon: "🐯", text: "55 National Parks & Tiger Reserves", color: "#27AE60" },
          ].map((f, i) => (
            <motion.div
              key={i}
              className="info-feature"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 4 }}
            >
              <div className="info-feature-icon-wrap" style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                <span>{f.icon}</span>
              </div>
              <span className="info-feature-text">{f.text}</span>
            </motion.div>
          ))}
        </div>

        <button
          className="btn-orange"
          style={{ marginTop: 32 }}
          onClick={() => scrollTo("destinations")}
        >
          Explore Travel Guide →
        </button>
      </motion.div>
    </div>
  </section>
);

export default InfoBanner;