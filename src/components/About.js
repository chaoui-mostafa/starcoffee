import React from 'react';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="about__container container grid">
        <div className="about__data">
          <h2 className="section__title">LEARN MORE <br /> ABOUT US</h2>

          <p className="about__description">
            Welcome to StarCoffee, where coffee is pure passion.
            From bean to cup, we are dedicated to delivering
            excellence in every sip. Join us on a journey of
            flavor and quality, crafted with love to create the
            ultimate coffee experience.
          </p>

          <a href="#popular" className="button">The Best Coffees</a>
        </div>

        <div className="about__images">
          <div className="about__shape"></div>
          <img src={require('../assets/img/leaf-img.png')} alt="leaf" className="about__leaf-1" />
          <img src={require('../assets/img/leaf-img.png')} alt="leaf" className="about__leaf-2" />
          <img src={require('../assets/img/about-coffee.png')} alt="coffee" className="about__coffee" />
        </div>
      </div>
    </section>
  );
};

export default About;