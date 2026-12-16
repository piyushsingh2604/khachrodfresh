import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { CONTACT_EMAIL, SUPPORT_PHONE } from '../data/appData';

export default function TermsConditions() {
  return (
    <div className="subpage-shell">
      <Header />
      <main className="subpage-main">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <article className="legal-card">
          <h1>Terms &amp; Conditions</h1>
          <p className="legal-meta">
            Khachrod Fresh Platform · Khachrod, Madhya Pradesh
          </p>

          <section>
            <h2>1. Platform Overview</h2>
            <p>
              Khachrod Fresh connects local customers in Khachrod and nearby villages
              with participating local shopkeepers and delivery partners for grocery,
              food, daily essentials, and local Pickup &amp; Drop deliveries.
            </p>
          </section>

          <section>
            <h2>2. Orders &amp; Shop Availability</h2>
            <ul>
              <li>
                Product availability, prices, opening hours, and minimum order values
                (MOV) are managed by each participating local shop.
              </li>
              <li>
                Delivery charges and applicable platform or packaging charges are shown
                transparently in your cart before order confirmation.
              </li>
              <li>
                Delivery modes (SuperFast, Early, or Standard time slots) depend on
                shop eligibility and rider availability.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Pickup &amp; Drop Service</h2>
            <p>
              Customers using Pickup &amp; Drop must provide accurate pickup and drop
              addresses, weight range, and lawful package contents.
            </p>
          </section>

          <section>
            <h2>4. Payments, Wallet &amp; Cancellations</h2>
            <p>
              Supported payment modes include App Wallet, Cash on Delivery (COD, where
              enabled), and online payments via Razorpay. Eligible refunds and product
              cashbacks are credited in accordance with platform rules.
            </p>
          </section>

          <section>
            <h2>5. Governing Law</h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction in
              Khachrod, Madhya Pradesh.
            </p>
          </section>

          <section>
            <h2>6. Support</h2>
            <p>
              Need help with an order? Call{' '}
              <a href={`tel:+91${SUPPORT_PHONE}`}>+91 {SUPPORT_PHONE}</a> or email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
