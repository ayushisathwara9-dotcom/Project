import React, { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import "./GujaratiEarrings.css";

import ear1 from "../../Assets/ear1.jpg";
import ear2 from "../../Assets/ear2.jpg";
import ear3 from "../../Assets/ear3.jpg";
import ear4 from "../../Assets/ear4.jpg";
import ear5 from "../../Assets/ear5.jpg";
import ear6 from "../../Assets/ear6.jpg";
import ear7 from "../../Assets/ear7.avif";
import ear8 from "../../Assets/ear8.jpg";
import ear9 from "../../Assets/ear9.jpg";
import ear10 from "../../Assets/ear10.jpg";
import neck1 from "../../Assets/neck1.png";
import neck2 from "../../Assets/neck2.jpg";
import { WishlistContext } from "../../Context/WishlistContext";

const GujaratiEarrings = () => {

  const { addToCart } = useContext(CartContext);
  const {addToWishlist}=useContext(WishlistContext);

  const earrings = [
  {
    id: 1,
    name: "Royal Kundan Jhumka",
    price: 3500,
    rating: 4.5,
    description: "Beautiful royal kundan jhumka earrings with traditional Gujarati craftsmanship, perfect for weddings and festive occasions.",
    image: ear2
  },
  {
    id: 2,
    name: "Traditional Gujarati Jhumka",
    price: 4200,
    rating: 4.4,
    description: "Classic Gujarati jhumka earrings featuring detailed traditional design, ideal for cultural events and Navratri celebrations.",
    image: ear3
  },
  {
    id: 3,
    name: "Navratri Special Chandbali",
    price: 5000,
    rating: 4.8,
    description: "Stylish chandbali earrings specially designed for Navratri and festive garba nights with elegant ethnic look.",
    image: ear4
  },
  {
    id: 4,
    name: "Antique Temple Jhumka",
    price: 3900,
    rating: 4.3,
    description: "Antique temple style jhumka earrings inspired by traditional temple jewellery with rich artistic detailing.",
    image: ear6
  },
  {
    id: 5,
    name: "Pearl Drop Earrings",
    price: 4100,
    rating: 4.2,
    description: "Elegant pearl drop earrings that combine modern style with classic Gujarati jewellery aesthetics.",
    image: ear7
  },
  {
    id: 6,
    name: "Elegant Meenakari Earrings",
    price: 3600,
    rating: 4.1,
    description: "Colorful meenakari earrings featuring beautiful enamel work and traditional Gujarati craftsmanship.",
    image: ear8
  },
  {
    id: 7,
    name: "Bridal Gujarati Jhumka",
    price: 4400,
    rating: 4.6,
    description: "Heavy bridal jhumka earrings designed for Gujarati brides to complete their traditional wedding look.",
    image: ear9
  },
  {
    id: 8,
    name: "Classic Gold Earrings",
    price: 5200,
    rating: 4.9,
    description: "Simple yet elegant classic gold earrings suitable for both daily wear and special occasions.",
    image: ear10
  }
];

  return (
    <div className="earring-page">

      <h1>Gujarati Style Earrings</h1>

      <div className="earring-container">

        {earrings.map((item) => (
          <div className="earring-card" key={item.id}>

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

export default GujaratiEarrings;