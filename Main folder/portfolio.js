const pointerMotion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');

for (const surface of document.querySelectorAll('[data-pointer]')) {
  let frame = 0;
  let pointer;

  function resetPointer() {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const property of ['--spot-x', '--spot-y']) {
      surface.style.removeProperty(property);
    }
  }

  surface.addEventListener('pointermove', (event) => {
    if (!pointerMotion.matches || event.pointerType === 'touch') return;
    pointer = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = (pointer.clientX - bounds.left) / bounds.width;
      const y = (pointer.clientY - bounds.top) / bounds.height;
      surface.style.setProperty('--spot-x', `${x * 100}%`);
      surface.style.setProperty('--spot-y', `${y * 100}%`);
    });
  }, { passive: true });
  surface.addEventListener('pointerleave', resetPointer);
  pointerMotion.addEventListener('change', resetPointer);
}

const views = [...document.querySelectorAll('[data-portfolio-view]')];
const homeView = views[0];
const navigationLinks = [...document.querySelectorAll('.nav-links a, .nav-contact')];
const projectLinks = [...document.querySelectorAll('.project-preview')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroCopy = homeView.querySelector('.hero-copy');
const graphIndex = document.getElementById('graph-index');
const graphButton = graphIndex.querySelector('button');
const graphPanel = document.getElementById('network-link-panel');
const projectLinkNotice = document.getElementById('project-link-notice');
const projectsView = projectLinkNotice.closest('[data-portfolio-view]');
// Reuse this script's ?v= cache-busting query for the lazy-loaded graph bundles.
const assetVersion = document.currentScript ? new URL(document.currentScript.src).search : '';
// Phones, Data Saver, and slow connections get the flat 2D graph (about a fifth of the download).
// The 3D graph needs the two Three.js bundles first.
const connection = navigator.connection;
const lightGraph = matchMedia('(max-width: 680px)').matches || connection?.saveData === true ||
  ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
const graphScripts = (lightGraph ? ['hero-motion-lite.js'] : ['hero-graph-core.js', 'hero-graph-renderer.js', 'hero-motion.js'])
  .map((file) => file + assetVersion);
let loadedGraphScripts = 0;
let graphLoading = false;
let homeIntroPlayed = false;
let homeIntroTimeout;
let currentView;
let currentHash;
let viewTransition;
let arrivalProject;
let arrivalObserver;
let arrivalTimer;
// Set by enableProjectProgress; navigation calls it so the bar follows jumps between tiles on the same row.
let refreshProjectProgress = () => {};
const themeColor = document.querySelector('meta[name="theme-color"]');

// Squash and stretch bump for the project progress counter: falls stretched, flattens, rebounds, settles.
// scaleX × scaleY stays close to 1 so the shape keeps its volume; `amount` softens the motion.
function squash(element, { delay = 0, amount = 1 } = {}) {
  if (!element || reducedMotion.matches) return;
  const shape = (x, y) => `scale(${1 + (x - 1) * amount}, ${1 + (y - 1) * amount})`;
  const drop = amount === 1 ? '-.6em' : `${-.6 * amount}em`;
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate([
    { offset: 0, opacity: amount === 1 ? 0 : 1, transform: `translateY(${drop}) ${shape(.75, 1.3)}`, easing: 'cubic-bezier(.55,0,1,.45)' },
    { offset: .38, opacity: 1, transform: `translateY(0) ${shape(1.4, .7)}`, easing: 'cubic-bezier(0,.55,.45,1)' },
    { offset: .6, transform: `translateY(${-.14 * amount}em) ${shape(.9, 1.12)}`, easing: 'cubic-bezier(.55,0,1,.45)' },
    { offset: .8, transform: `translateY(0) ${shape(1.08, .93)}`, easing: 'ease-out' },
    { offset: 1, opacity: 1, transform: 'none' },
  ], { duration: 620, delay, fill: 'backwards' });
}

function routeFor(hash) {
  if (!hash || hash === '#') return { hash: '', view: homeView, target: homeView };
  let fragment;
  try {
    fragment = decodeURIComponent(hash.slice(1)).trim().replace(/\/+$/, '');
  } catch {
    return null;
  }
  const projectPath = /^(?:projects|skills)\/(.+)$/i.exec(fragment);
  const id = projectPath?.[1] ?? (/^projects$/i.test(fragment) ? 'skills' : fragment);
  const target = document.getElementById(id) || document.getElementById(id.toLowerCase());
  const view = target?.closest('[data-portfolio-view]');
  return view && (!projectPath || view === projectsView) ? { hash: '#' + target.id, view, target } : null;
}

function showLocation(moveFocus = false) {
  const route = routeFor(location.hash);
  const destination = route || { hash: '#skills', view: projectsView, target: projectsView };
  if (location.hash !== destination.hash) history.replaceState(history.state, '', destination.hash);
  projectLinkNotice.hidden = Boolean(route);
  if (!route) currentHash = undefined;
  showView(destination, moveFocus || !route || Boolean(destination.target.closest('.project')));
}

function highlightArrival(project, fromGraph) {
  arrivalObserver?.disconnect();
  clearTimeout(arrivalTimer);
  arrivalProject?.removeAttribute('data-arrived');
  arrivalProject = project;
  if (!project) return;

  function accent() {
    const featured = fromGraph && project.id === 'norsked';
    project.setAttribute('data-arrived', featured ? 'graph' : '');
    arrivalTimer = setTimeout(() => project.removeAttribute('data-arrived'), featured ? 1450 : 1050);
  }

  const heading = project.querySelector('.project-name');
  if (!heading || !('IntersectionObserver' in window)) {
    accent();
    return;
  }
  // For a long smooth scroll, start the accent when the destination clears the header.
  const header = document.querySelector('.site-header');
  const inset = getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
  arrivalObserver = new IntersectionObserver(([entry], observer) => {
    if (project !== arrivalProject || !entry.isIntersecting || entry.intersectionRatio < .5) return;
    observer.disconnect();
    accent();
  }, { rootMargin: `-${inset}px 0px 0px`, threshold: .5 });
  arrivalObserver.observe(heading);
}

function finishHomeIntro(reveal = false) {
  if (!homeView.hasAttribute('data-home-intro')) return;
  clearTimeout(homeIntroTimeout);
  homeView.removeAttribute('data-home-intro');
  if (!reveal || homeView.hidden || reducedMotion.matches) return;

  const frames = [
    { opacity: 0, transform: 'translateY(12px)' },
    { opacity: 1, transform: 'none' },
  ];
  const options = { duration: 420, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' };
  heroCopy.animate(frames, options);
}

function startHomeIntro() {
  if (homeIntroPlayed) return;
  homeIntroPlayed = true;
  if (reducedMotion.matches || document.hidden || new URLSearchParams(location.search).has('edit')) return;
  homeView.dataset.homeIntro = 'waiting';
  homeIntroTimeout = setTimeout(finishHomeIntro, 1250);
}

homeView.addEventListener('graph-intro-start', (event) => {
  if (homeView.dataset.homeIntro !== 'waiting') return;
  homeView.dataset.homeIntro = 'pullback';
  clearTimeout(homeIntroTimeout);
  // If the renderer stalls after starting, leave the navigation and headline available.
  homeIntroTimeout = setTimeout(finishHomeIntro, event.detail + 250);
});
homeView.addEventListener('graph-intro-finish', () => finishHomeIntro(true));
homeView.addEventListener('graph-intro-cancel', () => finishHomeIntro());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) finishHomeIntro();
});
function revealHomeForInteraction() {
  finishHomeIntro();
  heroCopy.getAnimations().forEach((animation) => animation.cancel());
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && currentView === homeView) revealHomeForInteraction();
});
homeView.addEventListener('focusin', (event) => {
  if (event.target !== homeView) revealHomeForInteraction();
});

