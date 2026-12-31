import React, { useContext } from "react";
import "./SouthEarrings.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import se1 from "../../Assets/se1.jpg";
import se2 from "../../Assets/se2.jpg";
import se3 from "../../Assets/se3.jpg";
import se4 from "../../Assets/se4.jpg";
import se5 from "../../Assets/se5.jpg";
import se6 from "../../Assets/se6.jpg";
import se7 from "../../Assets/se7.jpg";
import se8 from "../../Assets/se8.jpg";

const SouthEarrings = () => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const earrings = [
    { id: 1, image: se1, name: "Temple Jhumka", price: 899 },
    { id: 2, image: se2, name: "Lakshmi Earrings", price: 1099 },
    { id: 3, image: se3, name: "Kemp Stone Jhumka", price: 999 },
    { id: 4, image: se4, name: "Peacock Design Earrings", price: 1199 },
    { id: 5, image: se5, name: "Antique Gold Jhumka", price: 949 },
    { id: 6, image: se6, name: "South Bridal Earrings", price: 1299 },
    { id: 7, image: se7, name: "Traditional Temple Drops", price: 849 },
    { id: 8, image: se8, name: "Floral South Earrings", price: 799 },
  ];

  return (
    <div className="south-ear-container">
      <h2 className="south-ear-title">South Indian Earrings</h2>

      <div className="south-ear-grid">
        {earrings.map((item) => (
          <div key={item.id} className="south-ear-card">

            <div className="south-ear-img">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
            <p className="south-ear-price">₹{item.price}</p>

            <div className="south-ear-btns">
              <button
                className="south-ear-cart"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="south-ear-wish"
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

export default SouthEarrings;