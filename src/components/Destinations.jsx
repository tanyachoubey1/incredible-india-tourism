import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { statesData } from "../data/statesData";
import StateCard from "./StateCard";
import PlaceCard from "./PlaceCard";
import "./Destinations.css";

const regions = Object.keys(statesData);

const Destinations = () => {
  const [activeRegion, setActiveRegion] = useState(regions[0]);
  const [activeState, setActiveState] = useState(null);
  const [search, setSearch] = useState("");

  const currentStates = statesData[activeRegion].states;
  const filteredPlaces = activeState
    ? activeState.places.filter(p =>
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <section className="destinations" id="destinations">
      <div className="dest-inner">
        <motion.div
          className="dest-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="section-tag">✦ STATE WISE TRAVEL GUIDE</p>
            <h2 className="section-title">Explore India <em>State by State</em></h2>
            <p className="section-sub">Click any state to see all tourist places with detailed descriptions</p>
          </div>
        </motion.div>

        {/* Region Tabs */}
        <div className="region-tabs-wrap">
          <div className="region-tabs">
            {regions.map((r, i) => (
              <motion.button
                key={r}
                className={`region-tab ${activeRegion === r ? "active" : ""}`}
                style={activeRegion === r ? {
                  background: statesData[r].color,
                  borderColor: statesData[r].color,
                  color: "white",
                  boxShadow: `0 4px 15px ${statesData[r].color}50`
                } : {}}
                onClick={() => { setActiveRegion(r); setActiveState(null); setSearch(""); }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {statesData[r].icon} {r}
              </motion.button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeState ? (
            <motion.div
              key="places"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* State Banner */}
              <div className="state-banner">
                <img src={activeState.image} alt={activeState.name} className="state-banner-img" />
                <div className="state-banner-overlay" />
                <div className="state-banner-content">
                  <p className="state-banner-nick">{activeState.nickname}</p>
                  <h2 className="state-banner-name">{activeState.name}</h2>
                  <div className="state-banner-meta">
                    <span>🏛️ {activeState.capital}</span>
                    <span>☀️ {activeState.bestTime}</span>
                    <span>🍽️ {activeState.food}</span>
                  </div>
                </div>
                <button className="state-banner-back" onClick={() => { setActiveState(null); setSearch(""); }}>
                  ← All States
                </button>
              </div>

              {/* Search */}
              <div className="places-search-wrap">
                <div className="search-box">
                  <span className="search-icon">🔍</span>
                  <input
                    className="places-search"
                    placeholder={`Search places in ${activeState.name}...`}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  {search && (
                    <button className="search-clear" onClick={() => setSearch("")}>✕</button>
                  )}
                </div>
                <p className="search-count">{filteredPlaces.length} places found</p>
              </div>

              <div className="places-grid">
                {filteredPlaces.map((place, i) => (
                  <PlaceCard key={place.name} place={place} index={i} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="states"
              className="states-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {currentStates.map((state, i) => (
                <StateCard
                  key={state.name}
                  state={state}
                  index={i}
                  color={statesData[activeRegion].color}
                  onClick={() => setActiveState(state)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Destinations;