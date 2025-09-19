import React from 'react';
import { RiFacebookCircleFill, RiInstagramFill, RiTwitterXLine } from 'react-icons/ri';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container container grid">
        <div>
          <h3 className="footer__title">Social</h3>

          <div className="footer__social">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="footer__social-link">
              <RiFacebookCircleFill />
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="footer__social-link">
              <RiInstagramFill />
            </a>

            <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="footer__social-link">
              <RiTwitterXLine />
            </a>
          </div>
        </div>

        <div>
          <h3 className="footer__title">Payment Methods</h3>

          <div className="footer__pay">
            <img src={require('../assets/img/footer-card-1.png')} alt="card" className="footer__pay-card" />
            <img src={require('../assets/img/footer-card-2.png')} alt="card" className="footer__pay-card" />
            <img src={require('../assets/img/footer-card-3.png')} alt="card" className="footer__pay-card" />
            <img src={require('../assets/img/footer-card-4.png')} alt="card" className="footer__pay-card" />
          </div>
        </div>

        <div>
          <h3 className="footer__title">Subscribe For Discounts</h3>

          <form className="footer__form">
            <input type="email" placeholder="Email" className="footer__input" />
            <button type="submit" className="footer__button button">Subscribe</button>
          </form>
        </div>
      </div>

      <span className="footer__copy">
        &#169; All Rights Reserved By Bedimcode
      </span>
    </footer>
  );
};

export default Footer;