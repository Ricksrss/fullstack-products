import { api } from './client'
import type { Product } from '../types'

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await api.get('/products')
  return data
}

export async function createProduct(payload: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const { data } = await api.post('/products', payload)
  return data
}

export async function updateProduct(id: number, payload: Partial<Omit<Product,'id'|'createdAt'|'updatedAt'>>): Promise<Product> {
  const { data } = await api.put(`/products/${id}`, payload)
  return data
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`)
}
