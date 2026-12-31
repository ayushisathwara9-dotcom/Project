import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import './Cart.css';

function Cart() {

  const { cart, increaseQty, decreaseQty, removeProduct } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (

    <div className="cart-container">

      <h1 className="cart-title">Your Cart</h1>

      <table className="cart-table">

        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Remove</th>
          </tr>
        </thead>

        <tbody>

          {cart.map((item) => (
            <tr key={item.id}>

              <td>{item.name}</td>

              <td>₹{item.price}</td>

              <td>

                <button className="qty-btnn" onClick={() => decreaseQty(item.id)}>-</button>

                {item.qty}

                <button className="qty-btnn" onClick={() => increaseQty(item.id)}>+</button>

              </td>

              <td>

                <button className="remove-btn" onClick={() => removeProduct(item.id)}>
                  Remove
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

      <h2 className="total-price">Total: ₹{total}</h2>

    </div>
  );
}

export default Cart;