import React from 'react'

export default function ProductForm({
  model, vendor, price, imageUrl,
  setModel, setVendor, setPrice, setImageUrl,
  addProduct, updateProduct, selectedId
}) {
  return (
    <div className="right-side">
      <div className="form-group">
        <label>model</label>
        <input value={model} onChange={(e) => setModel(e.target.value)} />
      </div>

      <div className="form-group">
        <label>vendor</label>
        <input value={vendor} onChange={(e) => setVendor(e.target.value)} />
      </div>

      <div className="form-group">
        <label>price</label>
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
      </div>

      <div className="form-group">
        <label>imageUrl</label>
        <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
      </div>

      <div className="form-buttons">
        <button onClick={addProduct}>ADD</button>
        <button onClick={updateProduct} disabled={selectedId === null}>UPDATE</button>
      </div>
    </div>
  )
}
