import React, { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";
import "./GujaratiAnklets.css";

import broach1 from "../../Assets/h1.jpg";
import broach2 from "../../Assets/h2.jpg";
import broach3 from "../../Assets/h3.jpg";
import broach4 from "../../Assets/h4.jpg";
import broach5 from "../../Assets/h5.jpg";
import broach6 from "../../Assets/h6.jpg";
import broach7 from "../../Assets/h7.jpg";
import broach8 from "../../Assets/h8.jpg";

const GujaratiAnklets = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const broaches = [
    {
      id: 1,
      name: "Rajwadi Kundan Hair Brooch",
      price: 2200,
      rating: 4.5,
      description: "Beautiful kundan hair brooch inspired by traditional Gujarati bridal jewellery.",
      image: broach1
    },
    {
      id: 2,
      name: "Traditional Gujarati Hair Brooch",
      price: 2000,
      rating: 4.3,
      description: "Classic Gujarati hair brooch perfect for weddings and cultural occasions.",
      image: broach2
    },
    {
      id: 3,
      name: "Navratri Special Hair Brooch",
      price: 2400,
      rating: 4.7,
      description: "Stylish hair brooch designed specially for Navratri garba outfits.",
      image: broach3
    },
    {
      id: 4,
      name: "Antique Temple Hair Brooch",
      price: 2100,
      rating: 4.4,
      description: "Antique temple style hair brooch with traditional artistic detailing.",
      image: broach4
    },
    {
      id: 5,
      name: "Pearl Designer Hair Brooch",
      price: 2300,
      rating: 4.2,
      description: "Elegant pearl hair brooch adding graceful touch to ethnic hairstyle.",
      image: broach5
    },
    {
      id: 6,
      name: "Royal Meenakari Hair Brooch",
      price: 2150,
      rating: 4.1,
      description: "Colorful meenakari hair brooch featuring traditional enamel artwork.",
      image: broach6
    },
    {
      id: 7,
      name: "Gujarati Bridal Hair Brooch",
      price: 2500,
      rating: 4.6,
      description: "Beautiful bridal hair brooch perfect for completing Gujarati wedding look.",
      image: broach7
    },
    {
      id: 8,
      name: "Golden Heritage Hair Brooch",
      price: 2600,
      rating: 4.8,
      description: "Classic golden hair brooch suitable for festive and special occasions.",
      image: broach8
    }
  ];

  return (
    <div className="broach-page">

      <h1>Gujarati Hair Broach</h1>

      <div className="broach-container">

        {broaches.map((item) => (
          <div className="broach-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="price">₹{item.price}</p>

            <p className="description">{item.description}</p>

            <p className="rating">⭐ {item.rating}</p>

            <div className="button-group">

              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>

              <button 
                className="wishlist-btn"
                onClick={() => addToWishlist(item)}
              >
                ❤ Wishlist
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default GujaratiAnklets;