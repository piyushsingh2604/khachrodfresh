import { PhoneCall, ShoppingBag, Truck } from 'lucide-react';
import DeliveryAnimation from '../components/DeliveryAnimation';
import DownloadButton from '../components/DownloadButton';
import Footer from '../components/Footer';
import Header from '../components/Header';
import PhoneMockup from '../components/PhoneMockup';
import ShopLogos from '../components/ShopLogos';

export default function Home() {
  return (
    <div className="landing-shell">
      <div className="bg-mesh" aria-hidden="true" />
      <Header compact />

      <main className="landing-main">
        <section className="hero-copy-col">
          <h1 className="hero-title">
            Khachrod’s Local Shops,{' '}
            <span className="hero-title-accent">Delivered to Your Door.</span>
          </h1>
          <p className="hero-subtitle">
            Order groceries &amp; food from trusted Khachrod stores, book Pickup &amp; Drop, or Order By Call.
          </p>

          <div className="feature-pills" aria-label="App services">
            <span className="feature-pill">
              <ShoppingBag size={11} aria-hidden="true" /> Instant Order
            </span>
            <span className="feature-pill">
              <Truck size={11} aria-hidden="true" /> Pickup &amp; Drop
            </span>
            <span className="feature-pill">
              <PhoneCall size={11} aria-hidden="true" /> Order By Call
            </span>
          </div>

          <div className="desktop-only-flow">
            <DeliveryAnimation />
            <ShopLogos />
            <DownloadButton />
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
