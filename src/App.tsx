import { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { invitations, type InvitationId } from './config/invitationData';
import InvitationCard from './components/InvitationCard';
import TempleEntrance from './components/TempleEntrance';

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
      <Route path="/" element={<InvitationPage invitationId="invitation" />} />
      <Route path="/bride" element={<Navigate to="/" replace />} />
      <Route path="/groom" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
