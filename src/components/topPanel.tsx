import {Pin, Bell} from '@/assets/svg'
import { Select, SelectTrigger, SelectValue } from './ui/select'
import { Button } from './ui/button'

const LocationSelect = () => {
    return(
        <>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="выберите город"/>
                </SelectTrigger>
            </Select>
        </>
    )
}

const Date = () => {
  return(
    <>
      <div className='text-muted-foreground'>
        пятница, 20 ноября 2026
      </div>
    </>
  )
}

export const TopPanel = () => {
    return(
        <>
            <div className='bg-card h-22 w-full flex gap-x-3 items-center px-8.5'>
              <div>
                <Pin />
              </div>
              <div>
                <LocationSelect />
              </div>
              <div className='ml-auto'>
                <Date />
              </div>
              <div className='justify-end'>
                <Bell />
              </div>
              <div className='justify-end'>
                <Button variant={'secondary'}>Личный кабинет</Button>
              </div>
            </div>
        </>
    )
}