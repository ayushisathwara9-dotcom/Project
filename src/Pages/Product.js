import React from "react";
import Product from "../Components/Product";
import products from "../Data/Products";
import "./Product.css";

const Products = () => {
  return (
    <div className="products">
      {products.map((item) => (
        <Product
          key={item.id}
          name={item.name}
          price={item.price}
          image={item.image}
        />
      ))}
    </div>
  );
};

export default Products;