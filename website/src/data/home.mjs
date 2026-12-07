// Homepage sections rendered into src/pages/index.html via
// {{home:stages}} and {{home:faqs}}.

import { renderStages, renderFaqs } from './services.mjs';

const stages = [
  {
    name: 'Talk',
    title: 'We start with a call',
    text: 'You tell me what you need. I ask a lot of questions, and we figure out together whether I’m the right person for it.',
    get: ['A clear idea of what you need', 'Straight answers', 'Next steps'],
  },
  {
    name: 'Plan',
    title: 'I write it all down',
    text: 'You get a short plan: what I’ll do, how long it’ll take, and what it costs. Nothing starts until you’re happy with it.',
    get: ['Scope in writing', 'A timeline', 'A fixed price'],
  },
  {
    name: 'Do the work',
    title: 'I get to work',
    text: 'I keep you posted as things come together. You see drafts early, so there are no surprises at the end.',
    get: ['Regular check-ins', 'Drafts and previews', 'Changes as we go'],
  },
  {
    name: 'Hand over',
    title: 'It’s yours',
    text: 'When it’s done, I walk you through everything and hand over the logins and files. If something comes up later, you know where to find me.',
    get: ['A walkthrough', 'All logins and files', 'Help afterward'],
  },
];

const faqs = [
  ['What exactly do you do?', 'Three things: I build websites (and set up Google Business Profiles), I consult on AI and tech (including setting up personal AI agents), and I help people set up and distribute podcasts. You can hire me for one or all three.'],
  ['Who do you work with?', 'Mostly small businesses, nonprofits, and individuals. I’m based in the San Francisco Bay Area, and most of the work happens over calls and email, so you don’t need to be local.'],
  ['How much does it cost?', 'It depends on the project. You’ll get a fixed price in writing before I start. AI consultation calls are a paid session with a set price you’ll see when you book.'],
  ['Do you take on work outside these three things?', 'Sometimes. If you need other tech help, a company audio newsletter, or an internal podcast, email me and we’ll see if it’s a good fit.'],
  ['What do I own when we’re done?', 'Everything: the website, the accounts, the files, and the logins. They’re set up in your name.'],
  ['How do I get started?', 'Email me at modanmediagroup@gmail.com or use the contact form. A few lines about what you need is plenty.'],
];

export const homeSections = {
  stages: () =>
    renderStages(stages, {
      h2: 'How working with me goes.',
      intro: 'The steps are the same whatever you hire me for. You see progress along the way, and nothing goes live until you sign off.',
    }),
  faqs: () => renderFaqs(faqs),
};
