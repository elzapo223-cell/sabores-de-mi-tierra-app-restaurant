import { Plus } from 'lucide-react'
import type { Dish, ExtraOption } from '../types/domain'
import { useCartStore } from '../stores/cartStore'

type Props = {
  dish: Dish
  compact?: boolean
}

export default function DishCard({ dish, compact = false }: Props) {
  const addDish = useCartStore((s) => s.addDish)

  const handleAdd = (extrasSelected: ExtraOption[] = []) => {
    if (!dish.available) return
    addDish(dish, extrasSelected)
  }

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200 hover:border-orange-200 transition-all group shadow-sm hover:shadow-md">
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h4 className="text-[14px] font-black text-slate-900 leading-tight truncate">{dish.name}</h4>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-orange-600">${dish.price.toFixed(0)}</span>
            {dish.extras && dish.extras.length > 0 && (
              <div className="flex gap-1 overflow-x-auto no-scrollbar">
                {dish.extras.map(ex => (
                  <button
                    key={ex.id}
                    onClick={() => handleAdd([ex])}
                    className="whitespace-nowrap px-2 py-0.5 bg-slate-50 rounded-md border border-slate-100 text-[9px] font-black uppercase tracking-tighter text-slate-400 hover:text-orange-500 hover:border-orange-100 hover:bg-orange-50 transition-all"
                  >
                    + {ex.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <button 
          onClick={() => handleAdd([])}
          className="p-3 bg-orange-50 text-orange-600 rounded-xl border border-orange-100 hover:bg-orange-500 hover:text-white transition-all shadow-sm active:scale-95"
          title="Agregar básico"
        >
          <Plus className="h-5 w-5" strokeWidth={3} />
        </button>
      </div>
    )
  }

  return (
    <div className="card p-6 flex flex-col group overflow-hidden bg-white hover:border-orange-200 transition-all">
      <div className="flex-1">
        <div className="flex justify-between items-start mb-3">
          <h4 className="text-xl font-black text-slate-900 leading-tight group-hover:text-orange-600 transition-colors">{dish.name}</h4>
          <span className="bg-orange-50 px-3 py-1 rounded-full text-sm font-black text-orange-600">
            ${dish.price.toFixed(0)}
          </span>
        </div>
        {dish.description && (
          <p className="text-xs font-bold text-slate-400 line-clamp-2 leading-relaxed uppercase tracking-tighter mb-6">
            {dish.description}
          </p>
        )}
      </div>
      
      <div className="flex flex-col gap-4">
        {dish.extras && dish.extras.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {dish.extras.map((ex) => (
              <button
                key={ex.id}
                onClick={() => handleAdd([ex])}
                className="px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter bg-slate-50 border border-slate-100 text-slate-400 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-100 transition-all"
              >
                + {ex.name}
              </button>
            ))}
          </div>
        )}
        
        <button
          onClick={() => handleAdd([])}
          className="w-full btn btn-primary py-4 text-xs tracking-[0.1em]"
          disabled={!dish.available}
        >
          <Plus className="h-4 w-4 mr-2" strokeWidth={3} /> AGREGAR AL PEDIDO
        </button>
      </div>
    </div>
  )
}
