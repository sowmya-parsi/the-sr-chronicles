import type { InvitationConfig } from '../config/invitationData';
import { venue } from '../config/invitationData';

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
  context.fillText(text, 540, y);
}

export async function createInvitationShareImage(invitation: InvitationConfig): Promise<File> {
  const image = new Image();
  image.src = `${import.meta.env.BASE_URL}couple-illustration.png`;
  await image.decode();

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable for creating the invitation image.');

  const background = context.createLinearGradient(0, 0, 1080, 1350);
  background.addColorStop(0, '#f7e3e9');
  background.addColorStop(0.52, '#fff8f7');
  background.addColorStop(1, '#f4dce4');
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = 'rgba(255,255,255,.75)';
  for (let index = 0; index < 70; index += 1) {
    const x = (index * 193 + 71) % canvas.width;
    const y = (index * 307 + 41) % canvas.height;
    context.beginPath();
    context.arc(x, y, index % 5 === 0 ? 3 : 1.8, 0, Math.PI * 2);
    context.fill();
  }

  context.strokeStyle = '#b58a62';
  context.lineWidth = 2;
  roundedRect(context, 34, 34, 1012, 1282, 28);
  context.stroke();
  context.strokeStyle = 'rgba(181,138,98,.48)';
  roundedRect(context, 49, 49, 982, 1252, 21);
  context.stroke();

  drawCenteredText(context, '॥ श्री गणेशाय नमः ॥', 112, '32px Georgia, serif', '#71394f');
  drawCenteredText(context, 'A NEW CHAPTER. A TIMELESS PROMISE.', 172, '500 22px Arial, sans-serif', '#9a7180');
  drawCenteredText(context, 'Sowmya & Ruthwik', 260, '76px Georgia, serif', '#71394f');
  drawCenteredText(context, 'The Engagement Ceremony', 310, '500 23px Arial, sans-serif', '#a77c49');

  context.save();
  roundedRect(context, 175, 355, 730, 430, 30);
  context.clip();
  const scale = Math.max(730 / image.width, 430 / image.height);
  const imageWidth = image.width * scale;
  const imageHeight = image.height * scale;
  context.drawImage(image, 175 + (730 - imageWidth) / 2, 355 + (430 - imageHeight) / 2, imageWidth, imageHeight);
  context.restore();

  drawCenteredText(context, venue.formalDate, 870, '34px Georgia, serif', '#493840');
  drawCenteredText(context, venue.formalTime, 920, '30px Georgia, serif', '#493840');
  drawCenteredText(context, venue.name, 1000, '600 32px Georgia, serif', '#71394f');
  drawCenteredText(context, venue.address, 1045, '25px Arial, sans-serif', '#76666b');

  context.strokeStyle = '#d8b98d';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(270, 1090);
  context.lineTo(810, 1090);
  context.stroke();

  drawCenteredText(context, invitation.regards, 1150, '600 30px Georgia, serif', '#71394f');
  drawCenteredText(context, 'Two hearts. One promise. A lifetime of togetherness.', 1220, 'italic 27px Georgia, serif', '#76666b');
  drawCenteredText(context, 'Scan or open the invitation link for the venue and celebration details', 1270, '20px Arial, sans-serif', '#8a7680');

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error('The invitation image could not be exported.'));
    }, 'image/jpeg', 0.88);
  });

  return new File([blob], 'sowmya-ruthwik-invitation.jpg', { type: 'image/jpeg' });
}
