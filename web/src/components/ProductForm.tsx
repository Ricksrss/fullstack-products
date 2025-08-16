import { useEffect, useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct, updateProduct } from '../api/products'
import type { Product } from '../types'

interface Props {
  initial?: Product
  onDone?: () => void
}

export function ProductForm({ initial, onDone }: Props){
  const queryClient = useQueryClient()
  const [name, setName] = useState(initial?.name ?? '')
  const [price, setPrice] = useState(String(initial?.price ?? ''))
  const [stock, setStock] = useState(String(initial?.stock ?? ''))
  const isEdit = Boolean(initial)

  useEffect(() => {
    setName(initial?.name ?? '')
    setPrice(String(initial?.price ?? ''))
    setStock(String(initial?.stock ?? ''))
  }, [initial?.id])

  const mutation = useMutation({
    mutationFn: async () => {
      const payload = {
        name: name.trim(),
        price: Number(price),
        stock: Number(stock || 0),
      }
      if (!payload.name) throw new Error('Informe o nome')
      if (!Number.isFinite(payload.price) || payload.price <= 0) throw new Error('Preço inválido')
      if (!Number.isInteger(payload.stock) || payload.stock < 0) throw new Error('Estoque inválido')

      return isEdit && initial
        ? updateProduct(initial.id, payload)
        : createProduct(payload as any)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      setName(''); setPrice(''); setStock('')
      onDone?.()
    }
  })

  return (
    <form
      onSubmit={(e)=>{ e.preventDefault(); mutation.mutate(); }}
      className="row" style={{ marginBottom: 12 }}
    >
      <input
        className="input"
        placeholder="Nome"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />
      <input
        className="input"
        placeholder="Preço (ex: 99.90)"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
        inputMode="decimal"
      />
      <input
        className="input"
        placeholder="Estoque"
        value={stock}
        onChange={(e)=>setStock(e.target.value)}
        inputMode="numeric"
      />
      <button className="button accent" type="submit">
        {isEdit ? 'Salvar alterações' : 'Adicionar produto'}
      </button>

      {mutation.isPending && <span className="badge">Enviando...</span>}
      {mutation.isError && <span style={{ color: '#fca5a5' }}>
        {(mutation.error as any)?.message ?? 'Erro ao salvar'}
      </span>}
    </form>
  )
}
