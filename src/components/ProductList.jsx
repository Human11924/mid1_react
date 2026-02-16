

import React from 'react'
import ProductCard from './ProductCard'
import '../components/ProductList.css'
export default function ProductList({products}) {

  return (
    <div className='products'>
        {products.map((product)=>(<ProductCard product={product}/>))}
    </div>
  )
}
