import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="section container services">
      <div className="section-heading">
        <div className="section-label">OUR SERVICES</div>
        <h2>Complete care for<br /><span>your car.</span></h2>
        <p>
          From routine maintenance to everyday repair needs, we help keep
          your four-wheeler performing at its best.
        </p>
      </div>

      <div className="service-grid">
        {services.map(({ number, title, description, icon: Icon }, index) => (
          <motion.article
            className="service-card"
            key={title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
          >
            <div className="service-icon"><Icon size={23} /></div>
            <span className="service-no">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowRight className="service-arrow" size={18} />
          </motion.article>
        ))}
      </div>
    </section>
  );
}