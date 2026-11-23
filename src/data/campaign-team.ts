import type { ImageMetadata } from 'astro';
import lachlanTeamPortrait from '../images/lachlan-stuart-team.jpeg';
import { team, type TeamMember } from './team';

type RevealedTeamMember = Extract<TeamMember, { status: 'revealed' }>;

export type CampaignTeamMember = {
  readonly id: string;
  readonly name: string;
  readonly firstName: string;
  readonly role: string;
  readonly roleDetail?: string;
  readonly officialTitle?: string;
  readonly introduction: string;
  readonly story: RevealedTeamMember['story'];
  readonly photo: ImageMetadata;
  readonly photoAlt: string;
  readonly cardPhoto?: ImageMetadata;
  readonly cardPhotoAlt?: string;
  readonly cardPosition?: string;
  readonly cardScale?: number;
  readonly detailPhoto?: ImageMetadata;
  readonly detailPhotoAlt?: string;
  readonly detailCaption?: string;
  readonly socials: RevealedTeamMember['socials'];
  readonly profilePath: string;
};

export const campaignTeam: readonly CampaignTeamMember[] = team.members
  .filter((member): member is RevealedTeamMember => member.status === 'revealed')
  .map(member => ({
    id: member.id,
    name: member.name,
    firstName: member.firstName,
    role: member.role,
    roleDetail: member.id === 'paul-peglar'
      ? 'Injury Management, Pre-Race Conditioning, Daily Strategy & Volume Management'
      : undefined,
    officialTitle: member.id === 'paul-peglar'
      ? 'Chief & General Jack-of-All-Trades'
      : undefined,
    introduction: member.id === 'paul-peglar'
      ? 'Lachie and I go back years, and after working closely alongside him during 58 in 58, stepping up for this adventure was a no-brainer.'
      : member.introduction,
    story: member.story,
    photo: member.photo,
    photoAlt: member.photoAlt,
    cardPhoto: member.id === 'lachlan-stuart' ? lachlanTeamPortrait : undefined,
    cardPhotoAlt: member.id === 'lachlan-stuart'
      ? 'Lachlan Stuart smiling in running gear and a blue cap.'
      : undefined,
    cardPosition: member.id === 'lachlan-stuart'
      ? '62% 48%'
      : member.id === 'paul-peglar' ? '50% 48%' : '50% 42%',
    cardScale: 1,
    detailPhoto: member.detailPhoto,
    detailPhotoAlt: member.detailPhotoAlt,
    detailCaption: member.detailCaption,
    socials: member.socials,
    profilePath: `/team/${member.id}`,
  }));

export const getCampaignTeamMember = (id: string) =>
  campaignTeam.find(member => member.id === id);

if (campaignTeam.length !== 3 || new Set(campaignTeam.map(member => member.id)).size !== 3) {
  throw new Error('The campaign requires three unique revealed team profiles.');
}
