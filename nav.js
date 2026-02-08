(function(){
  const panel = document.querySelector('.nav-panel');
  if (!panel) return;
  const links = Array.from(panel.querySelectorAll('a.nav-link'));
  if (!links.length) return;

  let indicator = panel.querySelector('.nav-indicator');
  if (!indicator) {
    indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    panel.appendChild(indicator);
  }

  function setIndicator(el, instant) {
    const left = el.offsetLeft;
    const width = el.offsetWidth;
    if (instant) indicator.style.transition = 'none';
    else indicator.style.transition = '';
    indicator.style.transform = `translateX(${left}px)`;
    indicator.style.width = width + 'px';
  }

  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const currentIndex = links.findIndex(a => (a.getAttribute('href')||'').toLowerCase() === file);
  const currentEl = links[currentIndex >= 0 ? currentIndex : 0];

  const prevIndexRaw = sessionStorage.getItem('prevNavIndex');
  const prevIndex = prevIndexRaw !== null ? Number(prevIndexRaw) : NaN;

  if (!Number.isNaN(prevIndex) && prevIndex >= 0 && prevIndex < links.length && prevIndex !== currentIndex) {
    setIndicator(links[prevIndex], true);
    requestAnimationFrame(() => requestAnimationFrame(() => setIndicator(currentEl, false)));
  } else {
    setIndicator(currentEl, true);
  }

  sessionStorage.removeItem('prevNavIndex');

  links.forEach((a, i) => {
    a.addEventListener('click', () => {
      const activeIndex = links.findIndex(l => l.classList.contains('active'));
      sessionStorage.setItem('prevNavIndex', activeIndex >= 0 ? activeIndex : i);
    });
  });
})();