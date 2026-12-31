import React, { useContext } from "react";
import "./RajasthaniAnklets.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import a1 from "../../Assets/ra1.jpg";
import a2 from "../../Assets/ra2.jpg";
import a3 from "../../Assets/ra3.jpg";
import a4 from "../../Assets/ra4.jpg";
import a5 from "../../Assets/ra5.jpg";
import a6 from "../../Assets/ra6.jpg";
import a7 from "../../Assets/ra7.jpg";
import a8 from "../../Assets/ra8.jpg";

const RajasthaniAnklets = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const anklets = [
    {
      id: 1,
      name: "Silver Payal",
      price: 1500,
      image: a1,
      desc: "Elegant silver anklet with traditional design."
    },
    {
      id: 2,
      name: "Ghungroo Anklet",
      price: 1800,
      image: a2,
      desc: "Classic ghungroo sound anklet."
    },
    {
      id: 3,
      name: "Oxidised Anklet",
      price: 1400,
      image: a3,
      desc: "Trendy oxidised finish for daily wear."
    },
    {
      id: 4,
      name: "Heavy Bridal Payal",
      price: 2500,
      image: a4,
      desc: "Perfect heavy anklet for bridal look."
    },
    {
      id: 5,
      name: "Stone Work Anklet",
      price: 2000,
      image: a5,
      desc: "Stylish stone design for parties."
    },
    {
      id: 6,
      name: "Traditional Chain Payal",
      price: 1700,
      image: a6,
      desc: "Simple yet elegant chain style."
    },
    {
      id: 7,
      name: "Pearl Anklet",
      price: 1900,
      image: a7,
      desc: "Pearl design for classy look."
    },
    {
      id: 8,
      name: "Designer Anklet",
      price: 2200,
      image: a8,
      desc: "Modern fusion style anklet."
    }
  ];

  return (
    <div className="raj-anklet-container">
      <h2 className="raj-anklet-title">Rajasthani Style Anklet </h2>

      <div className="raj-anklet-grid">
        {anklets.map((item) => (
          <div className="raj-anklet-card" key={item.id}>

            <div className="raj-anklet-img">
              <img src={item.image} alt={item.name} />

              {/* Wishlist */}
              <span
                className="raj-anklet-wishlist"
                onClick={() => addToWishlist(item)}
              >
                ❤️
              </span>
            </div>

            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>
            <p className="desc">{item.desc}</p>

            <button
              className="raj-anklet-cart"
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

export default RajasthaniAnklets;