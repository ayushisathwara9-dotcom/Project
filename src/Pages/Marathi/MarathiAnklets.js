import React, { useContext } from "react";
import "./MarathiAnklets.css";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";

import a1 from "../../Assets/mank1.jpg";
import a2 from "../../Assets/mank2.jpg";
import a3 from "../../Assets/mank3.jpg";
import a4 from "../../Assets/mank4.jpg";
import a5 from "../../Assets/mank5.jpg";
import a6 from "../../Assets/mank6.jpg";
import a7 from "../../Assets/mank7.jpg";
import a8 from "../../Assets/mank8.jpg";

const MarathiAnklets = () => {

const { addToCart } = useContext(CartContext);
const { addToWishlist } = useContext(WishlistContext);

const anklets = [
{
id:1,
name:"Kolhapuri Payal",
price:1400,
image:a1,
desc:"Traditional Kolhapuri style anklet."
},
{
id:2,
name:"Silver Ghungroo Payal",
price:900,
image:a2,
desc:"Classic Marathi ghungroo anklet."
},
{
id:3,
name:"Temple Design Anklet",
price:1800,
image:a3,
desc:"Temple inspired Maharashtrian payal."
},
{
id:4,
name:"Pearl Marathi Payal",
price:1600,
image:a4,
desc:"Pearl decorated festive anklet."
},
{
id:5,
name:"Antique Anklet",
price:2100,
image:a5,
desc:"Antique finish traditional payal."
},
{
id:6,
name:"Bridal Marathi Payal",
price:2500,
image:a6,
desc:"Perfect for Maharashtrian bride."
},
{
id:7,
name:"Heavy Ghungroo Anklet",
price:1950,
image:a7,
desc:"Heavy ghungroo traditional anklet."
},
{
id:8,
name:"Designer Marathi Anklet",
price:2200,
image:a8,
desc:"Modern traditional fusion payal."
}
];

return (
<div className="mar-ank-container">
<h2 className="mar-ank-title">Marathi Anklets Collection</h2>

<div className="mar-ank-grid">
{anklets.map((item)=>(

<div className="mar-ank-card" key={item.id}>

<div className="mar-ank-img">
<img src={item.image} alt={item.name}/>

<span
className="mar-ank-wishlist"
onClick={()=>addToWishlist(item)}
>
❤️
</span>

</div>

<h3>{item.name}</h3>
<p className="price">₹{item.price}</p>
<p className="desc">{item.desc}</p>

<button
className="mar-ank-cart"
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

export default MarathiAnklets;