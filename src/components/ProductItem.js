import React from 'react'

export default function ProductItem({ product, selectProduct, deleteProduct }) {
  return (
    <div className="product-card" onClick={() => selectProduct(product)}>
      <img src={product.imageUrl} alt={product.model} />

      <div className="product-info">
        <h3>{product.model}</h3>
        <p>{product.vendor}</p>
        <p className="price">${product.price}</p>
        <button
          className="delete-button"
          onClick={(e) => {
            e.stopPropagation()
            deleteProduct(product.id)
          }}
        >
          DELETE
        </button>
      </div>
    </div>
  )
}
