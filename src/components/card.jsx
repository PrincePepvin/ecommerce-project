import React from 'react'

function Card({ product }) {
  return (
    <div className="product-card">
      <img src={product.img}
        alt={product.name}
      />
      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <button className="btn btn-primary">Add to Cart</button>
      <button className="btn btn-success">Buy Now</button>
    </div>
  );
}

export default Card
