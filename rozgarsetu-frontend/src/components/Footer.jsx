import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="#">About Us</Link>
        <Link to="#">Contact Us</Link>
        <Link to="#">Terms & Conditions</Link>
        <Link to="#">Privacy Policy</Link>
        <Link to="#">Refund Policy</Link>
      </div>

      <div className="footer-bottom">
        <span>© 2025 RozgarSetu. All rights reserved.</span>
        <div className="socials">
          <FaInstagram />
          <FaFacebook />
          <FaXTwitter />
        </div>
      </div>
    </footer>
  );
}
