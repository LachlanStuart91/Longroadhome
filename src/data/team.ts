import type { ImageMetadata } from 'astro';
import lachlanPortrait from '../images/lachie-stuart-blue-cap.webp';
import kellyPortrait from '../images/kelly-stewart-portrait.png';
import kellyMotorsport from '../images/kelly-stewart-motorsport.jpeg';
import liamPortrait from '../images/liam-sheppard.webp';
import etiennePortrait from '../images/etienne-ory.jpg';
import paulPortrait from '../images/paul-peglar.webp';
import { campaign, links, why } from './campaign';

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
      readonly photo?: ImageMetadata;
      readonly photoAlt?: string;
      readonly detailPhoto?: ImageMetadata;
      readonly detailPhotoAlt?: string;
      readonly detailCaption?: string;
      readonly socials: readonly { readonly label: string; readonly url: string; readonly organisation?: boolean }[];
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
      photoAlt: 'Lachie Stuart smiling in a blue cap and black T-shirt.',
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
            "I'll be heading to my fifth Australian Grand Prix in Melbourne right in the middle of Lachie's Run Across Australia, assuming I can work out how to get there from the middle of nowhere and back again.",
            'I share my home with my husband, adult daughters and two crazy kittens.',
          ],
        },
        {
          heading: "Why I'm here",
          paragraphs: [
            'There was zero chance of me saying no. I like adventures, meeting new people and helping others, and this is a great way to combine all three.',
            "My goal is to make Lachie's life easier over Lachie's Run Across Australia. I do not want him to have to think about what to eat, when to eat or how much to eat. Bodies and brains need fuel constantly, and if I can alleviate the stress around how to look after both, I will have succeeded.",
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
    {
      id: 'paul-peglar',
      status: 'revealed',
      name: 'Paul Peglar',
      firstName: 'Paul',
      role: 'Medical Support Lead',
      introduction:
        'Injury management, pre-race conditioning, daily strategy and volume management. Official title: Chief & General Jack-of-All-Trades.',
      story: [
        {
          heading: 'About Paul',
          paragraphs: [
            'I’m a dual-qualified Accredited Exercise Physiologist holding a Bachelor of Science in Sports Therapy, with nearly two decades of clinical and elite sport experience.',
            'Over the last 20 years, my work has spanned the full spectrum of athletic performance, from everyday legends to Olympians and professional athletes across diverse disciplines.',
            'Outside the clinic, I’ve authored professional development courses for practitioners and lectured at the University of Queensland.',
          ],
        },
        {
          heading: "Why I'm here",
          paragraphs: [
            'Lachie and I go back years, and he’s someone who has inspired me time and time again.',
            'Having worked closely alongside him during his 58 in 58 campaign last year, stepping up for this next adventure was an absolute no-brainer. Beyond the professional side, I know his wife and family well, so I feel a genuine personal responsibility to keep him safe, functioning and relatively in one piece out there (wish me luck!). Think of it as our own Frodo and Sam journey.',
          ],
        },
        {
          heading: 'What it means to me',
          paragraphs: [
            'For me, this mission comes down to four things: purpose, challenge, resilience and leading by example.',
            'After years in private practice watching incredible clients achieve extraordinary goals, I started to feel like I was sitting on the sidelines watching everyone else do the heavy lifting. I needed a spark to reignite that core passion.',
            'Above all, I’m doing this for my family. Watching my teenage daughter tackle her own challenges with such composure and determination inspires me daily. I want to show her that if you step up and face hard things head-on, you can overcome anything.',
            'And to my wife: this is proof that we’re still young, we’ve got plenty of life and mileage left in us, and the next adventure is just getting started.',
          ],
        },
      ],
      photo: paulPortrait,
      photoAlt: 'Paul Peglar standing with his arms folded against a purple background.',
      socials: [],
    },
    {
      id: 'liam-sheppard',
      status: 'revealed',
      name: 'Liam Sheppard',
      firstName: 'Liam',
      role: 'Support crew',
      introduction:
        "I’m helping bring Lachie home over the last three weeks of Lachie's Run Across Australia. I’ll join him somewhere near Adelaide and do what I can to keep morale up through to the finish.",
      story: [
        {
          heading: 'About Liam',
          paragraphs: [
            'I’m the COO of Prodigy Wildfire Solutions, so I spend most of my working week on job sites or travelling between Australia and the US.',
            'Outside work, I’m usually training, swimming, out on a run or playing golf. I’m married to Emma, who’s part of the crew too.',
          ],
        },
        {
          heading: 'Why I’m on board',
          paragraphs: [
            'I was by Lachie’s side for all 58 marathons in 58 days. I was the only person there from day one to day 58.',
            'I’m really disappointed I can’t do the whole run this time. I can’t take that much time away from work, but I’ll be there to help bring him home.',
          ],
        },
        {
          heading: 'What it means to me',
          paragraphs: [
            'It’s a chance to back a mate and help get the mental health message into towns that don’t usually hear it. I’m most looking forward to seeing him run into Scarborough at the end.',
          ],
        },
      ],
      // Portrait source: https://prodigywildfire.com/about (leadership section).
      photo: liamPortrait,
      photoAlt: 'Liam Sheppard smiling in a Prodigy polo shirt.',
      socials: [{
        label: 'Prodigy Wildfire Solutions on Instagram (@prodigywildfire)',
        url: 'https://www.instagram.com/prodigywildfire/',
        organisation: true,
      }],
    },
    {
      id: 'etienne-ory',
      status: 'revealed',
      name: 'Étienne Ory',
      firstName: 'Étienne',
      role: 'Team member',
      introduction:
        'I’ll be bringing my background in psychology, sport and mental health awareness to the team and helping wherever I can along the journey.',
      story: [
        {
          heading: 'About Étienne',
          paragraphs: [
            'I’m a French psychologist, but sport has always been a huge part of my life. I’m also a qualified strength and weightlifting coach, a former rugby player and a CrossFit enthusiast.',
            'I’m married with two young kids, and I love pushing myself through challenges that have a purpose beyond just physical performance.',
          ],
        },
        {
          heading: 'Why I’m on board',
          paragraphs: [
            'After crossing America with Lachie for his 58 in 58 challenge, I didn’t need much convincing! That experience showed me what can happen when people come together around something bigger than themselves.',
            'When Lachie told me about the run across Australia, it felt like a natural next step.',
          ],
        },
        {
          heading: 'What it means to me',
          paragraphs: [
            'As a psychologist, I see every day how important it is for our mental health to feel connected and have someone to talk to.',
            'That’s what inspired my own project, The Second Rower. The idea is to row 30 marathons in 30 days across 30 villages in France. With a second rowing machine alongside me, people can join in, share a moment and talk.',
            'For me, this run is about the people you meet, the conversations you have, the stories you share and the impact you can leave behind. I’m most looking forward to being back on the road with Lachie and a great team, sharing another adventure.',
          ],
        },
      ],
      photo: etiennePortrait,
      photoAlt: 'Étienne Ory giving a thumbs-up as he runs along a riverside path.',
      socials: [{
        label: 'Instagram (@etienneYor)',
        url: 'https://www.instagram.com/etienneYor/',
      }],
    },
  ],
};

if (team.members.length !== 5 || new Set(team.members.map(member => member.id)).size !== 5) {
  throw new Error('The team must have exactly five uniquely identified places, including Lachlan.');
}

for (const member of team.members) {
  if (member.status !== 'revealed') continue;
  if (![member.name, member.firstName, member.role, member.introduction].every(value => value.trim())) {
    throw new Error(`Complete the approved profile before revealing ${member.id}.`);
  }
  if (Boolean(member.photo) !== Boolean(member.photoAlt?.trim())) {
    throw new Error(`Keep the portrait and its description together for ${member.id}.`);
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
