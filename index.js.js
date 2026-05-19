// ── SCROLL REVEAL ──
const obs = new IntersectionObserver(
  entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(r => obs.observe(r));

// ── LANG CHIP STAGGER ──
document.querySelectorAll('.lang-chip').forEach((c, i) => {
  c.style.transitionDelay = `${i * 0.04}s`;
});

// ── FEAT CARD STAGGER ──
document.querySelectorAll('.feat-card').forEach((c, i) => {
  c.style.transitionDelay = `${i * 0.07}s`;
});

// ── REGISTRO ──
function registrar() {
  const u   = document.getElementById('reg-user').value.trim();
  const p   = document.getElementById('reg-pass').value;
  const msg = document.getElementById('reg-msg');

  if (!u || !p) {
    msg.style.color = 'var(--accent3)';
    msg.textContent = '⚠ Completa ambos campos.';
    return;
  }
  if (p.length < 6) {
    msg.style.color = 'var(--accent3)';
    msg.textContent = '⚠ Mínimo 6 caracteres.';
    return;
  }

  msg.style.color = 'var(--green)';
  msg.textContent = `✓ ¡Bienvenido, ${u}! Cuenta creada.`;
  document.getElementById('reg-user').value = '';
  document.getElementById('reg-pass').value = '';
}