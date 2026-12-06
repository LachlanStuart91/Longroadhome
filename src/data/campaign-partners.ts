import type { ImageMetadata } from 'astro';
import asics from '../images/partners/asics.webp';
import buyersagents from '../images/partners/buyersagents.webp';
import chesters from '../images/partners/chesters.webp';
import durackCivil from '../images/partners/durack-civil.webp';
import finchLegal from '../images/partners/finch-legal.webp';
import functionWell from '../images/partners/function-well.webp';
import gardel from '../images/partners/gardel.webp';
import higgins from '../images/partners/higgins.webp';
import majorTraining from '../images/partners/major-training.webp';
import mawMoney from '../images/partners/maw-money.webp';
import mylneBuild from '../images/partners/mylne-build.webp';
import oxen from '../images/partners/oxen.webp';
import peakMarketing from '../images/partners/peak-marketing.webp';
import rayWhite from '../images/partners/ray-white.webp';
import ruralBridge from '../images/partners/rural-bridge.webp';
import swiftEnergy from '../images/partners/swift-energy.webp';
import yeahBuddy from '../images/partners/yeah-buddy.webp';

export type CampaignPartner = {
  readonly id: string;
  readonly name: string;
  readonly creditPrefix?: string;
  readonly contribution?: string;
  readonly url: string;
  readonly logo: ImageMetadata;
};

/**
 * Add only confirmed campaign partners with approved logo files, contribution
 * wording and destinations. The public partner grid stays absent while empty.
 */
export type PartnerTier = {
  readonly id: 'principal' | 'major' | 'support' | 'community';
  readonly label: string;
  readonly memberLabel: string;
  readonly featured?: boolean;
  readonly partners: readonly CampaignPartner[];
};

// Website Partner Logos (Dec 2026) defines the public tiers. Names within each tier are alphabetical.
export const partnerTiers: readonly PartnerTier[] = [
  {
    id: 'principal',
    label: 'Principal partner',
    memberLabel: 'Principal partner',
    featured: true,
    partners: [
      { id: 'durack-civil', name: 'Durack Civil', url: 'https://durackcivil.com.au/', logo: durackCivil },
    ],
  },
  {
    id: 'major',
    label: 'Major partners',
    memberLabel: 'Major partner',
    partners: [
      { id: 'major-training', name: 'Major Training Group', url: 'https://major.edu.au/', logo: majorTraining },
      { id: 'oxen', name: 'Oxen', url: 'https://www.oxensports.com.au/', logo: oxen },
      { id: 'peak-marketing', name: 'Peak Marketing', url: 'https://www.peakmarketing.com.au/', logo: peakMarketing },
      { id: 'yeah-buddy', name: 'Yeah Buddy', url: 'https://www.yeahbuddy.com.au/', logo: yeahBuddy },
    ],
  },
  {
    id: 'support',
    label: 'Support partners',
    memberLabel: 'Support partner',
    partners: [
      { id: 'buyersagents', name: 'buyersagents.com.au', url: 'https://www.buyersagents.com.au/', logo: buyersagents },
      { id: 'chesters', name: 'Chesters', url: 'https://chesters.com.au/', logo: chesters },
      { id: 'function-well', name: 'Function Well', url: 'https://functionwell.com.au/', logo: functionWell },
      { id: 'gardel', name: 'Gardel Electrical & Solar', url: 'https://gardelelectrical.com.au/', logo: gardel },
      { id: 'higgins', name: 'Higgins Services & Logistics', url: 'https://higginsservices.com.au/', logo: higgins },
      { id: 'maw-money', name: 'MAW Money', url: 'https://www.mawmoney.com.au/', logo: mawMoney },
      { id: 'ray-white', name: 'Ray White', url: 'https://www.raywhite.com/', logo: rayWhite },
      { id: 'swift-energy', name: 'Swift Energy Group', url: 'https://www.swiftenergygroup.com.au/', logo: swiftEnergy },
    ],
  },
  {
    id: 'community',
    label: 'Community partners',
    memberLabel: 'Community partner',
    partners: [
      { id: 'asics', name: 'ASICS', creditPrefix: 'Supported by', url: 'https://www.asics.com/au/en-au/', logo: asics },
      { id: 'finch-legal', name: 'Finch Legal', url: 'https://www.finchlegal.com.au/', logo: finchLegal },
      { id: 'mylne-build', name: 'mylne.build', url: 'https://www.mylne.build/', logo: mylneBuild },
      { id: 'rural-bridge', name: 'The Rural Bridge', url: 'https://www.theruralbridge.com/', logo: ruralBridge },
    ],
  },
];

export const campaignPartnership = {
  eyebrow: 'Campaign partnerships',
  heading: 'Partner with The Long Road Home',
  introduction:
    'Help Lachie and the crew take on the crossing from Western Australia to Queensland.',
  pageIntroduction:
    'Tell Jason what your organisation could contribute, where you operate and who he should contact.',
  contactLabel: 'Talk to Jason',
} as const;
