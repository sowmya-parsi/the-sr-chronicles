import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, ChevronLeft, ChevronRight, ExternalLink, Heart, MapPin, Printer, Share2, Sparkles, Flower2, MapPinned } from 'lucide-react';
import type { InvitationConfig } from '../config/invitationData';
import { createInvitationMessage, venue } from '../config/invitationData';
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
  const [blessingRevealed, setBlessingRevealed] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);
  const [heartsSent, setHeartsSent] = useState(0);
  const [gardenMessage, setGardenMessage] = useState('');
  const [sentBlessings, setSentBlessings] = useState<string[]>([]);
  const [familyBlessings, setFamilyBlessings] = useState<string[]>([]);
  const [addressCopied, setAddressCopied] = useState(false);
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

  function addBlessing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = gardenMessage.trim();
    if (!message) return;
    setSentBlessings((blessings) => [message, ...blessings].slice(0, 3));
    setGardenMessage('');
  }

  const invitationPath = invitation.id === 'invitation'
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}${invitation.id}`;
  const invitationUrl = new URL(invitationPath, window.location.origin).href;
  const shareMessage = createInvitationMessage(invitation, invitationUrl);
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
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
          <button
            className={`ganesha-mark${blessingRevealed ? ' ganesha-mark--blessed' : ''}`}
            type="button"
            aria-label={blessingRevealed ? 'Hide Lord Ganesha blessing' : 'Reveal Lord Ganesha blessing'}
            aria-expanded={blessingRevealed}
            onClick={() => setBlessingRevealed((revealed) => !revealed)}
          >
            <img src={`${import.meta.env.BASE_URL}ganesha-blessing.png`} alt="Ganesha with lotus and floral ornaments" />
            <span className="ganesha-spark ganesha-spark--one" aria-hidden="true">✦</span>
            <span className="ganesha-spark ganesha-spark--two" aria-hidden="true">✧</span>
          </button>
          <p className={`blessing-note${blessingRevealed ? ' blessing-note--visible' : ''}`} aria-live="polite">
            {blessingRevealed ? 'May Lord Ganesha bless this new beginning' : 'Tap for a blessing'}
          </p>
        </motion.div>
        <motion.p className="card-blessing" {...reveal(0.2)}>With the blessings of our families</motion.p>
        <motion.div className="gold-rule" {...reveal(0.28)}><span>✦</span></motion.div>
        <motion.p className="card-invitation" {...reveal(0.35)}>
          Together with our families,<br />we joyfully invite you to our
        </motion.p>
        <motion.p className="card-ceremony" {...reveal(0.4)}>Engagement Ceremony</motion.p>
        <motion.div className="couple-names" {...reveal(0.48)}>
          <span>Sowmya</span>
          <i>&</i>
          <span>Ruthwik</span>
        </motion.div>
        <motion.p className="card-family" {...reveal(0.52)}>{invitation.parentsHeading}</motion.p>
        <motion.div className="parents-list" {...reveal(0.56)}>
          {invitation.parents.map((parent) => <span key={parent}>{parent}</span>)}
        </motion.div>
        <motion.div className="event-details" {...reveal(0.62)}>
          <div>
            <span className="event-label">The day</span>
            <strong>{venue.date}</strong>
          </div>
          <span className="detail-divider" aria-hidden="true">✦</span>
          <div>
            <span className="event-label">The hour</span>
            <strong>{venue.time}</strong>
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
        <motion.div className="lotus-art" aria-hidden="true" {...reveal(0.72)}>
          <svg viewBox="0 0 180 72" role="img">
            <path d="M90 64C77 45 70 27 90 8c20 19 13 37 0 56Z" />
            <path d="M87 64C63 51 46 35 50 22c20 3 33 17 40 42ZM93 64c24-13 41-29 37-42-20 3-33 17-40 42Z" />
            <path d="M82 64C55 59 34 47 28 37c22-4 42 5 59 28ZM98 64c27-5 48-17 54-27-22-4-42 5-59 28Z" />
            <path d="M58 67h64M70 71h40" />
            <circle cx="90" cy="63" r="3" />
          </svg>
        </motion.div>
        <motion.div className="card-bottom" {...reveal(0.8)}>
          <p className="card-regards">With love &amp; best wishes<br /><strong>{invitation.regards}</strong></p>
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
            <article
              className={`family-card family-card--bride${familyBlessings.includes('bride') ? ' family-card--blessed' : ''}`}
            >
              <span className="family-card-flower" aria-hidden="true">✿</span>
              <p>The bride</p>
              <h3>Sowmya</h3>
              <span className="family-relation">Daughter of</span>
              <div className="family-card-rule"><span>♡</span></div>
              <ul>
                <li>Parsi Laxmi Prasad</li>
                <li>Parsi Subhashini</li>
              </ul>
              <button
                className="family-card-trigger"
                type="button"
                onClick={() => setFamilyBlessings((blessings) => blessings.includes('bride') ? blessings.filter((family) => family !== 'bride') : [...blessings, 'bride'])}
                aria-pressed={familyBlessings.includes('bride')}
                aria-label={familyBlessings.includes('bride') ? 'Remove blessing from Sowmya’s family' : 'Send a blessing to Sowmya’s family'}
              />
              <span className="family-card-blessing" aria-live="polite">{familyBlessings.includes('bride') ? 'Blessings received ✨' : 'Tap anywhere to send a blessing'}</span>
            </article>
            <article
              className={`family-card family-card--groom${familyBlessings.includes('groom') ? ' family-card--blessed' : ''}`}
            >
              <span className="family-card-flower" aria-hidden="true">✿</span>
              <p>The groom</p>
              <h3>Ruthwik</h3>
              <span className="family-relation">Son of</span>
              <div className="family-card-rule"><span>♡</span></div>
              <ul>
                <li>Uppali Vijaya</li>
              </ul>
              <button
                className="family-card-trigger"
                type="button"
                onClick={() => setFamilyBlessings((blessings) => blessings.includes('groom') ? blessings.filter((family) => family !== 'groom') : [...blessings, 'groom'])}
                aria-pressed={familyBlessings.includes('groom')}
                aria-label={familyBlessings.includes('groom') ? 'Remove blessing from Ruthwik’s family' : 'Send a blessing to Ruthwik’s family'}
              />
              <span className="family-card-blessing" aria-live="polite">{familyBlessings.includes('groom') ? 'Blessings received ✨' : 'Tap anywhere to send a blessing'}</span>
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
              <p className="eyebrow">A little love goes a long way</p>
              <h2 id="blessings-title">Send your blessings</h2>
            </div>
            <span className="section-flourish section-flourish--right" aria-hidden="true">❧</span>
          </div>
          <div className="lotus-pond">
            <span className="pond-hill pond-hill--left" aria-hidden="true" />
            <span className="pond-hill pond-hill--right" aria-hidden="true" />
            <button
              className={`pond-lotus pond-lotus--one${heartsSent > 0 ? ' pond-lotus--bloomed' : ''}`}
              type="button"
              onClick={() => setHeartsSent((count) => count + 1)}
              aria-label="Tap the lotus to send a blessing"
            >
              <Flower2 size={37} />
            </button>
            <button
              className={`pond-lotus pond-lotus--two${heartsSent > 1 ? ' pond-lotus--bloomed' : ''}`}
              type="button"
              onClick={() => setHeartsSent((count) => count + 1)}
              aria-label="Tap the second lotus to send a blessing"
            >
              <Flower2 size={30} />
            </button>
            {heartsSent > 0 && (
              <span className="petal-burst" key={heartsSent} aria-hidden="true">
                <i>✿</i><i>✿</i><i>♥</i><i>✿</i><i>✿</i>
              </span>
            )}
            <div className="pond-message">
              <p>{heartsSent > 0 ? 'Your blessings mean the world to us!' : 'Tap a lotus to send your love'}</p>
              <span aria-live="polite">{heartsSent > 0 ? `${heartsSent} blessing${heartsSent === 1 ? '' : 's'} sent with love` : 'May love and joy bloom all around'}</span>
            </div>
            {sentBlessings.length > 0 && (
              <div className="blessing-notes" aria-live="polite">
                {sentBlessings.map((blessing, index) => <p key={`${blessing}-${index}`}>“{blessing}” <Heart size={12} fill="currentColor" /></p>)}
              </div>
            )}
          </div>
          <form className="blessing-form" onSubmit={addBlessing}>
            <label className="sr-only" htmlFor="guest-blessing">Write a short blessing</label>
            <input
              id="guest-blessing"
              value={gardenMessage}
              onChange={(event) => setGardenMessage(event.target.value)}
              maxLength={120}
              placeholder="Write a little blessing…"
            />
            <button type="submit" disabled={!gardenMessage.trim()} aria-label="Add blessing">
              <Heart size={16} />
            </button>
          </form>
          <p className="garden-note">Your note is shown only during this visit and isn’t saved or sent.</p>
        </section>
        <footer className="closing-note">
          <Heart size={17} fill="currentColor" aria-hidden="true" />
          <p>Your Presence &amp; Blessings Will Make Our Celebration Complete.</p>
          <span>With best regards,</span>
          <strong>Parsi and Family<br />Uppali and Family</strong>
        </footer>
      </motion.section>
      <nav className="bottom-nav" aria-label="Invitation sections">
        <a href="#our-story"><Sparkles size={16} /><span>Story</span></a>
        <a href="#our-families"><Heart size={16} /><span>Families</span></a>
        <a href="#event-countdown"><CalendarDays size={16} /><span>Day</span></a>
        <a href="#venue"><MapPinned size={16} /><span>Venue</span></a>
        <a href="#blessings"><Flower2 size={16} /><span>Love</span></a>
        <a href={shareUrl} target="_blank" rel="noreferrer" aria-label="Share invitation on WhatsApp">
          <Share2 size={16} /><span>Share</span>
        </a>
      </nav>
      {downloadError && <p className="action-error" role="alert">{downloadError}</p>}
    </main>
  );
}
