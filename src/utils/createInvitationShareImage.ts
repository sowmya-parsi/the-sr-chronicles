import type { InvitationConfig } from '../config/invitationData';
import { venue } from '../config/invitationData';

const canvasWidth = 1080;
const canvasHeight = 1620;
const centerX = canvasWidth / 2;
const colors = {
  blush: '#f6e1e7',
  ivory: '#fff8f7',
  gold: '#b58a62',
  goldLight: '#ead3ad',
  rose: '#c98297',
  wine: '#71394f',
  ink: '#66545c',
};

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawCenteredText(
  context: CanvasRenderingContext2D,
  text: string,
  y: number,
  font: string,
  color: string,
) {
  context.font = font;
  context.fillStyle = color;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, centerX, y);
}

function drawDivider(context: CanvasRenderingContext2D, y: number) {
  context.strokeStyle = colors.goldLight;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(300, y);
  context.lineTo(500, y);
  context.moveTo(580, y);
  context.lineTo(780, y);
  context.stroke();
  context.fillStyle = colors.rose;
  context.save();
  context.translate(centerX, y);
  context.rotate(Math.PI / 4);
  context.fillRect(-7, -7, 14, 14);
  context.restore();
}

function drawSparkle(context: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  context.save();
  context.translate(x, y);
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, -radius);
  context.quadraticCurveTo(radius * 0.14, -radius * 0.14, radius, 0);
  context.quadraticCurveTo(radius * 0.14, radius * 0.14, 0, radius);
  context.quadraticCurveTo(-radius * 0.14, radius * 0.14, -radius, 0);
  context.quadraticCurveTo(-radius * 0.14, -radius * 0.14, 0, -radius);
  context.fill();
  context.restore();
}

function drawSoftFloralFrame(context: CanvasRenderingContext2D) {
  context.strokeStyle = 'rgba(181,138,98,.78)';
  context.lineWidth = 2;
  roundedRect(context, 34, 34, canvasWidth - 68, canvasHeight - 68, 32);
  context.stroke();
  context.strokeStyle = 'rgba(181,138,98,.38)';
  context.lineWidth = 1.5;
  roundedRect(context, 51, 51, canvasWidth - 102, canvasHeight - 102, 24);
  context.stroke();

  const corners = [
    [78, 78, 0],
    [canvasWidth - 78, 78, Math.PI / 2],
    [78, canvasHeight - 78, -Math.PI / 2],
    [canvasWidth - 78, canvasHeight - 78, Math.PI],
  ];
  context.strokeStyle = 'rgba(181,138,98,.62)';
  context.lineWidth = 2;
  for (const [x, y, rotation] of corners) {
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.beginPath();
    context.moveTo(0, 62);
    context.bezierCurveTo(2, 20, 28, 4, 62, 0);
    context.moveTo(18, 38);
    context.bezierCurveTo(18, 19, 34, 15, 43, 21);
    context.bezierCurveTo(42, 34, 32, 42, 18, 38);
    context.moveTo(38, 18);
    context.bezierCurveTo(39, 3, 52, -1, 60, 4);
    context.bezierCurveTo(57, 14, 48, 20, 38, 18);
    context.stroke();
    context.restore();
  }
}

async function loadImage(fileName: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = `${import.meta.env.BASE_URL}${fileName}`;
  await image.decode();
  return image;
}

