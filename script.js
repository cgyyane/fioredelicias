// Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Header scroll state
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  }));

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => io.observe(el));

  // Ambient floating pearls
  const pearlsWrap = document.getElementById('pearls');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    const pearlCount = window.innerWidth < 700 ? 8 : 16;
    for (let i = 0; i < pearlCount; i++) {
      const p = document.createElement('div');
      p.className = 'pearl';
      const size = 4 + Math.random() * 8;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.bottom = '-5vh';
      p.style.animationDuration = (14 + Math.random() * 14) + 's';
      p.style.animationDelay = (Math.random() * 18) + 's';
      pearlsWrap.appendChild(p);
    }
  }

  // Order form -> WhatsApp
  const form = document.getElementById('orderForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const tipo = document.getElementById('tipo').value;
    const fecha = document.getElementById('fecha').value;
    const personas = document.getElementById('personas').value.trim();
    const detalle = document.getElementById('detalle').value.trim();

    let msg = `¡Hola Fiore Delicias! 🍰%0A`;
    msg += `Soy ${nombre}.%0A`;
    msg += `Quiero encargar: ${tipo}%0A`;
    if (fecha) msg += `Fecha: ${fecha}%0A`;
    if (personas) msg += `Porciones: ${personas}%0A`;
    msg += `Detalle: ${detalle}`;

    const url = `https://wa.me/5493416360711?text=${msg}`;
    window.open(url, '_blank');
  });
