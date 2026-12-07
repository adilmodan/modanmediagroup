// The three service pages, all generated from one template (renderServicePage,
// bottom of file). Each page runs:
//   hero -> "sound familiar?" -> services & prices -> how it works -> work -> FAQs -> contact
//
// Packages and prices are NOT in this file. They live in
// services-and-prices.json (project root) and are merged in below.
// Copy is written in Adil's voice (first person). See the README for lines
// that still need his sign-off.

import { readFileSync } from 'node:fs';
import { work } from './work.mjs';

export const services = [
  {
    slug: 'website-design',
    name: 'Websites',
    menuDesc: 'Websites you can update yourself, plus Google Business Profiles.',
    icon: 'layout',
    viz: 'web',
    kicker: 'Website design and build',
    metaDescription:
      'Website design and build for small businesses, nonprofits, and creators in the San Francisco Bay Area, plus monthly Google Business Profile (Google My Business) management.',
    h1: 'A website you’re proud to send people to.',
    lead: 'I design and build websites for small businesses, nonprofits, and creators. They load fast, work well on phones, and you can update them yourself once I hand them over. I can also look after your Google Business Profile each month, so you show up properly on Google and Maps.',
    problem: {
      intro: 'Most people get in touch for one of these reasons.',
      cards: [
        {
          icon: 'clock',
          title: 'It’s out of date.',
          quote: '“Ignore the website, we’ve changed a lot since then.”',
          text: 'Your services, prices, or team have changed, and the site never caught up.',
        },
        {
          icon: 'globe',
          title: 'It’s hard to use on a phone.',
          quote: '“I couldn’t find your number on the site.”',
          text: 'Most visitors are on their phone. If they can’t find what they need quickly, they move on.',
        },
        {
          icon: 'users',
          title: 'Only one person can change it.',
          quote: '“Can you ask whoever built it to update our hours?”',
          text: 'Small edits take days because nobody on your side knows how to make them.',
        },
      ],
    },
    stagesIntro: 'You see the site take shape along the way, and nothing goes live until you’re happy with it.',
    stages: [
      {
        name: 'Talk',
        title: 'A call about your business',
        text: 'You tell me who your customers are and what the site needs to do. I’ll ask which sites you like, and which ones you don’t.',
        get: ['A clear brief', 'Honest advice on what you need', 'Next steps'],
      },
      {
        name: 'Plan',
        title: 'A page plan and a price',
        text: 'I map out the pages and what each one is for, then send a written quote with a timeline.',
        get: ['A page plan', 'Timeline', 'Fixed price in writing'],
      },
      {
        name: 'Build',
        title: 'Design, then the real thing',
        text: 'I design the main pages with your real words and photos, then build the site and test it on phones and computers.',
        get: ['Designs to review', 'A preview link', 'Changes as we go'],
      },
      {
        name: 'Launch',
        title: 'Go live and hand over',
        text: 'I put the site live on your domain, show you how to edit it, and hand over every login.',
        get: ['Site live on your domain', 'A walkthrough', 'All logins and files'],
      },
    ],
    workH2: 'Websites I’ve built.',
    faqs: [
      ['How much does a website cost?', 'It depends on how many pages you need and what the site has to do. After a short call, I’ll send a fixed price in writing before any work starts.'],
      ['How long does it take?', 'We set the launch date together once I know the scope. A small site moves a lot faster than a full redesign, and getting your words and photos together is usually the longest part.'],
      ['Can I update it myself?', 'Yes. I build sites so you can change text, photos, and pages without calling me, and I’ll walk you through it before handover.'],
      ['Do you write the words?', 'I’ll help. I can draft the copy from a conversation with you, or tidy up what you already have.'],
      ['Can you fix my current site instead?', 'Often, yes. Send me the link and I’ll tell you honestly whether it’s worth fixing or better to start fresh.'],
      ['What do I own at the end?', 'All of it: the site, the design files, the domain, and every login.'],
      ['Can you help with Google My Business?', 'Yes. It’s called Google Business Profile now, and it’s a monthly service. I set it up or clean it up first, then keep your hours, services, photos, and posts current and help you get and reply to reviews.'],
      ['Can you get me to the top of Google Maps?', 'Nobody can honestly promise that. What I can do is make sure your profile is complete, accurate, and set up the way Google expects, which gives you the best chance.'],
    ],
  },

  {
    slug: 'ai-consulting',
    name: 'AI & tech consulting',
    menuDesc: 'Consultation calls, personal AI agents, and business setup.',
    icon: 'spark',
    viz: 'ai',
    kicker: 'AI and tech help for businesses and individuals',
    metaDescription:
      'AI and tech consulting in the San Francisco Bay Area: paid consultation calls, personal AI agent setup, AI tools for your business, and AI workshops for teams.',
    h1: 'Find out where AI actually helps, then get it set up.',
    lead: 'I help business owners, teams, and individuals use AI in ways that save real time. That could be a single consultation call, a personal AI agent that helps with your email and calendar, or tools set up across your business.',
    cta: { label: 'Book a consultation call', package: 'ai-consultation' },
    problem: {
      intro: 'Here’s what I hear most often.',
      cards: [
        {
          icon: 'spark',
          title: 'Too many tools.',
          quote: '“There’s a new AI app every week. Which one do I actually need?”',
          text: 'Without a plan, you end up paying for a handful of tools and using none of them.',
        },
        {
          icon: 'clock',
          title: 'No time to figure it out.',
          quote: '“I know AI could help me. I just don’t have time to learn it.”',
          text: 'Getting an assistant to work the way you want takes hours of trial and error. I can do that part for you.',
        },
        {
          icon: 'users',
          title: 'Nobody knows the rules.',
          quote: '“Half the team uses ChatGPT, and nobody knows what’s okay to paste in.”',
          text: 'People either avoid AI completely or use it in ways that put private information at risk.',
        },
      ],
    },
    stagesIntro: 'Most people start with a consultation call. From there, we only set up what’s worth it.',
    stages: [
      {
        name: 'Consult',
        title: 'A consultation call',
        text: 'We talk through how you work and where your time goes. I’ll tell you where AI can help, and where it isn’t worth the bother.',
        get: ['Honest recommendations', 'A short written summary', 'A quote for any setup'],
      },
      {
        name: 'Set up',
        title: 'Set it up',
        text: 'I set up the assistant, tools, or workflows we agreed on and connect them to the apps you already use.',
        get: ['Your AI agent or tools, working', 'Connected to your apps', 'Tested on real tasks'],
      },
      {
        name: 'Train',
        title: 'Show you how',
        text: 'I walk you or your team through it, so you’re comfortable using it, checking its work, and changing it later.',
        get: ['A walkthrough', 'Simple written notes', 'Answers to your questions'],
      },
      {
        name: 'Check in',
        title: 'Check in',
        text: 'After you’ve used it for a while, we look at what’s working and adjust anything that isn’t.',
        get: ['A follow-up call', 'Tweaks and fixes', 'Ideas for what’s next'],
      },
    ],
    workH2: 'AI projects.',
    faqs: [
      ['Is the consultation call free?', 'No, it’s a paid session. You get focused, practical advice for your situation, and you’ll know the price before you book.'],
      ['What is a personal AI agent?', 'An AI assistant set up around how you work. Depending on what you need, it can help sort email, schedule meetings, research things, draft replies, and keep track of reminders. You decide what it can see and do.'],
      ['Do I need to be technical?', 'No. Most of the people I help aren’t. I explain things in plain terms and set everything up so it’s easy to use.'],
      ['Is my data safe?', 'Before we connect anything, I’ll show you what each tool can see. Where it matters, I’ll suggest options that keep private information private.'],
      ['Can you help with tech that isn’t AI?', 'Sometimes. Send me a note about what you need and I’ll tell you if I can help.'],
      ['How much does it cost?', 'The consultation call is a set price you’ll see when you book. Setup and training get a fixed quote in writing before anything starts.'],
    ],
  },

  {
    slug: 'podcasts',
    name: 'Podcast consulting',
    menuDesc: 'Setup, publishing, distribution, and clips.',
    icon: 'mic',
    viz: 'podcast',
    kicker: 'Podcast setup and distribution',
    metaDescription:
      'Podcast consulting in the San Francisco Bay Area: podcast website and RSS feed setup, Spotify, Apple Podcasts, and YouTube, publishing and distribution, and social clips.',
    h1: 'Get your podcast set up and out into the world.',
    lead: 'I take care of the parts of podcasting most people would rather skip: the website, the RSS feed, getting listed on Spotify, Apple Podcasts, and YouTube, and publishing every episode. I can also cut clips and post them to your social accounts.',
    problem: {
      intro: 'Recording is usually the easy part. Here’s where shows get stuck.',
      cards: [
        {
          icon: 'file',
          title: 'The setup is confusing.',
          quote: '“RSS feed? Hosting? How do we even get on Spotify?”',
          text: 'Feeds, hosts, and directory settings are a maze the first time, and mistakes are a pain to undo.',
        },
        {
          icon: 'clock',
          title: 'Publishing takes forever.',
          quote: '“Every episode means uploading to four places and writing it all up.”',
          text: 'Titles, descriptions, thumbnails, and show notes, repeated on every platform, for every episode.',
        },
        {
          icon: 'chat',
          title: 'Nobody sees it.',
          quote: '“We put episodes out and nothing happens.”',
          text: 'Without short clips on the apps people actually scroll, new listeners never find the show.',
        },
      ],
    },
    stagesIntro: 'From an empty feed to episodes and clips going out on a schedule, with you approving each one.',
    stages: [
      {
        name: 'Talk',
        title: 'A call about your show',
        text: 'Tell me what the show is about, who it’s for, and how often you want to publish. I’ll tell you what you need and what you can skip.',
        get: ['A plan for your show', 'Which platforms to use', 'A fixed quote'],
      },
      {
        name: 'Set up',
        title: 'Build the backend',
        text: 'I set up your podcast website, RSS feed, and hosting, then get the show listed on Spotify, Apple Podcasts, YouTube, and the other directories.',
        get: ['Podcast website', 'RSS feed and hosting', 'Your show on every platform'],
      },
      {
        name: 'Publish',
        title: 'Publish every episode',
        text: 'You send me the finished episode. I upload it with the title, description, and thumbnail, and publish it everywhere on your schedule.',
        get: ['Uploads to every platform', 'Titles and show notes', 'A steady schedule'],
      },
      {
        name: 'Clip & post',
        title: 'Clips for social',
        text: 'I pull the best moments into short clips and post them to YouTube, Instagram, TikTok, and Facebook.',
        get: ['Short clips from each episode', 'Posted on four platforms', 'Captions on every clip'],
      },
    ],
    workH2: 'Podcast websites I’ve built.',
    faqs: [
      ['We’ve never had a podcast. Can you set everything up?', 'Yes. I’ll build the podcast website, set up the RSS feed and hosting, and get the show onto Spotify, Apple Podcasts, YouTube, and the other directories.'],
      ['Which platforms do you publish to?', 'Spotify, Apple Podcasts, YouTube, Amazon Music, and the other directories your RSS feed reaches. I handle the uploads on each one.'],
      ['Do you make clips for social media?', 'Yes. I cut short clips from each episode and post them to YouTube, Instagram, TikTok, and Facebook.'],
      ['Do you record or edit episodes?', 'That isn’t part of my standard packages, but ask me. I’m happy to talk through options.'],
      ['Can you help with other parts of the show?', 'Yes. I also consult on format, equipment, recording setup, guests, and growing an audience. Get in touch and tell me what you’re stuck on.'],
      ['How much does it cost?', 'It depends on whether you need a one-time setup, ongoing publishing, clips, or all three. You’ll get a fixed quote in writing before I start.'],
      ['Who owns the show?', 'You do: the name, the feed, the channels, the episodes, and every file. I set the accounts up in your name.'],
    ],
  },
];

