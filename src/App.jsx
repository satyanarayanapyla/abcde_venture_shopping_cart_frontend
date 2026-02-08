import React from 'react'
import {  Route, Routes } from 'react-router-dom'
import LoginPage from './components/LoginPageFolder/LoginPage'
import SignUp from './components/SignUpFolder/SignUp'
import HomePage from './components/HomePageFolder/HomePage'
import ItemPage from './components/ItemFolder/ItemPage'
import Cart from './components/CartFolder/Cart'
import OrderPage from './components/OrderFolder/OrderPage'
function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signUp" element={<SignUp />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/eachItem" element={<ItemPage />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/orders" element={<OrderPage />} />
    </Routes>
    
  )
}

export default App