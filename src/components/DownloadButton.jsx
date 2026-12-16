import { PLAY_STORE_URL } from '../data/appData';

export default function DownloadButton({ showSubtext = true }) {
  return (
    <div className="cta-wrap">
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="playstore-btn"
        aria-label="Download Khachrod Fresh on Google Play"
      >
        <span className="playstore-glow" aria-hidden="true" />
        <svg
          className="playstore-icon"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M3.6 1.8C3.2 2.2 3 2.8 3 3.6v16.8c0 .8.2 1.4.6 1.8l.1.1 9.4-9.4v-.2L3.7 1.7l-.1.1z"
          />
          <path
            fill="#34A853"
            d="M16.2 15.8l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1z"
          />
          <path
            fill="#FBBC05"
            d="M16.3 15.7L13.1 12.5 3.6 22c.4.4 1 .4 1.8 0l10.9-6.3z"
          />
          <path
            fill="#EA4335"
            d="M16.3 8.3L5.4 2C4.6 1.6 4 1.6 3.6 2l9.5 9.5 3.2-3.2z"
          />
        </svg>
        <span className="playstore-copy">
          <span className="playstore-kicker">GET IT ON</span>
          <span className="playstore-title">Download on Google Play</span>
        </span>
      </a>
      {showSubtext && (
        <p className="cta-subtext">Your local shops, just a tap away.</p>
      )}
    </div>
  );
}
