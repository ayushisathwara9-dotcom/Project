import React, { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";
import "./GujaratiNecklaces.css";
import ring2 from "../../Assets/ring2.jpg";
//import neck1 from "../../Assets/neck1.png";
//import neck2 from "../../Assets/neck2.jpg";
import neck3 from "../../Assets/neck3.jpg";
import neck4 from "../../Assets/neck4.jpg";
//import neck5 from "../../Assets/neck5.jpg";
import neck6 from "../../Assets/neck6.jpg";
//import neck7 from "../../Assets/neck7.jpg";
import neck8 from "../../Assets/neck8.jpg";
import neck9 from "../../Assets/neck9.jpg";
import neck10 from "../../Assets/neck10.jpg";
import neck11 from "../../Assets/neck11.jpg";
import neck13 from "../../Assets/neck13.jpg";
import neck14 from "../../Assets/neck14.jpg";
import neck15 from "../../Assets/neck15.jpg";
import neck16 from "../../Assets/neck16.jpg";
import neck17 from "../../Assets/neck17.jpg";

const GujaratiNecklaces = () => {

  const { addToCart } = useContext(CartContext);
  const {addToWishlist}=useContext(WishlistContext);

  const necklaces = [
    {
      id: 1,
      name: "Gujarati Traditional Necklace",
      price: 12000,
      rating: 4.5,
      description: "Beautiful traditional Gujarati necklace perfect for weddings and festivals.",
      image: neck3
    },
    {
      id: 2,
      name: "Gujarati Kundan Necklace",
      price: 9500,
      rating: 4.3,
      description: "Elegant kundan style necklace inspired by classic Gujarati jewellery.",
      image: neck4
    },
    {
      id: 3,
      name: "Gujarati Bridal Necklace",
      price: 15000,
      rating: 4.8,
      description: "Heavy bridal necklace designed specially for Gujarati wedding look.",
      image: neck6
    },
    {
      id: 4,
      name: "Gujarati Temple Necklace",
      price: 11000,
      rating: 4.4,
      description: "Temple style necklace with traditional Gujarati artistic design.",
      image: neck8
    },
    {
      id: 5,
      name: "Gujarati Antique Necklace",
      price: 10000,
      rating: 4.2,
      description: "Antique finish necklace giving royal heritage jewellery look.",
      image: neck15
    },
    {
      id: 6,
      name: "Gujarati Pearl Necklace",
      price: 8500,
      rating: 4.1,
      description: "Pearl based necklace with elegant Gujarati traditional style.",
      image: neck17
    },
    {
      id: 7,
      name: "Gujarati Designer Necklace",
      price: 10500,
      rating: 4.6,
      description: "Modern designer necklace inspired by Gujarati fashion trends.",
      image: neck14
    },
    {
      id: 8,
      name: "Gujarati Wedding Necklace",
      price: 16000,
      rating: 4.9,
      description: "Premium wedding necklace ideal for bridal jewellery collection.",
      image: neck13
    }
  ];

  return (
    <div className="necklace-page">

      <h1>Gujarati Style Necklaces</h1>

      <div className="necklace-container">

        {necklaces.map((item) => (
          <div className="necklace-card" key={item.id}>

            <div className="wishlist-icon">
                <button onClick={() => addToWishlist(item)}>❤️</button>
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

export default GujaratiNecklaces;