// ---------------------------------------------------------------------------
// Services and prices: one file, used everywhere.
// ---------------------------------------------------------------------------
const PRICES_FILE = new URL('../../services-and-prices.json', import.meta.url);
const catalog = JSON.parse(readFileSync(PRICES_FILE, 'utf8'));
const catalogById = new Map(catalog.services.map((c) => [c.id, c]));
for (const svc of services) {
  const entry = catalogById.get(svc.slug);
  if (!entry) throw new Error(`services-and-prices.json has no entry for "${svc.slug}"`);
  if (!entry.packages?.length) throw new Error(`services-and-prices.json: "${svc.slug}" has no packages`);
  svc.packages = entry.packages;
  svc.extras = entry.extras ?? [];
  svc.startingPrice = (entry.startingPrice || '').trim();
}

const findPackage = (svc, id) => {
  const p = [...svc.packages, ...svc.extras].find((x) => x.id === id);
  if (!p) throw new Error(`No package "${id}" for ${svc.slug} in services-and-prices.json`);
  return p;
};

/** Price block text for a package or extra. */
/**
 * Read a price field from the JSON: accepts 1500, "1500", "$1,500", or "" (unset).
 * Returns a number or null. Throws on anything else so typos fail the build
 * instead of quietly showing the wrong price.
 */
