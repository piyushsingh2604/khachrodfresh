import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../data/appData';

export default function PrivacyPolicy() {
  return (
    <div className="subpage-shell">
      <Header />
      <main className="subpage-main">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <article className="legal-card">
          <h1>Privacy Policy</h1>
          <p className="legal-meta">
            Khachrod Fresh Mobile Application · Effective Date: 01/04/2026
          </p>

          <section>
            <h2>1. Introduction</h2>
            <p>
              Khachrod Fresh (“we”, “our”, “us”) operates a mobile-based e-commerce and
              local delivery platform in Khachrod city and nearby villages. We are
              committed to protecting user data while enabling smooth coordination
              between Users, Sellers, and Delivery Partners.
            </p>
            <p>
              By using our application, you agree to the collection and use of
              information in accordance with this Privacy Policy.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul>
              <li>
                <strong>Personal Information:</strong> Full Name, Mobile / WhatsApp
                Number, Delivery Address, and Area / Road / Colony or Village details.
              </li>
              <li>
                <strong>Location Data:</strong> GPS / Live Location (when enabled) for
                accurate delivery distance calculation, address pinning, and live
                order tracking.
              </li>
              <li>
                <strong>Order &amp; Wallet Data:</strong> Order items, Pickup &amp; Drop
                details, wallet balance, cashback credits, and payment status.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Information</h2>
            <ul>
              <li>To connect customers with local Khachrod shops and process orders.</li>
              <li>To assign delivery partners and provide real-time order tracking.</li>
              <li>To enable Pickup &amp; Drop courier services and Order By Call support.</li>
              <li>To process Wallet, Cash on Delivery (COD), and online Razorpay payments.</li>
            </ul>
          </section>

          <section>
            <h2>4. Data Security &amp; Retention</h2>
            <p>
              We implement reasonable security measures to protect your information;
              however, no digital system is completely secure. We retain operational and
              order data as needed for service delivery and legal compliance.
            </p>
          </section>

          <section>
            <h2>5. Children’s Privacy</h2>
            <p>Our services are not intended for users under 18 years of age.</p>
          </section>

          <section>
            <h2>6. Jurisdiction</h2>
            <p>
              This Privacy Policy is governed by the laws of India. Any disputes shall
              be subject to courts in Khachrod, Madhya Pradesh.
            </p>
          </section>

          <section>
            <h2>7. Contact Information</h2>
            <p>For any queries or complaints:</p>
            <ul>
              <li>
                Phone:{' '}
                <a href={`tel:+91${CONTACT_PHONE}`}>+91 {CONTACT_PHONE}</a>
              </li>
              <li>
                Email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
