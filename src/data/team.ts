import type { ImageMetadata } from 'astro';
import lachlanPortrait from '../images/hero-lachlan-stuart-brisbane.jpg';
import kellyPortrait from '../images/kelly-stewart-portrait.png';
import kellyMotorsport from '../images/kelly-stewart-motorsport.jpeg';
import { campaign, hero, links, why } from './campaign';

type TeamStorySection = {
  readonly heading: string;
  readonly paragraphs: readonly string[];
};

export type TeamMember =
  | { readonly id: string; readonly status: 'unannounced' }
  | {
      readonly id: string;
      readonly status: 'revealed';
      readonly name: string;
      readonly firstName: string;
      readonly role: string;
      readonly introduction: string;
      readonly story: readonly TeamStorySection[];
      readonly photo: ImageMetadata;
      readonly photoAlt: string;
      readonly detailPhoto?: ImageMetadata;
      readonly detailPhotoAlt?: string;
      readonly detailCaption?: string;
      readonly socials: readonly { readonly label: string; readonly url: string }[];
    };

/** Public, approved content only. Keep questionnaire answers and unreleased
 * identities out of this repository, not just hidden in the rendered page.
 * Replace one unannounced entry when that person's profile is approved.
 */
export const team: {
  readonly eyebrow: string;
  readonly heading: string;
  readonly introduction: string;
  readonly members: readonly TeamMember[];
} = {
  eyebrow: 'The team',
  heading: 'The people behind the run.',
  introduction: "Five of us, myself included. I'll introduce everyone here, one by one.",
  members: [
    {
      id: 'lachlan-stuart',
      status: 'revealed',
      name: campaign.participant,
      firstName: 'Lachlan',
      role: 'The runner',
      introduction: campaign.supporting,
      story: [
        {
          heading: "Why I'm here",
          paragraphs: [why.body[1]],
        },
      ],
      photo: lachlanPortrait,
      photoAlt: hero.imageAlt,
      socials: [{ label: 'Instagram', url: links.instagram }],
    },
    {
      id: 'kelly-stewart',
      status: 'revealed',
      name: 'Dr Kelly Stewart',
      firstName: 'Kelly',
      role: 'Advanced Sports Dietitian',
      introduction:
        "My job is to keep Lachie and the rest of the team fuelled, healthy and thriving throughout the journey. I'll help with nutrition planning, recovery and making sure everyone has the energy they need for the road ahead.",
      story: [
        {
          heading: 'About Kelly',
          paragraphs: [
            'By day, I am a Senior Lecturer at QUT and work as a Senior Dietitian and DXA Technician at Physique Science.',
            'Outside work, I love watching sport, participating in sport or going to sport, especially motorsport. I have not quite managed to crack the participating part of that one yet.',
            "I'll be heading to my fifth Australian Grand Prix in Melbourne right in the middle of The Long Road Home, assuming I can work out how to get there from the middle of nowhere and back again.",
            'I share my home with my husband, adult daughters and two crazy kittens.',
          ],
        },
        {
          heading: "Why I'm here",
          paragraphs: [
            'There was zero chance of me saying no. I like adventures, meeting new people and helping others, and this is a great way to combine all three.',
            "My goal is to make Lachie's life easier over The Long Road Home. I do not want him to have to think about what to eat, when to eat or how much to eat. Bodies and brains need fuel constantly, and if I can alleviate the stress around how to look after both, I will have succeeded.",
          ],
        },
        {
          heading: 'What it means to me',
          paragraphs: [
            "Lachie's focus on helping others, particularly young men's mental health and wellbeing, is amazing. Spreading the message that it is okay to ask for help, and then having timely access to appropriate support, is crucial. Clearing the Top Blokes Foundation waitlist is a way to make this possible for 666 young men.",
            'Persistence, kindness and curiosity are my most important values, and Lachie has these in spades. I am most looking forward to helping make this epic mission successful.',
          ],
        },
      ],
      photo: kellyPortrait,
      photoAlt: 'Dr Kelly Stewart smiling in a professional portrait.',
      detailPhoto: kellyMotorsport,
      detailPhotoAlt: 'Kelly Stewart with a colleague at a Supercars event beside a Red Bull racing car.',
      detailCaption: 'Motorsport is never far away. Kelly plans to reach her fifth Australian Grand Prix during the run.',
      socials: [
        { label: 'Physique Science', url: 'https://www.physiquescience.com.au/' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kelly-stewart-qut/' },
      ],
    },
    { id: 'team-03', status: 'unannounced' },
    { id: 'team-04', status: 'unannounced' },
    { id: 'team-05', status: 'unannounced' },
  ],
};

if (team.members.length !== 5 || new Set(team.members.map(member => member.id)).size !== 5) {
  throw new Error('The team must have exactly five uniquely identified places, including Lachlan.');
}

for (const member of team.members) {
  if (member.status !== 'revealed') continue;
  if (![member.name, member.firstName, member.role, member.introduction, member.photoAlt].every(value => value.trim())) {
    throw new Error(`Complete the approved profile before revealing ${member.id}.`);
  }
  if (!member.story.length || member.story.some(section => !section.heading.trim() || !section.paragraphs.length || section.paragraphs.some(paragraph => !paragraph.trim()))) {
    throw new Error(`Add complete approved story sections before revealing ${member.id}.`);
  }
  if ((member.detailPhoto && !member.detailPhotoAlt?.trim()) || (!member.detailPhoto && (member.detailPhotoAlt || member.detailCaption))) {
    throw new Error(`Keep detail image content complete for ${member.id}.`);
  }
  for (const social of member.socials) {
    if (!social.label.trim() || new URL(social.url).protocol !== 'https:') {
      throw new Error(`Use a labelled HTTPS social profile for ${member.id}.`);
    }
  }
}
