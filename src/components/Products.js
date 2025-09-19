import React from 'react';
import { RiShoppingBag3Fill } from 'react-icons/ri';

const Products = () => {
  const products = [
    {
      id: 1,
      name: "ICED COFFEE MOCHA",
      price: "$15.90",
      image: require('../assets/img/products-coffee-1.png')
    },
    {
      id: 2,
      name: "COFFEE WITH CREAM",
      price: "$11.90",
      image: require('../assets/img/products-coffee-2.png')
    },
    {
      id: 3,
      name: "CAPPUCCINO COFFEE",
      price: "$19.90",
      image: require('../assets/img/products-coffee-3.png')
    },
    {
      id: 4,
      name: "COFFEE WITH MILK",
      price: "$9.90",
      image: require('../assets/img/products-coffee-4.png')
    },
    {
      id: 5,
      name: "CLASSIC ICED COFFEE",
      price: "$5.90",
      image: require('../assets/img/products-coffee-5.png')
    },
    {
      id: 6,
      name: "ICED COFFEE FRAPPE",
      price: "$16.90",
      image: require('../assets/img/products-coffee-6.png')
    }
  ];

  return (
    <section className="products section" id="products">
      <h2 className="section__title">THE MOST <br /> REQUESTED</h2>

      <div className="products__container container grid">
        {products.map(product => (
          <article key={product.id} className="products__card">
            <div className="products__images">
              <div className="products__shape"></div>
              <img src={require('../assets/img/ice-img.png')} alt="ice" className="products__ice-1" />
              <img src={require('../assets/img/ice-img.png')} alt="ice" className="products__ice-2" />
              <img src={product.image} alt={product.name} className="products__coffee" />
            </div>

            <div className="products__data">
              <h3 className="products__name">{product.name}</h3>
              <span className="products__price">{product.price}</span>
              <button className="products__button">
                <RiShoppingBag3Fill />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Products;