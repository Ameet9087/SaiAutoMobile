import { MessageCircle, Phone } from "lucide-react";
import config from "../config";

export default function CTA() {
  const callNow = () => {
    window.location.href = `tel:${config.contact.phone}`;
  };

  const openWhatsApp = () => {
    const message =
      "Hello Sai Automobile, I want to know about car service.";

    window.open(
      `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <section className="cta section container">
      <div className="cta-inner">
        <div>
          <div className="section-label">NEED A CHECK-UP?</div>

          <h2>
            Is your car
            <br />
            <span>giving you trouble?</span>
          </h2>

          <p>
            Don't ignore small problems. Get your vehicle checked before
            they become expensive repairs.
          </p>
        </div>

        <div className="cta-actions">
          <button className="btn primary" onClick={callNow}>
            <Phone size={18} />
            Call Sai Automobile
          </button>

          <button className="btn whatsapp" onClick={openWhatsApp}>
            <MessageCircle size={18} />
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
}