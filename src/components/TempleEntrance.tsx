interface TempleEntranceProps {
  isOpen: boolean;
  onOpen: () => void;
  invitationLabel: string;
}

export default function TempleEntrance({
  isOpen,
  onOpen,
  invitationLabel,
}: TempleEntranceProps) {
  return (
    <section className={`entrance ${isOpen ? 'entrance--open' : ''}`} aria-label="Invitation cover">
      <div className="classic-cover">
        <div className="door-cover" aria-hidden="true">
          <div className="door-cover-panel door-cover-panel--left">
            <svg className="door-botanical" viewBox="0 0 180 560">
              <path d="M25 500C110 420 24 340 115 260S55 115 150 45" />
              <path d="M74 454C35 447 23 417 29 397c28 4 43 23 45 45ZM51 374c-32-12-37-38-25-57 26 12 36 34 25 57ZM84 319c-6-31 13-52 37-54 4 28-10 48-37 54ZM69 246c-30-10-38-35-27-56 26 10 38 31 27 56ZM96 185c-3-31 18-51 41-49 2 28-13 47-41 49ZM112 111c-24-20-24-47-7-63 21 18 26 41 7 63Z" />
              <path d="M27 500h126" />
              <circle cx="27" cy="500" r="4" />
            </svg>
            <span className="door-panel-mark">S</span>
          </div>
          <div className="door-cover-panel door-cover-panel--right">
            <svg className="door-botanical" viewBox="0 0 180 560">
              <path d="M25 500C110 420 24 340 115 260S55 115 150 45" />
              <path d="M74 454C35 447 23 417 29 397c28 4 43 23 45 45ZM51 374c-32-12-37-38-25-57 26 12 36 34 25 57ZM84 319c-6-31 13-52 37-54 4 28-10 48-37 54ZM69 246c-30-10-38-35-27-56 26 10 38 31 27 56ZM96 185c-3-31 18-51 41-49 2 28-13 47-41 49ZM112 111c-24-20-24-47-7-63 21 18 26 41 7 63Z" />
              <path d="M27 500h126" />
              <circle cx="27" cy="500" r="4" />
            </svg>
            <span className="door-panel-mark">R</span>
          </div>
          <span className="door-seam" />
        </div>
        <div className="cover-seal">
          <div className="cover-seal-frame" aria-hidden="true" />
          <img
            className="cover-ganesha"
            src={`${import.meta.env.BASE_URL}ganesha-blessing.png`}
            alt=""
            aria-hidden="true"
          />
          <span className="cover-kicker">{invitationLabel}</span>
          <span className="cover-monogram">S <i>&amp;</i> R</span>
          <h1>Sowmya <i>&amp;</i><br />Ruthwik</h1>
          <span className="cover-date">12 · 12 · 2026</span>
          <button className="open-button" type="button" onClick={onOpen}>
            <span aria-hidden="true">✦</span> Open our invitation <span aria-hidden="true">✦</span>
          </button>
        </div>
      </div>
      <span className="cover-bottom-note">A beautiful celebration awaits…</span>
    </section>
  );
}
