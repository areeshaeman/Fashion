import React from 'react'
import Hero from "../components/Home/HeroSection";
import EditorialSection from "../components/Home/BrandShowcase";
import ModalGallery from "../components/Home/ModalGallery";
import TryOnPage from "../components/Home/TryOnPage";
import PopularProducts from '../components/Home/PopularProducts';

const Home = () => {
  return (
    <div>
      
       <Hero />
        <EditorialSection />
        <ModalGallery/>
        <TryOnPage/>
        <PopularProducts/>
    </div>
  )
}

export default Home
