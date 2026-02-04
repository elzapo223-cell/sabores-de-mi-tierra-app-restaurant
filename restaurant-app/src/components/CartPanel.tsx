import { Trash2 } from 'lucide-react'
import { useCartStore } from '../stores/cartStore'
import { useShallow } from 'zustand/react/shallow'

export default function CartPanel() {
  const { items, removeItem, updateQuantity, total, clear } = useCartStore(
    useShallow((s) => ({
      items: s.items,
      removeItem: s.removeItem,
      updateQuantity: s.updateQuantity,
      total: s.total,
      clear: s.clear,
    }))
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Items Seleccionados</h3>
        <button onClick={() => clear()} className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors">
          Vaciar Todo
        </button>
      </div>
      
      {items.length === 0 ? (
        <div className="py-12 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-xs font-bold text-gray-400 italic">Tu carrito está vacío</p>
        </div>
      ) : (
        <div className="space-y-4">
          <ul className="divide-y divide-gray-100">
            {items.map((i) => (
              <li key={i.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-black text-gray-900 leading-tight">{i.name}</p>
                    {i.extrasSelected.length > 0 && (
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight mt-1">
                        + {i.extrasSelected.map((e) => e.name).join(', ')}
                      </p>
                    )}
                    <p className="text-xs font-black text-primary-orange mt-1">${i.unitPrice.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      value={i.quantity}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const val = parseInt(e.target.value, 10)
                        if (!Number.isFinite(val) || val < 1) return
                        updateQuantity(i.id, val)
                      }}
                      className="input !py-1 !px-2 w-12 text-center font-black text-xs"
                    />
                    <button
                      onClick={() => removeItem(i.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">Total a pagar</span>
              <span className="text-3xl font-black text-gray-900">${total().toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
