import React, { useContext } from "react";
import "./Bangles.css";
import { CartContext } from "../Context/CartContext";

import b1 from "../Assets/ba4.jpg";
import b2 from "../Assets/ba3.jpg";
import b3 from "../Assets/ba2.jpg";
import b4 from "../Assets/ba1.jpg";

const banglesData = [
  {
    id: 301,
    name: "Gold Traditional Bangles",
    price: 22000,
    image: b1,
  },
  {
    id: 302,
    name: "Diamond Bangles",
    price: 45000,
    image: b2,
  },
  {
    id: 303,
    name: "Silver Designer Bangles",
    price: 6500,
    image: b3,
  },
  {
    id: 304,
    name: "Wedding Bangles Set",
    price: 18000,
    image: b4,
  },
];

export default function Bangles() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Bangles Collection</h2>

      <div className="container">

        {banglesData.map((item) => {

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