import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import cart from '../Assets/cart.png';
import heart from '../Assets/heart.png';
import login from '../Assets/login.jpg';
import SearchBar from './SearchBar';
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from '../Context/WishlistContext';

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const {wishlistItems}=useContext(WishlistContext);
  // State ane onClick logic kadh didhu - CSS hover use karisu

  return (
    <div className="navbar">
      <div className="logo">
        <Link to="/" className="header-top">
          <span className="logo">NIDHI BUDHI NATHUI</span>
        </Link>
      </div>

      <ul className="list">
        {/* Gujarati */}
        <li className="dropdown">
          <Link to="/gujarati" className="nav-link">Gujarati</Link>
          {/* NOTE: {menu == ... && ...} Use NATHI karvu, direct likhavanu */}
          <ul className="dropdown-menu">
            <li><Link to="/rings">Rings</Link></li>
            <li><Link to="/necklaces">Necklaces</Link></li>
            <li><Link to="/earrings">Earrings</Link></li>
            <li><Link to="/bangles">Bangles</Link></li>
            <li><Link to="/anklets">Hair Broach</Link></li>
          </ul>
        </li>

        {/* Rajasthani */}
        <li className="dropdown">
          <Link to="/rajasthani" className="nav-link">Rajasthani</Link>
          <ul className="dropdown-menu">
            <li><Link to="/ring">Rings</Link></li>
            <li><Link to="/necklace">Necklaces</Link></li>
            <li><Link to="/earring">Earrings</Link></li>
            <li><Link to="/bangle">Bangles</Link></li>
            <li><Link to="/anklet">Anklets</Link></li>
          </ul>
        </li>

        {/* Marathi */}
        <li className="dropdown">
          <Link to="/marathi" className="nav-link">Marathi</Link>
          <ul className="dropdown-menu">
            <li><Link to="/ring1">Rings</Link></li>
            <li><Link to="/necklace1">Necklaces</Link></li>
            <li><Link to="/earring1">Earrings</Link></li>
            <li><Link to="/bangle1">Bangles</Link></li>
            <li><Link to="/anklet1">Anklets</Link></li>
          </ul>
        </li>

        {/* South Indian */}
        <li className="dropdown">
          <Link to="/south" className="nav-link">South Indian</Link>
          <ul className="dropdown-menu">
            <li><Link to="/ring2">Rings</Link></li>
            <li><Link to="/necklace2">Necklaces</Link></li>
            <li><Link to="/earring2">Earrings</Link></li>
            <li><Link to="/bangle2">Bangles</Link></li>
            <li><Link to="/anklet2">Anklets</Link></li>
          </ul>
        </li>

        {/* Collection */}
        <li className="dropdown">
          <Link to="/collection" className="nav-link">Collection</Link>
          <ul className="dropdown-menu">
            <li><Link to="/new-arrivals">New Arrivals</Link></li>
            
          </ul>
        </li>
      </ul>

      <div className="icons">
        <SearchBar />
        <Link to="/wishlist" className="wishlist-link">
  <img src={heart} alt="Wishlist" className="heart"/>
  <span className="wishlist-count">
    {wishlistItems.length}
  </span>
</Link>
        <Link to="/cart">
            <button className="cart-btn">Cart</button>
        </Link>
        <div className="nav-cart-count">
            {cart.length}
        </div>

        <Link to="/Login">
          <img src={login} alt="Login" className="login" height={40}/>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
