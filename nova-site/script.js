(() => {
  // Pricing toggle
  const togMonth = document.getElementById('togMonth');
  const togYear  = document.getElementById('togYear');
  const amounts  = document.querySelectorAll('.plan-amt');

  const setMode = (yearly) => {
    [togMonth, togYear].forEach(t => t.classList.remove('active'));
    (yearly ? togYear : togMonth).classList.add('active');
    amounts.forEach(el => {
      const v = parseInt(el.dataset[yearly ? 'y' : 'm'], 10);
      el.textContent = v === 0 ? '$0' : `$${v}`;
    });
  };

  togMonth.addEventListener('click', () => setMode(false));
  togYear.addEventListener('click',  () => setMode(true));

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // Nav active highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = '#c4b5fd';
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => io.observe(s));

  // Subtle parallax on hero glows
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    document.querySelectorAll('.hero-glow').forEach((g, i) => {
      const f = (i + 1) * 0.4;
      g.style.transform = `translate(${x * f}px, ${y * f}px)`;
    });
  });
})();
