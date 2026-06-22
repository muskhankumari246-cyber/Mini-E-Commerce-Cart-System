import React from 'react';
import ProductItem from './ProductItem';

export default function ProductList({ products = [], onAddToCart }) {
  return (
    <div className="product-list-container">
      <h2>Available Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductItem key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}