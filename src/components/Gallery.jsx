import { motion } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=1400&q=85",
    alt: "Automobile workshop tools",
    className: "g-wide"
  },
  {
    src: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=900&q=85",
    alt: "Car maintenance"
  },
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    alt: "Car"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="section container gallery">
      <div className="section-heading">
        <div className="section-label">THE WORKSHOP</div>
        <h2>Built for the <span>road ahead.</span></h2>
      </div>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <motion.img
            key={image.src}
            className={image.className || ""}
            src={image.src}
            alt={image.alt}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          />
        ))}
      </div>
    </section>
  );
}