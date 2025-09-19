import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const Popular = () => {
  const popularItems = [
    {
      id: 1,
      name: "VANILLA LATTE",
      description: "Indulge in the simplicity of our delicious cold brew coffee.",
      price: "$19.90",
      image: require('../assets/img/popular-coffee-1.png')
    },
    {
      id: 2,
      name: "CLASSIC COFFEE",
      description: "Indulge in the simplicity of our delicious cold brew coffee.",
      price: "$19.90",
      image: require('../assets/img/popular-coffee-2.png')
    },
    {
      id: 3,
      name: "MOCHA COFFEE",
      description: "Indulge in the simplicity of our delicious cold brew coffee.",
      price: "$19.90",
      image: require('../assets/img/popular-coffee-3.png')
    }
  ];

  return (
    <section className="popular section" id="popular">
      <div className="popular__container container">
        <h2 className="section__title">POPULAR <br /> CREATIONS</h2>

        <div className="popular__swiper swiper">
          <Swiper
            spaceBetween={32}
            slidesPerView={'auto'}
            centeredSlides={true}
            loop={true}
            breakpoints={{
              1150: {
                spaceBetween: 80,
              }
            }}
          >
            {popularItems.map(item => (
              <SwiperSlide key={item.id}>
                <article className="popular__card swiper-slide">
                  <div className="popular__images">
                    <div className="popular__shape"></div>
                    <img src={require('../assets/img/bean-img.png')} alt="bean" className="popular__bean-1" />
                    <img src={require('../assets/img/bean-img.png')} alt="bean" className="popular__bean-2" />
                    <img src={item.image} alt={item.name} className="popular__coffee" />
                  </div>

                  <div className="popular__data">
                    <h2 className="popular__name">{item.name}</h2>
                    <p className="popular__description">{item.description}</p>
                    <a href="#contact" className="button button-dark">Order now: {item.price}</a>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Popular;