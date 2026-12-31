import React from "react";
import "./Collection.css";

import ring from "../Assets/rings.png";
import necklace from "../Assets/necklace.jpg";
import earring from "../Assets/earring.png";
import bangle from "../Assets/bangle.jpg";

export default function Collection() {
  return (
    <section className="collection">

      <h1 className="collection-title">Our Jewellery Collection</h1>

      <div className="products-grid">

        <div className="product-card">
          <img src={ring} alt="Ring"/>
          <h3>Traditional Ring</h3>
          <p>₹2,500</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <img src={necklace} alt="Necklace"/>
          <h3>Gold Necklace</h3>
          <p>₹7,500</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <img src={earring} alt="Earrings"/>
          <h3>Jhumka Earrings</h3>
          <p>₹1,800</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <img src={bangle} alt="Bangles"/>
          <h3>Bridal Bangles</h3>
          <p>₹4,200</p>
          <button>Add to Cart</button>
        </div>

      </div>

    </section>
  );
}