
import './App.css'
import { Routes, Route } from 'react-router'
import axios from 'axios'
import HomePage from './pages/home/HomePage'
import CheckoutPage from './pages/checkout/CheckoutPage'
import TrackingPage from './pages/tracking/TrackingPage'
import OrdersPage from './pages/orders/OrdersPage'
import React, { useEffect } from 'react'

function App() {
  const [cart, setCart] = React.useState([]);
  const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product')
      setCart((response.data))
    }
  useEffect(() => {
    
    loadCart();

  }, [])


  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart}/>} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} loadCart ={loadCart} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
      <Route path="/tracking" element={<TrackingPage cart={cart} />} />
    </Routes>

  )
}

export default App
