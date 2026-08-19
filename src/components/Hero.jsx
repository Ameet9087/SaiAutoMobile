import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Sparkles, Wrench } from "lucide-react";

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero section container">
      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="pulse-dot" />
          TRUSTED FOUR-WHEELER SERVICE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Your Car.<br /><span>Our Care.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Reliable repair, servicing and maintenance for your four-wheeler
          at Millan Chowk, Khaperkheda.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <button className="btn primary" onClick={() => go("contact")}>
            Book a Service <ArrowRight size={18} />
          </button>
          <button className="btn secondary" onClick={() => go("services")}>
            Explore Services
          </button>
        </motion.div>

        <div className="hero-meta">
          <span><MapPin size={17} /> Millan Chowk, Khaperkheda</span>
          <span><Wrench size={17} /> Owner: Satyendra</span>
        </div>
      </div>

      <motion.div
        className="hero-card"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1400&q=85"
            alt="Professional automobile workshop"
          />
          <div className="photo-overlay" />
          <div className="floating-badge">
            <Sparkles size={16} />
            <span>Professional<br /><b>Auto Care</b></span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}