// Tabs: [data-tabs] wraps one [role=tablist] and the panels its tabs name in aria-controls.
// Without this script every panel stays visible, so the page still reads top to bottom.
function initTabs(root) {
  const list = root.querySelector(':scope > [role=tablist]');
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role=tab]')];
  const panelOf = tab => document.getElementById(tab.getAttribute('aria-controls'));
  const vertical = list.getAttribute('aria-orientation') === 'vertical';

  function select(tab, { focus = false, play = false } = {}) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = panelOf(t);
      panel.hidden = !on;
      if (!on) panel.querySelectorAll('video').forEach(v => v.pause());
    });
    if (focus) tab.focus();
    if (play) {
      const v = panelOf(tab).querySelector(':scope > video');
      if (v) v.play().catch(() => {});
    }
  }

  tabs.forEach(t => {
    t.addEventListener('click', () => select(t, { play: true }));
    t.addEventListener('keydown', e => {
      const i = tabs.indexOf(t);
      const step = { ArrowRight: 1, ArrowLeft: -1, ...(vertical ? { ArrowDown: 1, ArrowUp: -1 } : {}) }[e.key];
      let target = null;
      if (step) target = tabs[(i + step + tabs.length) % tabs.length];
      else if (e.key === 'Home') target = tabs[0];
      else if (e.key === 'End') target = tabs[tabs.length - 1];
      if (!target) return;
      e.preventDefault();
      select(target, { focus: true });
    });
  });
  select(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0]);
}
document.querySelectorAll('[data-tabs]').forEach(initTabs);

// Main film: the self-hosted video in the hero. The gold button is a larger
// play target; it hides once the film starts and native controls take over.
const film = document.querySelector('#main-film');
const filmVideo = document.querySelector('#film-video');
const playFilm = () => filmVideo.play().catch(() => {});
// The HTML keeps native controls in case this script never runs; hide them
// under the gold button until the film starts.
filmVideo.controls = false;
film.querySelector('.film-play').addEventListener('click', playFilm);
filmVideo.addEventListener('play', () => {
  film.classList.add('playing');
  filmVideo.controls = true;
});

// "Watch at 00:xx in the full film" buttons seek the main film.
document.querySelectorAll('.jump').forEach(b => b.addEventListener('click', () => {
  const t = Number(b.dataset.time);
  film.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const seek = () => { filmVideo.currentTime = t; playFilm(); };
  if (filmVideo.readyState >= 1) seek();
  else { filmVideo.addEventListener('loadedmetadata', seek, { once: true }); filmVideo.load(); }
}));

// Mobile menu.
const menu = document.querySelector('.menu'), links = document.querySelector('#links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

// Reading progress bar.
const progress = document.querySelector('#progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  progress.style.width = `${100 * h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)}%`;
}, { passive: true });

// Highlight the nav link of the section in view.
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting || !links.querySelector(`a[href="#${e.target.id}"]`)) return;
  links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-20% 0px -65% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));
