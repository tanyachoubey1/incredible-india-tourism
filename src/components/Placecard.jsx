import { motion } from "framer-motion";
import "./PlaceCard.css";

const tagColors = {
  "UNESCO": "#C0392B",
  "Wildlife": "#27AE60",
  "Beach": "#0891B2",
  "Pilgrimage": "#8E44AD",
  "Heritage": "#E67E22",
  "Hill Station": "#16A085",
  "Adventure": "#D35400",
  "Nature": "#27AE60",
  "Spiritual": "#8E44AD",
  "Culture": "#F39C12",
  "Desert": "#E67E22",
  "City": "#2C3E50",
  "Buddhist": "#E67E22",
  "Temple": "#C0392B",
  "Historic": "#7F8C8D",
  "Festival": "#E91E63",
  "Unique": "#9C27B0",
  "Luxury": "#FFB300",
  "Memorial": "#607D8B",
};

const PlaceCard = ({ place, index }) => {
  const color = tagColors[place.tag] || "#E8520A";

  return (
    <motion.div
      className="place-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      <div className="pc-top-bar" style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }} />

      <div className="pc-body">
        <div className="pc-header">
          <span className="pc-tag" style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
            {place.tag}
          </span>
        </div>

        <div className="pc-name-row">
          <span className="pc-emoji">{place.emoji}</span>
          <h3 className="pc-name">{place.name}</h3>
        </div>

        <p className="pc-desc">{place.desc}</p>

        <button
          className="pc-btn"
          style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
          onClick={() => alert(`🗺️ ${place.name}\n\n${place.desc}\n\nTag: ${place.tag}\n\nPlan your visit to this amazing place!`)}
        >
          Know More →
        </button>
      </div>
    </motion.div>
  );
};

export default PlaceCard;