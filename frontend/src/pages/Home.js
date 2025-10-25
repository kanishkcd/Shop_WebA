import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>Products</h1>
      <div className="grid" style={{marginTop:12}}>
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} className="img" />
            <h3 style={{marginTop:8}}>{p.name}</h3>
            <p>₹{p.price}</p>
            <Link to={`/product/${p.id}`} className="btn">View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
