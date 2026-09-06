const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const progress = document.querySelector('.progress');
const backTop = document.querySelector('.back-top');

menuToggle?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.desktop-nav a')];

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${docHeight ? (scrollTop / docHeight) * 100 : 0}%`;
  backTop.classList.toggle('show', scrollTop > 700);

  let current = 'home';
  sections.forEach(section => {
    if (scrollTop >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}, { passive: true });

backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// AquaSense mini simulator: rule-based status, intentionally no AI.
const states = {
  enough: { level: 72, title: 'Enough water', text: 'Supply can continue normally.', supply: 'READY', valve: 'OPEN' },
  more: { level: 34, title: 'Need more water', text: 'Low level — prepare the next supply cycle.', supply: 'LOW', valve: 'CHECK' },
  none: { level: 8, title: 'No water', text: 'Tank is nearly empty — supply is required.', supply: 'EMPTY', valve: 'CLOSED' }
};

document.querySelectorAll('.sim-actions button').forEach(button => {
  button.addEventListener('click', () => {
    const state = states[button.dataset.state];
    if (!state) return;
    document.querySelectorAll('.sim-actions button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    document.querySelector('#tankLevel').style.height = `${state.level}%`;
    document.querySelector('#tankValue').textContent = `${state.level}%`;
    document.querySelector('#simTitle').textContent = state.title;
    document.querySelector('#simText').textContent = state.text;
    document.querySelector('#supplyState').textContent = state.supply;
    document.querySelector('#simValve').textContent = state.valve;
    document.querySelector('.sim-status').textContent = state.supply === 'READY' ? 'SYSTEM READY' : 'ACTION REQUIRED';
    document.querySelector('.sim-message').dataset.state = button.dataset.state;
  });
});
