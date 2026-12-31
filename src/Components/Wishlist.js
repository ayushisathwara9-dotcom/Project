import React, { useContext } from "react";
import { WishlistContext } from "../Context/WishlistContext";
import './Wishlist.css'

const Wishlist = () => {

  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="wishlist-container">

<h2 className="wishlist-title">My Wishlist</h2>

<div className="wishlist-grid">

{wishlistItems.map((item) => (
<div className="wishlist-card" key={item.id}>

<img src={item.image} alt={item.name} />

<h3>{item.name}</h3>
<p className="wishlist-price">₹{item.price}</p>

<button
className="remove-btn"
onClick={() => removeFromWishlist(item.id)}
>
Remove
</button>

</div>
))}

</div>

</div>
  );
};

export default Wishlist;