import React, { useContext } from "react";
import "./SouthBangles.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import sb1 from "../../Assets/sb1.jpg";
import sb2 from "../../Assets/sb2.jpg";
import sb3 from "../../Assets/sb3.jpg";
import sb4 from "../../Assets/sb4.jpg";
import sb5 from "../../Assets/sb5.jpg";
import sb6 from "../../Assets/sb6.jpg";
import sb7 from "../../Assets/sb7.jpg";
import sb8 from "../../Assets/sb8.jpg";

const SouthBangles = () => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const bangles = [
    { id: 1, image: sb1, name: "Temple Gold Bangles", price: 1499 },
    { id: 2, image: sb2, name: "Lakshmi Design Bangles", price: 1699 },
    { id: 3, image: sb3, name: "Kemp Stone Bangles", price: 1599 },
    { id: 4, image: sb4, name: "Peacock Bridal Bangles", price: 1899 },
    { id: 5, image: sb5, name: "Traditional South Bangles", price: 1399 },
    { id: 6, image: sb6, name: "Antique Gold Bangles", price: 1799 },
    { id: 7, image: sb7, name: "Coin Temple Bangles", price: 1999 },
    { id: 8, image: sb8, name: "Floral South Bangles", price: 1299 },
  ];

  return (
    <div className="south-bangle-container">
      <h2 className="south-bangle-title">South Indian Bangles</h2>

      <div className="south-bangle-grid">
        {bangles.map((item) => (
          <div key={item.id} className="south-bangle-card">

            <div className="south-bangle-img">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
            <p className="south-bangle-price">₹{item.price}</p>

            <div className="south-bangle-btns">
              <button
                className="south-bangle-cart"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="south-bangle-wish"
                onClick={() => addToWishlist(item)}
              >
                ♥
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default SouthBangles;