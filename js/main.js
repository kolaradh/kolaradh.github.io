// Handles: footer year + mobile nav menu toggle

console.log(" main.js loaded successfully");

(function(){
    // Update © year automatically
    const y = document.getElementById('year');
    if (y) {
      y.textContent = new Date().getFullYear();
    }
  
    // Mobile nav toggle
    const btn = document.getElementById('menuBtn');
    const links = document.getElementById('navLinks');
    if (btn && links){
      btn.addEventListener('click', ()=>{
        const open = links.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  })();
  