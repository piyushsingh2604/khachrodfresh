import { useEffect, useState } from 'react';
import { APP_SCREENS, PRODUCT_STICKERS } from '../data/appData';

export default function PhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [preloadRest, setPreloadRest] = useState(false);

  useEffect(() => {
    const warmTimer = setTimeout(() => setPreloadRest(true), 250);
    return () => clearTimeout(warmTimer);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APP_SCREENS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentScreen = APP_SCREENS[activeIndex];

  return (
    <div
      className="phone-stage"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="phone-aurora-ring" aria-hidden="true" />
      <div className="phone-ambient-glow" aria-hidden="true" />

      {PRODUCT_STICKERS.map((sticker) => (
        <div
          key={sticker.name}
          className={`product-sticker ${sticker.pos}`}
          aria-hidden="true"
        >
          <img
            src={sticker.src}
            alt=""
            width="44"
            height="44"
            loading="eager"
            decoding="async"
          />
        </div>
      ))}

      <div className="phone-3d-wrapper">
        <div
          className="phone-frame"
          role="region"
          aria-label="Khachrod Fresh App Preview"
          onClick={() => setActiveIndex((prev) => (prev + 1) % APP_SCREENS.length)}
        >
          <div className="phone-side-btn phone-btn-vol-up" aria-hidden="true" />
          <div className="phone-side-btn phone-btn-vol-down" aria-hidden="true" />
          <div className="phone-side-btn phone-btn-power" aria-hidden="true" />

          <div className="phone-screen">
            <div className="phone-punch-hole" aria-hidden="true" />
            {APP_SCREENS.map((screen, idx) => {
              if (idx !== 0 && !preloadRest && idx !== activeIndex) return null;
              return (
                <img
                  key={screen.id}
                  src={screen.src}
                  alt={`Khachrod Fresh ${screen.caption} screen`}
                  className={`phone-screenshot ${idx === activeIndex ? 'is-visible' : ''}`}
                  loading="eager"
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                />
              );
            })}
            <div className="phone-glare" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="screen-switcher" role="tablist" aria-label="App screen previews">
        {APP_SCREENS.map((screen, idx) => (
          <button
            key={screen.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`screen-pill ${idx === activeIndex ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            title={screen.caption}
          >
            {screen.label}
          </button>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">
        Showing {currentScreen.caption}
      </span>
    </div>
  );
}
