import assert from 'node:assert/strict';
import test from 'node:test';
import QRCode from 'qrcode';

const venueUrl = 'https://maps.app.goo.gl/LrsLAJnUjrSe9T1R6?g_st=iw';

test('venue QR encodes the exact Google Maps URL', async () => {
  const qr = QRCode.create(venueUrl, { errorCorrectionLevel: 'H' });
  const encodedText = qr.segments.map((segment) => Buffer.from(segment.data).toString('utf8')).join('');
  const image = await QRCode.toDataURL(venueUrl, {
    errorCorrectionLevel: 'H',
    margin: 2,
    width: 240,
    color: { dark: '#581B20', light: '#FFF9EF' },
  });

  assert.equal(encodedText, venueUrl);
  assert.equal(qr.version, 6);
  assert.match(image, /^data:image\/png;base64,/);
});
