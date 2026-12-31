import React, { useContext } from "react";
import "./RajasthaniRings.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

//import ring1 from "../Assets/";
//import ring2 from "../Assets/ring2.jpg";
//import ring3 from "../Assets/ring3.jpg";
//import ring4 from "../Assets/ring4.jpg";
//import ring5 from "../Assets/ring5.jpg";
//import ring6 from "../Assets/ring6.jpg";
//import ring7 from "../Assets/ring7.jpg";
//import ring8 from "../Assets/ring8.jpg";
import ring1 from "../../Assets/ring1.jpg";
import ring2 from "../../Assets/mr1.png";
import ring3 from "../../Assets/mr2.jpg";
import ring4 from "../../Assets/mr3.jpg";
import ring5 from "../../Assets/mr4.jpg";
import ring6 from "../../Assets/mr5.jpg";
import ring7 from "../../Assets/mr6.jpg";
import ring8 from "../../Assets/mr7.png";
import ring9 from "../../Assets/mr8.png";

const RajasthaniRings = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const rings = [
    {
      id: 1,
      name: "Royal Marwadi Ring",
      price: 2500,
      image: ring2,
      desc: "Traditional royal design with elegant gold finish."
    },
    {
      id: 2,
      name: "Kundan Work Ring",
      price: 3200,
      image: ring3,
      desc: "Beautiful kundan stones perfect for weddings."
    },
    {
      id: 3,
      name: "Antique Marwadi Ring",
      price: 2800,
      image: ring4,
      desc: "Classic antique design with heritage touch."
    },
    {
      id: 4,
      name: "Stone Studded Ring",
      price: 3000,
      image: ring5,
      desc: "Stylish ring with premium stone detailing."
    },
    {
      id: 5,
      name: "Floral Design Ring",
      price: 2700,
      image: ring6,
      desc: "Floral inspired design for a feminine look."
    },
    {
      id: 6,
      name: "Heavy Bridal Ring",
      price: 4000,
      image: ring7,
      desc: "Perfect heavy ring for bridal occasions."
    },
    {
      id: 7,
      name: "Modern Ethnic Ring",
      price: 2600,
      image: ring8,
      desc: "Fusion of modern and traditional styles."
    },
    {
      id: 8,
      name: "Pearl Designer Ring",
      price: 2900,
      image: ring9,
      desc: "Elegant pearl work for classy appearance."
    }
  ];

  return (
    <div className="marwadi-rings-container">
  <h2 className="marwadi-rings-title">Rajasthani Style Rings</h2>

  <div className="marwadi-rings-grid">
    {rings.map((item) => (
      <div className="marwadi-ring-card" key={item.id}>
        
        <img src={item.image} className="marwadi-ring-image" />

        <h3 className="marwadi-ring-name">{item.name}</h3>
        <p className="marwadi-ring-price">₹{item.price}</p>
        <p className="marwadi-ring-desc">{item.desc}</p>

        <div className="marwadi-btn-group">
          <button
            className="marwadi-btn marwadi-cart-btn"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>

          <button
            className="marwadi-btn marwadi-wishlist-btn"
            onClick={() => addToWishlist(item)}
          >
            ❤️ Wishlist
          </button>
        </div>

      </div>
    ))}
  </div>
</div>    
  );
};

export default RajasthaniRings;