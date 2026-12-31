import React, { useContext } from "react";
import "./SouthRings.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import sr1 from "../../Assets/sr2.jpg";
import sr2 from "../../Assets/sr1.jpg";
import sr3 from "../../Assets/sr3.jpg";
import sr4 from "../../Assets/sr4.jpg";
import sr5 from "../../Assets/sr5.jpg";
import sr6 from "../../Assets/sr6.jpg";
import sr7 from "../../Assets/sr7.jpg";
import sr8 from "../../Assets/sr8.jpg";

const SouthRings = () => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const rings = [
  { id: 1, image: sr1, name: "Temple Gold Ring", price: 1299 },
  { id: 2, image: sr2, name: "Lakshmi Design Ring", price: 1499 },
  { id: 3, image: sr3, name: "Antique South Ring", price: 1199 },
  { id: 4, image: sr4, name: "Peacock Gold Ring", price: 1599 },
  { id: 5, image: sr5, name: "Traditional Floral Ring", price: 999 },
  { id: 6, image: sr6, name: "Bridal Temple Ring", price: 1799 },
  { id: 7, image: sr7, name: "Kemp Stone Ring", price: 1399 },
  { id: 8, image: sr8, name: "South Bridal Antique Ring", price: 1899 },
];

  return (
    <div className="south-ring-container">
      <h2 className="south-ring-title">South Indian Rings</h2>

      <div className="south-ring-grid">
        {rings.map((item) => (
          <div key={item.id} className="south-ring-card">
            
            <div className="south-ring-img-box">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
            <p className="south-ring-price">₹{item.price}</p>

            <div className="south-ring-btns">
              <button
                className="south-cart-btn"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="south-wish-btn"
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

export default SouthRings;