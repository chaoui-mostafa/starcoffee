import React, { useState } from 'react';
import { RiCloseLargeLine, RiApps2Fill } from 'react-icons/ri';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header" id="header">
      <nav className="nav container">
        <a href="#" className="nav__logo">STARCOFFEE</a>

        <div className={`nav__menu ${isMenuOpen ? 'show-menu' : ''}`} id="nav-menu">
          <ul className="nav__list">
            <li>
              <a href="#home" className="nav__link active-link" onClick={closeMenu}>HOME</a>
            </li>
            <li>
              <a href="#popular" className="nav__link" onClick={closeMenu}>POPULAR</a>
            </li>
            <li>
              <a href="#about" className="nav__link" onClick={closeMenu}>ABOUT US</a>
            </li>
            <li>
              <a href="#products" className="nav__link" onClick={closeMenu}>PRODUCTS</a>
            </li>
            <li>
              <a href="#contact" className="nav__link" onClick={closeMenu}>CONTACT</a>
            </li>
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