import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useBasket } from '@/data/backet'

interface AddToOrderProps {
  id: string
  name: string
  price: number
}

export const AddToOrder = ({ id, name, price }: AddToOrderProps) => {
  const count = useBasket((s) => s.basket.find((p) => p.id === id)?.count ?? 0)
  const addPosition = useBasket((s) => s.addPosition)
  const decrement = useBasket((s) => s.decrement)

  if (count === 0) {
    return (
      <Button
        variant="secondary"
        className="font-bold text-[12px]"
        onClick={() => addPosition({ id, name, price })}
      >
        + Добавить в заказ
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="icon" aria-label="Убрать одну" onClick={() => decrement(id)}>
        −
      </Button>
      <Badge className="min-w-8 justify-center text-[14px]">{count}</Badge>
      <Button
        variant="secondary"
        size="icon"
        aria-label="Добавить ещё"
        onClick={() => addPosition({ id, name, price })}
      >
        +
      </Button>
    </div>
  )
}