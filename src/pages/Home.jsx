import { Mic, PhoneCall, ShoppingBag, Truck, Wallet, Zap } from 'lucide-react';
import DeliveryAnimation from '../components/DeliveryAnimation';
import DownloadButton from '../components/DownloadButton';
import Footer from '../components/Footer';
import Header from '../components/Header';
import PhoneMockup from '../components/PhoneMockup';
import PlayStorePopup from '../components/PlayStorePopup';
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
          <div className="hero-poster-wrap">
            <h1 className="sr-only">
              Khachrod Fresh — खाचरोद तहसील का अपना होम डिलीवरी ऐप
            </h1>
            <img
              src="./images/hero-poster.png"
              alt="Khachrod Fresh — खाचरोद तहसील का अपना होम डिलीवरी ऐप"
              className="hero-poster-img"
              width="1086"
              height="362"
              fetchPriority="high"
            />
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
          <DownloadButton />
          <DeliveryAnimation />
          <ShopLogos />
        </section>
      </main>

      <Footer compact />
      <PlayStorePopup />
    </div>
  );
}
