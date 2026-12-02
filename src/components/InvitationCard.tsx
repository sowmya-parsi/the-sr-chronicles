import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Heart, MapPin, Printer, Share2 } from 'lucide-react';
import type { InvitationConfig } from '../config/invitationData';
import { createInvitationMessage, venue } from '../config/invitationData';
import CountdownTimer from './CountdownTimer';
import LocationQRCode from './LocationQRCode';

interface InvitationCardProps {
  invitation: InvitationConfig;
}

export default function InvitationCard({ invitation }: InvitationCardProps) {
  const [downloadError, setDownloadError] = useState('');
  const reduceMotion = useReducedMotion();

  function printCard() {
    setDownloadError('');
    try {
      window.print();
    } catch (printFailure) {
      setDownloadError(`The invitation could not be opened for printing: ${String(printFailure)}`);
    }
  }

  const invitationUrl = new URL(`${import.meta.env.BASE_URL}${invitation.id}`, window.location.origin).href;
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
        <span className="card-corner card-corner--tl" aria-hidden="true">❧</span>
        <span className="card-corner card-corner--tr" aria-hidden="true">❧</span>
        <span className="card-corner card-corner--bl" aria-hidden="true">❧</span>
        <span className="card-corner card-corner--br" aria-hidden="true">❧</span>

        <motion.div className="ganesha-mark" aria-label="Auspicious floral motif" {...reveal(0.1)}>
          <span className="ganesha-halo">✳</span>
          <span className="ganesha-symbol">ॐ</span>
          <span className="ganesha-submark">❧ &nbsp; ✦ &nbsp; ❧</span>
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
        <div className="venue-panel">
          <div className="venue-copy">
            <p className="eyebrow">Gather with us</p>
            <h2>Meet us in<br /><em>Amistapur</em></h2>
            <p className="venue-name">{venue.name}</p>
            <p>{venue.address}</p>
            <p className="venue-time">{venue.date}<br />at {venue.time}</p>
            <a className="maps-link" href={venue.mapUrl} target="_blank" rel="noreferrer">
              <MapPin size={16} /> Open Google Maps <ExternalLink size={14} />
            </a>
          </div>
        </div>
        <footer className="family-footer">
          <Heart size={14} fill="currentColor" aria-hidden="true" />
          <span>Made with love by {invitation.regards}</span>
        </footer>
      </motion.section>
      <div className="action-bar" aria-label="Invitation actions">
        <a className="action-button action-button--share" href={shareUrl} target="_blank" rel="noreferrer">
          <Share2 size={16} /> <span>Share invitation</span>
        </a>
        <button className="action-button" type="button" onClick={printCard}>
          <Printer size={16} /> <span>Print / Save PDF</span>
        </button>
      </div>
      {downloadError && <p className="action-error" role="alert">{downloadError}</p>}
    </main>
  );
}
