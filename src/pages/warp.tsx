import '../index.css'
import coffee from '@/assets/coffee.png'
import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
 
export const Warp = () => {
    return(
        <>
            <div className="grid min-w-screen min-h-screen bg-sidebar text-sidebar-foreground grid-cols-[10px]">
                <div className='flex items-end justify-center w-screen'>
                    <img src={coffee} className='w-75.25 h-75.25'/>
                    <div className='text-[128px] font-semibold'>Кофе</div>
                </div>
                <div className='flex items-start justify-center w-screen'>
                    <Button asChild variant='link' className='text-[20px] text-taupe-400'>
                        <Link to='/menu'>Сделать заказ</Link>
                    </Button>
                </div>
                
            </div>
        </>
    )
}