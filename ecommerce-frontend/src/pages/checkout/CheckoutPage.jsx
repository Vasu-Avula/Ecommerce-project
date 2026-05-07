import './CheckoutPage.css'
import axios from 'axios'
import OrderSummary from './OrderSummary.jsx'
import React, { useEffect } from 'react'
import PaymentSummary from './PaymentSummary.jsx'
import './checkout-header.css'
import { Link } from 'react-router'
import { formatMoney } from '../../utils/money'


export default function CheckoutPage({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = React.useState([]);
    const [paymentSummary, setPaymentSummary] = React.useState(null);
    
    useEffect(() => {
        const fetchCheckoutData= async()=>{
        let response =  await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
                setDeliveryOptions(response.data)
        
        } 
            fetchCheckoutData();
    }, [])
    useEffect(()=>{
        const fetchPaymentSummary= async()=>{
        let response = await  axios.get('/api/payment-summary')
        setPaymentSummary(response.data)
        }
        fetchPaymentSummary()
    },[cart])
    return (
        <>
            <title>Checkout</title>
            <div className="checkout-header">
                <div className="header-content">
                    <div className="checkout-header-left-section">
                        <Link to="/">
                            <img className="logo" src="images/logo.png" />
                            <img className="mobile-logo" src="images/mobile-logo.png" />
                        </Link>
                    </div>

                    <div className="checkout-header-middle-section">
                        Checkout (<Link className="return-to-home-link"
                            to="/">3 items</Link>)
                    </div>

                    <div className="checkout-header-right-section">
                        <img src="images/icons/checkout-lock-icon.png" />
                    </div>
                </div>
            </div>
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart ={loadCart}/>
                    {paymentSummary && (
                        <PaymentSummary paymentSummary={paymentSummary} loadCart ={loadCart}/>
                    )}

                </div>
            </div>
        </>

    );
}