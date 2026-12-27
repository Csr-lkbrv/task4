import React, { useRef } from 'react'
import { useImmer } from 'use-immer'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import './App.css'

export default function App() {
  const [products, setProducts] = useImmer([
    {
      id: 1,
      model: 'BMW M5',
      vendor: 'BMW',
      price: 50000,
      imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500'
    },
    {
      id: 2,
      model: 'Mercedes C250',
      vendor: 'Mercedes-Benz',
      price: 35000,
      imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500'
    }
  ])

  const [model, setModel] = useImmer('')
  const [vendor, setVendor] = useImmer('')
  const [price, setPrice] = useImmer('')
  const [imageUrl, setImageUrl] = useImmer('')
  const [selectedId, setSelectedId] = useImmer(null)
  const nextId = useRef(3)

  const addProduct = () => {
    if (model.trim() !== '' && vendor.trim() !== '' && price !== '' && imageUrl.trim() !== '') {
      setProducts(draft => {
        draft.push({
          id: nextId.current,
          model: model,
          vendor: vendor,
          price: Number(price),
          imageUrl: imageUrl
        })
      })

      nextId.current += 1
      clearForm()
    } else {
      alert('Please fill all fields!')
    }
  }

  const updateProduct = () => {
    if (selectedId === null) {
      alert('Please select a product first!')
      return
    }

    if (model.trim() !== '' && vendor.trim() !== '' && price !== '' && imageUrl.trim() !== '') {
      setProducts(draft => {
        const product = draft.find(p => p.id === selectedId)
        product.model = model
        product.vendor = vendor
        product.price = Number(price)
        product.imageUrl = imageUrl
      })
      clearForm()
    } else {
      alert('Please fill all fields!')
    }
  }

  const deleteProduct = (id) => {
    setProducts(draft => {
      return draft.filter(p => p.id !== id)
    })
    if (selectedId === id) {
      clearForm()
    }
  }

  const selectProduct = (product) => {
    setModel(product.model)
    setVendor(product.vendor)
    setPrice(String(product.price))
    setImageUrl(product.imageUrl)
    setSelectedId(product.id)
  }

  const clearForm = () => {
    setModel('')
    setVendor('')
    setPrice('')
    setImageUrl('')
    setSelectedId(null)
  }

  const sortPrice = () => {
    setProducts(draft => {
      draft.sort((a, b) => b.price - a.price)
    })
  }

  const sortModel = () => {
    setProducts(draft => {
      draft.sort((a, b) => a.model.localeCompare(b.model))
    })
  }

  return (
    <div className="page">
      <div className="app">
        <ProductList
          products={products}
          selectProduct={selectProduct}
          deleteProduct={deleteProduct}
          sortPrice={sortPrice}
          sortModel={sortModel}
        />

        <ProductForm
          model={model}
          vendor={vendor}
          price={price}
          imageUrl={imageUrl}
          setModel={setModel}
          setVendor={setVendor}
          setPrice={setPrice}
          setImageUrl={setImageUrl}
          addProduct={addProduct}
          updateProduct={updateProduct}
          selectedId={selectedId}
        />
      </div>
    </div>
  )
}
