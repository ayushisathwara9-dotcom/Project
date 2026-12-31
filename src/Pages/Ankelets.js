import React, { useContext } from "react";
import "./Ankelets.css";
import { CartContext } from "../Context/CartContext";

import a1 from "../Assets/an3.jpg";
import a2 from "../Assets/an4.jpg";
import a3 from "../Assets/an1.jpg";
import a4 from "../Assets/an2.jpg";

const ankletsData = [
  {
    id: 401,
    name: "Silver Traditional Anklet",
    price: 3500,
    image: a1,
  },
  {
    id: 402,
    name: "Designer Pearl Anklet",
    price: 4200,
    image: a2,
  },
  {
    id: 403,
    name: "Wedding Anklet Set",
    price: 6800,
    image: a3,
  },
  {
    id: 404,
    name: "Classic Silver Anklet",
    price: 2900,
    image: a4,
  },
];

export default function Ankelets() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Anklets Collection</h2>

      <div className="container">

        {ankletsData.map((item) => {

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