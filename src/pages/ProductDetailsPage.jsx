import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../pages/ProductDetails.css'

export default function ProductDetailsPage() {
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(false);

    const {id} = useParams();

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(data => {setProduct(data); setLoading(false)})
    }, [id])
    
    console.log(product)
    if (loading) {
        return (
            <h3>Загрузка...</h3>
        )
    }
  return (
    <div className='page'>
        {/* <h1 className='page__name'>I want to go home</h1> */}


        <div className='product_d'>
            <img src={product.images} alt="картинка" className='prodiuct__picture'/>

            <div>
                <h2>{product.title}</h2>
                <p>{product.description}</p>

                <div className='price_disc'>
                    <h2 className='product__price'>$ {product.price}</h2>
                    <h3 className='product__discount'> -{product.discountPercentage}% </h3>
                </div>

                <div className='product__info'>
                    <p>Рейтинг:</p>
                    <p>{product.rating}</p>
                </div>

                <div className='product__info'>
                    <p>Бренд: </p>
                    <p>{product.brand}</p>
                </div>

                <div className='product__info'>
                    <p>Категория: </p>
                    <p>{product.discountPercentage}</p>
                </div>
                
                <div className='product__info'>
                    <p>В наличии: </p>
                    <p> {product.stock} шт.</p>
                </div>

                <div className='product__info'>
                    <p>Вес: </p>
                    <p> {product.weight} г.</p>
                </div>

                <div className='product__info'>
                    <p>Доступность: </p>
                    <p>{product.availabilityStatus}</p>
                </div>
                <Link to={`/products`} className='link_button'>Все продукты</Link>
            </div>

        </div>


    </div>
  )
}
