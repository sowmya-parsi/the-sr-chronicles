import { useEffect, useState } from 'react';
import { venue } from '../config/invitationData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const remaining = Math.max(0, new Date(venue.isoDate).getTime() - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1_000) % 60),
  };
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="event-countdown" className="countdown" aria-label="Countdown to the engagement">
      <p className="eyebrow">Until we say “yes”</p>
      <div className="countdown-units">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div className="countdown-unit" key={unit}>
            <strong>{String(value).padStart(2, '0')}</strong>
            <span>{unit}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
