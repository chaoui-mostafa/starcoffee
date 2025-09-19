import { useEffect } from 'react';

export const useSwiperAnimation = () => {
  useEffect(() => {
    // Bean animation for popular cards
    const popularCards = document.querySelectorAll('.popular__card');
    
    popularCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        const bean1 = card.querySelector('.popular__bean-1');
        const bean2 = card.querySelector('.popular__bean-2');
        
        if (bean1) bean1.style.transform = 'translate(-0.5rem, -0.25rem)';
        if (bean2) bean2.style.transform = 'translate(0.5rem, -0.25rem)';
      });
      
      card.addEventListener('mouseleave', () => {
        const bean1 = card.querySelector('.popular__bean-1');
        const bean2 = card.querySelector('.popular__bean-2');
        
        if (bean1) bean1.style.transform = '';
        if (bean2) bean2.style.transform = '';
      });
    });
  }, []);
};