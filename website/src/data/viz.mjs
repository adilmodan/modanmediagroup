// CSS/HTML illustrations used in heroes and service cards. They are
// illustrative examples, not real client work, and are labeled "Example"
// wherever they appear. Use {{viz:name}} in pages.

const wave = (n, seed) =>
  Array.from({ length: n }, (_, i) => {
    const h = 18 + Math.round(Math.abs(Math.sin((i + 1) * seed) * 70 + Math.cos(i * 0.7) * 12));
    return `<i style="--h:${Math.min(h, 96)}%"></i>`;
  }).join('');

const VIZ = {
  web: `
  <div class="viz viz--web" aria-hidden="true">
    <div class="viz-web__window">
      <div class="viz-web__bar"><i></i><i></i><i></i><span class="viz-web__url">yourbusiness.com</span></div>
      <div class="viz-web__page">
        <div class="viz-web__nav"><b></b><span></span><span></span><span></span><em></em></div>
        <div class="viz-web__hero">
          <div class="viz-web__copy">
            <span class="viz-line viz-line--xl"></span>
            <span class="viz-line viz-line--lg"></span>
            <span class="viz-line viz-line--sm"></span>
            <span class="viz-web__btn">Book a visit</span>
          </div>
          <div class="viz-web__photo"></div>
        </div>
        <div class="viz-web__cards"><span></span><span></span><span></span></div>
      </div>
    </div>
    <div class="viz-cursor viz-cursor--a"><svg viewBox="0 0 16 16"><path d="M2 1l11 6-5 1.5L6 14z"/></svg><span>You</span></div>
    <div class="viz-cursor viz-cursor--b"><svg viewBox="0 0 16 16"><path d="M2 1l11 6-5 1.5L6 14z"/></svg><span>Modan</span></div>
  </div>`,


  podcast: `
  <div class="viz viz--podcast" aria-hidden="true">
    <div class="viz-pod__card">
      <div class="viz-pod__top">
        <span class="viz-pod__mic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></span>
        <span class="viz-pod__title"><b>Episode 12</b><small>Recording · 00:24:51</small></span>
        <span class="viz-pod__live"><i></i>Live</span>
      </div>
      <div class="viz-pod__track"><span class="viz-pod__label">Host</span><div class="viz-pod__wave">${wave(44, 1.7)}</div></div>
      <div class="viz-pod__track"><span class="viz-pod__label">Guest</span><div class="viz-pod__wave viz-pod__wave--lime">${wave(44, 2.3)}</div></div>
    </div>
    <div class="viz-pod__chips"><span>Apple Podcasts</span><span>Spotify</span><span>YouTube</span></div>
  </div>`,

  ai: `
  <div class="viz viz--ai" aria-hidden="true">
    <div class="viz-ai__flow">
      <div class="viz-ai__node"><small>Trigger</small><b>New inquiry</b></div>
      <span class="viz-ai__link"></span>
      <div class="viz-ai__node viz-ai__node--agent"><small>AI agent</small><b>Qualifies &amp; drafts a reply</b></div>
      <span class="viz-ai__link"></span>
      <div class="viz-ai__stack">
        <div class="viz-ai__node"><small>Action</small><b>CRM updated</b></div>
        <div class="viz-ai__node"><small>Action</small><b>Call booked</b></div>
      </div>
    </div>
    <div class="viz-ai__bubble">Reply drafted for review</div>
  </div>`,
};

export function viz(name) {
  const body = VIZ[name];
  if (!body) throw new Error(`Unknown viz: ${name}`);
  return body;
}
