import React, { useContext } from "react";
import "./MarathiEarrings.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import e1 from "../../Assets/mee1.jpg";
import e2 from "../../Assets/mee2.jpg";
import e3 from "../../Assets/mee3.jpg";
import e4 from "../../Assets/mee4.jpg";
import e5 from "../../Assets/mee5.jpg";
import e6 from "../../Assets/mee6.jpg";
import e7 from "../../Assets/mee7.jpg";
import e8 from "../../Assets/mee8.jpg";

const MarathiEarrings = () => {

const { addToCart } = useContext(CartContext);
const { addToWishlist } = useContext(WishlistContext);

const earrings = [
{
id:1,
name:"Kolhapuri Earrings",
price:1200,
image:e1,
desc:"Traditional Kolhapuri style earrings."
},
{
id:2,
name:"Marathi Jhumka",
price:1500,
image:e2,
desc:"Classic Maharashtrian jhumka design."
},
{
id:3,
name:"Temple Earrings",
price:1800,
image:e3,
desc:"Lakshmi temple inspired earrings."
},
{
id:4,
name:"Pearl Marathi Earrings",
price:1300,
image:e4,
desc:"Elegant pearl traditional earrings."
},
{
id:5,
name:"Antique Gold Earrings",
price:1700,
image:e5,
desc:"Antique finish Marathi earrings."
},
{
id:6,
name:"Bridal Marathi Earrings",
price:2200,
image:e6,
desc:"Perfect bridal Maharashtrian earrings."
},
{
id:7,
name:"Short Traditional Earrings",
price:1100,
image:e7,
desc:"Compact festive wear earrings."
},
{
id:8,
name:"Designer Marathi Earrings",
price:2000,
image:e8,
desc:"Modern traditional fusion earrings."
}
];

return (
<div className="mar-ear-container">
<h2 className="mar-ear-title">Marathi Earrings Collection</h2>

<div className="mar-ear-grid">
{earrings.map((item)=>(
<div className="mar-ear-card" key={item.id}>

<div className="mar-ear-img">
<img src={item.image} alt={item.name}/>

<span
className="mar-ear-wishlist"
onClick={()=>addToWishlist(item)}
>
❤️
</span>
</div>

<h3>{item.name}</h3>
<p className="price">₹{item.price}</p>
<p className="desc">{item.desc}</p>

<button
className="mar-ear-cart"
onClick={()=>addToCart(item)}
>
Add to Cart
</button>

</div>
))}
</div>
</div>
);
};

export default MarathiEarrings;