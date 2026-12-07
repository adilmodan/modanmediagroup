/* Modan Media Group — site behavior. No dependencies. Every feature is
   progressive: without JS the content is still visible and usable. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: floating pill on scroll ---------- */
  const header = $('[data-header]');
  if (header) {
    let ticking = false;
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Services mega-menu ---------- */
  $$('[data-menu]').forEach((item) => {
    const trigger = $('.nav__trigger', item);
    const setOpen = (open) => {
      item.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    };
    trigger.addEventListener('click', () => setOpen(!item.classList.contains('is-open')));
    item.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) trigger.setAttribute('aria-expanded', 'true'); });
    item.addEventListener('mouseleave', () => { if (!item.classList.contains('is-open')) trigger.setAttribute('aria-expanded', 'false'); });
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) setOpen(false); });
    document.addEventListener('click', (e) => { if (!item.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && item.classList.contains('is-open')) { setOpen(false); trigger.focus(); }
    });
  });

  /* ---------- Mobile menu ---------- */
  const toggle = $('[data-menu-toggle]');
  const mobileMenu = $('#mobile-menu');
  if (toggle && mobileMenu && header) {
    const setOpen = (open) => {
      mobileMenu.hidden = !open;
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setOpen(mobileMenu.hidden));
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) { setOpen(false); toggle.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 900 && !mobileMenu.hidden) setOpen(false); });
  }

  /* ---------- Hero showcase: crossfade + progress dashes ----------
     The active dash's CSS fill animation is the timer: when it ends, we
     advance. Pausing the animation (hover, focus, off-screen) pauses the
     rotation for free. */
  $$('[data-rotator]').forEach((rotator) => {
    const slides = $$('[data-slide]', rotator);
    const dashes = $$('.showcase__dashes button', rotator);
    const caption = $('[data-caption]', rotator);
    const captionText = $('[data-caption-text]', rotator);
    if (slides.length < 2) return;
    let index = 0;

    if (reducedMotion) rotator.classList.add('is-static');

    const go = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
      dashes.forEach((d, i) => {
        d.classList.remove('is-active');
        d.setAttribute('aria-pressed', String(i === index));
      });
      const dash = dashes[index];
      void dash.offsetWidth; // restart the CSS animation
      dash.classList.add('is-active');

      const slide = slides[index];
      caption.classList.add('is-swapping');
      setTimeout(() => {
        captionText.textContent = slide.dataset.title;
        caption.setAttribute('href', slide.dataset.href);
        caption.classList.remove('is-swapping');
      }, 220);
    };

    dashes.forEach((d, i) => {
      d.addEventListener('click', () => go(i));
      $('i', d).addEventListener('animationend', () => { if (d.classList.contains('is-active')) go(index + 1); });
    });

    const pause = (on) => rotator.classList.toggle('is-paused', on);
    const stage = $('.showcase__stage', rotator);
    let hovering = false;
    let offscreen = false;
    const sync = () => pause(hovering || offscreen || rotator.contains(document.activeElement));
    stage.addEventListener('pointerenter', () => { hovering = true; sync(); });
    stage.addEventListener('pointerleave', () => { hovering = false; sync(); });
    rotator.addEventListener('focusin', sync);
    rotator.addEventListener('focusout', () => setTimeout(sync, 0));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { offscreen = !entry.isIntersecting; sync(); }, { threshold: 0.25 }).observe(rotator);
    }
  });

  /* ---------- Scroll reveal (fade / slide / un-blur) ---------- */
  const revealables = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Tabs (How it works stages) ---------- */
  $$('[data-tabs]').forEach((group) => {
    const tabs = $$('[role="tab"]', group);
    const select = (tab, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        select(tabs[(map[e.key] + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ---------- Exclusive accordions (fallback for <details name>) ---------- */
  if (!('name' in HTMLDetailsElement.prototype)) {
    $$('details[name]').forEach((d) => {
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        $$(`details[name="${d.getAttribute('name')}"]`).forEach((o) => { if (o !== d) o.open = false; });
      });
    });
  }

  /* ---------- Work carousel ---------- */
  $$('[data-carousel]').forEach((carousel) => {
    const track = $('[data-track]', carousel);
    const prev = $('[data-prev]', carousel);
    const next = $('[data-next]', carousel);
    const step = () => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
      return card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reducedMotion ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reducedMotion ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Work filters ---------- */
  const filterBar = $('[data-filters]');
  const filterGrid = $('[data-filter-grid]');
  if (filterBar && filterGrid) {
    const buttons = $$('[data-filter]', filterBar);
    const empty = $('[data-filter-empty]');
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      const value = btn.dataset.filter;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      let shown = 0;
      $$('.work-card', filterGrid).forEach((card) => {
        const match = value === 'all' || card.dataset.service === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    }));
  }

  /* ---------- Copy email ---------- */
  $$('[data-copy]').forEach((btn) => {
    const label = $('[data-copy-label]', btn);
    const original = label ? label.textContent : '';
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        const ta = Object.assign(document.createElement('textarea'), { value: text });
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch { ok = false; }
        ta.remove();
      }
      if (label) {
        label.textContent = ok ? 'Copied to clipboard' : text;
        setTimeout(() => { label.textContent = original; }, 2200);
      }
    });
  });

  /* ---------- Contact form → pre-filled email ----------
     There is no backend. The form builds a mailto: link so the visitor's
     own email app opens with the message ready to send. */
  const form = $('[data-contact-form]');
  if (form) {
    const TO = 'modanmediagroup@gmail.com';
    const error = $('[data-form-error]', form);
    const success = $('[data-form-success]', form);

    // ?service=slug ticks the matching box; ?package=Name pre-fills the message.
    const params = new URLSearchParams(location.search);
    const preset = params.get('service');
    if (preset) {
      const box = $(`input[data-slug="${CSS.escape(preset)}"]`, form);
      if (box) box.checked = true;
    }
    const pkg = (params.get('package') || '').slice(0, 80);
    const msg = form.elements.message;
    if (pkg && msg && !msg.value) {
      if (/consultation call/i.test(pkg)) msg.value = 'I’d like to book an AI consultation call.\n\nA little about me or my business: ';
      else if (/something else/i.test(pkg)) msg.value = 'I need help with something that isn’t on your site: ';
      else msg.value = `I’m interested in: ${pkg}.\n\n`;
      if (/something else/i.test(pkg)) { const other = $('input[data-slug="other"]', form); if (other) other.checked = true; }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const company = String(data.get('company') || '').trim();
      const message = String(data.get('message') || '').trim();
      const timing = String(data.get('timing') || '').trim();
      const services = data.getAll('service').map(String);

      const problems = [];
      const mark = (field, bad) => form.elements[field].setAttribute('aria-invalid', String(bad));
      mark('name', !name); if (!name) problems.push('your name');
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      mark('email', !emailOk); if (!emailOk) problems.push('a valid email');
      mark('message', !message); if (!message) problems.push('a few words about the project');

      if (problems.length) {
        const list = problems.length < 3
          ? problems.join(' and ')
          : `${problems.slice(0, -1).join(', ')}, and ${problems.at(-1)}`;
        error.textContent = `Please add ${list}.`;
        error.hidden = false;
        success.hidden = true;
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      error.hidden = true;

      const subject = `${services.length ? `${services.join(' + ')} inquiry` : 'Hi Adil'}${company ? ` from ${company}` : ''}`;
      const details = [`Name: ${name}`, `Email: ${email}`];
      if (company) details.push(`Company: ${company}`);
      if (services.length) details.push(`Interested in: ${services.join(', ')}`);
      if (timing) details.push(`Timing: ${timing}`);
      const body = `${details.join('\n')}\n\n${message}`;

      window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      success.hidden = false;
    });
  }
})();
