import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Popular from './components/Popular';
import About from './components/About';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { useScrollEffects } from './hooks/useScrollEffects';
import { useSwiperAnimation } from './hooks/useSwiperAnimation';
import { use3DEffects } from './hooks/use3DEffects';
import './assets/css/styles.css';

function App() {
  useScrollEffects();
  useSwiperAnimation();
  use3DEffects();

  return (
    <div className="App">
      <Header />
      <main className="main">
        <Home />
        <Popular />
        <About />
        <Products />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;