async function loadHomeGraph() {
  if (graphLoading || loadedGraphScripts === graphScripts.length) return;
  graphLoading = true;
  // Download the remaining bundles in parallel; the loop below still runs them in order.
  for (const file of graphScripts.slice(loadedGraphScripts)) {
    if (document.head.querySelector(`link[rel="preload"][href="./${file}"]`)) continue;
    const preload = document.createElement('link');
    preload.rel = 'preload';
    preload.as = 'script';
    preload.href = './' + file;
    preload.dataset.homeGraphScript = '';
    document.head.append(preload);
  }
  for (const file of graphScripts.slice(loadedGraphScripts)) {
    const script = document.createElement('script');
    script.dataset.homeGraphScript = '';
    script.src = './' + file;
    const loaded = await new Promise((resolve) => {
      script.addEventListener('load', () => resolve(true), { once: true });
      script.addEventListener('error', () => resolve(false), { once: true });
      document.head.append(script);
    });
    if (!loaded) {
      script.remove();
      finishHomeIntro();
      break;
    }
    loadedGraphScripts++;
  }
  graphLoading = false;
}

function showView({ hash, view, target }, moveFocus = false, fromGraph = false) {
  if (hash === currentHash) return;
  const changedView = view !== currentView;
  const project = target.closest('.project');
  currentHash = hash;
  currentView = view;
  for (const link of projectLinks) {
    if (project && link.hash === '#' + project.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }

  if (changedView) {
    viewTransition?.cancel();
    if (view === homeView) startHomeIntro();
    else {
      finishHomeIntro();
      setGraphMenu(false);
    }
    for (const item of views) item.hidden = item !== view;
    // The navigation bar is dark over the black pages (Home and Contact) and light everywhere else.
    themeColor?.setAttribute('content', ['home', 'contact'].includes(view.dataset.portfolioView) ? '#000000' : '#FFFFFF');
    if (view === homeView) loadHomeGraph();
    for (const link of navigationLinks) {
      if (routeFor(link.hash)?.view === view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (!project && !reducedMotion.matches && !view.hasAttribute('data-home-intro')) {
      viewTransition = view.animate([{ opacity: .82 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
      // About uses stationary card edges for the character's collision checks.
      const entrance = view.dataset.portfolioView === 'about'
        ? [{ opacity: .42 }, { opacity: 1 }]
        : [{ opacity: .42, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }];
      view.querySelectorAll('[data-view-enter]').forEach((element, index) => {
        element.getAnimations().forEach((animation) => animation.cancel());
        element.animate(
          entrance,
          { duration: 340, delay: index * 55, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }
        );
      });
    }
  }

  if (target.matches('details > summary')) target.parentElement.open = true;

  const sectionLink = target === view || target.id === view.dataset.portfolioView;
  if (moveFocus) {
    const sectionHeading = view.hasAttribute('data-home-intro') ? view : view.querySelector('h1, h2:not(.sr-only)');
    const focusTarget = !projectLinkNotice.hidden ? projectLinkNotice.querySelector('a')
      : sectionLink ? sectionHeading
      : target === project ? project.querySelector('.project-name') : target;
    if (focusTarget) {
      if (!focusTarget.matches('summary, a, button, [tabindex], [contenteditable]')) focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
      // Native fragment handling can reset focus while the first page load finishes.
      if (document.readyState !== 'complete') {
        window.addEventListener('pageshow', () => {
          if (currentHash === hash && document.activeElement === document.body && !focusTarget.closest('[hidden]')) {
            focusTarget.focus({ preventScroll: true });
          }
        }, { once: true });
      }
    }
  }

  const behavior = moveFocus && !changedView && !reducedMotion.matches ? 'smooth' : 'instant';
  highlightArrival(project, fromGraph);
  if (sectionLink) window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ block: 'start', behavior });
  refreshProjectProgress();
  // A shared link can land before the web font and images have set the final layout.
  // Re-align once they have, unless the reader has started scrolling.
  if (!sectionLink && document.readyState !== 'complete') {
    let readerMoved = false;
    const stop = () => { readerMoved = true; };
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(type, stop, { once: true, passive: true });
    Promise.all([new Promise((resolve) => addEventListener('load', resolve, { once: true })), document.fonts?.ready]).then(() => {
      if (!readerMoved && currentHash === hash && !target.closest('[hidden]')) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }
}

function navigateTo(route, fromGraph = false) {
  if (location.hash !== route.hash) history.pushState(null, '', route.hash);
  projectLinkNotice.hidden = true;
  currentHash = undefined;
  showView(route, true, fromGraph);
}

function setGraphMenu(open) {
  graphIndex.dataset.open = String(open);
  graphButton.setAttribute('aria-expanded', String(open));
  graphPanel.inert = !open;
  if (!open) delete graphIndex.dataset.preview;
}

graphButton.addEventListener('click', () => setGraphMenu(graphPanel.inert));
graphPanel.addEventListener('pointerover', (event) => {
  const link = event.target.closest('[data-node]');
  if (link && event.pointerType !== 'touch') graphIndex.dataset.preview = link.dataset.node;
});
graphPanel.addEventListener('pointerleave', () => {
  if (graphPanel.contains(document.activeElement)) graphIndex.dataset.preview = document.activeElement.dataset.node;
  else delete graphIndex.dataset.preview;
});
graphIndex.addEventListener('focusin', (event) => {
  const node = event.target.dataset.node;
  if (node) graphIndex.dataset.preview = node;
  else delete graphIndex.dataset.preview;
});
graphIndex.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !graphIndex.contains(event.relatedTarget)) setGraphMenu(false);
});
graphIndex.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !graphPanel.inert) {
    setGraphMenu(false);
    graphButton.focus();
  }
});
document.addEventListener('pointerdown', (event) => {
  if (!graphPanel.inert && !graphIndex.contains(event.target)) setGraphMenu(false);
});

