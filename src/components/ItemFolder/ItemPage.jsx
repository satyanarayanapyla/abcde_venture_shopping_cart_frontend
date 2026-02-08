import React from "react";
import "./ItemPage.css";
import Navbar from "../NavbarFolder/Navbar";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { resources } from "../../resources";
import { toast, ToastContainer } from "react-toastify";

function ItemPage() {
    const location = useLocation();
    const { item } = location.state;
    console.log('-----', item);
    const addToCart = async (item) => {
        try {
            const token = localStorage.getItem("accessToken");

            await axios.post(
                `${resources.myIP}api/cart/add/carts`,
                { item },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            toast.success("🛒 Item added to cart");
        } catch (error) {
            console.error(error);
            toast.error("Please login to add items");
        }
    };


    return (
        <>
            <Navbar />
            <div className="item-page">
                <div className="item-container">
                    <div className="item-image">
                        <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                        <h1>{item.name}</h1>
                        <p className="category">{item.category}</p>
                        <p className="rating">⭐ {item.rating} / 5</p>
                        <h2 className="price">₹{item.price}</h2>

                        <p className="description">{item.description}</p>

                        <button onClick={() => addToCart(item)}>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
}

export default ItemPage;
