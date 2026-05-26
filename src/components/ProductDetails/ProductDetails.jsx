import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:4000/products/${id}`)
      .then(res => res.json())
      .then(data => setItem(data))
  }, [id])

  if (!item) return <div>Yuklanmoqda...</div>

  return (
    <div>
      <Link to="/">Orqaga qaytish</Link>
      <h1>{item.name}</h1>
      <img src={item.avatar} width="300" alt={item.name} />
      <p>Ekran: {item.inch} inch</p>
      <p>Xotira: {item.memory}</p>
      <p>SSD: {item.ssd} GB</p>
      <p>GPU: {item.gpu}</p>
      <p>Narxi: {item.price}$</p>
    </div>
  );
}

export default ProductDetails