homeView.addEventListener('graph-navigate', (event) => {
  const route = routeFor(event.detail);
  if (currentView === homeView && route) navigateTo(route, true);
});

// Keep hash links shareable, including links to individual projects.
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link || link.hasAttribute('target')) return;
  if (event.target.closest('[contenteditable]')) {
    event.preventDefault();
  } else if (link.classList.contains('skip-link')) {
    event.preventDefault();
    document.getElementById('main-content').focus();
  } else {
    const route = routeFor(link.hash);
    if (!route) return;
    event.preventDefault();
    navigateTo(route, Boolean(link.closest('.graph-link-panel, .graph-spotlight')));
  }
});
window.addEventListener('hashchange', () => showLocation(true));
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    finishHomeIntro();
    currentView?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  }
});
showLocation();

const isLocal = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
if (isLocal) enableLocalEditing();
syncProjectTitles();
syncMetricRings();
enableSectionMotion();
enableScrollReveal();
enableProjectProgress();
enableEmailCopy();
enableNavMenu();
enableProfileLinks();

// LinkedIn and résumé links come from the portfolio:* meta tags and stay hidden until they're filled in.
function enableProfileLinks() {
  const setting = (name) => document.querySelector(`meta[name="portfolio:${name}"]`)?.content.trim() ?? '';
  function reveal(kind, href) {
    for (const link of document.querySelectorAll(`[data-profile-link="${kind}"]`)) {
      link.href = href;
      link.closest('li').hidden = false;
      link.closest('[data-profile-links]')?.removeAttribute('hidden');
    }
  }
  const linkedin = setting('linkedin');
  if (/^https:\/\/([a-z]+\.)?linkedin\.com\/./i.test(linkedin)) reveal('linkedin', linkedin);
  // Only show the résumé link once the PDF is actually on the server.
  const resume = setting('resume');
  if (resume && location.protocol !== 'file:') {
    fetch(resume, { method: 'HEAD', cache: 'no-cache' })
      .then((response) => { if (response.ok) reveal('resume', resume); })
      .catch(() => {});
  }
}

