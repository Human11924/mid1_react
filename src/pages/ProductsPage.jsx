import React, { useEffect, useState } from 'react'
import ProductList from '../components/ProductList';
import '../pages/ProductsPage.css'

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState('');

    useEffect(() => {
        fetch(`https://dummyjson.com/products/search?q=${search}`)
        .then(res => res.json())
        .then(data => {setProducts(data.products); setLoading(false)})
    }, [search])
    
    if (loading) {
        return (
            <h3>Загрузка...</h3>
        )
    }
  return (
    <div className='page'>
        <h1 className='page__name'>Продукты</h1>
        
        <input type="text" placeholder='search...' value={search} onChange={(e)=> setSearch(e.target.value)} className='input'/>
        {/* <div className='products'>
            {products.map((product)=>(<p key={product.id}>{product.title}</p>))}
        </div> */}

        <ProductList products={products}/>


    </div>
  )
}
