import React, { useEffect, useState } from "react";
import Navbar from "../NavbarFolder/Navbar";
import "./OrderPage.css";
import axios from "axios";
import { resources } from "../../resources";

function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("accessToken");

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${resources.myIP}api/orders/get/orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setOrders(res.data.orders || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="orders-loading">Loading orders...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="orders-page">
        <h1 className="orders-title">📦 My Orders</h1>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <p>No orders placed yet</p>
            <span>Start shopping and place your first order 🚀</span>
          </div>
        ) : (
          <div className="orders-container">
            {orders.map((order) => (
              <div className="order-card" key={order.order_id}>
                <div className="order-header">
                  <div>
                    <h3>Order #{order.order_id}</h3>
                    <p className="order-date">
                      {new Date(order.created_at).toDateString()}
                    </p>
                  </div>

                  <span
                    className={`order-status ${
                      order.status.toLowerCase()
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item) => (
                    <div className="order-item" key={item.product_id}>
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>Qty: {item.quantity}</p>
                      </div>
                      <div className="item-price">
                        ₹{item.price}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <span>Total Items: {order.items.length}</span>
                  <span className="order-total">
                    Total: ₹{order.total_amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default OrderPage;
