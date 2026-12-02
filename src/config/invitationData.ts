export const venue = {
  name: 'Narsappa AC Convention Hall',
  address: 'Amistapur, Telangana 509382',
  mapUrl: 'https://maps.app.goo.gl/LrsLAJnUjrSe9T1R6?g_st=iw',
  date: 'Saturday, 12 December 2026',
  shortDate: '12 December 2026',
  time: '12:30 PM',
  isoDate: '2026-12-12T12:30:00+05:30',
} as const;

export type InvitationId = 'bride' | 'groom';

export interface InvitationConfig {
  id: InvitationId;
  familyLabel: string;
  parentsHeading: string;
  parents: string[];
  regards: string;
}

export const invitations: Record<InvitationId, InvitationConfig> = {
  bride: {
    id: 'bride',
    familyLabel: 'The Bride’s Family',
    parentsHeading: 'With love from the bride’s family',
    parents: ['Parsi Laxmi Prasad', 'Parsi Subhashini'],
    regards: 'Parsi Laxmi Prasad, Parsi Subhashini & family',
  },
  groom: {
    id: 'groom',
    familyLabel: 'The Groom’s Family',
    parentsHeading: 'With love from the groom’s family',
    parents: ['Uppali Vijaya'],
    regards: 'Uppali Vijaya & family',
  },
};

export const invitationMessage = [
  'With joy, we invite you to celebrate the engagement of Sowmya & Ruthwik.',
  `${venue.date} at ${venue.time}`,
  `${venue.name}, ${venue.address}`,
  venue.mapUrl,
].join('\n');
