// main.js - shared interactions for multipage site
document.addEventListener("DOMContentLoaded", function() {
  // Mobile menu toggle
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if(menuBtn){
    menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }
  // Close menu on link click
  if(mobileMenu){
    mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mobileMenu.classList.add("hidden")));
  }
  // Active nav link based on pathname
  const navLinks = document.querySelectorAll('.nav-link');
  if(navLinks.length){
    const p = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(a => {
      const href = a.getAttribute('href').split('/').pop();
      if(href === p) a.classList.add('text-blue-600','font-semibold');
    });
  }
  // Smooth scroll for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        const el = document.querySelector(href);
        if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); }
      }
    });
  });
  // Simple intersection observer for scroll-in animations
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('opacity-100','translate-y-0');
        entry.target.classList.remove('opacity-0','-translate-y-4');
        io.unobserve(entry.target);
      }
    });
  },{threshold:0.15});
  document.querySelectorAll('section, .card, .faq-toggle').forEach(el=>{
    el.classList.add('opacity-0','-translate-y-4','transition-all','duration-700');
    io.observe(el);
  });
});