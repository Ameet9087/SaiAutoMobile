import { motion } from "framer-motion";

const reasons = [
  ["Reliable Service", "Professional attention to your vehicle's needs."],
  ["Honest Advice", "We explain the problem before recommending repairs."],
  ["Quality Workmanship", "Careful servicing and repair for your vehicle."],
  ["Fair Pricing", "Transparent service costs with no unnecessary repairs."],
  ["Customer First", "Your vehicle's safety and satisfaction come first."],
  ["Convenient Location", "Easy to reach at Millan Chowk, Khaperkheda."]
];

export default function WhyChooseUs() {
  return (
    <section className="why section">
      <div className="section-heading centered">
        <div className="section-label">WHY SAI AUTOMOBILE</div>
        <h2>Service you can <span>count on.</span></h2>
      </div>

      <div className="why-grid">
        {reasons.map(([title, text], index) => (
          <motion.div
            className="why-item"
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}