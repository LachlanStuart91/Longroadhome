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
    'Follow the build-up and get town stops and arrival times as they’re confirmed.',
} as const;

export const campaignStories: readonly CampaignStory[] = [
  {
    label: 'The road',
    title: 'The crossing',
    summary: 'Explore the coast-to-coast route, elevation and town updates.',
    href: '/#proposed-route',
  },
  {
    label: 'The reason',
    title: 'Why I’m running home',
    summary: 'How a bloke who reached out helped me find my way.',
    href: '/#why',
  },
  {
    label: 'Meet the crew',
    title: 'Paul Peglar',
    summary: 'Meet the medical support lead helping manage conditioning, injury risk and the daily strategy on the road.',
    href: '/team/paul-peglar',
  },
];
