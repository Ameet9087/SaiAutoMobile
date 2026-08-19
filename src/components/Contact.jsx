import { ArrowRight, MapPin, Wrench } from "lucide-react";
import config from "../config";

export default function Contact() {
  const openLocation = () => {
    window.open(
      config.maps.url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="contact" className="section container contact">

      <div className="contact-info">

        <div className="section-label">
          VISIT US
        </div>

        <h2>
          Let's get your car
          <br />
          <span>back on the road.</span>
        </h2>

        <div className="contact-card">
          <MapPin />

          <div>
            <small>ADDRESS</small>
            <strong>
              {config.business.address}
            </strong>
          </div>
        </div>

        <div className="contact-card">
          <Wrench />

          <div>
            <small>OWNER</small>
            <strong>
              {config.business.owner}
            </strong>
          </div>
        </div>

      </div>

      <div className="map-placeholder">

        <MapPin size={42} />

        <h3>{config.business.name}</h3>

        <p>{config.business.address}</p>

        <button
          className="btn secondary"
          onClick={openLocation}
        >
          Get Directions
          <ArrowRight size={17} />
        </button>

      </div>

    </section>
  );
}