import { CheckCircle2 } from 'lucide-react';
import { GENUINE_SHOPS } from '../data/appData';

export default function ShopLogos() {
  const items = [...GENUINE_SHOPS, ...GENUINE_SHOPS];

  return (
    <div className="shops-trust-block" aria-label="Genuine Khachrod local shops on the app">
      <div className="shops-trust-header">
        <CheckCircle2 size={12} className="trust-check" aria-hidden="true" />
        <span>Real Khachrod Shops on the App</span>
      </div>
      <div className="shops-marquee-viewport">
        <div className="shops-marquee-track">
          {items.map((shop, idx) => (
            <div className="shop-chip" key={`${shop.name}-${idx}`}>
              <img
                src={shop.logo}
                alt={shop.name}
                className="shop-chip-logo"
                width="24"
                height="24"
                loading="eager"
                decoding="async"
              />
              <span className="shop-chip-name">{shop.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
