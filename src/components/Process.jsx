import { motion } from "framer-motion";

const steps = [
  ["01", "Vehicle Inspection", "We inspect your vehicle and understand the problem."],
  ["02", "Diagnosis", "We identify the cause and explain the required work."],
  ["03", "Service & Repair", "The required servicing or repair is performed carefully."],
  ["04", "Final Check", "A final inspection is completed before delivery."]
];

export default function Process() {
  return (
    <section className="process section container">
      <div className="section-heading centered">
        <div className="section-label">OUR PROCESS</div>
        <h2>Simple. Clear. <span>Professional.</span></h2>
      </div>

      <div className="process-grid">
        {steps.map(([number, title, description], index) => (
          <motion.div
            className="process-card"
            key={number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <strong>{number}</strong>
            <div className="process-line" />
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}