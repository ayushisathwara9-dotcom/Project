import React, { useContext } from "react";
import "./RajasthaniEarrings.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import e1 from "../../Assets/me1.jpg";
import e2 from "../../Assets/re3.jpg";
import e3 from "../../Assets/re6.jpg";
import e4 from "../../Assets/re5.jpg";
import e5 from "../../Assets/re9.jpg";
import e6 from "../../Assets/re8.jpg";
import e7 from "../../Assets/me4.jpg";
import e8 from "../../Assets/re10.avif";

const RajasthaniEarrings = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const earrings = [
    {
      id: 1,
      name: "Royal Jhumka",
      price: 1800,
      image: e1,
      desc: "Traditional Marwadi jhumka with royal finish."
    },
    {
      id: 2,
      name: "Kundan Marwadi Earrings",
      price: 2200,
      image: e2,
      desc: "Elegant kundan design for weddings."
    },
    {
      id: 3,
      name: "Chandbali Style",
      price: 2000,
      image: e3,
      desc: "Classic chandbali with ethnic touch."
    },
    {
      id: 4,
      name: "Pearl Drop Earrings",
      price: 1700,
      image: e4,
      desc: "Graceful pearl design for festive wear."
    },
    {
      id: 5,
      name: "Antique Gold Earrings",
      price: 2100,
      image: e5,
      desc: "Vintage antique finish."
    },
    {
      id: 6,
      name: "Meenakari Work",
      price: 1900,
      image: e6,
      desc: "Colorful meenakari traditional art."
    },
    {
      id: 7,
      name: "Heavy Bridal Earrings",
      price: 2600,
      image: e7,
      desc: "Perfect for bridal occasions."
    },
    {
      id: 8,
      name: "Designer Ethnic Earrings",
      price: 2300,
      image: e8,
      desc: "Fusion of modern and traditional look."
    }
  ];

  return (
    <div className="marwadi-ear-container">
      <h2 className="marwadi-ear-title">Rajasthani Style Earrings </h2>

      <div className="marwadi-ear-grid">
        {earrings.map((item) => (
          <div className="marwadi-ear-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="marwadi-ear-content">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <p className="desc">{item.desc}</p>

              {/* Buttons */}
              <div className="marwadi-ear-btns">
                <button onClick={() => addToCart(item)}>
                  Add to Cart
                </button>

                <button onClick={() => addToWishlist(item)}>
                  ❤️ Wishlist
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default RajasthaniEarrings;