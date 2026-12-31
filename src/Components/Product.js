import React from "react";

const Product = ({name, price, image}) => {
  return (
    <div className="product-card">
      <img src={image} alt={name} height={200}/>
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default Product;