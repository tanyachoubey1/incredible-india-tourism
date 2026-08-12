import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Hero.css";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1600&q=80",
    title: "Discover Incredible India",
    desc: "From snow-capped Himalayas to tropical Kerala beaches — India is a universe of experiences waiting to be explored.",
    tag: "🏔️ 5000+ Years of History",
    color: "#E8520A",
  },
  {
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1600&q=80",
    title: "Royal Forts & Golden Deserts",
    desc: "Ride camels through the Thar Desert, sleep in heritage havelis, witness Jaisalmer Fort glowing gold at sunset.",
    tag: "🏯 Land of Kings — Rajasthan",
    color: "#D4A017",
  },
  {
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1600&q=80",
    title: "God's Own Country — Kerala",
    desc: "Drift through emerald backwaters on a houseboat, sip fresh coconut water, explore ancient spice plantation trails.",
    tag: "🌴 Nature's Paradise",
    color: "#2D9B5E",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    title: "Ladakh — Where Earth Meets Sky",
    desc: "Pangong Lake, ancient monasteries, Nubra Valley's double-hump camels — Ladakh is not a place, it's an emotion.",
    tag: "🏔️ Land of High Passes",
    color: "#1A6B8A",
  },
];

const Hero = ({ scrollTo }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(p => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="home">
      <AnimatePresence>
        <motion.div
          key={current}
          className="hero-bg"
          style={{ backgroundImage: `url(${slides[current].image})` }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        />
      </AnimatePresence>

      <div className="hero-overlay" />

      {/* Decorative circles */}
      <div className="hero-deco-circle c1" />
      <div className="hero-deco-circle c2" />

      <div className="hero-card-wrap">
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="hero-card-top-bar" style={{ background: `linear-gradient(90deg, ${slides[current].color}, var(--saffron))` }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <span className="hero-card-tag" style={{ background: `${slides[current].color}18`, color: slides[current].color, borderColor: `${slides[current].color}40` }}>
                {slides[current].tag}
              </span>
              <h1 className="hero-card-title">{slides[current].title}</h1>
              <p className="hero-card-desc">{slides[current].desc}</p>
            </motion.div>
          </AnimatePresence>

          <div className="hero-card-btns">
            <button className="btn-orange" onClick={() => scrollTo("featured")}>
              Explore Now ✨
            </button>
            <button className="btn-outline" onClick={() => scrollTo("destinations")}>
              All States →
            </button>
          </div>

          <div className="hero-dots">
            {slides.map((s, i) => (
              <button
                key={i}
                className={`dot ${i === current ? "active" : ""}`}
                style={i === current ? { background: slides[current].color, borderColor: slides[current].color } : {}}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <button className="hero-arrow left" onClick={() => setCurrent(p => (p - 1 + slides.length) % slides.length)}>&#8592;</button>
      <button className="hero-arrow right" onClick={() => setCurrent(p => (p + 1) % slides.length)}>&#8594;</button>

      {/* Stats Bar */}
      <div className="hero-stats-bar">
        {[
          { num: "28+", label: "States", icon: "🗺️" },
          { num: "40", label: "UNESCO Sites", icon: "🏛️" },
          { num: "2000+", label: "Places", icon: "📍" },
          { num: "5000+", label: "Yrs of History", icon: "⏳" },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="hero-stat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <span className="hero-stat-icon">{s.icon}</span>
            <span className="hero-stat-num">{s.num}</span>
            <span className="hero-stat-label">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;