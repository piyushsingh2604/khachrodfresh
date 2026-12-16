import { useEffect, useState } from 'react';
import { Home, Package, Store } from 'lucide-react';
import { DELIVERY_STEPS } from '../data/appData';

export default function DeliveryAnimation() {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % DELIVERY_STEPS.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const current = DELIVERY_STEPS[stepIdx];
  // Scooter moves cleanly from shop (left) -> pickup -> customer (right)
  const progressMap = [8, 14, 22, 34, 68, 92];
  const scooterLeft = progressMap[stepIdx];

  return (
    <div className="delivery-card" aria-label="How local Khachrod delivery works">
      <div className="delivery-track-row">
        <div className="delivery-node delivery-node--shop">
          <div className="node-icon-box">
            <Store size={14} strokeWidth={2.2} />
          </div>
          <span className="node-label">Local Shop</span>
        </div>

        <div className="delivery-route">
          <div className="route-dashed-line" />
          <div
            className="route-progress-line"
            style={{ width: `${scooterLeft}%` }}
          />
          <div
            className="scooter-runner"
            style={{ left: `${scooterLeft}%` }}
            aria-hidden="true"
          >
            <span className="scooter-pkg">
              <Package size={9} />
            </span>
            <svg
              viewBox="0 0 36 24"
              width="26"
              height="18"
              className="scooter-svg"
            >
              <circle cx="8" cy="19" r="4" fill="#1E1B4B" />
              <circle cx="8" cy="19" r="1.8" fill="#E9D5FF" />
              <circle cx="28" cy="19" r="4" fill="#1E1B4B" />
              <circle cx="28" cy="19" r="1.8" fill="#E9D5FF" />
              <path
                d="M6 17h16l3-7h4l2 5-3 2"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="4" y="9" width="8" height="6" rx="1.5" fill="#6B21A8" />
              <circle cx="19" cy="6" r="2.6" fill="#1E1B4B" />
              <path
                d="M19 9l-2 5h5"
                fill="none"
                stroke="#1E1B4B"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="delivery-node delivery-node--home">
          <div className="node-icon-box node-icon-box--home">
            <Home size={14} strokeWidth={2.2} />
          </div>
          <span className="node-label">Your Home</span>
        </div>
      </div>

      <div className="delivery-status-row">
        <span className="status-dot" aria-hidden="true" />
        <span className="status-step-text">
          <strong>{current.step}/6</strong> · {current.label}
        </span>
      </div>
    </div>
  );
}
