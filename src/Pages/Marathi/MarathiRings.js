import React, { useContext } from "react";
import "./MarathiRings.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import r1 from "../../Assets/mr9.jpg";
import r2 from "../../Assets/mar6.jpg";
import r3 from "../../Assets/mar7.jpg";
import r4 from "../../Assets/mr10.jpg";
import r5 from "../../Assets/mar8.jpg";
import r6 from "../../Assets/mar9.jpg";
import r7 from "../../Assets/mar10.jpg";
import r8 from "../../Assets/mar11.jpg";

const MarathiRings = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const rings = [
    {
      id: 1,
      name: "Kolhapuri Ring",
      price: 2100,
      image: r1,
      desc: "Traditional Kolhapuri design with royal touch."
    },
    {
      id: 2,
      name: "Nath Style Ring",
      price: 1800,
      image: r2,
      desc: "Inspired by Maharashtrian nath pattern."
    },
    {
      id: 3,
      name: "Antique Gold Ring",
      price: 2400,
      image: r3,
      desc: "Vintage finish with traditional charm."
    },
    {
      id: 4,
      name: "Stone Work Ring",
      price: 2000,
      image: r4,
      desc: "Elegant stone detailing."
    },
    {
      id: 5,
      name: "Floral Marathi Ring",
      price: 1900,
      image: r5,
      desc: "Floral design for festive wear."
    },
    {
      id: 6,
      name: "Pearl Ring",
      price: 2200,
      image: r6,
      desc: "Classic pearl work design."
    },
    {
      id: 7,
      name: "Bridal Ring",
      price: 3000,
      image: r7,
      desc: "Perfect for Maharashtrian bridal look."
    },
    {
      id: 8,
      name: "Designer Ethnic Ring",
      price: 2300,
      image: r8,
      desc: "Fusion of modern & traditional style."
    }
  ];

  return (
    <div className="marathi-ring-container">
      <h2 className="marathi-ring-title">Marathi Rings Collection</h2>

      <div className="marathi-ring-grid">
        {rings.map((item) => (
          <div className="marathi-ring-card" key={item.id}>

            <div className="marathi-ring-img">
              <img src={item.image} alt={item.name} />

              {/* Wishlist */}
              <span
                className="marathi-wishlist"
                onClick={() => addToWishlist(item)}
              >
                ❤️
              </span>
            </div>

            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>
            <p className="desc">{item.desc}</p>

            <button
              className="marathi-cart"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default MarathiRings;