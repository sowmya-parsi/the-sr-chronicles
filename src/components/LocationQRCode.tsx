import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { venue } from '../config/invitationData';

export default function LocationQRCode({ compact = false }: { compact?: boolean }) {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(venue.mapUrl, {
      errorCorrectionLevel: 'H',
      margin: 2,
      width: 240,
      color: { dark: '#581B20', light: '#FFF9EF' },
    }).then((dataUrl) => {
      if (active) setQrDataUrl(dataUrl);
    }).catch((qrError: unknown) => {
      if (active) setError(`The venue QR code could not be generated: ${String(qrError)}`);
    });
    return () => { active = false; };
  }, []);

  return (
    <div className={`qr-block${compact ? ' qr-block--compact' : ''}`}>
      {qrDataUrl ? (
        <img
          className={`venue-qr${compact ? ' venue-qr--compact' : ''}`}
          src={qrDataUrl}
          alt="QR code linking to the venue on Google Maps"
        />
      ) : error ? (
        <p className="qr-error" role="alert">{error}</p>
      ) : (
        <div className="qr-loading" aria-label="Generating venue QR code" />
      )}
      <span>Scan to find the venue</span>
    </div>
  );
}
