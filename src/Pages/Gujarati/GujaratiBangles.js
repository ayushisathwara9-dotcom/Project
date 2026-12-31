import React, { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import "./GujaratiBangles.css";

import bang1 from "../../Assets/gb4.jpg";
import bang2 from "../../Assets/gb5.jpg";
import bang3 from "../../Assets/bb3.jpg";
import bang4 from "../../Assets/gb6.jpg";
import bang5 from "../../Assets/bb5.jpg";
import bang6 from "../../Assets/bb6.jpg";
import bang7 from "../../Assets/gb.jpg";
import bang8 from "../../Assets/gb1.jpg";
import bang9 from "../../Assets/gb2.jpg";
import bang10 from "../../Assets/gb3.jpg"

//import neck1 from "../../Assets/neck1.png";
//import neck2 from "../../Assets/neck2.jpg";
import { WishlistContext } from "../../Context/WishlistContext";

const GujaratiBangles = () => {

  const { addToCart } = useContext(CartContext);
  const {addToWishlist}=useContext(WishlistContext);

  const bangles = [
    {
      id: 1,
      name: "Rajwadi Kundan Bangles",
      price: 3200,
      rating: 4.5,
      description: "Beautiful kundan bangles inspired by traditional Gujarati jewellery design.",
      image: bang1
    },
    {
      id: 2,
      name: "Classic Gujarati Kada Bangles",
      price: 2800,
      rating: 4.4,
      description: "Classic Gujarati bangles perfect for festivals and traditional occasions.",
      image: bang2
    },
    {
      id: 3,
      name: "Navratri Garba Bangles",
      price: 3500,
      rating: 4.7,
      description: "Colorful bangles specially designed for Navratri garba celebrations.",
      image: bang10
    },
    {
      id: 4,
      name: "Temple Heritage Bangles",
      price: 3000,
      rating: 4.3,
      description: "Antique temple style bangles with detailed traditional artwork.",
      image: bang4
    },
    {
      id: 5,
      name: "Pearl Designer Kada",
      price: 3400,
      rating: 4.2,
      description: "Elegant pearl bangles that add a graceful touch to ethnic outfits.",
      image: bang5
    },
    {
      id: 6,
      name: "Royal Meenakari Bangles",
      price: 2900,
      rating: 4.1,
      description: "Traditional meenakari bangles with colorful enamel design.",
      image: bang6
    },
    {
      id: 7,
      name: "Gujarati Bridal Chooda Bangles",
      price: 3800,
      rating: 4.6,
      description: "Heavy bridal bangles designed for Gujarati wedding look.",
      image: bang7
    },
    
    
    {
      id: 8,
      name: "Golden Heritage Bangles",
      price: 4000,
      rating: 4.8,
      description: "Simple yet elegant gold bangles suitable for daily wear and special occasions.",
      image: bang8
    }
  ];

  return (
    <div className="bangle-page">

      <h1>Gujarati Style Bangles</h1>

      <div className="bangle-container">

        {bangles.map((item) => (
          <div className="bangle-card" key={item.id}>

            <div className="wishlist-icon">
<button onClick={() => addToWishlist(bangles)}>❤️</button>
</div>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="price">₹{item.price}</p>

            <p className="description">{item.description}</p>

            <p className="rating">⭐ {item.rating}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default GujaratiBangles;