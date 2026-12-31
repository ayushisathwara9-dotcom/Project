import React, { useContext } from "react";
import "./RajasthaniNecklace.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import n1 from "../../Assets/mn2.jpg";
import n2 from "../../Assets/mn3.jpg";
import n3 from "../../Assets/mn4.jpg";
import n4 from "../../Assets/mn5.jpg";
import n5 from "../../Assets/mn6.jpg";
import n6 from "../../Assets/nn6.jpg";
import n7 from "../../Assets/mn7.jpg";
import n8 from "../../Assets/mn8.jpg";
import n9 from "../../Assets/mn9.jpg";
import n10 from "../../Assets/mn10.jpg";

const RajasthaniNecklaces = () => {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const necklaces = [
    {
      id: 1,
      name: "Kundan Royal Necklace",
      price: 5500,
      image: n1,
      desc: "Rich kundan work with traditional royal finish."
    },
    {
      id: 2,
      name: "Meenakari Necklace Set",
      price: 6200,
      image: n2,
      desc: "Colorful meenakari design perfect for festive wear."
    },
    {
      id: 3,
      name: "Polki Bridal Necklace",
      price: 7500,
      image: n3,
      desc: "Heavy bridal polki necklace with elegant stones."
    },
    {
      id: 4,
      name: "Pearl Layered Necklace",
      price: 4800,
      image: n4,
      desc: "Multi-layer pearl design for classy look."
    },
    {
      id: 5,
      name: "Temple Design Necklace",
      price: 6900,
      image: n10,
      desc: "Inspired by temple jewellery art."
    },
    {
      id: 6,
      name: "Choker Style Necklace",
      price: 5200,
      image: n5,
      desc: "Modern choker with ethnic touch."
    },
    {
      id: 7,
      name: "Antique Gold Necklace",
      price: 6100,
      image: n7,
      desc: "Vintage antique finish with royal feel."
    },
    {
      id: 8,
      name: "Stone Designer Necklace",
      price: 5700,
      image: n8,
      desc: "Stylish stone work for party wear."
    }
  ];

  return (
    <div className="raj-neck-container">
      <h2 className="raj-neck-title">Rajasthani Necklace Collection</h2>

      <div className="raj-neck-grid">
        {necklaces.map((item) => (
          <div className="raj-neck-card" key={item.id}>

            <div className="raj-neck-img-box">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="raj-neck-content">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <p className="desc">{item.desc}</p>

              <div className="raj-neck-btns">
                <button onClick={() => addToCart(item)}>Add to Cart</button>
                <button onClick={() => addToWishlist(item)}>❤️</button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default RajasthaniNecklaces;