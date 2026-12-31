import React, { useContext } from "react";
import "./Rings.css";
import { CartContext } from "../Context/CartContext";

import ring1 from "../Assets/ri1.jpg";
import ring2 from "../Assets/ri2.jpg";
import ring3 from "../Assets/ri3.jpg";
import ring4 from "../Assets/ri4.jpg";

const ringsData = [
  {
    id: 1,
    name: "Gold Designer Ring",
    price: 12500,
    image: ring1,
  },
  {
    id: 2,
    name: "Diamond Engagement Ring",
    price: 25000,
    image: ring2,
  },
  {
    id: 3,
    name: "Silver Stylish Ring",
    price: 3500,
    image: ring3,
  },
  {
    id: 4,
    name: "Traditional Gold Ring",
    price: 15000,
    image: ring4,
  },
];

export default function Rings() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Rings Collection</h2>

      <div className="container">
        {ringsData.map((item) => {

          const qty = getQty(item.id);

          return (
            <div className="card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p className="price">₹{item.price.toLocaleString()}</p>

              {qty === 0 ? (

                <button onClick={() => addToCart(item)}>
                  Add to Cart
                </button>

              ) : (

                <div className="qty-box">

                  <button onClick={() => decreaseQty(item.id)}>-</button>

                  <span>{qty}</span>

                  <button onClick={() => increaseQty(item.id)}>+</button>

                </div>

              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}