import '@/index.css'
import { Badge } from '@/components/ui/badge'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { menuCard } from '@/data/menu.json'
import { Order } from '@/components/order'
import { useState } from 'react'
import { useBasketCount } from '@/data/backet'
import { AddToOrder } from '@/components/addToOrder'


export const Menu = () => {
	const [isOrderOpen, setIsOrderOpen] = useState(false)
	const count = useBasketCount()

	return(
		<>
			<div className='px-15 py-8 gap-23 '>
				<div className='flex w-full'>
					<div className='flex-col gap-2.5'>
						<h1 className='font-semibold text-[40px]'>Меню кофейни</h1>
						<span className='text-[#6E5E51] text-[15px] font-semibold'>можно сделать заказ</span>
					</div>
					<div className='justify-center items-center ml-auto'>
						<Button className='w-40 h-10 bg-[#9035db]' onClick={() => {setIsOrderOpen(true)}}>
							Заказ {count > 0 && <Badge variant="secondary">{count}</Badge>}
						</Button>
					</div>
				</div>
				<div className='grid grid-cols-4 p-12.5 gap-2.5'>
					{menuCard.map((item) => {
						const id = `${item.name}-${item.value}`
						return (
							<Card key={id} className="flex flex-col">
							<CardHeader>
								<CardTitle className="text-[24px] font-bold min-h-18">{item.name}</CardTitle>
								<CardDescription className="text-[12px] min-h-14">
								{item.description}
								</CardDescription>
								<CardAction className="text-[24px] font-bold">{item.price}Р</CardAction>
							</CardHeader>
							<CardContent className='flex flex-1 flex-col justify-between gap-2.5'>
								<div className="flex gap-1.5">
									<Badge variant="outline">{item.value}</Badge>
								</div>
								<div className="flex items-end justify-center">
									<AddToOrder id={id} name={item.name} price={item.price}/>
								</div>
							</CardContent>
							</Card>
						)
						})}
									
				</div>
				<Order isOpen={isOrderOpen} setOpen={setIsOrderOpen} />
			</div>
		</>
	)
}