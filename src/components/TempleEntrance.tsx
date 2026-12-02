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
        <div className="temple-backdrop" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}temple-open-background.jpg`} alt="" />
        </div>
        <div className="cover-copy">
          <div className="cover-ganesha-wrap">
            <img
              className="cover-ganesha"
              src={`${import.meta.env.BASE_URL}ganesha-blessing.png`}
              alt=""
              aria-hidden="true"
            />
          </div>
          <span className="cover-kicker">{invitationLabel}</span>
          <h1><span>Sowmya</span><i>&amp;</i><span>Ruthwik</span></h1>
          <div className="cover-divider" aria-hidden="true"><span>✦</span></div>
          <p className="cover-invitation">With the blessings of our families,<br />please join us for our engagement</p>
          <span className="cover-date">SATURDAY <i>·</i> 12 DECEMBER 2026 <i>·</i> 12:30 PM</span>
          <button className="open-button" type="button" onClick={onOpen}>
            <span>Open the invitation</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
