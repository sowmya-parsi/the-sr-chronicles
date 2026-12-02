import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, ChevronLeft, ChevronRight, ExternalLink, Heart, MapPin, Printer, Share2, Sparkles, Flower2, MapPinned } from 'lucide-react';
import type { InvitationConfig } from '../config/invitationData';
import { createInvitationMessage, venue } from '../config/invitationData';
import { createInvitationShareImage } from '../utils/createInvitationShareImage';
import CountdownTimer from './CountdownTimer';
import LocationQRCode from './LocationQRCode';

interface InvitationCardProps {
  invitation: InvitationConfig;
}

const storyMoments = [
  {
    title: 'A new chapter',
    copy: 'Two hearts, two families, and a lifetime of little moments waiting to unfold.',
    symbol: '✦',
  },
  {
    title: 'Rooted in family',
    copy: 'With the love and blessings of our families, we begin this beautiful journey.',
    symbol: '❧',
  },
  {
    title: 'The beginning of forever',
    copy: 'Come celebrate the first page of a story still being written.',
    symbol: '♡',
  },
];

export default function InvitationCard({ invitation }: InvitationCardProps) {
  const [downloadError, setDownloadError] = useState('');
  const [storyIndex, setStoryIndex] = useState(0);
  const [blessingCount, setBlessingCount] = useState(0);
  const [addressCopied, setAddressCopied] = useState(false);
  const [shareImage, setShareImage] = useState<File | null>(null);
  const [shareImageFailed, setShareImageFailed] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const reduceMotion = useReducedMotion();

  function printCard() {
    setDownloadError('');
    try {
      window.print();
    } catch (printFailure) {
      setDownloadError(`The invitation could not be opened for printing: ${String(printFailure)}`);
    }
  }

  function saveDate() {
    try {
      const start = new Date(venue.isoDate);
      const toCalendarDate = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
      const escapeCalendarText = (value: string) => value
        .replace(/\\/g, '\\\\')
        .replace(/,/g, '\\,')
        .replace(/;/g, '\\;')
        .replace(/\n/g, '\\n');
      const calendar = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//The SR Chronicles//Engagement//EN',
        'BEGIN:VEVENT',
        `UID:${invitation.id}-sowmya-ruthwik-engagement@the-sr-chronicles`,
        `DTSTAMP:${toCalendarDate(new Date())}`,
        `DTSTART:${toCalendarDate(start)}`,
        `SUMMARY:${escapeCalendarText('Engagement Ceremony — Sowmya & Ruthwik')}`,
        `LOCATION:${escapeCalendarText(`${venue.name}, ${venue.address}`)}`,
        `URL:${venue.mapUrl}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');
      const calendarUrl = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = calendarUrl;
      link.download = 'sowmya-ruthwik-engagement.ics';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(calendarUrl), 1_000);
    } catch (calendarFailure) {
      setDownloadError(`The event could not be added to your calendar: ${String(calendarFailure)}`);
    }
  }

  async function copyVenueAddress() {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${venue.address}`);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2_500);
    } catch (clipboardFailure) {
      setDownloadError(`The venue address could not be copied: ${String(clipboardFailure)}`);
    }
  }

  const invitationPath = invitation.id === 'invitation'
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}${invitation.id}`;
  const invitationUrl = new URL(invitationPath, window.location.origin).href;
  const shareMessage = createInvitationMessage(invitation, invitationUrl);
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  useEffect(() => {
    let active = true;
    void createInvitationShareImage(invitation)
      .then((file) => {
        if (active) setShareImage(file);
      })
      .catch((shareImageFailure: unknown) => {
        setShareImageFailed(true);
        console.error('Could not prepare the invitation image for sharing.', shareImageFailure);
      });
    return () => { active = false; };
  }, [invitation]);

  async function shareInvitation() {
    setShareStatus('');
    if (shareImage && navigator.share && navigator.canShare?.({ files: [shareImage] })) {
      try {
        await navigator.share({
          files: [shareImage],
          title: 'Sowmya & Ruthwik — Engagement Invitation',
          text: shareMessage,
        });
        return;
      } catch (shareFailure) {
        if (shareFailure instanceof DOMException && shareFailure.name === 'AbortError') return;
        setDownloadError(`The invitation could not be shared: ${String(shareFailure)}`);
        return;
      }
    }

    if (shareImage) {
      const imageUrl = URL.createObjectURL(shareImage);
      const downloadLink = document.createElement('a');
      downloadLink.href = imageUrl;
      downloadLink.download = shareImage.name;
      downloadLink.click();
      window.setTimeout(() => URL.revokeObjectURL(imageUrl), 1_000);
    }
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
    if (!shareImage) {
      setDownloadError(shareImageFailed
        ? 'WhatsApp opened with the invitation message only because the invitation image could not be created.'
        : 'The invitation image is still being prepared. WhatsApp opened with the invitation message only.');
    } else {
      setShareStatus('The invitation image was downloaded. Attach it in WhatsApp along with the prepared message.');
      window.setTimeout(() => setShareStatus(''), 6_000);
    }
  }
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
  });

  return (
    <main className="invitation-main">
      <motion.article
        id="invitation-card"
        className="invitation-card"
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: reduceMotion ? 0 : 0.15, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="card-frame card-frame--outer" aria-hidden="true" />
        <div className="card-frame card-frame--inner" aria-hidden="true" />
        <div className="invitation-drape" aria-hidden="true">
          <span className="drape-valance" />
          <span className="drape-panel drape-panel--left" />
          <span className="drape-panel drape-panel--right" />
          <span className="drape-tie drape-tie--left" />
          <span className="drape-tie drape-tie--right" />
        </div>
        <svg className="card-vine card-vine--left" viewBox="0 0 72 520" aria-hidden="true">
          <path d="M47 510C20 440 54 386 27 324S55 206 30 148 45 70 21 20" />
          <path d="M25 440c-19-3-25-18-18-31 16 3 24 15 18 31Zm21-68c-1-18 12-28 25-24 0 16-10 26-25 24Zm-24-65c-19-1-26-14-20-28 17 1 25 13 20 28Zm20-68c-1-18 13-27 26-22-1 16-11 25-26 22Zm-22-65c-18-4-23-18-15-31 16 4 22 17 15 31Zm17-62C27 96 36 83 50 84c4 15-4 26-18 28Z" />
          <path d="M24 438 9 412m39-41 22-25m-47-40-18-27m39-41 20-25m-44-42-13-28m30-34 18-21" />
        </svg>
        <svg className="card-vine card-vine--right" viewBox="0 0 72 520" aria-hidden="true">
          <path d="M47 510C20 440 54 386 27 324S55 206 30 148 45 70 21 20" />
          <path d="M25 440c-19-3-25-18-18-31 16 3 24 15 18 31Zm21-68c-1-18 12-28 25-24 0 16-10 26-25 24Zm-24-65c-19-1-26-14-20-28 17 1 25 13 20 28Zm20-68c-1-18 13-27 26-22-1 16-11 25-26 22Zm-22-65c-18-4-23-18-15-31 16 4 22 17 15 31Zm17-62C27 96 36 83 50 84c4 15-4 26-18 28Z" />
          <path d="M24 438 9 412m39-41 22-25m-47-40-18-27m39-41 20-25m-44-42-13-28m30-34 18-21" />
        </svg>
        <span className="card-corner card-corner--tl" aria-hidden="true">❧</span>
        <span className="card-corner card-corner--tr" aria-hidden="true">❧</span>
        <span className="card-corner card-corner--bl" aria-hidden="true">❧</span>
        <span className="card-corner card-corner--br" aria-hidden="true">❧</span>

        <motion.div className="ganesha-wrap" {...reveal(0.1)}>
          <p className="card-mantra" lang="sa">॥ श्री गणेशाय नमः ॥</p>
          <div className="ganesha-mark" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}ganesha-blessing.png`} alt="" />
            <span className="ganesha-spark ganesha-spark--one" aria-hidden="true">✦</span>
            <span className="ganesha-spark ganesha-spark--two" aria-hidden="true">✧</span>
          </div>
        </motion.div>
        <motion.p className="card-theme-title" {...reveal(0.2)}>A New Chapter.<br />A Timeless Promise.</motion.p>
        <motion.p className="card-blessing" {...reveal(0.25)}>
          Some moments are made beautiful by love,<br />
          and unforgettable by the blessings of those we hold dear.
        </motion.p>
        <motion.div className="gold-rule" {...reveal(0.3)}><span>✦</span></motion.div>
        <motion.p className="card-invitation" {...reveal(0.35)}>
          With hearts filled with joy and gratitude,<br />
          we invite you to be part of a cherished beginning as
        </motion.p>
        <motion.div className="couple-names" {...reveal(0.42)}>
          <span>Sowmya</span>
          <i>&</i>
          <span>Ruthwik</span>
        </motion.div>
        <motion.p className="card-promise" {...reveal(0.46)}>
          exchange rings and embark on a beautiful journey of togetherness.
        </motion.p>
        <motion.p className="card-ceremony" {...reveal(0.5)}>The Engagement Ceremony</motion.p>
        <motion.figure className="couple-artwork" {...reveal(0.52)}>
          <img
            src={`${import.meta.env.BASE_URL}couple-illustration.png`}
            alt="A warm illustrated portrait of Sowmya and Ruthwik together"
            loading="lazy"
          />
          <span className="artwork-heart artwork-heart--one" aria-hidden="true">♥</span>
          <span className="artwork-heart artwork-heart--two" aria-hidden="true">✦</span>
          <figcaption>A little glimpse of our happy ever after</figcaption>
        </motion.figure>
        <motion.div className="event-details" {...reveal(0.62)}>
          <div>
            <span className="event-label">The day</span>
            <strong>{venue.formalDate}</strong>
          </div>
          <span className="detail-divider" aria-hidden="true">✦</span>
          <div>
            <span className="event-label">The hour</span>
            <strong>{venue.formalTime}</strong>
          </div>
        </motion.div>
        <motion.div className="card-tools" {...reveal(0.65)}>
          <button className="save-date-button" type="button" onClick={saveDate}>
            <CalendarDays size={14} aria-hidden="true" />
            Add to calendar
          </button>
          <button className="save-date-button" type="button" onClick={printCard}>
            <Printer size={14} aria-hidden="true" />
            Save invitation
          </button>
        </motion.div>
        <motion.div className="card-venue" {...reveal(0.68)}>
          <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <strong>{venue.name}</strong>
            <span>{venue.address}</span>
          </div>
        </motion.div>
        <motion.p className="card-promise card-promise--closing" {...reveal(0.7)}>
          May your presence grace the occasion<br />
          and your blessings make our beginning all the more special.
        </motion.p>
        <motion.p className="card-family" {...reveal(0.73)}>{invitation.parentsHeading}</motion.p>
        <motion.p className="family-signoff" {...reveal(0.76)}>{invitation.regards}</motion.p>
        <motion.div className="lotus-art" aria-hidden="true" {...reveal(0.79)}>
          <svg viewBox="0 0 180 72" role="img">
            <path d="M90 64C77 45 70 27 90 8c20 19 13 37 0 56Z" />
            <path d="M87 64C63 51 46 35 50 22c20 3 33 17 40 42ZM93 64c24-13 41-29 37-42-20 3-33 17-40 42Z" />
            <path d="M82 64C55 59 34 47 28 37c22-4 42 5 59 28ZM98 64c27-5 48-17 54-27-22-4-42 5-59 28Z" />
            <path d="M58 67h64M70 71h40" />
            <circle cx="90" cy="63" r="3" />
          </svg>
        </motion.div>
        <motion.div className="card-bottom" {...reveal(0.82)}>
          <LocationQRCode compact />
        </motion.div>
      </motion.article>

      <motion.section className="below-card" {...reveal(0.12)}>
        <CountdownTimer />
        <section id="our-story" className="storybook-section" aria-labelledby="story-title">
          <div className="section-heading">
            <span className="section-flourish" aria-hidden="true">❧</span>
            <div>
              <p className="eyebrow">A little note from us</p>
              <h2 id="story-title">Our story <span>so far</span></h2>
            </div>
            <span className="section-flourish section-flourish--right" aria-hidden="true">❧</span>
          </div>
          <div className="story-card" aria-live="polite">
            <span className="story-art" aria-hidden="true">{storyMoments[storyIndex].symbol}</span>
            <span className="story-count">0{storyIndex + 1} <i>/</i> 0{storyMoments.length}</span>
            <h3>{storyMoments[storyIndex].title}</h3>
            <p>{storyMoments[storyIndex].copy}</p>
            <div className="story-controls">
              <button
                type="button"
                aria-label="Previous story note"
                onClick={() => setStoryIndex((index) => (index + storyMoments.length - 1) % storyMoments.length)}
              >
                <ChevronLeft size={18} />
              </button>
              <div className="story-dots" aria-label={`Story note ${storyIndex + 1} of ${storyMoments.length}`}>
                {storyMoments.map((moment, index) => (
                  <button
                    key={moment.title}
                    className={index === storyIndex ? 'story-dot story-dot--active' : 'story-dot'}
                    type="button"
                    aria-label={`Show story note ${index + 1}`}
                    aria-current={index === storyIndex ? 'step' : undefined}
                    onClick={() => setStoryIndex(index)}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next story note"
                onClick={() => setStoryIndex((index) => (index + 1) % storyMoments.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        <section id="our-families" className="families-section" aria-labelledby="families-title">
          <div className="section-heading">
            <span className="section-flourish" aria-hidden="true">❧</span>
            <div>
              <p className="eyebrow">With all our love</p>
              <h2 id="families-title">Our families</h2>
            </div>
            <span className="section-flourish section-flourish--right" aria-hidden="true">❧</span>
          </div>
          <div className="family-cards">
            <article className="family-card family-card--bride">
              <span className="family-card-flower" aria-hidden="true">✿</span>
              <p>The bride</p>
              <h3>Sowmya</h3>
              <span className="family-relation">Daughter of</span>
              <div className="family-card-rule"><span>♡</span></div>
              <ul>
                <li>Parsi Laxmi Prasad</li>
                <li>Parsi Subhashini</li>
              </ul>
            </article>
            <article className="family-card family-card--groom">
              <span className="family-card-flower" aria-hidden="true">✿</span>
              <p>The groom</p>
              <h3>Ruthwik</h3>
              <span className="family-relation">Son of</span>
              <div className="family-card-rule"><span>♡</span></div>
              <ul>
                <li>Uppali Vijaya</li>
              </ul>
            </article>
          </div>
        </section>

        <div id="venue" className="venue-panel">
          <div className="venue-copy">
            <p className="eyebrow">The special day</p>
            <h2>Let’s celebrate<br /><em>together</em></h2>
            <p className="venue-name">{venue.name}</p>
            <p>{venue.address}</p>
            <button className="copy-address" type="button" onClick={copyVenueAddress}>
              {addressCopied ? 'Address copied ✓' : 'Copy venue address'}
            </button>
            <p className="venue-time">{venue.date}<br />at {venue.time}</p>
            <a className="maps-link" href={venue.mapUrl} target="_blank" rel="noreferrer">
              <MapPin size={16} /> Open Google Maps <ExternalLink size={14} />
            </a>
          </div>
          <LocationQRCode />
        </div>
        <section id="blessings" className="blessings-garden" aria-labelledby="blessings-title">
          <div className="section-heading">
            <span className="section-flourish" aria-hidden="true">❧</span>
            <div>
              <h2 id="blessings-title">Let Your Blessings Blossom</h2>
              <p className="blessings-intro">Touch the lotus and leave a little blessing for us.</p>
            </div>
            <span className="section-flourish section-flourish--right" aria-hidden="true">❧</span>
          </div>
          <div className="lotus-pond">
            <span className="pond-hill pond-hill--left" aria-hidden="true" />
            <span className="pond-hill pond-hill--right" aria-hidden="true" />
            <button
              className={`pond-lotus${blessingCount > 0 ? ' pond-lotus--bloomed' : ''}`}
              type="button"
              onClick={() => setBlessingCount((count) => count + 1)}
              aria-label="Offer a blessing for Sowmya and Ruthwik"
            >
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path d="M32 43C21 31 22 17 32 8c10 9 11 23 0 35Z" />
                <path d="M29 43C15 36 10 25 14 17c10 3 16 12 18 26Zm6 0c14-7 19-18 15-26-10 3-16 12-18 26Z" />
                <path d="M25 44C12 43 5 35 6 28c10 0 19 5 26 17Zm14 0c13-1 20-9 19-16-10 0-19 5-26 17Z" />
                <path d="M16 49c9 4 23 4 32 0M22 54c6 2 14 2 20 0" />
              </svg>
            </button>
            {blessingCount > 0 && (
              <span className="petal-burst" key={blessingCount} aria-hidden="true">
                <i>✿</i><i>✿</i><i>♥</i><i>✿</i><i>✿</i>
              </span>
            )}
            <div className="pond-message">
              <p>May every petal carry a wish for a lifetime of love.</p>
              <span aria-live="polite">{blessingCount > 0 ? 'A little joy has bloomed for the couple' : 'May love and joy bloom all around'}</span>
            </div>
          </div>
        </section>
        <footer className="closing-note">
          <Heart size={17} fill="currentColor" aria-hidden="true" />
          <p>Two hearts. One promise. A lifetime of togetherness.</p>
        </footer>
      </motion.section>
      <nav className="bottom-nav" aria-label="Invitation sections">
        <a href="#our-story"><Sparkles size={16} /><span>Story</span></a>
        <a href="#our-families"><Heart size={16} /><span>Families</span></a>
        <a href="#event-countdown"><CalendarDays size={16} /><span>Day</span></a>
        <a href="#venue"><MapPinned size={16} /><span>Venue</span></a>
        <a href="#blessings"><Flower2 size={16} /><span>Blessings</span></a>
        <button type="button" onClick={() => void shareInvitation()} aria-label="Share invitation with image">
          <Share2 size={16} /><span>Share</span>
        </button>
      </nav>
      {downloadError && <p className="action-error" role="alert">{downloadError}</p>}
      {shareStatus && <p className="share-status" role="status">{shareStatus}</p>}
    </main>
  );
}
