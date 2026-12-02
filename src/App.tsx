import { useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { invitations, type InvitationId } from './config/invitationData';
import InvitationCard from './components/InvitationCard';
import TempleEntrance from './components/TempleEntrance';

function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <main className="home-page">
      <div className="home-glow" aria-hidden="true" />
      <div className="home-frame" aria-hidden="true" />
      <header className="home-brand"><span>✦</span> THE SR CHRONICLES <span>✦</span></header>
      <motion.div
        className="home-content"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
      >
        <p className="eyebrow">Two families · One beautiful beginning</p>
        <h1>Sowmya <em>&</em><br />Ruthwik</h1>
        <div className="home-divider"><span>✦</span></div>
        <p className="home-subtitle">With joy in our hearts, we invite you<br />to celebrate our engagement.</p>
        <span className="home-date">12 · 12 · 2026</span>
        <p className="choose-label">Choose your invitation</p>
        <div className="invitation-choices">
          <Link to="/bride" className="choice-card">
            <span className="choice-number">01</span>
            <span className="choice-title">From the bride’s family</span>
            <span className="choice-family">Sowmya &amp; family</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/groom" className="choice-card">
            <span className="choice-number">02</span>
            <span className="choice-title">From the groom’s family</span>
            <span className="choice-family">Ruthwik &amp; family</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
      <span className="home-flower home-flower--left" aria-hidden="true">✿</span>
      <span className="home-flower home-flower--right" aria-hidden="true">✿</span>
      <span className="home-footer">A day to remember, a beginning to cherish</span>
    </main>
  );
}

function InvitationPage({ invitationId }: { invitationId: InvitationId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const reduceMotion = useReducedMotion();
  const invitation = invitations[invitationId];
  const location = useLocation();

  function openDoors() {
    if (isOpen) return;
    setIsOpen(true);
    window.setTimeout(() => {
      setShowCard(true);
      window.setTimeout(() => {
        document.getElementById('invitation-card')?.scrollIntoView({
          behavior: reduceMotion ? 'instant' : 'smooth',
          block: 'start',
        });
      }, 150);
    }, reduceMotion ? 0 : 1_800);
  }

  function replay() {
    setShowCard(false);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  return (
    <div className="invitation-page">
      <Link to="/" className="back-home"><ArrowLeft size={15} /> <span>All invitations</span></Link>
      <TempleEntrance
        isOpen={isOpen}
        onOpen={openDoors}
        invitationLabel={invitation.familyLabel}
      />
      {showCard && (
        <button className="replay-button" type="button" onClick={replay}>
          <RotateCcw size={14} /> Replay the reveal
        </button>
      )}
      {isOpen && (
        <div className="petal-layer" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => <span key={index}>✿</span>)}
        </div>
      )}
      <a className="scroll-cue" href={showCard ? '#our-story' : '#invitation-card'} onClick={(event) => {
        if (!showCard) {
          event.preventDefault();
          openDoors();
        }
      }}>
        <span>{showCard ? 'Scroll to explore' : 'Begin the celebration'}</span>
        <ArrowDown size={14} />
      </a>
      <AnimatePresence mode="wait">
        {showCard && (
          <motion.div
            className="invitation-reveal"
            key={`${invitationId}-${location.key}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <InvitationCard invitation={invitation} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bride" element={<InvitationPage invitationId="bride" />} />
      <Route path="/groom" element={<InvitationPage invitationId="groom" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
