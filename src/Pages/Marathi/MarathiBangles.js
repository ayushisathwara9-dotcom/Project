import React, { useContext } from "react";
import "./MarathiBangles.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import b1 from "../../Assets/mb1.jpg";
import b2 from "../../Assets/mb2.jpg";
import b3 from "../../Assets/mb3.jpg";
import b4 from "../../Assets/mb4.jpg";
import b5 from "../../Assets/mb5.jpg";
import b6 from "../../Assets/mb6.jpg";
import b7 from "../../Assets/mb7.jpg";
import b8 from "../../Assets/mb8.jpg";

const MarathiBangles = () => {

const { addToCart } = useContext(CartContext);
const { addToWishlist } = useContext(WishlistContext);

const bangles = [
{
id:1,
name:"Kolhapuri Bangles",
price:1400,
image:b1,
desc:"Traditional Kolhapuri style bangles."
},
{
id:2,
name:"Green Glass Bangles",
price:900,
image:b2,
desc:"Classic Maharashtrian green bangles."
},
{
id:3,
name:"Gold Plated Bangles",
price:1800,
image:b3,
desc:"Elegant gold plated Marathi bangles."
},
{
id:4,
name:"Pearl Bangles",
price:1600,
image:b4,
desc:"Pearl decorated festive bangles."
},
{
id:5,
name:"Antique Marathi Bangles",
price:2100,
image:b5,
desc:"Antique finish traditional bangles."
},
{
id:6,
name:"Bridal Marathi Bangles",
price:2500,
image:b6,
desc:"Perfect for Maharashtrian bride."
},
{
id:7,
name:"Temple Design Bangles",
price:1950,
image:b7,
desc:"Temple inspired bangles design."
},
{
id:8,
name:"Designer Marathi Bangles",
price:2200,
image:b8,
desc:"Modern traditional fusion bangles."
}
];

return (
<div className="mar-ban-container">
<h2 className="mar-ban-title">Marathi Bangles Collection</h2>

<div className="mar-ban-grid">
{bangles.map((item)=>(
<div className="mar-ban-card" key={item.id}>

<div className="mar-ban-img">
<img src={item.image} alt={item.name}/>

<span
className="mar-ban-wishlist"
onClick={()=>addToWishlist(item)}
>
❤️
</span>
</div>

<h3>{item.name}</h3>
<p className="price">₹{item.price}</p>
<p className="desc">{item.desc}</p>

<button
className="mar-ban-cart"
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

export default MarathiBangles;