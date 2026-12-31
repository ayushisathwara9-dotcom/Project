import React, { useContext } from "react";
import "./Necklaces.css";
import { CartContext } from "../Context/CartContext";

import neck1 from "../Assets/nec1.jpg";
import neck2 from "../Assets/nec2.jpg";
import neck3 from "../Assets/nec3.jpg";
import neck4 from "../Assets/nec4.jpg";

const necklaceData = [
  {
    id: 101,
    name: "Traditional Gold Necklace",
    price: 35000,
    image: neck1,
  },
  {
    id: 102,
    name: "Diamond Bridal Necklace",
    price: 75000,
    image: neck2,
  },
  {
    id: 103,
    name: "Silver Designer Necklace",
    price: 8500,
    image: neck3,
  },
  {
    id: 104,
    name: "Pearl Elegant Necklace",
    price: 12000,
    image: neck4,
  },
];

export default function Necklaces() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Necklace Collection</h2>

      <div className="container">

        {necklaceData.map((item) => {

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