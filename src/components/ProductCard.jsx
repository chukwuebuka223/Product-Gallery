import React from 'react'
import StockIndicator from './StockIndicator';

function ProductCard({ product }) {
  return (
    <div className="productCard">
      {/* ✅ Product image */}
      <img src={product.image} alt={product.name} className="product-image" />

      {/* ✅ Product details */}
      <h2>{product.name}</h2>
      <p>💲{product.price.toFixed(2)}</p>

      {/* ✅ Stock indicator */}
      <StockIndicator isAvailable={product.instock} />
    </div>
  );
}

export default ProductCard;
