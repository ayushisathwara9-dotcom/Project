import React, { useContext } from "react";
import "./Earrings.css";
import { CartContext } from "../Context/CartContext";

import ear1 from "../Assets/e1.jpg";
import ear2 from "../Assets/e2.jpg";
import ear3 from "../Assets/e3.jpg";
import ear4 from "../Assets/e4.jpg";

const earringsData = [
  {
    id: 201,
    name: "Gold Designer Earrings",
    price: 8500,
    image: ear1,
  },
  {
    id: 202,
    name: "Diamond Stud Earrings",
    price: 18000,
    image: ear2,
  },
  {
    id: 203,
    name: "Silver Stylish Earrings",
    price: 2500,
    image: ear3,
  },
  {
    id: 204,
    name: "Traditional Jhumka Earrings",
    price: 6500,
    image: ear4,
  },
];

export default function Earrings() {

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const getQty = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="page">

      <h2 className="title">Earrings Collection</h2>

      <div className="container">

        {earringsData.map((item) => {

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