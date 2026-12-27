import React from 'react'
import ProductItem from './ProductItem'

export default function ProductList({ products, selectProduct, deleteProduct, sortPrice, sortModel }) {
  return (
    <div className="left-side">
      <div className="sort-buttons">
        <button onClick={sortPrice}>Higher To Lower</button>
        <button onClick={sortModel}>A-Z</button>
      </div>

      <div className="products">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            selectProduct={selectProduct}
            deleteProduct={deleteProduct}
          />
        ))}
      </div>
    </div>
  )
}
