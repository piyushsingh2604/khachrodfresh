import { Link } from 'react-router-dom';

export default function Footer({ compact = false }) {
  return (
    <footer className={`site-footer ${compact ? 'site-footer--compact' : ''}`}>
      <div className="footer-links">
        <Link to="/privacy-policy">Privacy Policy</Link>
        <span aria-hidden="true">·</span>
        <Link to="/terms">Terms &amp; Conditions</Link>
        <span aria-hidden="true">·</span>
        <Link to="/about">About Us</Link>
        <span aria-hidden="true">·</span>
        <Link to="/contact">Contact</Link>
      </div>
      {!compact && (
        <p className="footer-copy">
          © {new Date().getFullYear()} Khachrod Fresh · Khachrod, Madhya Pradesh
        </p>
      )}
    </footer>
  );
}
