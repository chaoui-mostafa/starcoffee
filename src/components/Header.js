import React, { useState, useEffect } from 'react';
import { RiCloseLargeLine, RiApps2Fill } from 'react-icons/ri';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'shadow-header' : ''}`} id="header">
      <nav className="nav container">
        <a href="#home" className="nav__logo">STARCOFFEE</a>

        <div className={`nav__menu ${isMenuOpen ? 'show-menu' : ''}`} id="nav-menu">
          <ul className="nav__list">
            {['home', 'popular', 'about', 'products', 'contact'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item}`} 
                  className="nav__link" 
                  onClick={closeMenu}
                >
                  {item.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__close" id="nav-close" onClick={closeMenu}>
            <RiCloseLargeLine />
          </div>
        </div>

        <div className="nav__toggle" id="nav-toggle" onClick={toggleMenu}>
          <RiApps2Fill />
        </div>
      </nav>
    </header>
  );
};

export default Header;