export async function createInvitationShareImage(invitation: InvitationConfig): Promise<File> {
  const [coupleImage, ganeshaImage] = await Promise.all([
    loadImage('couple-illustration.png'),
    loadImage('ganesha-blessing.png'),
    document.fonts.ready,
  ]).then(([couple, ganesha]) => [couple, ganesha] as const);

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable for creating the invitation image.');

  const background = context.createLinearGradient(0, 0, canvasWidth, canvasHeight);
  background.addColorStop(0, '#f4dce3');
  background.addColorStop(0.45, '#fff9f8');
  background.addColorStop(1, '#f1dce4');
  context.fillStyle = background;
  context.fillRect(0, 0, canvasWidth, canvasHeight);

  const blushGlow = context.createRadialGradient(centerX, 620, 80, centerX, 620, 680);
  blushGlow.addColorStop(0, 'rgba(255,255,255,.82)');
  blushGlow.addColorStop(0.65, 'rgba(255,245,247,.35)');
  blushGlow.addColorStop(1, 'rgba(255,245,247,0)');
  context.fillStyle = blushGlow;
  context.fillRect(0, 0, canvasWidth, canvasHeight);

  context.fillStyle = 'rgba(255,255,255,.84)';
  for (let index = 0; index < 105; index += 1) {
    const x = (index * 193 + 71) % canvasWidth;
    const y = (index * 307 + 41) % canvasHeight;
    context.beginPath();
    context.arc(x, y, index % 7 === 0 ? 2.8 : 1.5, 0, Math.PI * 2);
    context.fill();
  }
  for (const [x, y, size] of [[115, 310, 12], [945, 375, 10], [115, 1080, 9], [956, 1150, 12], [158, 1435, 8], [910, 1480, 9]]) {
    drawSparkle(context, x, y, size, colors.gold);
  }

  drawSoftFloralFrame(context);

  context.fillStyle = 'rgba(255,249,247,.94)';
  context.strokeStyle = 'rgba(181,138,98,.72)';
  context.lineWidth = 2;
  context.beginPath();
  context.arc(centerX, 178, 79, 0, Math.PI * 2);
  context.fill();
  context.stroke();
  context.strokeStyle = 'rgba(201,130,151,.34)';
  context.beginPath();
  context.arc(centerX, 178, 68, 0, Math.PI * 2);
  context.stroke();
  context.drawImage(ganeshaImage, centerX - 56, 122, 112, 99);

  drawCenteredText(context, '॥ श्री गणेशाय नमः ॥', 286, '30px Georgia, serif', colors.wine);
  drawCenteredText(context, 'A New Chapter. A Timeless Promise.', 350, 'italic 34px Georgia, serif', colors.wine);
  drawCenteredText(context, 'Some moments are made beautiful by love,', 405, '26px Georgia, serif', colors.ink);
  drawCenteredText(context, 'and unforgettable by the blessings of those we hold dear.', 444, '26px Georgia, serif', colors.ink);
  drawCenteredText(context, 'With hearts filled with joy and gratitude,', 501, '24px Georgia, serif', colors.ink);
  drawCenteredText(context, 'we invite you to celebrate a cherished beginning as', 538, '24px Georgia, serif', colors.ink);

  context.font = '104px "Great Vibes", "Brush Script MT", cursive';
  context.fillStyle = colors.wine;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('Sowmya & Ruthwik', centerX, 628);
  drawDivider(context, 693);
  drawCenteredText(context, 'THE ENGAGEMENT CEREMONY', 738, '600 23px Arial, sans-serif', colors.gold);

  context.save();
  roundedRect(context, 226, 784, 628, 486, 260);
  context.clip();
  const imageScale = Math.max(628 / coupleImage.width, 486 / coupleImage.height);
  const imageWidth = coupleImage.width * imageScale;
  const imageHeight = coupleImage.height * imageScale;
  context.drawImage(
    coupleImage,
    centerX - imageWidth / 2,
    784 + (486 - imageHeight) / 2,
    imageWidth,
    imageHeight,
  );
  context.restore();
  context.strokeStyle = colors.gold;
  context.lineWidth = 3;
  roundedRect(context, 226, 784, 628, 486, 260);
  context.stroke();

  drawCenteredText(context, venue.formalDate, 1320, '30px Georgia, serif', colors.wine);
  drawCenteredText(context, venue.formalTime, 1364, '26px Georgia, serif', colors.ink);
  drawCenteredText(context, venue.name, 1422, '600 29px Georgia, serif', colors.wine);
  drawCenteredText(context, venue.address, 1463, '23px Arial, sans-serif', colors.ink);
  drawCenteredText(context, `With love and regards, ${invitation.regards}`, 1515, '600 23px Georgia, serif', colors.wine);
  drawCenteredText(context, 'Two hearts. One promise. A lifetime of togetherness.', 1562, 'italic 21px Georgia, serif', colors.ink);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error('The invitation image could not be exported.'));
    }, 'image/jpeg', 0.9);
  });

  return new File([blob], 'sowmya-ruthwik-invitation.jpg', { type: 'image/jpeg' });
}
