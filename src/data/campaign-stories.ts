export type CampaignStory = {
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
};

export const campaignPhase = {
  phase: 'before',
  label: 'The build-up',
  startISO: '2027-03-22T00:00:00+10:00',
  startLabel: '22 March 2027',
  message:
    'Crew introductions, route details and new stories will be added as they are confirmed.',
} as const;

export const campaignStories: readonly CampaignStory[] = [
  {
    label: 'The road',
    title: 'The proposed crossing',
    summary: 'Explore the proposed crossing, the terrain ahead and the route still being finalised.',
    href: '/#proposed-route',
  },
  {
    label: 'The reason',
    title: 'Why I’m running home',
    summary: 'The family, the unanswered question and the personal meaning behind the name of the campaign.',
    href: '/#why',
  },
  {
    label: 'Meet the crew',
    title: 'Paul Peglar',
    summary: 'Meet the medical support lead helping manage conditioning, injury risk and the daily strategy on the road.',
    href: '/team/paul-peglar',
  },
];
