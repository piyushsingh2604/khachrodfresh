import { useEffect, useState } from 'react';
import { PLAY_STORE_URL } from '../data/appData';

export default function PlayStorePopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  const isOpen = visible && !dismissed;

  return (
    <div
      className={`playstore-sheet ${isOpen ? 'is-open' : ''}`}
      role="dialog"
      aria-label="Download Khachrod Fresh on Google Play"
      aria-hidden={!isOpen}
    >
      <div className="playstore-sheet-card">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="playstore-sheet-link"
          aria-label="Install Khachrod Fresh on Google Play"
          tabIndex={isOpen ? 0 : -1}
        >
          <img
            src="./images/playstore-banner.png"
            alt="Google Play — Khachrod Fresh By Apna Khachrod App — Install"
            className="playstore-sheet-img"
            width="2048"
            height="1200"
          />
        </a>
        <button
          type="button"
          className="playstore-sheet-close"
          aria-label="Close download banner"
          tabIndex={isOpen ? 0 : -1}
          onClick={() => setDismissed(true)}
        />
      </div>
    </div>
  );
}
