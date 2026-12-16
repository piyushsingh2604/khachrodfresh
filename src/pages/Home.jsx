import { Mic, PhoneCall, ShoppingBag, Truck, Wallet, Zap } from 'lucide-react';
import DeliveryAnimation from '../components/DeliveryAnimation';
import DownloadButton from '../components/DownloadButton';
import Footer from '../components/Footer';
import Header from '../components/Header';
import PhoneMockup from '../components/PhoneMockup';
import ShopLogos from '../components/ShopLogos';
import { REAL_FEATURES, SUPPORT_PHONE } from '../data/appData';

const FEATURE_ICONS = {
  delivery: Zap,
  pickup: Truck,
  payments: Wallet,
  easy: Mic,
};

export default function Home() {
  return (
    <div className="landing-shell">
      <div className="bg-mesh" aria-hidden="true" />
      <Header compact />

      <main className="landing-main">
        <section className="hero-copy-col">
          <div className="hero-badge">
            <span className="badge-pulse" aria-hidden="true" />
            <span>Khachrod &amp; Nearby Villages · Bilingual Hindi &amp; English</span>
          </div>

          <h1 className="hero-title">
            Khachrod’s Local Shops,{' '}
            <span className="hero-title-accent">Delivered to Your Door.</span>
          </h1>
          <p className="hero-subtitle">
            Browse real local shops, track your rider live on the map, book Pickup &amp; Drop, or Order By Call.
          </p>

          <div className="feature-pills" aria-label="Verified app features">
            <span className="feature-pill">
              <Zap size={11} aria-hidden="true" /> SuperFast 30m
            </span>
            <span className="feature-pill">
              <Truck size={11} aria-hidden="true" /> Pickup &amp; Drop
            </span>
            <span className="feature-pill">
              <Wallet size={11} aria-hidden="true" /> Wallet &amp; Cashback
            </span>
            <span className="feature-pill">
              <PhoneCall size={11} aria-hidden="true" /> Order By Call
            </span>
          </div>

          <div className="desktop-only-flow">
            <div className="feature-bento-grid" aria-label="Platform highlights">
              {REAL_FEATURES.map((feat) => {
                const Icon = FEATURE_ICONS[feat.id] || ShoppingBag;
                return (
                  <div className="feature-bento-card" key={feat.id}>
                    <div className="bento-icon">
                      <Icon size={15} />
                    </div>
                    <div>
                      <strong>{feat.title}</strong>
                      <span>{feat.desc}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <DeliveryAnimation />
            <ShopLogos />

            <div className="cta-row">
              <DownloadButton />
              <a
                href={`tel:+91${SUPPORT_PHONE}`}
                className="call-order-pill"
                aria-label={`Order by call at ${SUPPORT_PHONE}`}
              >
                <PhoneCall size={15} />
                <span>
                  <small>Order By Call</small>
                  <strong>{SUPPORT_PHONE}</strong>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="hero-phone-col" aria-label="App showcase">
          <PhoneMockup />
        </section>

        <section className="mobile-only-flow">
          <DeliveryAnimation />
          <ShopLogos />
          <DownloadButton />
        </section>
      </main>

      <Footer compact />
    </div>
  );
}
