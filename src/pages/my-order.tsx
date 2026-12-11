import { useDeleteOrder, useOrders, useUpdateStatus } from "@/api/apiOrders"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash } from "lucide-react"


export const MyOrders = () =>{
  const { data: orders = [] } = useOrders()
  const deleteOrder = useDeleteOrder()
    const updateStatus = useUpdateStatus()
  
  return(
    <div className='flex-col px-15 py-8 gap-23 '>
      <div className='flex w-full'>
        <div className='flex-col gap-2.5'>
          <h1 className='font-semibold text-[40px]'>Ваши заказы</h1>
          <span className='text-[#6E5E51] text-[15px] font-semibold'>Здесь отображены ваши закаты</span>
        </div>
      </div>
      <div className="flex ">
        {orders.map((o) => (
        <Card className="w-[385px] h-[700px]">
          <CardHeader className="border-b-1 m-4">
            <CardTitle className="text-[34px] font-bold" >
              Заказ<br/>
              №{o.id}
            </CardTitle>
            <CardAction>
              {o.status != 4?
              <Button variant={'destructive'}
              onClick={() => updateStatus.mutate({ id: String(o.id), status: 4})}>
                Отменить
              </Button>:
              <Button variant={'destructive'}
              onClick={() => deleteOrder.mutate(String(o.id))}>
                Удалить
              </Button>
              }
              
            </CardAction>
          </CardHeader>
          <CardContent>
            <div>
              
            </div>
          </CardContent>
        </Card>))}
      </div>
		</div>
  )
}