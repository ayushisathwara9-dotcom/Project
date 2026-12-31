import React, { useContext } from "react";
import "./SouthNecklaces.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import sn1 from "../../Assets/sn1.jpg";
import sn2 from "../../Assets/sn2.jpg";
import sn3 from "../../Assets/sn3.jpg";
import sn4 from "../../Assets/sn4.jpg";
import sn5 from "../../Assets/sn5.jpg";
import sn6 from "../../Assets/sn6.jpg";
import sn7 from "../../Assets/sn7.jpg";
import sn8 from "../../Assets/sn8.jpg";

const SouthNecklaces = () => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const necklaces = [
    { id: 1, image: sn1, name: "Temple Lakshmi Necklace", price: 3499 },
    { id: 2, image: sn2, name: "South Bridal Haram", price: 4299 },
    { id: 3, image: sn3, name: "Antique Gold Necklace", price: 2999 },
    { id: 4, image: sn4, name: "Kemp Stone Necklace", price: 3899 },
    { id: 5, image: sn5, name: "Peacock Temple Necklace", price: 4599 },
    { id: 6, image: sn6, name: "Traditional Coin Necklace", price: 3199 },
    { id: 7, image: sn7, name: "Bridal Long Haram", price: 4999 },
    { id: 8, image: sn8, name: "South Indian Floral Necklace", price: 2799 },
  ];

  return (
    <div className="south-neck-container">
      <h2 className="south-neck-title">South Indian Necklace</h2>

      <div className="south-neck-grid">
        {necklaces.map((item) => (
          <div key={item.id} className="south-neck-card">

            <div className="south-neck-img">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
            <p className="south-neck-price">₹{item.price}</p>

            <div className="south-neck-btns">
              <button
                className="south-neck-cart"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="south-neck-wish"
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

export default SouthNecklaces;