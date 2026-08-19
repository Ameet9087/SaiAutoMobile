import { useState } from "react";
import { Menu, Phone, Wrench, X } from "lucide-react";
import config from "../config";

const links = ["Home", "About", "Services", "Gallery", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (name) => {
    const id = name.toLowerCase();

    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });

    setOpen(false);
  };

  const callNow = () => {
    window.location.href = `tel:${config.contact.phone}`;
  };

  return (
    <header className="nav-wrap">
      <nav className="nav container">

        <button
          className="brand"
          onClick={() => scrollTo("Home")}
        >
          <span className="brand-mark">
            <Wrench size={20} />
          </span>

          <span>
            <strong>SAI</strong> AUTOMOBILE
            <small>FOUR-WHEELER CARE</small>
          </span>
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
            >
              {link}
            </button>
          ))}
        </div>

        <button
          className="nav-call"
          onClick={callNow}
        >
          <Phone size={17} />
          Call Now
        </button>

        <button
          className="menu"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

      </nav>
    </header>
  );
}