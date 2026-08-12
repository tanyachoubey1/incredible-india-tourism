import { motion } from "framer-motion";
import "./TravelTips.css";

const tips = [
  { icon: "☀️", title: "Best Season", desc: "Oct–Mar is ideal for most regions. Himalayas best in May–Jun. South India Nov–Feb. Monsoon transforms Meghalaya, Goa and Kerala.", color: "#F39C12" },
  { icon: "🛂", title: "Visa Info", desc: "e-Visa available for 170+ countries. Tourist visa for 30, 90 or 180 days. Apply online minimum 4 days before arrival.", color: "#2980B9" },
  { icon: "🚂", title: "Getting Around", desc: "Indian Railways — world's 4th largest network! Domestic flights, AC buses, auto-rickshaws. Train journey itself is an experience.", color: "#E8520A" },
  { icon: "🙏", title: "Etiquette", desc: "Remove shoes before temples and homes. Dress modestly at religious sites. Namaste — palms together — universal respectful greeting.", color: "#8E44AD" },
  { icon: "💰", title: "Budget Tips", desc: "Budget travel Rs.1,500–2,500/day. Mid-range Rs.3,000–6,000. Luxury Rs.10,000+. Food and transport are very affordable.", color: "#27AE60" },
  { icon: "🍽️", title: "Food Guide", desc: "Every state has unique cuisine! Try street food. Hyderabadi Biryani, Lucknawi Kebab, Kerala Sadya, Rajasthani Dal Baati — life changing!", color: "#C0392B" },
];

const TravelTips = () => (
  <section className="travel-tips" id="tips">
    <div className="tips-inner">
      <motion.div
        className="tips-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-tag" style={{ color: "rgba(255,255,255,0.8)" }}>✦ PRACTICAL GUIDE</p>
        <h2 className="section-title" style={{ color: "white" }}>
          Plan Your <em style={{ color: "var(--saffron)" }}>Perfect Journey</em>
        </h2>
        <p className="section-sub" style={{ color: "rgba(255,255,255,0.7)" }}>
          Everything you need to know before visiting Incredible India
        </p>
      </motion.div>

      <div className="tips-grid">
        {tips.map((t, i) => (
          <motion.div
            key={i}
            className="tip-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="tip-icon-wrap" style={{ background: `${t.color}25`, border: `1px solid ${t.color}40` }}>
              <span className="tip-icon">{t.icon}</span>
            </div>
            <h3 className="tip-title">{t.title}</h3>
            <p className="tip-desc">{t.desc}</p>
            <div className="tip-bottom-line" style={{ background: t.color }} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TravelTips;