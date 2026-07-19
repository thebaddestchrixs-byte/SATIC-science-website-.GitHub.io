// Mobile nav toggle
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Render team grid from data.js
const teamGrid = document.getElementById('teamGrid');
if (typeof TEAM !== 'undefined' && teamGrid) {
  TEAM.forEach(member => {
    const card = document.createElement('figure');
    card.className = 'team__card';
    card.innerHTML = `
      <img src="${member.img}" alt="${member.name}" loading="lazy">
      <figcaption>${member.name}${member.role ? ' — ' + member.role : ''}</figcaption>
    `;
    teamGrid.appendChild(card);
  });
}

// Hero glow pulse once on load
window.addEventListener('load', () => {
  const glow = document.getElementById('glowCircle');
  if (glow) {
    requestAnimationFrame(() => { glow.style.opacity = '1'; });
  }
});
