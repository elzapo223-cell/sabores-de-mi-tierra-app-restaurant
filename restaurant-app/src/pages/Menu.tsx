import { useEffect, useState } from 'react'
import { productsService } from '../services/products'
import DishCard from '../components/DishCard'
import PageHeader from '../components/PageHeader'
import CartPanel from '../components/CartPanel'
import { ShoppingCart } from 'lucide-react'

export default function Menu() {
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([])
  const [activeCat, setActiveCat] = useState<string>('')
  const [dishes, setDishes] = useState<Array<any>>([])
  const [loading, setLoading] = useState<boolean>(true)
  
  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const cats = await productsService.getCategories()
      const all = await productsService.getDishes()
      if (!mounted) return
      setCategories(cats)
      const initial = cats[0]?.id ?? ''
      setActiveCat(initial)
      setDishes(all.filter((d) => d.categoryId === initial))
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [])
  
  useEffect(() => {
    let mounted = true
    const loadByCat = async () => {
      if (!activeCat) return
      const list = await productsService.getDishesByCategory(activeCat)
      if (!mounted) return
      setDishes(list)
    }
    loadByCat()
    return () => { mounted = false }
  }, [activeCat])

  return (
    <div className="space-y-10">
      <PageHeader 
        title="Nuestro Menú" 
        subtitle="Explora nuestras categorías y selecciona tus platos favoritos" 
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-3 space-y-10">
          <div className="flex flex-wrap gap-4">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                className={`pill ${activeCat === c.id ? 'is-active' : ''} font-black uppercase tracking-widest text-xs px-8 py-4 transition-all shadow-sm`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card p-8 animate-pulse h-64 border-none bg-gray-50" />
              ))
            ) : dishes.length === 0 ? (
              <div className="col-span-full py-24 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-black uppercase tracking-widest">No hay platos disponibles</p>
              </div>
            ) : (
              dishes.map((d) => <DishCard key={d.id} dish={d} />)
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 flex items-center gap-2 px-2">
              <ShoppingCart className="h-4 w-4" />
              Tu Pedido
            </h3>
            <div className="card p-8 shadow-2xl border-none">
              <CartPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