// Small screens: the section links collapse into a menu opened from the button beside Contact.
function enableNavMenu() {
  const header = document.querySelector('.site-header');
  const button = header.querySelector('.nav-toggle');
  const links = document.getElementById('site-nav-links');
  const compact = matchMedia('(max-width: 960px)');
  if (!button || !links) return;

  function setOpen(open, { restoreFocus = false } = {}) {
    if (open === header.hasAttribute('data-menu-open')) return;
    header.toggleAttribute('data-menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    if (open) links.querySelector('a')?.focus({ preventScroll: true });
    else if (restoreFocus) button.focus({ preventScroll: true });
  }

  button.addEventListener('click', () => setOpen(!header.hasAttribute('data-menu-open')));
  // Any header link navigates away, so the menu closes behind it.
  header.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.hasAttribute('data-menu-open')) setOpen(false, { restoreFocus: true });
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
  compact.addEventListener('change', () => setOpen(false));
}

// Goal-gradient effect: a visible, filling path through the projects.
function enableProjectProgress() {
  const bar = document.getElementById('project-progress');
  const projects = [...projectsView.querySelectorAll('.project-sections .project')];
  const finish = projectsView.querySelector('.section-next');
  if (!bar || !projects.length || !finish || document.documentElement.classList.contains('edit-mode')) return;

  const track = bar.querySelector('.progress-track');
  const count = bar.querySelector('.progress-count');
  const name = bar.querySelector('.progress-name');
  const label = bar.querySelector('.progress-label');
  const previous = bar.querySelector('[data-progress-prev]');
  const next = bar.querySelector('[data-progress-next]');
  const segments = projects.map(() => track.appendChild(document.createElement('li')));
  const titleOf = (project) => project.querySelector('.project-name')?.textContent.trim() || project.id;
  let tops = [];
  let finishTop = 0;
  let pageEnd = 0;
  let active = -1;
  let visible = false;
  let frame = 0;

  bar.hidden = false;
  bar.inert = true;

  function show(state) {
    if (state === visible) return;
    visible = state;
    bar.toggleAttribute('data-visible', state);
    bar.inert = !state;
  }

  function setActive(index) {
    active = index;
    const total = projects.length;
    const title = titleOf(projects[index]);
    const before = projects[index - 1];
    const after = projects[index + 1];
    count.textContent = `${index + 1}/${total}`;
    name.textContent = title;
    label.setAttribute('aria-label', `All projects. Viewing ${index + 1} of ${total}: ${title}`);
    previous.href = before ? '#' + before.id : '#results';
    previous.setAttribute('aria-label', before ? `Previous project: ${titleOf(before)}` : 'All projects');
    // The last project has nothing after it, so "next" steps aside.
    next.hidden = !after;
    if (after) {
      next.href = '#' + after.id;
      next.setAttribute('aria-label', `Next project: ${titleOf(after)}`);
    }
    if (visible) squash(count, { amount: .4 });
  }

  function update() {
    frame = 0;
    if (projectsView.hidden || !tops.length) {
      show(false);
      return;
    }
    // Read at 35% of the viewport, sliding to the bottom edge over the last stretch of scroll
    // so the final project can complete even when the page ends before the finish reaches 35%.
    const runway = innerHeight * .65;
    const nearEnd = Math.min(1, Math.max(0, (scrollY + innerHeight - (pageEnd - runway)) / runway));
    const line = scrollY + innerHeight * (.35 + .65 * nearEnd);
    // Bento tiles side by side share a top, so a row of them starts and fills together.
    const rowTop = Math.max(-Infinity, ...tops.filter((top) => top <= line));
    const row = tops.flatMap((top, i) => Math.abs(top - rowTop) < 2 ? [i] : []);
    const rowEnd = Math.min(finishTop, ...tops.filter((top) => top > rowTop + 2));
    const rowFill = Math.min(1, Math.max(0, (line - rowTop) / Math.max(1, rowEnd - rowTop)));
    // Within a row, name the project the reader opened; otherwise the first one.
    const opened = currentHash && document.getElementById(currentHash.slice(1))?.closest('.project');
    const index = row.find((i) => projects[i] === opened) ?? row[0] ?? -1;
    segments.forEach((segment, i) => {
      const fill = row.includes(i) ? rowFill : tops[i] < rowTop ? 1 : 0;
      segment.style.setProperty('--fill', fill.toFixed(3));
    });
    const wasVisible = visible;
    show(index >= 0 && line < finishTop);
    if (index >= 0 && index !== active) setActive(index);
    else if (visible && !wasVisible) squash(count, { amount: .4 });
  }

  function measure() {
    if (projectsView.hidden) {
      show(false);
      return;
    }
    tops = projects.map((project) => project.getBoundingClientRect().top + scrollY);
    finishTop = finish.getBoundingClientRect().top + scrollY;
    pageEnd = document.documentElement.scrollHeight;
    update();
  }

  addEventListener('scroll', () => {
    if (!frame && !projectsView.hidden) frame = requestAnimationFrame(update);
  }, { passive: true });
  addEventListener('resize', () => {
    if (!frame && !projectsView.hidden) frame = requestAnimationFrame(update);
  });
  // The section resizes when the view opens, details toggle, images load, or the viewport changes.
  new ResizeObserver(measure).observe(projectsView);
  new MutationObserver(measure).observe(projectsView, { attributes: true, attributeFilter: ['hidden'] });
  document.fonts?.ready.then(measure);
  refreshProjectProgress = () => {
    if (!frame && !projectsView.hidden) frame = requestAnimationFrame(update);
  };
  measure();
}

