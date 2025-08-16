import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteProduct, fetchProducts } from '../api/products'
import type { Product } from '../types'

export function ProductList({ onEdit }: { onEdit: (p: Product) => void }){
  const queryClient = useQueryClient()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  })

  const remove = useMutation({
    mutationFn: (id: number) => deleteProduct(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] })
  })

  if (isLoading) return <p>Carregando...</p>
  if (isError) return <p style={{ color: '#fca5a5' }}>{(error as any)?.message ?? 'Erro ao carregar'}</p>

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {data!.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>R$ {p.price.toFixed(2)}</td>
              <td>{p.stock}</td>
              <td>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="button" onClick={()=>onEdit(p)}>Editar</button>
                  <button
                    className="button danger"
                    onClick={()=>{
                      if (confirm(`Excluir "${p.name}"?`)) remove.mutate(p.id)
                    }}
                    disabled={remove.isPending}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
