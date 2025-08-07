import React, { Fragment } from 'react';
import "../styles/Home.css";
import Hero_Banner from "../assets/home/HeroSection_img.webp";
import Carousel from '../components/HomeSection/Carousel.js';
import Products from '../components/HomeSection/Products.js';
import WhyChooseUs from '../components/HomeSection/WhyChooseUs.js';
import Clients from '../components/HomeSection/Clients.js';
import ReviewsData from '../components/HomeSection/ReviewsData.js';

const Home = () => {
  return (
    <Fragment>

      {/* Hero Banner */}
      <img className="hero-banner" src={Hero_Banner} alt="Best Security & Communication Solutions" />

      {/* Website Components */}
      <Carousel />
      <Products />
      <WhyChooseUs />
      <Clients />
      <ReviewsData />
    </Fragment>
  );
};

export default Home;
