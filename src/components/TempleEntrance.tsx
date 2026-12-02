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
        <div className="cover-glitter" aria-hidden="true" />
        <div className="cover-orbit cover-orbit--one" aria-hidden="true" />
        <div className="cover-orbit cover-orbit--two" aria-hidden="true" />
        <svg className="cover-botanical" viewBox="0 0 360 640" aria-hidden="true">
          <path d="M37 500C73 448 36 397 72 350s-5-95 34-145 1-99 43-150" />
          <path d="M72 353c-25-3-39-22-32-42 22 2 37 17 32 42Zm17-76c-4-23 10-39 29-39 3 21-9 36-29 39Zm28-76c-24-9-31-28-19-45 21 8 30 25 19 45Zm33-72c1-23 17-35 36-29-2 21-16 33-36 29Z" />
          <path d="M323 500c-36-52 1-103-35-150s5-95-34-145-1-99-43-150" />
          <path d="M288 353c25-3 39-22 32-42-22 2-37 17-32 42Zm-17-76c4-23-10-39-29-39-3 21 9 36 29 39Zm-28-76c24-9 31-28 19-45-21 8-30 25-19 45Zm-33-72c-1-23-17-35-36-29 2 21 16 33 36 29Z" />
          <path d="M72 353 40 315m49-38 27-43m1-33-24-42m57-30 30-29M288 353l32-38m-49-38-27-43m-1-33 24-42m-57-30-30-29" />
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
          <p className="cover-invitation">A promise, a beginning,<br />a lifetime of love</p>
          <p className="cover-blessing">With the blessings of our families</p>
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
