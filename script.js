
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const icon = document.querySelector('[data-theme-icon]');
  const label = document.querySelector('[data-theme-label]');
  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('faith-theme', theme);
    if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    if (toggle) toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  };
  const saved = localStorage.getItem('faith-theme');
  applyTheme(saved === 'light' ? 'light' : 'dark');
  if (toggle) toggle.addEventListener('click', () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  const filters = document.querySelectorAll('[data-filter]');
  const projects = document.querySelectorAll('[data-project]');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projects.forEach(card => {
      const tags = (card.dataset.tags || '').split(' ');
      card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
    });
  }));

  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), {threshold:.12});
    reveal.forEach(el => io.observe(el));
  } else reveal.forEach(el => el.classList.add('visible'));

  const canvas = document.querySelector('.data-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const dots = [...canvas.querySelectorAll('[data-float]')];
    let t=0, raf;
    const animate=()=>{t+=.012;dots.forEach((dot,i)=>{const dy=Math.sin(t+i*.9)*(5+(i%3)*2);const dx=Math.cos(t*.8+i)*3;dot.setAttribute('transform',`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`)});raf=requestAnimationFrame(animate)};
    raf=requestAnimationFrame(animate);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else raf=requestAnimationFrame(animate)});
  }
})();