function parsePrice(value, where) {
  if (value === undefined || value === null) return null;
  const raw = String(value).trim();
  if (raw === '') return null;
  const n = Number(raw.replace(/[$,\s]/g, ''));
  if (!Number.isFinite(n) || n < 0) throw new Error(`services-and-prices.json: "${raw}" is not a valid price (${where})`);
  return n;
}

const money = (n) => `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

/** Price block text for a package or extra: "From $X", "$X–$Y", "$X", or the blank label. */
export function priceText(p) {
  const from = parsePrice(p.from, `${p.id}.from`);
  const to = parsePrice(p.to, `${p.id}.to`);
  if (from === null && to !== null) throw new Error(`services-and-prices.json: ${p.id} has a "to" price but no "from"`);
  if (from !== null && to !== null && to < from) throw new Error(`services-and-prices.json: ${p.id} "to" (${to}) is lower than "from" (${from})`);

  let amount;
  if (from === null) amount = (p.emptyPriceLabel || 'Contact for pricing').trim();
  else if (to === null) amount = `From ${money(from)}`;
  else if (to === from) amount = money(from);
  else amount = `${money(from)}–${money(to)}`;

  const priced = from !== null;
  const fallback = priced
    ? p.billing === 'monthly' ? 'per month' : 'one-time'
    : p.billing === 'monthly' ? 'monthly plan' : '';
  return { amount, note: (p.priceNote || '').trim() || fallback, priced };
}

/** Contact link that pre-fills the form with the service and package. */
const contactHref = (svc, pkgName) =>
  `{{root}}contact.html?service=${svc.slug}&amp;package=${encodeURIComponent(pkgName)}`;

/**
 * A service's starting price: the typed override if there is one, otherwise
 * "From $X" using the lowest one-time "from" across its packages. If only
 * monthly packages are priced, it shows "From $X/month". Blank if nothing is priced.
 */
function serviceStartingPrice(svc) {
  if (svc.startingPrice) return svc.startingPrice;
  const lowest = (billing) =>
    svc.packages
      .filter((p) => (p.billing === 'monthly') === (billing === 'monthly'))
      .map((p) => parsePrice(p.from, `${p.id}.from`))
      .filter((n) => n !== null);
  const oneTime = lowest('one-time');
  if (oneTime.length) return `From ${money(Math.min(...oneTime))}`;
  const monthly = lowest('monthly');
  return monthly.length ? `From ${money(Math.min(...monthly))}/month` : '';
}

/** Starting price badge ({{startingPrice:slug}}), blank when unset. */
export function startingPriceHtml(slug) {
  const svc = services.find((x) => x.slug === slug);
  if (!svc) throw new Error(`Unknown service ${slug}`);
  const text = serviceStartingPrice(svc);
  return text ? `<span class="service-card__price">${esc(text)}</span>` : '';
}

// The "work" band only appears on services that have real projects.
const hasWork = (slug) => work.some((w) => w.service === slug || w.alsoFor?.includes(slug));

// ---------------------------------------------------------------------------
// Shared section renderers (also used by the homepage)
// ---------------------------------------------------------------------------

const esc = (s) => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderStages(stages, { h2, intro, id = 'how-it-works', warm = true }) {
  const tabs = stages
    .map(
      (s, i) => `
        <button class="stage-tab" role="tab" type="button" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
          <span class="stage-tab__pill">Step ${i + 1}</span>
          <span class="stage-tab__name">${esc(s.name)}</span>
          <span class="stage-tab__dot">${i + 1}</span>
        </button>`,
    )
    .join('');
  const panels = stages
    .map(
      (s, i) => `
      <div class="stage-panel" role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}"${i === 0 ? '' : ' hidden'}>
        <div class="stage-panel__text">
          <h3 class="h3">${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          <p class="stage-panel__label">You get</p>
          <ul class="check-chips">${s.get.map((g) => `<li>{{icon:check}}${esc(g)}</li>`).join('')}</ul>
        </div>
        <div class="stage-panel__visual">
          <span class="example-tag">Example</span>
          <div class="board">
            <div class="board__bar"><i></i><i></i><i></i><span>Step ${i + 1} · ${esc(s.name)}</span></div>
            <div class="board__grid">
              ${s.get.map((g, j) => `<div class="note note--${j % 4}"><small>0${j + 1}</small>${esc(g)}</div>`).join('')}
              <div class="note note--sign"><small>Status</small>Signed off {{icon:check}}</div>
            </div>
          </div>
        </div>
      </div>`,
    )
    .join('');

  return `
  <section class="section${warm ? ' section--warm' : ''}" id="${id}">
    <div class="container">
      <header class="section-head" data-reveal>
        <p class="eyebrow">How it works</p>
        <h2 class="h2">${esc(h2)}</h2>
        <p class="lead">${esc(intro)}</p>
      </header>
      <div class="stages" data-tabs data-reveal>
        <div class="stage-tabs" role="tablist" aria-label="Steps">${tabs}
          <span class="stage-tabs__line" aria-hidden="true"></span>
        </div>
        ${panels}
      </div>
    </div>
  </section>`;
}

export function renderProblem({ intro, cards }) {
  return `
  <section class="section section--rule" id="problem">
    <div class="container">
      <header class="section-head section-head--center" data-reveal>
        <p class="eyebrow">Sound familiar?</p>
        <h2 class="h2">${esc(intro)}</h2>
      </header>
      <div class="problem-grid">
        ${cards
          .map(
            (c, i) => `
        <article class="problem-card" data-reveal style="--d:${i * 80}ms">
          <div class="problem-card__art" aria-hidden="true">
            <span class="problem-card__icon">{{icon:${c.icon}}}</span>
            <span class="problem-card__bubble">${esc(c.quote)}</span>
            <span class="problem-card__lines"><i></i><i></i><i></i></span>
          </div>
          <h3 class="h4">${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>
        </article>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

export function renderFaqs(faqs, { h2 = 'Questions people ask', eyebrow = 'FAQs' } = {}) {
  return `
  <section class="section" id="faqs">
    <div class="container container--narrow">
      <header class="section-head" data-reveal>
        <p class="eyebrow">${eyebrow}</p>
        <h2 class="h2">${esc(h2)}</h2>
      </header>
      <div class="faq" data-reveal>
        ${faqs
          .map(
            ([q, a], i) => `
        <details class="faq__item"${i === 0 ? ' open' : ''}>
          <summary class="faq__q">${esc(q)}<span class="faq__icon" aria-hidden="true"></span></summary>
          <div class="faq__a"><p>${esc(a)}</p></div>
        </details>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

function renderPackages(s) {
  const note = s.extras[0];
  const noteText = {
    'ai-consulting': ['Need help with other tech?', 'If it isn’t AI but it’s tech you’re stuck on, send me a note. I’ll tell you if it’s something I can help with.'],
    podcasts: ['Stuck on another part of your show?', 'I also consult on format, equipment, recording setup, guests, and growing an audience. Tell me what you’re working on.'],
  }[s.slug];

  return `
  <section class="section section--warm" id="packages">
    <div class="container">
      <header class="section-head section-head--center" data-reveal>
        <p class="eyebrow">Services and prices</p>
        <h2 class="h2">Pick what you need.</h2>
        <p class="lead">Every project gets a fixed price in writing before I start.</p>
      </header>
      <div class="packages${s.packages.length === 4 ? ' packages--4' : ''}">
        ${s.packages
          .map((p, i) => {
            const price = priceText(p);
            return `
        <article class="package${p.featured ? ' package--featured' : ''}" data-reveal style="--d:${i * 80}ms">
          ${p.featured && p.flag ? `<span class="package__flag">${esc(p.flag)}</span>` : ''}
          <p class="package__kicker">${esc(s.name)}</p>
          <h3 class="h3">${esc(p.name)}</h3>
          <p class="package__for">${esc(p.for)}</p>
          <div class="package__price"><span class="package__amount">${esc(price.amount)}</span>${price.note ? `<span class="package__per">${esc(price.note)}</span>` : ''}</div>
          <ul class="package__list">${p.includes.map((it) => `<li>{{icon:check}}${esc(it)}</li>`).join('')}</ul>
          <a class="btn ${p.featured ? 'btn--primary' : 'btn--outline'} btn--block" href="${contactHref(s, p.name)}">
            <span>${esc(p.buttonLabel || `Ask about ${p.name.toLowerCase()}`)}</span><span class="btn__arrow">{{icon:arrow}}</span>
          </a>
        </article>`;
          })
          .join('')}
      </div>
      ${note && noteText ? `
      <div class="packages-note" data-reveal>
        <span class="packages-note__icon">{{icon:chat}}</span>
        <div>
          <h3 class="h4">${esc(noteText[0])}</h3>
          <p>${esc(noteText[1])}</p>
        </div>
        <div class="packages-note__action">
          ${priceText(note).priced ? `<span class="packages-note__price">${esc(priceText(note).amount)} <small>${esc(priceText(note).note)}</small></span>` : ''}
          <a class="btn btn--outline" href="${contactHref(s, note.name)}">Ask about ${esc(note.name.toLowerCase())} {{icon:arrow}}</a>
        </div>
      </div>` : ''}
    </div>
  </section>`;
}

export function renderServicePage(s) {
  const meta = JSON.stringify({ title: s.name, description: s.metaDescription, nav: 'services', bodyClass: 'has-dark-hero' });
  const others = services.filter((o) => o.slug !== s.slug);
  const ctaPkg = s.cta ? findPackage(s, s.cta.package) : null;

  return `<!--meta ${meta} -->
  <section class="hero hero--service">
    <div class="hero__bg" aria-hidden="true"></div>
    <div class="container hero__inner hero__inner--split">
      <div class="hero__copy" data-reveal>
        <p class="eyebrow eyebrow--light">${esc(s.name)}</p>
        <p class="hero__kicker">${esc(s.kicker)}</p>
        <h1 class="h1">${esc(s.h1)}</h1>
        <p class="hero__lead">${esc(s.lead)}</p>
        ${serviceStartingPrice(s) ? `<p class="hero__price">${esc(serviceStartingPrice(s))}</p>` : ''}
        <div class="btn-row">
          ${ctaPkg ? `<a class="btn btn--primary btn--lg" href="${contactHref(s, ctaPkg.name)}">
            <span class="avatar avatar--btn" aria-hidden="true">AM</span>
            <span>${esc(s.cta.label)}</span>
            <span class="btn__arrow">{{icon:arrow}}</span>
          </a>` : '{{> btn-primary}}'}
          <a class="btn btn--ghost-light btn--lg" href="#packages">See services and prices {{icon:arrow}}</a>
        </div>
      </div>
      <div class="hero__visual" data-reveal style="--d:120ms">
        <div class="viz-panel viz-panel--${s.viz}">
          <span class="example-tag${['web', 'ai'].includes(s.viz) ? '' : ' example-tag--light'}">Example</span>
          {{viz:${s.viz}}}
        </div>
      </div>
    </div>
  </section>

  ${renderProblem(s.problem)}

  ${renderPackages(s)}

  ${renderStages(s.stages, { h2: 'How working with me goes.', intro: s.stagesIntro, warm: false })}

  ${hasWork(s.slug) ? `
  <section class="section section--dark" id="work">
    <div class="container">
      <header class="section-head section-head--row" data-reveal>
        <div>
          <p class="eyebrow eyebrow--light">Recent work</p>
          <h2 class="h2">${esc(s.workH2)}</h2>
        </div>
        <a class="btn btn--ghost-light" href="{{root}}work.html">See all work {{icon:arrow}}</a>
      </header>
      <div class="work-grid work-grid--three" data-reveal>
        {{work:service:${s.slug}}}
      </div>
    </div>
  </section>` : ''}

  ${renderFaqs(s.faqs)}

  <section class="section section--tight">
    <div class="container">
      <div class="cross-links" data-reveal>
        <p>I also help with:</p>
        <ul class="cross-links__list">${others.map((o) => `<li><a class="link-chip" href="{{root}}services/${o.slug}.html">{{icon:${o.icon}}}${esc(o.name)}{{icon:arrow}}</a></li>`).join('')}</ul>
      </div>
    </div>
  </section>

  {{> cta-founder}}
`;
}
