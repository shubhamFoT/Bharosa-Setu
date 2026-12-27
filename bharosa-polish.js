/* Local presentation enhancements. No network requests or stored data. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const states = new WeakMap();
function enhanceNav(nav) {
  const headings = [...nav.querySelectorAll(':scope > div > .group')];
  if (headings.length !== 3) return;
  headings.slice(1).forEach((heading, index) => {
    const rows = [];
    for (let row = heading.parentElement; row && row !== headings[index + 2]?.parentElement; row = row.nextElementSibling) {
      if (!row.matches('div') || !row.querySelector(':scope > button')) break;
      rows.push(row);
    }
    if (!rows.length) return;
    let state = states.get(heading);
    if (!state) {
      state = {open:false, active:null};
      states.set(heading,state);
      heading.setAttribute('role','button');
      heading.tabIndex = 0;
      heading.onclick = () => {state.open = !state.open; enhanceNav(nav)};
      heading.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); heading.click();
        }
      };
    }
    const active = rows.find(row => row.querySelector('button.selected'));
    if (active && active !== state.active) state.open = true;
    state.active = active;
    heading.setAttribute('aria-expanded', String(state.open));
    rows.forEach(row => row.toggleAttribute('data-bs-closed', !state.open));
  });
}
function enhancePreview(card) {
  const dots = [...card.querySelectorAll('.dots i')];
  if (dots.length !== 60 || card.querySelector('.bs-play')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'bs-play';
  const hi = () => document.documentElement.lang.startsWith('hi');
  const label = () => hi() ? '60 दिन का डेमो देखें' : 'Play 60-day example';
  button.textContent = label();
  card.querySelector('.dots').after(button);
  let timer;
  function restore() {
    clearInterval(timer);
    dots.forEach(dot => dot.style.removeProperty('opacity'));
    button.textContent = label();
    button.disabled = false;
  }
  button.onclick = () => {
    if (reduced.matches) return;
    let left = 60;
    button.disabled = true;
    timer = setInterval(() => {
      if (!button.isConnected || reduced.matches) return restore();
      if (!left) return restore();
      dots[60-left].style.opacity = '0.13';
      left--;
      button.textContent = hi() ? left + ' दिन बाकी' : left + ' days left';
    },65);
  };
}
function apply() {
  document.querySelectorAll('.shell nav').forEach(enhanceNav);
  document.querySelectorAll('.feature .teaser').forEach(enhancePreview);
}
const root = document.getElementById('root');
if (root) {
  new MutationObserver(changes => {
    if (changes.some(c => c.type === 'attributes' ?
      c.target.matches('nav button') :
      !c.target.closest('.bs-play') && [...c.addedNodes].some(n => n.nodeType === 1))) apply();
  }).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  apply();
}
new MutationObserver(() => {
  document.querySelectorAll('.teaser .bs-play:not(:disabled)').forEach(btn => {
    btn.textContent = document.documentElement.lang.startsWith('hi') ?
      '60 दिन का डेमो देखें' : 'Play 60-day example';
  });
}).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
