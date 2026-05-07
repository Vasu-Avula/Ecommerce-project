import axios from 'axios'
import { formatMoney } from '../../utils/money'
import React, { useEffect } from 'react'
import '../header.css'
import './HomePage.css'
import ProductGrid from './ProductGrid.jsx'
import Header from '../../components/Header'
export default function HomePage({ cart ,loadCart }) {
    const [products, setProducts] = React.useState([]);

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts((response.data));
        };
        getHomeData();
    }, []);

    return (
        <>
            <title> Ecommerce Project</title>
            <Header cart={cart} />
            <div className="home-page">
                <ProductGrid products={products} loadCart={loadCart} />

            </div>
        </>
    );
}