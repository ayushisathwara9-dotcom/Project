import React, { useContext } from "react";
import "./Mangalsutra.css";
import { CartContext } from "../Context/CartContext";

import m1 from "../Assets/mm4.jpg";
import m2 from "../Assets/mm2.jpg";
import m3 from "../Assets/mm3.jpg";
import m4 from "../Assets/mm1.jpg";

const mangalsutraData = [
  {
    id: 501,
    name: "Gold Traditional Mangalsutra",
    price: 28000,
    image: m1,
  },
  {
    id: 502,
    name: "Diamond Mangalsutra",
    price: 42000,
    image: m2,
  },
  {
    id: 503,
    name: "Short Mangalsutra Design",
    price: 15000,
    image: m3,
  },
  {
    id: 504,
    name: "Modern Mangalsutra",
    price: 22000,
    image: m4,
  },
];

export default function Mangalsutra() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Mangalsutra Collection</h2>

      <div className="container">

        {mangalsutraData.map((item) => {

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