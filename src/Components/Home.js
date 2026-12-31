import React from "react";
import Home2 from "../Assets/Home2.png";
import "./Home.css";
//import Product from "../Pages/Product";
import Tradition from "./Tradition";
import Categories from "../Pages/Categories";
import About from "./About";
import Contact from "./Contact";
import Features from "./Features";
//import Products from "./Products";
import Testimonials from "./Testimonials";

export default function Home() {
  return (
    <div>
    <section className="hero-container">
      <img src={Home2} alt="Home Jewellery Banner" className="hero-image" />
      <div className="hero-overlay">
        <h1 className="hero-title">Discover the Beauty of Traditional Jewellery</h1>
        <p className="hero-subtitle">
          Where every ornament tells a story of heritage, artistry, and soul.
        </p>
        <div className="hero-actions">
          <button
            className="hero-cta primary"
            onClick={() => window.location.href = "/rings"}
          >
            Shop Now
          </button>
          <button
            className="hero-cta secondary"
            onClick={() => window.location.href = "/new-arrivals"}
          >
            View Collections
          </button>
        </div>
      </div>
    </section>
    <br/>
    <br/>
    <Categories/>
    <br/>
    <br/>
    <About/>
    <br/>
    <br/>
    <Tradition/>
    <br/>
    <br/>
    
    <Contact/>
    <br/>
    </div>
    
  );
}