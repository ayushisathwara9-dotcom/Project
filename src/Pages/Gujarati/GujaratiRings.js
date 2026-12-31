import React, { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";
import "./GujaratiRings.css";

import ring1 from "../../Assets/ring1.jpg";
import ring2 from "../../Assets/ring2.jpg";
import ring3 from "../../Assets/ring3.jpg";
import ring4 from "../../Assets/ring4.jpg";
import ring5 from "../../Assets/ring5.jpg";
import ring6 from "../../Assets/ring6.jpg";
import ring7 from "../../Assets/ring7.jpg";
import ring8 from "../../Assets/ring8.jpg";

function GujaratiRings(){

const { addToCart } = useContext(CartContext);
const { addToWishlist } = useContext(WishlistContext);

const rings = [
{
id:1,
name:"Kundan Gujarati Ring",
price:2500,
rating:4.5,
description:"Traditional Gujarati kundan ring perfect for weddings.",
image:ring1
},
{
id:2,
name:"Meenakari Gujarati Ring",
price:2800,
rating:4.3,
description:"Beautiful meenakari artwork inspired by Gujarati culture.",
image:ring2
},
{
id:3,
name:"Traditional Gold Gujarati Ring",
price:3200,
rating:4.6,
description:"Classic gold ring worn in Gujarati functions.",
image:ring3
},
{
id:4,
name:"Bridal Gujarati Ring",
price:4500,
rating:4.8,
description:"Perfect bridal jewellery for Gujarati weddings.",
image:ring4
},
{
id:5,
name:"Antique Gujarati Ring",
price:3700,
rating:4.4,
description:"Antique finish ring with traditional Gujarati design.",
image:ring5
},
{
id:6,
name:"Temple Design Gujarati Ring",
price:3000,
rating:4.2,
description:"Temple inspired jewellery design.",
image:ring6
},
{
id:7,
name:"Diamond Style Gujarati Ring",
price:5200,
rating:4.7,
description:"Luxury diamond style ring for premium occasions.",
image:ring7
},
{
id:8,
name:"Royal Gujarati Ring",
price:4800,
rating:4.9,
description:"Royal style ring inspired by Gujarati heritage.",
image:ring8
}
];

return(

<div className="rings-container">

<h1 className="rings-title">Gujarati Style Rings</h1>

<div className="rings-grid">

{rings.map((ring)=>(
<div className="ring-card" key={ring.id}>

<div className="wishlist-icon">
<button onClick={() => addToWishlist(ring)}>❤️</button>
</div>

<img
src={ring.image}
alt={ring.name}
className="ring-image"
/>

<h3 className="ring-name">{ring.name}</h3>
<p className="ring-rating">⭐ {ring.rating}</p>
<p className="ring-desc">{ring.description}</p>

<p className="ring-price">₹{ring.price}</p>

<button
className="add-btn"
onClick={()=>addToCart(ring)}
>
Add To Cart
</button>

</div>
))}

</div>

</div>

)
}

export default GujaratiRings;