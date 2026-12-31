import React, { useContext } from "react";
import "./SouthAnklets.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import sa1 from "../../Assets/sa1.jpg";
import sa2 from "../../Assets/sa2.jpg";
import sa3 from "../../Assets/sa3.jpg";
import sa4 from "../../Assets/sa4.jpg";
import sa5 from "../../Assets/sa5.jpg";
import sa6 from "../../Assets/sa6.jpg";
import sa7 from "../../Assets/sa7.jpg";
import sa8 from "../../Assets/sa8.jpg";

const SouthAnklets = () => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const anklets = [
    { id: 1, image: sa1, name: "Temple Silver Anklet", price: 899 },
    { id: 2, image: sa2, name: "South Bridal Payal", price: 1199 },
    { id: 3, image: sa3, name: "Traditional Ghungroo Anklet", price: 999 },
    { id: 4, image: sa4, name: "Lakshmi Design Anklet", price: 1299 },
    { id: 5, image: sa5, name: "Antique South Payal", price: 949 },
    { id: 6, image: sa6, name: "Temple Coin Anklet", price: 1399 },
    { id: 7, image: sa7, name: "Floral South Anklet", price: 799 },
    { id: 8, image: sa8, name: "Bridal Heavy Anklet", price: 1499 },
  ];

  return (
    <div className="south-ank-container">
      <h2 className="south-ank-title">South Indian Anklet</h2>

      <div className="south-ank-grid">
        {anklets.map((item) => (
          <div key={item.id} className="south-ank-card">

            <div className="south-ank-img">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
            <p className="south-ank-price">₹{item.price}</p>

            <div className="south-ank-btns">
              <button
                className="south-ank-cart"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="south-ank-wish"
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

export default SouthAnklets;