// Scroll reveal: content fades and rises once as it enters, in reading order with a short stagger.
// Reduced motion, the local editor, and browsers without IntersectionObserver keep everything visible.
function enableScrollReveal() {
  const root = document.documentElement;
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length || !('IntersectionObserver' in window) || root.classList.contains('edit-mode') || reducedMotion.matches) return;
  root.classList.add('reveal-ready');
  const easing = 'cubic-bezier(.16,1,.3,1)';
  const observer = new IntersectionObserver((entries) => {
    const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target)
      .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    entering.forEach((element, index) => {
      observer.unobserve(element);
      element.classList.add('is-revealed');
      if (!root.classList.contains('reveal-ready') || element.contains(document.activeElement)) return;
      const delay = Math.min(index, 5) * 90;
      const kind = element.dataset.reveal;
      const frames = kind === 'sweep' ? [{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }]
        : kind === 'fade' ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }];
      element.animate(frames, { duration: kind === 'sweep' ? 1500 : 1000, delay, easing, fill: 'backwards' });
    });
  }, { threshold: .1, rootMargin: '0px 0px -5% 0px' });
  items.forEach((element) => observer.observe(element));
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    root.classList.remove('reveal-ready');
    items.forEach((element) => element.getAnimations().forEach((animation) => animation.finish()));
  });
}

