import { useEffect } from 'react';

export const use3DEffects = () => {
  useEffect(() => {
    // 3D tilt effect on cards
    const cards = document.querySelectorAll('.products__card');
    
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const cardRect = card.getBoundingClientRect();
        const x = e.clientX - cardRect.left;
        const y = e.clientY - cardRect.top;
        
        const centerX = cardRect.width / 2;
        const centerY = cardRect.height / 2;
        
        const rotateY = (x - centerX) / 25;
        const rotateX = (centerY - y) / 25;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        
        // Also trigger the coffee animation
        const coffee = card.querySelector('.products__coffee');
        const ice1 = card.querySelector('.products__ice-1');
        const ice2 = card.querySelector('.products__ice-2');
        
        if (coffee) coffee.style.transform = 'translateY(-0.25rem)';
        if (ice1) ice1.style.transform = 'translate(-0.25rem, 0.25rem)';
        if (ice2) ice2.style.transform = 'translate(-0.5rem, -0.5rem)';
        
        // Reset after animation
        setTimeout(() => {
          if (coffee) coffee.style.transform = '';
          if (ice1) ice1.style.transform = '';
          if (ice2) ice2.style.transform = '';
        }, 500);
      });
    });
    
    // Parallax effect for home section
    const homeSection = document.querySelector('.home');
    if (homeSection) {
      homeSection.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 90;
        const y = (window.innerHeight - e.pageY * 2) / 90;
        
        const coffee = document.querySelector('.home__coffee');
        const beans = document.querySelectorAll('.home__bean-1, .home__bean-2');
        const ices = document.querySelectorAll('.home__ice-1, .home__ice-2');
        const leaf = document.querySelector('.home__leaf');
        
        if (coffee) coffee.style.transform = `translate(${x}px, ${y}px)`;
        if (beans.length) {
          beans.forEach((bean, index) => {
            bean.style.transform = `translate(${x/(index+2)}px, ${y/(index+2)}px)`;
          });
        }
        if (ices.length) {
          ices.forEach((ice, index) => {
            ice.style.transform = `translate(${x/(index+1.5)}px, ${y/(index+1.5)}px)`;
          });
        }
        if (leaf) leaf.style.transform = `translate(${-x/3}px, ${-y/3}px)`;
      });
    }
  }, []);
};