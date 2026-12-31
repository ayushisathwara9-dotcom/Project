import React, { useState } from "react";
import "./NewArrivals.css";

import ring1 from "../../Assets/nr1.jpg";
import ring2 from "../../Assets/nr2.jpg";
import ring3 from "../../Assets/nr3.jpg";
import ring4 from "../../Assets/nr4.jpg";
import ring5 from "../../Assets/nr5.jpg";

import neck1 from "../../Assets/nne1.jpg";
import neck2 from "../../Assets/nne5.jpg";
import neck3 from "../../Assets/nne2.jpg";
import neck4 from "../../Assets/nne3.jpg";
import neck5 from "../../Assets/nne4.webp";

import ear1 from "../../Assets/ne6.jpg";
import ear2 from "../../Assets/ne2.jpg";
import ear3 from "../../Assets/ne3.jpg";
import ear4 from "../../Assets/ne1.jpg";
import ear5 from "../../Assets/ne4.jpg";

import bang1 from "../../Assets/nb1.jpg";
import bang2 from "../../Assets/nb7.jpg";
import bang3 from "../../Assets/nb6.jpg";
import bang4 from "../../Assets/nb4.jpg";
import bang5 from "../../Assets/nb5.jpg";

import ank1 from "../../Assets/na1.jpg";
import ank2 from "../../Assets/na2.jpg";
import ank3 from "../../Assets/na3.jpg";
import ank4 from "../../Assets/na4.jpg";
import ank5 from "../../Assets/na5.jpg";

import m1 from "../../Assets/nm1.jpg";
import m2 from "../../Assets/nm2.jpg";
import m3 from "../../Assets/nm3.jpg";
import m4 from "../../Assets/nm4.jpg";
import m5 from "../../Assets/nm5.jpg";

import ma1 from "../../Assets/nma1.jpg";
import ma2 from "../../Assets/nma2.jpg";
import ma3 from "../../Assets/nma3.jpg";
import ma4 from "../../Assets/nma4.jpg";
import ma5 from "../../Assets/nma5.jpg";

import n1 from "../../Assets/nna1.jpg";
import n2 from "../../Assets/nna3.jpg";
import n3 from "../../Assets/nna4.jpg";
import n4 from "../../Assets/nna5.jpg";
import n5 from "../../Assets/nna6.jpg";

import h1 from "../../Assets/nh1.jpg"
import h2 from "../../Assets/nh2.jpg"
import h3 from "../../Assets/nh3.jpg"
import h4 from "../../Assets/nh4.jpg"
import h5 from "../../Assets/nh5.jpg"



const NewArrivals = () => {

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Each product has its OWN images
  const products = [
    {
      id: 1,
      name: "Rings",
      
      images: [ring1, ring2, ring3,ring4,ring5] // 👈 only rings
    },
    {
      id: 2,
      name: "Necklaces",
      
      images: [neck1, neck2,neck3,neck4,neck5] // 👈 only necklace
    },
    {
      id: 3,
      name: "Earrings",
      
      images: [ear1, ear2,ear3,ear4,ear5]
    },
    {
      id: 4,
      name: "Bangles",
      
      images: [bang1, bang2,bang3,bang4,bang5]
    },
    {
      id:5,
      name:"Anklets",
      images:[ank1,ank2,ank3,ank4,ank5]
    },
    {
      id:6,
      name:"MangalSutra",
      images:[m1,m2,m3,m4,m5]
    },
    {
      id:7,
      name:"Maang Tikka",
      images:[ma1,ma2,ma3,ma4,ma5]
    },
    {
      id:8,
      name:"Nath",
      images:[n1,n2,n3,n4,n5]
    },
    {
      id:9,
      name:"Hair Broach",
      images:[h1,h2,h3,h4,h5]
    }
  
  ];

  return (
    <div className="arrivals">

      <h2>New Arrivals</h2>

      <div className="arrival-container">
        {products.map((item) => (
          <div className="product-card" key={item.id}>

            {/* Show FIRST image only */}
            <img
              src={item.images[0]}
              alt={item.name}
              className="arrival-img"
              onClick={() => {
                setSelectedProduct(item);
                setCurrentIndex(0);
              }}
            />

            <h3 className="product-name">{item.name}</h3>
            <p className="product-price">{item.price}</p>

          </div>
        ))}
      </div>

      {/* POPUP */}
      {selectedProduct && (
        <div className="image-popup" onClick={() => setSelectedProduct(null)}>

          {/* LEFT */}
          <button
            className="prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex((prev) =>
                prev === 0
                  ? selectedProduct.images.length - 1
                  : prev - 1
              );
            }}
          >
            ⬅
          </button>

          {/* IMAGE */}
          <img
            src={selectedProduct.images[currentIndex]}
            alt=""
            className="popup-img"
          />

          {/* RIGHT */}
          <button
            className="next-btn"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex((prev) =>
                prev === selectedProduct.images.length - 1
                  ? 0
                  : prev + 1
              );
            }}
          >
            ➡
          </button>

        </div>
      )}

    </div>
  );
};

export default NewArrivals;