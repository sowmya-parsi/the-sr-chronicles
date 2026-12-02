interface TempleEntranceProps {
  isOpen: boolean;
  onOpen: () => void;
  onSkip: () => void;
  invitationLabel: string;
}

export default function TempleEntrance({
  isOpen,
  onOpen,
  onSkip,
  invitationLabel,
}: TempleEntranceProps) {
  return (
    <section className={`entrance ${isOpen ? 'entrance--open' : ''}`} aria-label="Invitation cover">
      <div className="classic-cover">
        <div className="cover-light" aria-hidden="true" />
        <div className="cover-glitter" aria-hidden="true" />
        <svg className="cover-floral-arch" viewBox="0 0 500 760" aria-hidden="true">
          <path className="arch-outline" d="M55 748V315C55 164 137 54 250 54s195 110 195 261v433" />
          <path className="arch-outline arch-outline--inner" d="M76 748V319c0-134 71-243 174-243s174 109 174 243v429" />
          <path className="arch-leaf" d="M94 619c-28-2-42-19-36-39 24 1 40 15 36 39Zm27-81c-25-8-33-28-20-45 22 7 32 25 20 45Zm26-84c-27-4-39-22-30-41 24 3 38 20 30 41Zm28-84c-24-10-29-31-15-46 21 9 29 28 15 46Zm29-80c-26-8-34-28-21-46 23 8 33 27 21 46Z" />
          <path className="arch-leaf" d="M406 619c28-2 42-19 36-39-24 1-40 15-36 39Zm-27-81c25-8 33-28 20-45-22 7-32 25-20 45Zm-26-84c27-4 39-22 30-41-24 3-38 20-30 41Zm-28-84c24-10 29-31 15-46-21 9-29 28-15 46Zm-29-80c26-8 34-28 21-46-23 8-33 27-21 46Z" />
          <g className="arch-bloom">
            <path d="M250 85c-14-17-12-34 0-45 12 11 14 28 0 45Zm-4-2c-20-9-27-24-20-38 17 7 25 20 20 38Zm8 0c20-9 27-24 20-38-17 7-25 20-20 38Zm-3 3h-2" />
            <circle cx="250" cy="87" r="4" />
          </g>
          <g className="arch-bloom arch-bloom--side">
            <path d="M99 526c-10-12-9-24 0-32 9 8 10 20 0 32Zm-3-1c-14-6-19-17-14-27 12 5 18 14 14 27Zm6 0c14-6 19-17 14-27-12 5-18 14-14 27Z" />
            <circle cx="99" cy="527" r="3" />
          </g>
          <g className="arch-bloom arch-bloom--side arch-bloom--right">
            <path d="M401 526c-10-12-9-24 0-32 9 8 10 20 0 32Zm-3-1c-14-6-19-17-14-27 12 5 18 14 14 27Zm6 0c14-6 19-17 14-27-12 5-18 14-14 27Z" />
            <circle cx="401" cy="527" r="3" />
          </g>
        </svg>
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
          <p className="cover-invitation">A New Chapter.<br />A Timeless Promise.</p>
          <p className="cover-blessing">With the blessings of our families</p>
          <span className="cover-date">SATURDAY <i>·</i> 12 DECEMBER 2026 <i>·</i> 12:30 PM</span>
          <button className="open-button" type="button" onClick={onOpen}>
            <span>Enter our celebration</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" /></svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <button className="skip-intro-button" type="button" onClick={onSkip}>
          Skip the opening <span aria-hidden="true">→</span>
        </button>
      )}
    </section>
  );
}
