import React, { useContext } from "react";
import "./Nath.css";
import { CartContext } from "../Context/CartContext";

import n1 from "../Assets/nn6.jpg";
import n2 from "../Assets/nn2.jpg";
import n3 from "../Assets/nn3.jpg";
import n4 from "../Assets/nn5.jpg";

const nathData = [
  {
    id: 701,
    name: "Traditional Bridal Nath",
    price: 3200,
    image: n1,
  },
  {
    id: 702,
    name: "Pearl Designer Nath",
    price: 4500,
    image: n2,
  },
  {
    id: 703,
    name: "Gold Wedding Nath",
    price: 5200,
    image: n3,
  },
  {
    id: 704,
    name: "Classic Maharashtrian Nath",
    price: 3900,
    image: n4,
  },
];

export default function Nath() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Nath Collection</h2>

      <div className="container">

        {nathData.map((item) => {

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