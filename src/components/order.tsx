import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet"
import { useForm } from 'react-hook-form'
import { type coffeeForm } from "@/interface/coffeeform"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { useBasket, useBasketTotal } from "@/data/backet"
import { useCreateOrder } from "@/api/apiOrders"
import { Trash } from "lucide-react"



interface OrderProps {
  isOpen: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

interface CoffeeFormProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export const Order = ({ isOpen, setOpen }: OrderProps) => {

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent showCloseButton={false} className="
      p-5
      ">
        <SheetHeader className="flex h-35.25 justify-end border-card border-b-[#312626] border text-[48px] p-0">
          <SheetTitle className="text-[48px] font-normal">Новый заказ</SheetTitle>
        </SheetHeader>
        <CoffeeForm setOpen={setOpen} />
      </SheetContent>
    </Sheet>
  )
}

const CoffeeForm = ({ setOpen }: CoffeeFormProps) => {
  const basket = useBasket((s) => s.basket)
  const clearBasket = useBasket((s) => s.clearBasket)
  const total = useBasketTotal()
  const createOrder = useCreateOrder()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },

  } = useForm<coffeeForm>({
    mode: 'onBlur',
    defaultValues: {
      name: "",
    }
  });



  const onSubmit = async (data: coffeeForm) => {
    if (basket.length === 0) {
      setError('root', { message: 'Корзина пуста' })
      return
    }

    createOrder.mutate(
      {
        customer: data.name,
        main: basket.map((p) => `${p.name} × ${p.count}`).join(", "),
      },
      {
        onSuccess: () => {
          clearBasket()
          setOpen(false)
        },
      }
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="h-full flex flex-col text-[24px] justify-between">
      <div>
        <label>Имя заказчика</label><br />
        <Input {...register('name', {
          required: 'Поле не должно быть пустым'
        })} />
        <p className=" pt-1 text-[10px] text-destructive min-h-[1.25rem]">{errors.name?.message}</p>
      </div>
      <div className="h-130">
        {basket.length === 0 && errors.root && (
          <p className="text-[12px] text-destructive">{errors.root.message}</p>
        )}
        {basket.map((pos) => (
          <div key={pos.id} className="flex justify-between text-[12px] text-muted-foreground">
            <span>{pos.name} × {pos.count}</span>
            <span>{pos.count * pos.price}Р</span>
          </div>
        ))}
      </div>
      <div className="flex items-end justify-center">
        <Button type='submit' className="bg-[#72503C] text-card w-76 h-13.25 text-[20px] font-normal">Итог: {total}Р</Button>
        <Button variant={'destructive'} onClick={clearBasket} className="h-13.25 w-13.25"><Trash /></Button>
      </div>

    </form>)
}