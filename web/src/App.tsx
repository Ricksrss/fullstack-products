import { useState } from 'react'
import { ProductForm } from './components/ProductForm'
import { ProductList } from './components/ProductList'
import type { Product } from './types'

export default function App(){
  const [editing, setEditing] = useState<Product | null>(null)

  return (
    <div className="container">
      <div className="card">
        <h1>Products</h1>
        <ProductForm
          key={editing?.id ?? 'new'}
          initial={editing ?? undefined}
          onDone={() => setEditing(null)}
        />
        <ProductList onEdit={setEditing} />
      </div>
    </div>
  )
}
