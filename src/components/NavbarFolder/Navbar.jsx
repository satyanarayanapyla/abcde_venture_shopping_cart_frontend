import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const [activeLink, setActiveLink] = React.useState("Items");
    const navigate = useNavigate();
    const onClickItems=()=>{
        setActiveLink('Items')
        navigate('/home')
    }
    const onClickCart=()=>{
        setActiveLink('Cart')
        navigate('/cart')
    }
    const onClickOrders=()=>{
        setActiveLink('Orders')
        navigate('/orders')
    }
    const onClickLogout=()=>{
        localStorage.clear();
        navigate('/')
    }
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>🛒 ShopCart</span>
      </div>

      <ul className="navbar-links">
        <li className={activeLink === "Items" ? "active" : ""} onClick={onClickItems}>Items</li>
        <li className={activeLink === "Cart" ? "active" : ""} onClick={onClickCart}>Cart</li>
        <li className={activeLink === "Orders" ? "active" : ""} onClick={onClickOrders}>Orders</li>
      </ul>

      <div className="navbar-actions">
        <button className="logout-btn" onClick={onClickLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