function syncProjectTitles() {
  for (const link of projectLinks) {
    const title = document.getElementById(link.hash.slice(1)).querySelector('.project-name');
    const updateTitle = () => { link.querySelector('strong').textContent = title.textContent; };
    updateTitle();
    if (title.isContentEditable) title.addEventListener('input', updateTitle);
  }
}

function setMetricRingFill(ring, value) {
  const percent = Number(value.match(/\d+(?:\.\d+)?(?=\s*%)/)?.[0] ?? 0);
  ring.style.setProperty('--metric-percent', Math.min(100, percent));
}

function syncMetricRings() {
  for (const ring of document.querySelectorAll('.metric-ring[data-percent]')) {
    const value = ring.querySelector('strong');
    const updateFill = () => setMetricRingFill(ring, value.textContent);
    updateFill();
    if (value.isContentEditable) value.addEventListener('input', updateFill);
  }
}

function enableEmailCopy() {
  const address = document.querySelector('.contact-address');
  const button = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  const label = button.textContent;
  let labelTimer;
  let statusTimer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(labelTimer);
    clearTimeout(statusTimer);
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Email address copied.';
      button.textContent = 'Copied';
      labelTimer = setTimeout(() => { button.textContent = label; }, 2000);
      statusTimer = setTimeout(() => { status.textContent = ''; }, 4000);
    } catch {
      button.textContent = label;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Address selected. Use your device’s copy command.';
    }
  });
}

