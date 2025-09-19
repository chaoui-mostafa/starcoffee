import React from 'react';
import { RiArrowUpLine } from 'react-icons/ri';

const ScrollToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <a href="#home" className="scrollup" id="scroll-up" onClick={scrollToTop}>
      <RiArrowUpLine />
    </a>
  );
};

export default ScrollToTop;