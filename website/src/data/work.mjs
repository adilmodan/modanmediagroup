// Work / portfolio entries: real projects only.
//
// Fields:
//   service   one of: website-design | ai-consulting | podcasts
//   title     project name
//   client    one short line on who it was for
//   summary   one or two sentences on what was built
//   tags      short labels shown as pills
//   image     screenshot or photo in src/assets/ (16:10 looks best)
//   url       live site. Leave '' until it's live: the card then shows without a link.
//   featured  true = shown on the homepage
//   alsoFor   other service pages this project should appear on
//
// Screenshots were taken from each project's own build on 2026-12-06.

export const SERVICE_LABELS = {
  'website-design': 'Website',
  'ai-consulting': 'AI & tech',
  podcasts: 'Podcast',
};

export const work = [
  {
    service: 'website-design',
    title: 'The Houseboat Whisperer',
    client: 'Painting company · Sausalito, CA',
    summary:
      'A new site for a Sausalito painting company that’s been working on houseboats and homes since 1991. It has a before-and-after gallery, client reviews, and a form for free estimates.',
    tags: ['7 pages', 'Before & after gallery', 'Estimate requests'],
    image: 'img/work/houseboat-whisperer.jpg',
    url: '',
    featured: true,
  },
  {
    service: 'website-design',
    title: 'PLR (Peace Love Respect)',
    client: 'Community organization · Marin County, CA',
    summary:
      'A site for a Marin County community group. It tells their story, shows the people they’ve helped, and makes it easy to donate or volunteer. Includes a matching logo kit.',
    tags: ['Nonprofit', 'Donations', 'Logo kit'],
    image: 'img/work/plr-peace-love-respect.jpg',
    url: '',
    featured: true,
  },
  {
    service: 'website-design',
    title: 'Waterfront Tales',
    client: 'Podcast · Sausalito, CA',
    summary:
      'A site for a podcast about life on the Marin waterfront. New episodes show up on their own as soon as they’re published, with a player built in.',
    tags: ['Podcast site', 'RSS feed', 'Audio player'],
    image: 'img/work/waterfront-tales.jpg',
    url: '',
    featured: true,
    alsoFor: ['podcasts'],
  },

  /* Placeholder entries, kept for later. Uncomment and fill in once there is
     real work to show for AI consulting or podcasts.
     Cards without an `image` use built-in placeholder artwork.

  {
    service: 'podcasts',
    title: 'Podcast project',
    client: 'Show name · Location',
    summary: 'What we produced: recording, editing, and distribution.',
    tags: ['Recording', 'Editing', 'Distribution'],
    featured: true,
  },
  {
    service: 'ai-consulting',
    title: 'AI project',
    client: 'Company · Location',
    summary: 'The manual work it replaced, and the time it saves each week.',
    tags: ['AI agent', 'Workflow', 'Training'],
    featured: true,
  },
  */
];

const ART = {
  'website-design': `
    <div class="art-web" aria-hidden="true">
      <div class="art-web__bar"><i></i><i></i><i></i><span></span></div>
      <div class="art-web__body">
        <div class="art-web__hero"><b></b><b></b><em></em></div>
        <div class="art-web__img"></div>
      </div>
    </div>`,
  podcasts: `
    <div class="art-pod" aria-hidden="true">
      <div class="art-pod__wave">${Array.from({ length: 28 }, (_, i) => `<i style="--h:${[30, 55, 80, 45, 95, 60, 35, 70][i % 8]}%"></i>`).join('')}</div>
      <div class="art-pod__chip"><span></span>EP 01</div>
    </div>`,
  'ai-consulting': `
    <div class="art-ai" aria-hidden="true">
      <span class="art-ai__node">Trigger</span>
      <span class="art-ai__line"></span>
      <span class="art-ai__node art-ai__node--lime">Agent</span>
      <span class="art-ai__line"></span>
      <span class="art-ai__node">Action</span>
    </div>`,
};

const ARROW = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function renderWorkCards(items, { root, variant }) {
  return items
    .map((w) => {
      const media = w.image
        ? `<img src="${root}assets/${esc(w.image)}" alt="Screenshot of the ${esc(w.title)} website" loading="lazy" width="1440" height="900">`
        : `<span class="placeholder-tag">Placeholder image</span>${ART[w.service]}`;
      const tag = w.url ? 'a' : 'div';
      const linkAttrs = w.url ? ` href="${esc(w.url)}" target="_blank" rel="noopener"` : '';
      const arrow = w.url ? `<span class="work-card__arrow">${ARROW}</span>` : '';
      return `
      <article class="work-card work-card--${variant}" data-service="${w.service}">
        <${tag} class="work-card__link"${linkAttrs}>
          <div class="work-card__media${w.image ? '' : ` art art--${w.service}`}">${media}</div>
          <div class="work-card__body">
            ${w.client ? `<p class="work-card__client">${esc(w.client)}</p>` : ''}
            <h3 class="work-card__title">${esc(w.title)}${arrow}</h3>
            <p class="work-card__summary">${esc(w.summary)}</p>
            <ul class="pills" aria-label="Tags">
              <li class="pill pill--lime"><span class="pill__dot"></span>${SERVICE_LABELS[w.service]}</li>
              ${w.tags.map((t) => `<li class="pill">${esc(t)}</li>`).join('')}
            </ul>
          </div>
        </${tag}>
      </article>`;
    })
    .join('\n');
}
