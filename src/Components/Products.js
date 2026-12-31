import React, {useEffect,useState} from "react";
import "./Products.css";

function Products(){

const [products,setProducts] = useState([]);
const [cart,setCart] = useState([]);

useEffect(()=>{
 fetch("http://localhost:3000/products")
 .then(res=>res.json())
 .then(data=>setProducts(data))
},[])

const addToCart = (product)=>{
 setCart([...cart,product])
}

return(

<div className="products-container">

<h1>Jewellery Products</h1>

<div className="products-grid">

{products.map((item)=>(

<div className="product-card" key={item.id}>

<img src={item.image} alt="" />

<h3>{item.title}</h3>

<p className="price">₹{item.price}</p>

<button onClick={()=>addToCart(item)}>
Add To Cart
</button>

</div>

))}

</div>

<div className="cart-container">

<h2>Cart</h2>

{cart.map((item)=>(
<div className="cart-item" key={item.id}>
{item.title} - ₹{item.price}
</div>
))}

</div>

</div>

)

}

export default Products;