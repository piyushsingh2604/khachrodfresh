import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, PhoneCall, ShoppingBag, Store, Truck } from 'lucide-react';
import DownloadButton from '../components/DownloadButton';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { GENUINE_SHOPS, SERVICE_AREAS } from '../data/appData';

export default function About() {
  return (
    <div className="subpage-shell">
      <Header />
      <main className="subpage-main">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <article className="legal-card">
          <h1>About Khachrod Fresh</h1>
          <p className="legal-meta">
            Hyperlocal shopping &amp; delivery built for Khachrod and nearby villages.
          </p>

          <section>
            <h2>Built for Khachrod’s Local Market</h2>
            <p>
              Khachrod Fresh is a local digital marketplace and delivery platform
              serving <strong>{SERVICE_AREAS.join(' & ')}</strong>. It brings your
              neighbourhood grocery stores, bakeries, restaurants, sweet shops, and
              daily essentials onto one bilingual (Hindi &amp; English) mobile app.
            </p>
          </section>

          <section className="about-grid">
            <div className="about-feature-box">
              <ShoppingBag size={20} />
              <h3>Instant Shop Orders</h3>
              <p>
                Browse real-time open &amp; closed status, shop timings, and product
                prices from local stores, then choose SuperFast, Early, or Standard
                slot delivery.
              </p>
            </div>
            <div className="about-feature-box">
              <Truck size={20} />
              <h3>Pickup &amp; Drop</h3>
              <p>
                Send parcels or errands across Khachrod and nearby areas with clear
                weight slabs, optional photo remarks, and live status updates.
              </p>
            </div>
            <div className="about-feature-box">
              <PhoneCall size={20} />
              <h3>Order By Call</h3>
              <p>
                Prefer speaking directly? Tap Order By Call right inside the app to
                place your order over a quick phone call.
              </p>
            </div>
            <div className="about-feature-box">
              <Store size={20} />
              <h3>Empowering Local Shops</h3>
              <p>
                Local shopkeepers manage their own catalog, timings, and instant
                wallet settlements while keeping full connection with Khachrod buyers.
              </p>
            </div>
          </section>

          <section>
            <h2>
              <MapPin size={16} style={{ verticalAlign: 'text-bottom' }} /> Featured
              Local Shops on the App
            </h2>
            <div className="about-shops-grid">
              {GENUINE_SHOPS.map((shop) => (
                <div className="about-shop-card" key={shop.name}>
                  <img src={shop.logo} alt={shop.name} width="44" height="44" />
                  <div>
                    <strong>{shop.name}</strong>
                    <span>{shop.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div style={{ marginTop: '1.75rem' }}>
            <DownloadButton showSubtext={false} />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
