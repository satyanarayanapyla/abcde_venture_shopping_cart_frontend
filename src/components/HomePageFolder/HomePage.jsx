import React, { useState } from "react";
import "./HomePage.css";
import Navbar from "../NavbarFolder/Navbar";
import { useNavigate } from "react-router-dom";
export const items = [
  {
    id: 1,
    name: "iPhone 15",
    price: 79999,
    image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "This smartphone from Apple offers a powerful performance, stunning display, and advanced camera features, making it a great choice for tech enthusiasts and mobile users.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 69999,
    image: "https://m.media-amazon.com/images/I/71r69Y7BSeL._SX679_.jpg",
    rating: 4.3,
    category: "Home Appliances",
    description:
      "This smartphone from Samsung offers a powerful performance, stunning display, and advanced camera features, making it a great choice for tech enthusiasts and mobile users.",
  },
  {
    id: 3,
    name: "OnePlus 12",
    price: 64999,
    image: "https://m.media-amazon.com/images/I/61YSMhOd5EL._SX679_.jpg",
    rating: 4.4,
    category: "Home Appliances",
    description:
      "This smartphone from OnePlus offers a powerful performance, stunning display, and advanced camera features, making it a great choice for tech enthusiasts and mobile users.",
  },
  {
    id: 4,
    name: "MacBook Air M2",
    price: 114999,
    image: "https://m.media-amazon.com/images/I/71TPda7cwUL._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "This laptop from Apple offers powerful performance, a sleek design, and a vibrant display, making it perfect for both work and entertainment.",
  },
  {
    id: 5,
    name: "HP Pavilion Laptop",
    price: 55999,
    image: "https://m.media-amazon.com/images/I/61pUul1oDlL._SX679_.jpg",
    rating: 4.2,
    category: "Home Appliances",
    description:
      "This laptop from HP offers powerful performance, a sleek design, and a vibrant display, making it perfect for both work and entertainment.",
  },
  {
    id: 6,
    name: "Dell Inspiron Laptop",
    price: 58999,
    image: "https://m.media-amazon.com/images/I/71KRK6y+teL._SX679_.jpg",
    rating: 4.4,
    category: "Home Appliances",
    description:
      "This laptop from Dell offers powerful performance, a sleek design, and a vibrant display, making it perfect for both work and entertainment.",
  },
  {
    id: 7,
    name: "Sony Headphones",
    price: 2999,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg",
    rating: 4.3,
    category: "Home Appliances",
    description:
      "These wireless headphones from Sony offer immersive sound quality, long battery life, and a comfortable fit, making them perfect for music lovers and on-the-go use.",
  },
  {
    id: 8,
    name: "boAt Rockerz Headphones",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX679_.jpg",
    rating: 4.2,
    category: "Home Appliances",
    description:
      "These wireless headphones from boAt offer immersive sound quality, long battery life, and a comfortable fit, making them perfect for music lovers and on-the-go use.",
  },
  {
    id: 9,
    name: "Apple Watch Series 9",
    price: 41999,
    image: "https://m.media-amazon.com/images/I/71NnrsYP63L._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "This smart watch from Apple offers fitness tracking, heart rate monitoring, and customizable watch faces to keep you connected and motivated throughout the day.",
  },
  {
    id: 10,
    name: "Noise Smart Watch",
    price: 4999,
    image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._SX679_.jpg",
    rating: 4.2,
    category: "Home Appliances",
    description:
      "This smart watch from Noise offers fitness tracking, heart rate monitoring, and customizable watch faces to keep you connected and motivated throughout the day.",
  },
  {
    id: 11,
    name: "Mi Smart Band 8",
    price: 3999,
    image: "https://m.media-amazon.com/images/I/61M0vL1t+CL._SX679_.jpg",
    rating: 4.3,
    category: "Home Appliances",
    description:
      "This fitness tracker from Mi offers a vibrant display, multiple sports modes, and health monitoring features to help you stay active and track your fitness goals.",
  },
  {
    id: 12,
    name: "Canon DSLR Camera",
    price: 45999,
    image: "https://m.media-amazon.com/images/I/61o7W-h6m+L._SX679_.jpg",
    rating: 4.4,
    category: "Home Appliances",
    description:
      "This DSLR camera from Canon offers high-resolution image quality, fast autofocus, and advanced features for both photography enthusiasts and professionals.",
  },
  {
    id: 13,
    name: "Sony Mirrorless Camera",
    price: 69999,
    image: "https://m.media-amazon.com/images/I/71K4K1Zqv4L._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "This mirrorless camera from Sony offers high-resolution image quality, fast autofocus, and advanced features for both photography enthusiasts and professionals.",
  },
  {
    id: 14,
    name: "JBL Bluetooth Speaker",
    price: 6999,
    image: "https://m.media-amazon.com/images/I/61p5jo1txgL._SX679_.jpg",
    rating: 4.4,
    category: "Home Appliances",
    description:
      "This portable Bluetooth speaker from JBL offers powerful sound, long battery life, and a rugged design, making it perfect for outdoor adventures and parties.",
  },
  {
    id: 15,
    name: "boAt Stone Speaker",
    price: 2999,
    image: "https://m.media-amazon.com/images/I/61V3N7z0bKL._SX679_.jpg",
    rating: 4.2,
    category: "Home Appliances",
    description:
      "This portable Bluetooth speaker from boAt offers powerful sound, long battery life, and a rugged design, making it perfect for outdoor adventures and parties.",
  },
  {
    id: 16,
    name: "Apple AirPods Pro",
    price: 24999,
    image: "https://m.media-amazon.com/images/I/71bhWgQK-cL._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "These wireless earbuds from Apple offer active noise cancellation, immersive sound quality, and a comfortable fit, making them perfect for music lovers and on-the-go use.",
  },
  {
    id: 17,
    name: "Samsung Galaxy Buds",
    price: 9999,
    image: "https://m.media-amazon.com/images/I/61KVX-MbIUL._SX679_.jpg",
    rating: 4.4,
    category: "Home Appliances",
    description:
      "These wireless earbuds from Samsung offer immersive sound quality, active noise cancellation, and a comfortable fit, making them perfect for music lovers and on-the-go use.",
  },
  {
    id: 18,
    name: "Mi Power Bank 20000mAh",
    price: 2499,
    image: "https://m.media-amazon.com/images/I/71lVwl3q-kL._SX679_.jpg",
    rating: 4.3,
    category: "Home Appliances",
    description:
      "This 20000mAh power bank from Mi offers fast charging, multiple device support, and a sleek design, making it an essential accessory for on-the-go charging.",
  },
  {
    id: 19,
    name: "Logitech Wireless Mouse",
    price: 1499,
    image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "This wireless mouse from Logitech offers a comfortable grip, precise tracking, and long battery life, making it an ideal choice for both work and gaming.",
  },
  {
    id: 20,
    name: "Mechanical Gaming Keyboard",
    price: 3999,
    image: "https://m.media-amazon.com/images/I/71F2E7bPZ9L._SX679_.jpg",
    rating: 4.6,
    category: "Home Appliances",
    description:
      "This mechanical gaming keyboard features customizable RGB lighting, tactile switches, and programmable keys for an enhanced gaming experience and improved performance.",
  },
  {
    id: 21,
    name: "Gaming Chair",
    price: 12999,
    image: "https://m.media-amazon.com/images/I/71o+0sFzSFL._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "This ergonomic gaming chair offers adjustable features, comfortable padding, and a stylish design to enhance your gaming experience and provide support during long sessions.",
  },
  {
    id: 22,
    name: "27-inch Monitor",
    price: 18999,
    image: "https://m.media-amazon.com/images/I/71xJ5eS1KHL._SX679_.jpg",
    rating: 4.4,
    category: "Home Appliances",
    description:
      "This 27-inch monitor offers a stunning display with vibrant colors, wide viewing angles, and a sleek design, making it perfect for work and entertainment.",
  },
  {
    id: 23,
    name: "External Hard Disk 1TB",
    price: 5499,
    image: "https://m.media-amazon.com/images/I/61Z4PzYFq7L._SX679_.jpg",
    rating: 4.2,
    category: "Home Appliances",
    description:
      "This 1TB external hard disk offers ample storage space for your files, photos, and videos, with fast data transfer speeds and reliable performance.",
  },
  {
    id: 24,
    name: "SSD 512GB",
    price: 4999,
    image: "https://m.media-amazon.com/images/I/71y3z6QF4+L._SX679_.jpg",
    rating: 4.3,
    category: "Home Appliances",
    description:
      "This 512GB SSD offers fast read/write speeds, reliable performance, and ample storage capacity for your files, applications, and games.",
  },
  {
    id: 25,
    name: "Printer All-in-One",
    price: 8999,
    image: "https://m.media-amazon.com/images/I/71fE5E-7hWL._SX679_.jpg",
    rating: 4.0,
    category: "Home Appliances",
    description:
      "This all-in-one printer offers printing, scanning, and copying capabilities with wireless connectivity, making it a versatile addition to your home office setup.",
  },
  {
    id: 26,
    name: "WiFi Router",
    price: 2999,
    image: "https://m.media-amazon.com/images/I/61L5QgPvgqL._SX679_.jpg",
    rating: 4.1,
    category: "Home Appliances",
    description:
      "This WiFi router offers high-speed internet connectivity, wide coverage, and advanced security features to keep your home network safe and reliable.",
  },
  {
    id: 27,
    name: "Smart LED TV 43 inch",
    price: 27999,
    image: "https://m.media-amazon.com/images/I/71KJmTgY5VL._SX679_.jpg",
    rating: 4.3,
    category: "Home Appliances",
    description:
      "Experience stunning visuals and smart features with this 43-inch Smart LED TV. It offers vibrant colors, built-in streaming apps, and a sleek design to enhance your entertainment experience.",
  },
  {
    id: 28,
    name: "Electric Kettle",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/61OaYxPzZWL._SX679_.jpg",
    rating: 4.0,
    category: "Home Appliances",
    description:
      "This electric kettle features a sleek design, rapid boiling technology, and an automatic shut-off function for safe and convenient use in your kitchen.",
  },
  {
    id: 29,
    name: "Mixer Grinder",
    price: 4499,
    image: "https://m.media-amazon.com/images/I/71eD8B0YFPL._SX679_.jpg",
    rating: 4.2,
    category: "Home Appliances",
    description:
      "This powerful mixer grinder features multiple speed settings, a large capacity jar, and durable blades for efficient grinding and blending of various ingredients.",
  },
  {
    id: 30,
    name: "Air Fryer",
    price: 7999,
    image: "https://m.media-amazon.com/images/I/71bQ6u4m6yL._SX679_.jpg",
    rating: 4.5,
    category: "Home Appliances",
    description:
      "Cook healthier meals with less oil using this versatile air fryer. It features multiple cooking modes, a spacious basket, and a user-friendly interface for easy operation.",
  },
];


function HomePage() {
  const [cart, setCart] = useState([]);
  const navigate=useNavigate();
  return (
    <>
      <Navbar cartCount={cart.length} />

      <div className="home-container">
        <h1 className="title">🔥 Featured Products</h1>

        <div className="products-grid">
          {items.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={()=>navigate(`/eachItem`,{state:{item}})}>
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default HomePage;
