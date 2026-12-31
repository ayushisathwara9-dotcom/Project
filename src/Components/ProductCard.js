import React, { useContext } from "react";
import { WishlistContext } from "../Context/WishlistContext";
import "./ProductCard.css";

const ProductCard = ({ item }) => {

  const { addToWishlist } = useContext(WishlistContext);

  return (
    <div className="product-card">

      <div className="wishlist-icon">
        <button onClick={() => addToWishlist(item)}>❤️</button>
      </div>

      <img src={item.image} alt={item.name} />

      <h3>{item.name}</h3>
      <p>₹{item.price}</p>

    </div>
  );
};

export default ProductCard;