import { Wrench } from "lucide-react";

const links = ["Home", "About", "Services", "Gallery", "Contact"];

export default function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer>
      <div className="footer-main container">
        <div className="brand footer-brand">
          <span className="brand-mark"><Wrench size={20} /></span>
          <span>
            <strong>SAI</strong> AUTOMOBILE
            <small>FOUR-WHEELER CARE</small>
          </span>
        </div>

        <p>Your Car. Our Care.</p>

        <div className="footer-links">
          {links.map((link) => (
            <button key={link} onClick={() => go(link.toLowerCase())}>
              {link}
            </button>
          ))}
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© 2026 Sai Automobile. All Rights Reserved.</span>
        <span>Owner: Satyendra · Millan Chowk, Khaperkheda</span>
      </div>
    </footer>
  );
}