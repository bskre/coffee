import type { PropsWithChildren } from 'react'
import { Sidebar } from './sidebar'
import { TopPanel } from './topPanel'

export const Layout = ({ children }:PropsWithChildren) => {
    return (
      <div className="flex">
        <Sidebar />
        <div className='flex flex-col flex-1 min-w-0'>
          
          <TopPanel />
          {children}
        </div>
      </div>
    )

}