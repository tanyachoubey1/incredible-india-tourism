import { motion } from "framer-motion";
import "./FeaturedPlaces.css";

const places = [
  { image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80", name: "Taj Mahal", location: "Agra, Uttar Pradesh", tag: "UNESCO Heritage", tagColor: "#C0392B", desc: "Shah Jahan built this monument of eternal love in 22 years. Sunrise here is life's most beautiful moment." },
  { image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80", name: "Jaisalmer Fort", location: "Rajasthan", tag: "Heritage", tagColor: "#E67E22", desc: "The Golden Fort rising from Thar Desert — a living fort where thousands still reside inside ancient walls." },
  { image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80", name: "Kerala Backwaters", location: "Alleppey, Kerala", tag: "Nature", tagColor: "#27AE60", desc: "900km of interconnected waterways. Cruise on traditional houseboats through lush emerald landscapes." },
  { image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", name: "Pangong Lake", location: "Ladakh", tag: "Adventure", tagColor: "#2980B9", desc: "At 14,270 feet — a 134km long blue lake across India and China. Sunrise here is absolutely surreal." },
  { image: "https://images.unsplash.com/photo-1561361058-c24e021e2979?w=600&q=80", name: "Varanasi Ghats", location: "Uttar Pradesh", tag: "Spiritual", tagColor: "#8E44AD", desc: "World's oldest living city — 3000 years old. Evening Ganga Aarti at Dashashwamedh Ghat is divine." },
  { image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80", name: "Goa Beaches", location: "Goa", tag: "Beach", tagColor: "#0891B2", desc: "Baga, Palolem, Anjuna — Portuguese churches, seafood shacks, sunset views. India's most loved beaches." },
  { image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80", name: "Meenakshi Temple", location: "Madurai, Tamil Nadu", tag: "Temple", tagColor: "#D35400", desc: "2500 year old temple with 14 towering gopurams and 33,000 sculptures. Night pooja is divine." },
  { image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80", name: "Charminar", location: "Hyderabad, Telangana", tag: "Heritage", tagColor: "#E67E22", desc: "Built in 1591 by Quli Qutb Shah. Symbol of Hyderabad. Laad Bazaar for bangles, Biryani heaven nearby!" },
];

const FeaturedPlaces = ({ scrollTo }) => (
  <section className="featured" id="featured">
    <div className="featured-inner">
      <div className="featured-header">
        <div>
          <p className="section-tag">✦ MUST VISIT PLACES</p>
          <h2 className="section-title">Cool Places to <em>Explore</em></h2>
          <p className="section-sub">Hand-picked destinations across India — from ancient temples to pristine beaches</p>
        </div>
        <button className="btn-outline" onClick={() => scrollTo("destinations")}>View All Places →</button>
      </div>

      <div className="featured-grid">
        {places.map((place, i) => (
          <motion.div
            key={place.name}
            className="feat-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            whileHover={{ y: -8 }}
          >
            <div className="feat-card-img-wrap">
              <img src={place.image} alt={place.name} className="feat-card-img" />
              <div className="feat-card-img-overlay" />
              <span className="feat-card-tag" style={{ background: place.tagColor }}>
                {place.tag}
              </span>
            </div>
            <div className="feat-card-body">
              <h3 className="feat-card-name">{place.name}</h3>
              <p className="feat-card-location">
                <span className="location-dot" style={{ background: place.tagColor }} />
                {place.location}
              </p>
              <p className="feat-card-desc">{place.desc}</p>
              <button
                className="feat-card-btn"
                style={{ color: place.tagColor }}
                onClick={() => scrollTo("destinations")}
              >
                Read More →
              </button>
            </div>
            <div className="feat-card-bottom-bar" style={{ background: place.tagColor }} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedPlaces;