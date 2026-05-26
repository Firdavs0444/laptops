import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './ProductList.css'

function ProductList() {
  const [list, setList] = useState([])

  useEffect(() => {
    fetch('http://localhost:4000/products')
      .then(res => res.json())
      .then(data => setList(data))
  }, [])

  return (
    <div className="product-page">
      <h1>Noutbuklar</h1>
      <div className="product-container">
        {list.map(item => (
          <div key={item.id} className="product-card">
            <img src={item.avatar} alt={item.name} className="product-image" />
            <div className="product-info">
              <h3>{item.name}</h3>
              <p>Narxi: {item.price}$</p>
              <Link to={`/product/${item.id}`} className="details-link">Batafsil</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList