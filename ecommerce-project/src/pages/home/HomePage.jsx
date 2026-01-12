import axios from 'axios'
import { formatMoney } from '../../utils/money'
import React, { useEffect } from 'react'
import '../header.css'
import './HomePage.css'
import ProductGrid from './ProductGrid.jsx'
import Header from '../../components/Header'
export default function HomePage({ cart }) {
    const [products, setProducts] = React.useState([]);

    useEffect(() => {
        axios.get('/api/products')
            .then((response) => {
                setProducts((response.data));
            });


    }, []);

    return (
        <>
            <title> Ecommerce Project</title>
            <Header cart={cart} />
            <div className="home-page">
                <ProductGrid products={products} />

            </div>
        </>
    );
}