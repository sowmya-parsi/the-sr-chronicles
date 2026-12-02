export const venue = {
  name: 'Narsappa AC Convention Hall',
  address: 'Amistapur, Telangana – 509382',
  mapUrl: 'https://maps.app.goo.gl/LrsLAJnUjrSe9T1R6?g_st=iw',
  date: 'Saturday, 12 December 2026',
  formalDate: 'Saturday, the 12th of December, 2026',
  shortDate: '12 December 2026',
  time: '12:30 PM',
  formalTime: 'At 12:30 in the afternoon',
  isoDate: '2026-12-12T12:30:00+05:30',
} as const;

export type InvitationId = 'invitation' | 'bride' | 'groom';

export interface InvitationConfig {
  id: InvitationId;
  familyLabel: string;
  parentsHeading: string;
  parents: string[];
  regards: string;
}

export const invitations: Record<InvitationId, InvitationConfig> = {
  invitation: {
    id: 'invitation',
    familyLabel: 'A celebration of two families',
    parentsHeading: 'With love and regards,',
    parents: ['Parsi Laxmi Prasad', 'Parsi Subhashini', 'Uppali Vijaya'],
    regards: 'Parsi and Uppali family',
  },
  bride: {
    id: 'bride',
    familyLabel: 'The Bride’s Family',
    parentsHeading: 'With love and regards,',
    parents: ['Parsi Laxmi Prasad', 'Parsi Subhashini'],
    regards: 'Parsi family',
  },
  groom: {
    id: 'groom',
    familyLabel: 'The Groom’s Family',
    parentsHeading: 'With love and regards,',
    parents: ['Uppali Vijaya'],
    regards: 'Uppali family',
  },
};

export function createInvitationMessage(invitation: InvitationConfig, invitationUrl: string): string {
  return [
    '💌 View our invitation:',
    invitationUrl,
    '',
    '॥ श्री गणेशाय नमः ॥',
    '',
    '*A New Chapter. A Timeless Promise.*',
    '',
    'Some moments are made beautiful by love,',
    'and unforgettable by the blessings of those we hold dear.',
    '',
    'With hearts filled with joy and gratitude,',
    'we invite you to be part of a cherished beginning as',
    '',
    '*Sowmya & Ruthwik*',
    '',
    'exchange rings and embark on a beautiful journey of togetherness.',
    '',
    '*THE ENGAGEMENT CEREMONY*',
    venue.formalDate,
    venue.formalTime,
    '',
    '*Venue:*',
    `${venue.name},`,
    venue.address,
    '',
    '*Google Maps Location:*',
    venue.mapUrl,
    '',
    'May your presence grace the occasion',
    'and your blessings make our beginning all the more special.',
    '',
    '*With love and regards,*',
    `*${invitation.regards}*`,
    '',
    '*Two hearts. One promise. A lifetime of togetherness.*',
  ].join('\n');
}
