// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('nav');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// ===== TAMPA INTERATIVA =====
const tampa = document.getElementById('tampa');
tampa.addEventListener('click', () => {
  tampa.classList.toggle('clicked');
  tampa.textContent = tampa.classList.contains('clicked') ? "Textura Mudada!" : "Clica Aqui";
});

// ===== SCROLL FADE =====
const faders = document.querySelectorAll('.fade');
const appearOptions = { threshold:0.2, rootMargin:"0px 0px -50px 0px"};
const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 100) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});
const typingText = document.getElementById('typing-text');
const text = "Bem-vindo ao meu site!";
let index = 0;

function type() {
  if (index < text.length) {
    typingText.textContent += text.charAt(index);
    index++;
    setTimeout(type, 100); // velocidade da digitação
  }
}
type();
const topBtn = document.getElementById('top-btn');

window.addEventListener('scroll', () => {
  if(window.scrollY > 300){
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
const parallax = document.querySelectorAll('.parallax');

window.addEventListener('scroll', () => {
  parallax.forEach(el => {
    let speed = el.getAttribute('data-speed');
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
});