function enableSectionMotion() {
  if (!('IntersectionObserver' in window) || document.documentElement.classList.contains('edit-mode')) return;

  const counters = new Map();
  const counterThreshold = .32;
  const counterObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (!isIntersecting || intersectionRatio < counterThreshold) continue;
      counterObserver.unobserve(target);
      if (!reducedMotion.matches) countUp(target);
    }
  }, { threshold: counterThreshold });
  document.querySelectorAll('[data-count]').forEach((element) => counterObserver.observe(element));

  // Only percentages and large figures carry data-count: counting up to a single digit adds nothing.
  function countUp(element) {
    const value = element.textContent;
    const match = value.match(/\d+(?:\.\d+)?/);
    if (!match) return;
    const digits = match[0];
    const figure = Number(digits);
    const duration = 1120;
    const decimals = digits.split('.')[1]?.length ?? 0;
    const ring = element.closest('.metric-ring[data-percent]');
    const label = document.createElement('span');
    label.className = 'sr-only';
    label.textContent = value;
    const display = document.createElement('span');
    display.className = 'count-display';
    display.dataset.value = value;
    display.setAttribute('aria-hidden', 'true');
    const number = document.createElement('span');
    display.append(number);
    element.replaceChildren(label, display);

    function finish() {
      element.textContent = value;
      if (ring) setMetricRingFill(ring, value);
      counters.delete(element);
    }

    const started = performance.now();
    function tick(now) {
      const elapsed = Math.min(1, Math.max(0, (now - started) / duration));
      if (elapsed === 1 || reducedMotion.matches) {
        finish();
        return;
      }
      const progress = 1 - (1 - elapsed) ** 2;
      number.textContent = value.replace(digits, (figure * progress).toFixed(decimals));
      if (ring) setMetricRingFill(ring, number.textContent);
      counters.set(element, { finish, frame: requestAnimationFrame(tick) });
    }
    tick(started);
  }

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    for (const { finish, frame } of counters.values()) {
      cancelAnimationFrame(frame);
      finish();
    }
  });

  function revealOnce(elements, enter) {
    const entered = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(({ isIntersecting, intersectionRatio }) => isIntersecting && intersectionRatio >= .13);
      visible.sort((a, b) => a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      for (const { target } of visible) {
        if (entered.has(target)) continue;
        entered.add(target);
        observer.unobserve(target);
        if (!reducedMotion.matches) enter(target);
      }
    }, { threshold: .13 });
    for (const element of elements) observer.observe(element);
  }

  function reveal(element, delay = 0, opacity = .63, move = true) {
    element.animate(
      move ? [{ opacity, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }] : [{ opacity }, { opacity: 1 }],
      { duration: 290, delay, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }
    );
  }

  const nextWorkflowStep = new WeakMap();
  revealOnce(document.querySelectorAll('.project-workflow > li'), (step) => {
    const workflow = step.parentElement;
    const now = performance.now();
    const start = Math.max(now, nextWorkflowStep.get(workflow) ?? 0);
    nextWorkflowStep.set(workflow, start + 115);
    reveal(step, start - now, .65, false);
  });
}

