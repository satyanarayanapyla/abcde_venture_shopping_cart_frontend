import React, { useEffect, useState } from "react";
import "./Cart.css";
import axios from "axios";
import { resources } from "../../resources";
import Navbar from "../NavbarFolder/Navbar";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
    const navigate=useNavigate();
  const token = localStorage.getItem("accessToken");

  const fetchCartItems = async () => {
    try {
      const res = await axios.get(`${resources.myIP}api/cart/get/carts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartItems(res.data.items);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.total_price),
    0
  );
const handleCheckout = async () => {
  const confirmOrder = window.confirm(
    `Confirm order of ₹${totalAmount}?`
  );

  if (!confirmOrder) return;

  try {
    await axios.post(
      `${resources.myIP}api/orders/place`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("✅ Order placed successfully");
    navigate("/orders");
  } catch (error) {
    console.error(error);
    alert("❌ Failed to place order");
  }
};

  if (loading) return <h2 className="loading">Loading cart...</h2>;

  return (
    <>
      <Navbar />
      <div className="cart-page">
        <h1 className="cart-title">🛒 Your Cart ({cartItems.length})</h1>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <div className="cart-container">
            
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-card" key={item.id} onClick={()=>navigate('/eachItem',{state:{item}})}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p className="category">{item.category}</p>
                    <p className="price">₹{item.price}</p>

                    <div className="quantity">
                      <span>Qty:</span>
                      <span className="count">{item.quantity}</span>
                    </div>
                  </div>

                  <div className="item-total">
                    ₹{item.total_price}
                  </div>
                </div>
              ))}
            </div>

            
            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Total Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>

              <div className="summary-row total">
                <span>Grand Total</span>
                <span>₹{totalAmount}</span>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
