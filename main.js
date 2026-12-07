// Carne de Sol de Carlos Chagas — interações
document.addEventListener('DOMContentLoaded', () => {
  // Cabeçalho sólido ao rolar
  const cab = document.querySelector('.cabecalho');
  const aoRolar = () => cab.classList.toggle('solido', window.scrollY > 60);
  aoRolar(); window.addEventListener('scroll', aoRolar, { passive: true });

  // Menu mobile
  const btn = document.querySelector('.hamburguer');
  const menu = document.querySelector('.menu');
  btn.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto);
    document.body.style.overflow = aberto ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));

  // Página atual no menu
  const atual = location.pathname.split('/').pop() || 'index.html';
  menu.querySelectorAll('a').forEach(a => {
    if (a.getAttribute('href') === atual) { a.classList.add('ativo'); a.setAttribute('aria-current', 'page'); }
  });

  // Aparecer ao rolar
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('.revelar').forEach(el => obs.observe(el));

  // Ano no rodapé
  const ano = document.getElementById('ano'); if (ano) ano.textContent = '2026';
});
