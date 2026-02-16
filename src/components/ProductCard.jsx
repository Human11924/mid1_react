import React from 'react'
import { Link } from 'react-router-dom'
import '../components/ProductCard.css'
export default function ProductCard({product}) {

  return (
    <div className='product'>
        <div>
            <img src={product.images} alt="картинка" className='product__img'/>
            <h2>{product.title}</h2>
            <p>{product.category}</p>
            <div className='product__price_rating'>
                <p>${product.price}</p>
                <p>★{product.rating}</p>
            </div>

            <Link to={`/products/${product.id}`} className='link_button'>Подробнее</Link>
        </div>
    </div>
  )
}
