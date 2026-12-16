import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone, PhoneCall } from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_PHONE } from '../data/appData';

export default function Contact() {
  return (
    <div className="subpage-shell">
      <Header />
      <main className="subpage-main">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <article className="legal-card">
          <h1>Contact Us</h1>
          <p className="legal-meta">
            Reach the Khachrod Fresh team for orders, support, or queries.
          </p>

          <div className="contact-cards">
            <a href={`tel:+91${SUPPORT_PHONE}`} className="contact-item">
              <PhoneCall size={20} />
              <div>
                <strong>Order By Call &amp; Customer Support</strong>
                <span>+91 {SUPPORT_PHONE}</span>
              </div>
            </a>

            <a href={`tel:+91${CONTACT_PHONE}`} className="contact-item">
              <Phone size={20} />
              <div>
                <strong>General &amp; Privacy Queries</strong>
                <span>+91 {CONTACT_PHONE}</span>
              </div>
            </a>

            <a href={`mailto:${CONTACT_EMAIL}`} className="contact-item">
              <Mail size={20} />
              <div>
                <strong>Email</strong>
                <span>{CONTACT_EMAIL}</span>
              </div>
            </a>

            <div className="contact-item">
              <MapPin size={20} />
              <div>
                <strong>Service Area</strong>
                <span>Khachrod &amp; Nearby Villages, Madhya Pradesh, India</span>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
