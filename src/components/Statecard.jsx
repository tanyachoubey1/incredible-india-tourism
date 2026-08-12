import { motion } from "framer-motion";
import "./StateCard.css";

const StateCard = ({ state, index, color, onClick }) => (
  <motion.div
    className="state-card"
    onClick={onClick}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.07, duration: 0.5 }}
    whileHover={{ y: -8 }}
  >
    <div className="sc-img-wrap">
      <img src={state.image} alt={state.name} className="sc-img" />
      <div className="sc-img-overlay" />
      <div className="sc-count" style={{ background: color || "#E8520A" }}>
        {state.places.length} places
      </div>
      <div className="sc-nick-overlay">{state.nickname}</div>
    </div>
    <div className="sc-body">
      <h3 className="sc-name">{state.name}</h3>
      <div className="sc-meta-row">
        <span className="sc-meta">🏛️ {state.capital}</span>
        <span className="sc-meta">☀️ {state.bestTime}</span>
      </div>
      <p className="sc-food">🍽️ {state.food}</p>
      <div className="sc-cta-wrap">
        <span className="sc-cta" style={{ color: color || "#E8520A" }}>
          Explore All Places →
        </span>
      </div>
    </div>
    <div className="sc-bottom-bar" style={{ background: `linear-gradient(90deg, ${color || "#E8520A"}, transparent)` }} />
  </motion.div>
);

export default StateCard;