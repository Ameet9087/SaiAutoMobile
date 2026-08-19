import { motion } from "framer-motion";
import { CheckCircle2, Wrench } from "lucide-react";
import aboutCar from "../assets/about-car.png";

export default function About() {
  return (
    <section id="about" className="section container split">
      <motion.div
        className="section-copy"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="section-label">ABOUT US</div>
        <h2>Built around <span>trust.</span><br />Focused on your car.</h2>

        <p>
          Sai Automobile is a local four-wheeler garage serving car owners
          in Khaperkheda and nearby areas.
        </p>

        <p>
          We focus on reliable vehicle repair, servicing and maintenance
          with honest advice and quality workmanship.
        </p>

        <div className="owner-card">
          <div className="owner-icon"><Wrench /></div>
          <div>
            <small>OWNER</small>
            <strong>Satyendra</strong>
            <span>Millan Chowk, Khaperkheda</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="about-visual"
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
              <img
          src={aboutCar}
          alt="Sai Automobile car service"
        />
        <div className="visual-tag">
          <CheckCircle2 size={19} />
          <span>Careful service<br /><b>Every visit</b></span>
        </div>
      </motion.div>
    </section>
  );
}