
import './App.css'
import {Routes,Route} from 'react-router'
import axios from 'axios'
import HomePage from './pages/HomePage'
import CheckoutPage from './pages/CheckoutPage'
import TrackingPage from './pages/TrackingPage'
import OrdersPage from './pages/OrdersPage'
import React,{useEffect} from 'react'

function App() {
  const[cart,setCart]= React.useState([]);
  useEffect(()=>{
     axios.get('/api/cart-items')
            .then((response) =>{
                setCart((response.data))
    })
  },[])
      

  return (
    <Routes>
      <Route index element={<HomePage cart={cart}/>} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders" element={<OrdersPage/>} />
      <Route path="/tracking" element={<TrackingPage/>} />
    </Routes>
    
  )
}

export default App
