import React from 'react';

const Home = () => {
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <h1 className="home__title">COLD COFFEE</h1>

        <div className="home__images">
          <div className="home__shape"></div>
          <img src={require('../assets/img/home-splash.png')} alt="splash" className="home__splash" />
          <img src={require('../assets/img/bean-img.png')} alt="bean" className="home__bean-2" />
          <img src={require('../assets/img/home-coffee.png')} alt="coffee" className="home__coffee" />
          <img src={require('../assets/img/bean-img.png')} alt="bean" className="home__bean-1" />
          <img src={require('../assets/img/ice-img.png')} alt="ice" className="home__ice-1" />
          <img src={require('../assets/img/ice-img.png')} alt="ice" className="home__ice-2" />
          <img src={require('../assets/img/leaf-img.png')} alt="leaf" className="home__leaf" />
        </div>

        <img src={require('../assets/img/home-sticker.svg')} alt="sticker" className="home__sticker" />

        <div className="home__data">
          <p className="home__description">
            Find delicious hot and cold coffees with the
            best varieties, calm the pleasure and enjoy
            a good coffee, order now.
          </p>

          <a href="#about" className="button">Learn More</a>
        </div>
      </div>
    </section>
  );
};

export default Home;