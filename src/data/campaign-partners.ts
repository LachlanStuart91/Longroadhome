import type { ImageMetadata } from 'astro';

export type CampaignPartner = {
  readonly id: string;
  readonly name: string;
  readonly contribution: string;
  readonly story: string;
  readonly url: string;
  readonly logo: ImageMetadata;
  readonly logoAlt: string;
};

/**
 * Add only confirmed campaign partners with approved logo files, contribution
 * wording and destinations. The public partner grid stays absent while empty.
 */
export const campaignPartners: readonly CampaignPartner[] = [];

export const campaignPartnership = {
  eyebrow: 'Campaign partnerships',
  heading: 'Help move the road forward.',
  introduction:
    'This crossing will take more than a runner and a crew. It will take organisations that believe in the mission and want to help make the journey possible.',
  pending:
    'Confirmed campaign partners will be introduced here through the part of the journey they help make possible.',
  pageIntroduction:
    'If your business would like to support The Long Road Home, talk to Jason at Front Office Agency about getting involved.',
  contactLabel: 'Talk to Jason',
} as const;
