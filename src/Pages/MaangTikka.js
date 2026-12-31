import React, { useContext } from "react";
import "./MaangTikka.css";
import { CartContext } from "../Context/CartContext";

import t1 from "../Assets/mat1.jpg";
import t2 from "../Assets/man2.jpg";
import t3 from "../Assets/man3.jpg";
import t4 from "../Assets/man4.jpg";

const tikkaData = [
  {
    id: 601,
    name: "Bridal Maang Tikka",
    price: 4500,
    image: t1,
  },
  {
    id: 602,
    name: "Gold Designer Tikka",
    price: 6500,
    image: t2,
  },
  {
    id: 603,
    name: "Pearl Maang Tikka",
    price: 3800,
    image: t3,
  },
  {
    id: 604,
    name: "Traditional Wedding Tikka",
    price: 5200,
    image: t4,
  },
];

export default function MaangTikka() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Maang Tikka Collection</h2>

      <div className="container">

        {tikkaData.map((item) => {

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