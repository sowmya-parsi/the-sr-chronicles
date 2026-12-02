export const venue = {
  name: 'Narsappa AC Convention Hall',
  address: 'Amistapur, Telangana 509382',
  mapUrl: 'https://maps.app.goo.gl/LrsLAJnUjrSe9T1R6?g_st=iw',
  date: 'Saturday, 12 December 2026',
  shortDate: '12 December 2026',
  time: '12:30 PM',
  isoDate: '2026-12-12T12:30:00+05:30',
} as const;

export type InvitationId = 'invitation' | 'bride' | 'groom';

export interface InvitationConfig {
  id: InvitationId;
  familyLabel: string;
  parentsHeading: string;
  parents: string[];
  regards: string;
  shareIntroduction: string;
  shareClosing: string;
  shareSignoff: string;
  shareSignature: string;
}

export const invitations: Record<InvitationId, InvitationConfig> = {
  invitation: {
    id: 'invitation',
    familyLabel: 'A celebration of two families',
    parentsHeading: 'With love from our families',
    parents: ['Parsi Laxmi Prasad', 'Parsi Subhashini', 'Uppali Vijaya'],
    regards: 'Parsi and Uppali families',
    shareIntroduction: 'With immense joy, we invite you and your family to celebrate the engagement ceremony of',
    shareClosing: 'Your presence and blessings will make our celebration complete.',
    shareSignoff: 'With best regards,',
    shareSignature: 'Parsi and Family\nUppali and Family',
  },
  bride: {
    id: 'bride',
    familyLabel: 'The Bride’s Family',
    parentsHeading: 'With love from the bride’s family',
    parents: ['Parsi Laxmi Prasad', 'Parsi Subhashini'],
    regards: 'Parsi Laxmi Prasad, Parsi Subhashini & family',
    shareIntroduction: 'With immense joy and happiness, we cordially invite you and your family to celebrate the engagement ceremony of',
    shareClosing: 'Your gracious presence and blessings will make this special occasion even more memorable for us.',
    shareSignoff: 'With love and best wishes,',
    shareSignature: 'Parsi Laxmi Prasad & Parsi Subhashini',
  },
  groom: {
    id: 'groom',
    familyLabel: 'The Groom’s Family',
    parentsHeading: 'With love from the groom’s family',
    parents: ['Uppali Vijaya'],
    regards: 'Uppali Vijaya & family',
    shareIntroduction: 'It gives us immense pleasure to invite you and your family to the engagement ceremony of',
    shareClosing: 'We would be delighted to have you with us to share our happiness and bless the couple on their special day.',
    shareSignoff: 'With warm regards and best wishes,',
    shareSignature: 'Uppali Vijaya',
  },
};

export function createInvitationMessage(invitation: InvitationConfig, invitationUrl: string): string {
  return [
    '💌 View our invitation:',
    invitationUrl,
    '',
    '🙏 With the blessings of our elders and the grace of the Almighty,',
    '',
    invitation.shareIntroduction,
    '',
    '❤️ *Sowmya & Ruthwik* ❤️',
    '',
    '📅 *Date:* Saturday, 12th December 2026',
    '🕧 *Time:* 12:30 PM',
    '',
    '📍 *Venue:*',
    `${venue.name},`,
    `${venue.address.replace('509382', '– 509382')}.`,
    '',
    '📌 Google Maps Location:',
    venue.mapUrl,
    '',
    invitation.shareClosing,
    '',
    invitation.shareSignoff,
    '',
    invitation.id === 'invitation'
      ? `*${invitation.shareSignature}* ❤️`
      : `*${invitation.shareSignature}*\nand family ❤️`,
  ].join('\n');
}
