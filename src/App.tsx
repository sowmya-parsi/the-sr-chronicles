import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { invitations, type InvitationId } from './config/invitationData';
import InvitationCard from './components/InvitationCard';
import BackgroundMusic, { type BackgroundMusicHandle } from './components/BackgroundMusic';
import TempleEntrance from './components/TempleEntrance';

function InvitationPage({ invitationId }: { invitationId: InvitationId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle>(null);
  const revealTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const invitation = invitations[invitationId];
  const location = useLocation();

  useEffect(() => () => {
    if (revealTimer.current !== null) window.clearTimeout(revealTimer.current);
  }, []);

  function revealInvitation() {
    if (revealTimer.current !== null) {
      window.clearTimeout(revealTimer.current);
      revealTimer.current = null;
    }
    setShowCard(true);
    window.setTimeout(() => {
      document.getElementById('invitation-card')?.scrollIntoView({
        behavior: reduceMotion ? 'instant' : 'smooth',
        block: 'start',
      });
    }, 150);
  }

  function openDoors() {
    if (isOpen) return;
    musicRef.current?.start();
    setIsOpen(true);
    revealTimer.current = window.setTimeout(revealInvitation, reduceMotion ? 0 : 1_800);
  }

  function replay() {
    if (revealTimer.current !== null) {
      window.clearTimeout(revealTimer.current);
      revealTimer.current = null;
    }
    setShowCard(false);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  return (
    <div className="invitation-page">
      <BackgroundMusic ref={musicRef} />
      <TempleEntrance
        isOpen={isOpen}
        onOpen={openDoors}
        onSkip={revealInvitation}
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
      <Route path="/" element={<InvitationPage invitationId="invitation" />} />
      <Route path="/bride" element={<InvitationPage invitationId="bride" />} />
      <Route path="/groom" element={<InvitationPage invitationId="groom" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
