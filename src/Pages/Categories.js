import React from "react";
import { Link } from "react-router-dom";
import "./Categories.css";

import rings from "../Assets/rings.png";
import necklace2 from "../Assets/necklace2.jpg";
import ea1 from "../Assets/ea1.jpg";
import b1 from "../Assets/b1.jpg";
import a1 from "../Assets/a1.jpg";
import ma1 from "../Assets/man1.jpg";
import maang1 from "../Assets/maang1.jpg";
import nath1 from "../Assets/nath1.jpg";

export default function Categories() {
  return (
    <div className="categories">
      <h2 className="categories-title">Shop by Categories</h2>

      <div className="categories-container">

        <Link style={{textDecoration:'none'}} to="/rin" className="category-card">
          <img src={rings} alt="Rings" />
          <h3 >Rings</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/nec" className="category-card">
          <img src={necklace2} alt="Necklaces" />
          <h3 style={{textDecoration:'none'}}>Necklaces</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/ear" className="category-card">
          <img src={ea1} alt="Earrings" />
          <h3>Earrings</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/ban" className="category-card">
          <img src={b1} alt="Bangles" />
          <h3>Bangles</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/ank" className="category-card">
          <img src={a1} alt="Anklets" />
          <h3>Anklets</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/mangalsutra" className="category-card">
          <img src={ma1} alt="Mangalsutra" />
          <h3>Mangalsutra</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/maangtikka" className="category-card">
          <img src={maang1} alt="Maang Tikka" />
          <h3>Maang Tikka</h3>
        </Link>

        <Link style={{textDecoration:'none'}} to="/nath" className="category-card">
          <img src={nath1} alt="Nath" />
          <h3>Nath (Nose Ring)</h3>
        </Link>

      </div>
    </div>
  );
}