import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`/api/products?id=${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div style={{display:'flex', gap:24, alignItems:'flex-start'}}>
        <img src={product.image} alt={product.name} style={{width:360, borderRadius:8}} />
        <div>
          <h1>{product.name}</h1>
          <p style={{fontSize:20, marginTop:8}}>₹{product.price}</p>
          <p style={{marginTop:12}}>{product.description}</p>
          <Link to="/cart" className="btn">Add to Cart (dummy)</Link>
        </div>
      </div>
    </div>
  );
}
