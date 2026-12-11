import { create } from 'zustand'

export interface basketProps {
	name: string,
	price: number,
	count: number,
	id: string
}

interface BasketState {
  basket: basketProps[]                       
  addPosition: (item: Omit<basketProps, 'count'>) => void
  decrement: (id: string) => void
  removeFromBasket: (id:string) => void
  clearBasket: () => void
}


export const useBasket = create<BasketState>((set) => ({
        basket: [],
        addPosition: (item) =>  
            set((state) => {
            const exists = state.basket.some((p) => p.id === item.id)
            return {
                basket: exists
                ? state.basket.map((p) =>
                    p.id === item.id ? { ...p, count: p.count + 1 } : p
                    )
                : [...state.basket, { ...item, count: 1 }],
            }
            }),

        decrement: (id) =>
        set((state) => ({
        basket: state.basket
            .map((p) => (p.id === id ? { ...p, count: p.count - 1 } : p))
            .filter((p) => p.count > 0),
        })),

        removeFromBasket: (id) => set((state) => ({
            basket: state.basket.filter((position) => position.id !== id)
        })),

        clearBasket: () => set({basket: []})
    }))

export const useBasketTotal = () =>
  useBasket((s) => s.basket.reduce((sum, p) => sum + p.price * p.count, 0))

export const useBasketCount = () =>
  useBasket((s) => s.basket.reduce((n, p) => n + p.count, 0))