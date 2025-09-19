import { useEffect } from 'react';

export const useScrollEffects = () => {
  useEffect(() => {
    // Add shadow to header on scroll
    const shadowHeader = () => {
      const header = document.getElementById('header');
      if (header) {
        window.scrollY >= 50 
          ? header.classList.add('shadow-header')
          : header.classList.remove('shadow-header');
      }
    };

    // Show scroll up button
    const scrollUp = () => {
      const scrollUp = document.getElementById('scroll-up');
      if (scrollUp) {
        window.scrollY >= 350 
          ? scrollUp.classList.add('show-scroll')
          : scrollUp.classList.remove('show-scroll');
      }
    };

    // Active link on scroll
    const scrollActive = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;

      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58;
        const sectionId = current.getAttribute('id');
        const sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (sectionsClass) {
          if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link');
          } else {
            sectionsClass.classList.remove('active-link');
          }
        }
      });
    };

    window.addEventListener('scroll', shadowHeader);
    window.addEventListener('scroll', scrollUp);
    window.addEventListener('scroll', scrollActive);

    return () => {
      window.removeEventListener('scroll', shadowHeader);
      window.removeEventListener('scroll', scrollUp);
      window.removeEventListener('scroll', scrollActive);
    };
  }, []);
};