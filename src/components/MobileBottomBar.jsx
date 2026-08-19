import { MapPin, MessageCircle, Phone } from "lucide-react";
import config from "../config";

export default function MobileBottomBar() {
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

  const openLocation = () => {
    window.open(
      config.maps.url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="mobile-bar">
      <button onClick={callNow}>
        <Phone size={18} />
        Call
      </button>

      <button onClick={openWhatsApp}>
        <MessageCircle size={18} />
        WhatsApp
      </button>

      <button onClick={openLocation}>
        <MapPin size={18} />
        Location
      </button>
    </div>
  );
}