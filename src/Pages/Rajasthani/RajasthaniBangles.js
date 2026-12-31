import React, { useContext } from "react";
import "./RajasthaniBangles.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import b1 from "../../Assets/rb1.jpg";
import b2 from "../../Assets/rb2.jpg";
import b3 from "../../Assets/rb3.jpg";
import b4 from "../../Assets/rb4.jpg";
import b5 from "../../Assets/rb5.jpg";
import b6 from "../../Assets/rb6.jpg";
import b7 from "../../Assets/rb7.jpg";
import b8 from "../../Assets/rb8.jpg";

const RajasthaniBangles = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const bangles = [
    {
      id: 1,
      name: "Kundan Bangles Set",
      price: 3500,
      image: b1,
      desc: "Royal kundan bangles perfect for weddings."
    },
    {
      id: 2,
      name: "Meenakari Bangles",
      price: 3000,
      image: b2,
      desc: "Colorful meenakari traditional design."
    },
    {
      id: 3,
      name: "Bridal Chuda Set",
      price: 5000,
      image: b3,
      desc: "Heavy bridal chuda for special occasions."
    },
    {
      id: 4,
      name: "Antique Gold Bangles",
      price: 4200,
      image: b4,
      desc: "Vintage antique finish with royal feel."
    },
    {
      id: 5,
      name: "Pearl Bangles",
      price: 2800,
      image: b5,
      desc: "Elegant pearl work for classy look."
    },
    {
      id: 6,
      name: "Stone Work Bangles",
      price: 3200,
      image: b6,
      desc: "Stylish stone detailing."
    },
    {
      id: 7,
      name: "Traditional Lac Bangles",
      price: 2600,
      image: b7,
      desc: "Classic lac bangles with ethnic touch."
    },
    {
      id: 8,
      name: "Designer Party Bangles",
      price: 3400,
      image: b8,
      desc: "Modern design for party wear."
    }
  ];

  return (
    <div className="raj-bangles-container">
      <h2 className="raj-bangles-title">Rajasthani Style Bangles </h2>

      <div className="raj-bangles-grid">
        {bangles.map((item) => (
          <div className="raj-bangle-card" key={item.id}>

            <div className="raj-bangle-img">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>
            <p className="desc">{item.desc}</p>

            <div className="raj-bangle-btns">
              <button onClick={() => addToCart(item)}>Add to Cart</button>
              <span
    className="raj-wishlist-icon"
    onClick={() => addToWishlist(item)}
  >
    ❤️
  </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default RajasthaniBangles;