function enableLocalEditing() {
  const editor = document.querySelector('#editor-toolbar');
  const status = document.querySelector('#editor-status');
  const editables = [...document.querySelectorAll('[data-editable]')];
  const storageKey = 'adrian-portfolio-editor-redesign';
  let dirty = false;
  let changes = {};

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (stored && typeof stored === 'object') changes = stored;
    for (const item of editables) {
      const value = changes[item.dataset.editable];
      if (typeof value === 'string') item.textContent = value;
    }
  } catch {
    status.textContent = 'Local storage unavailable';
  }

  if (new URLSearchParams(location.search).get('edit') !== '1') return;
  document.documentElement.classList.add('edit-mode');
  editor.hidden = false;

  for (const item of editables) {
    item.setAttribute('contenteditable', 'plaintext-only');
    item.addEventListener('input', () => {
      changes[item.dataset.editable] = item.innerText;
      dirty = true;
      status.textContent = 'Unsaved changes';
    });
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(changes));
      dirty = false;
      status.textContent = 'Saved on this device';
      return true;
    } catch {
      status.textContent = 'Could not save locally';
      return false;
    }
  }

  document.querySelector('#editor-save').addEventListener('click', save);
  document.querySelector('#editor-preview').addEventListener('click', () => {
    if (!save()) return;
    const preview = new URL(location.href);
    preview.searchParams.delete('edit');
    location.href = preview.href;
  });
  document.querySelector('#editor-download').addEventListener('click', () => {
    save();
    const copy = document.documentElement.cloneNode(true);
    copy.classList.remove('edit-mode');
    copy.querySelector('#editor-toolbar').hidden = true;
    for (const view of copy.querySelectorAll('[data-portfolio-view]')) view.hidden = false;
    for (const item of copy.querySelectorAll('[data-arrived]')) item.removeAttribute('data-arrived');
    for (const script of copy.querySelectorAll('[data-home-graph-script]')) script.remove();
    copy.querySelector('#home').removeAttribute('data-home-intro');
    copy.querySelector('#graph-stage > .graph-canvas')?.remove();
    copy.querySelector('#hero-motion-root').replaceChildren();
    const menu = copy.querySelector('#graph-index');
    delete menu.dataset.open;
    delete menu.dataset.preview;
    menu.querySelector('button').setAttribute('aria-expanded', 'false');
    menu.querySelector('nav').inert = true;
    copy.querySelector('#project-link-notice').hidden = true;
    copy.querySelector('.site-header').removeAttribute('data-menu-open');
    copy.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
    // Profile links are filled in from the meta tags on load, so save them in their placeholder state.
    for (const link of copy.querySelectorAll('[data-profile-link]')) {
      link.setAttribute('href', '#contact');
      link.closest('li').hidden = true;
    }
    for (const list of copy.querySelectorAll('[data-profile-links]')) list.hidden = true;
    for (const item of copy.querySelectorAll('[contenteditable]')) item.removeAttribute('contenteditable');
    for (const item of copy.querySelectorAll('[data-pointer]')) item.removeAttribute('style');
    for (const item of copy.querySelectorAll('[aria-current]')) item.removeAttribute('aria-current');

    const download = document.createElement('a');
    const url = URL.createObjectURL(new Blob(['<!doctype html>\n', copy.outerHTML], { type: 'text/html;charset=utf-8' }));
    download.href = url;
    download.download = 'adrianportfolio-updated.html';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'HTML downloaded';
  });
  document.querySelector('#editor-reset').addEventListener('click', () => {
    if (!window.confirm('Reset all saved edits for this design?')) return;
    try {
      localStorage.removeItem(storageKey);
      dirty = false;
      location.reload();
    } catch {
      status.textContent = 'Could not reset local edits';
    }
  });
  window.addEventListener('beforeunload', (event) => {
    if (dirty) event.preventDefault();
  });
}
