import React, { useContext } from "react";
import "./MarathiNecklaces.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import n1 from "../../Assets/mnn1.jpg";
import n2 from "../../Assets/mnn2.jpg";
import n3 from "../../Assets/mnn3.jpg";
import n4 from "../../Assets/mnn4.jpg";
import n5 from "../../Assets/mnn5.jpg";
import n6 from "../../Assets/mnn6.jpg";
import n7 from "../../Assets/mnn7.jpg";
import n8 from "../../Assets/mnn8.jpg";

const MarathiNecklaces = () => {

const { addToCart } = useContext(CartContext);
const { addToWishlist } = useContext(WishlistContext);

const necklaces = [
{
id:1,
name:"Thushi Necklace",
price:3500,
image:n1,
desc:"Traditional Maharashtrian Thushi necklace."
},
{
id:2,
name:"Kolhapuri Saaj",
price:4200,
image:n2,
desc:"Royal Kolhapuri saaj design."
},
{
id:3,
name:"Lakshmi Haar",
price:3900,
image:n3,
desc:"Temple style Lakshmi haar."
},
{
id:4,
name:"Pearl Saaj",
price:3100,
image:n4,
desc:"Pearl based Marathi necklace."
},
{
id:5,
name:"Antique Thushi",
price:3600,
image:n5,
desc:"Antique gold finish necklace."
},
{
id:6,
name:"Bridal Saaj",
price:5200,
image:n6,
desc:"Perfect for Maharashtrian bridal look."
},
{
id:7,
name:"Short Thushi",
price:2800,
image:n7,
desc:"Compact festive wear necklace."
},
{
id:8,
name:"Designer Marathi Haar",
price:4500,
image:n8,
desc:"Modern traditional fusion design."
}
];

return (
<div className="mar-neck-container">
<h2 className="mar-neck-title">Marathi Necklace Collection</h2>

<div className="mar-neck-grid">
{necklaces.map((item)=>(
<div className="mar-neck-card" key={item.id}>

<div className="mar-neck-img">
<img src={item.image} alt={item.name}/>

<span
className="mar-neck-wishlist"
onClick={()=>addToWishlist(item)}
>
❤️
</span>
</div>

<h3>{item.name}</h3>
<p className="price">₹{item.price}</p>
<p className="desc">{item.desc}</p>

<button
className="mar-neck-cart"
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

export default MarathiNecklaces;