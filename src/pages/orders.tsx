import { useState } from "react"
import { CalendarIcon, ChevronDown, Search } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { type Status } from "@/interface/orderItem"
import { useOrders, useUpdateStatus } from "@/api/apiOrders"


const statusMap: Record<Status, { label: string; className: string }> = {
  0: { label: "Новый", className: "bg-[#EDE3D8] text-[#5A4636]" },
  1: { label: "Готовится", className: "bg-[#FBE9D3] text-[#8A5A2B]" },
  2: { label: "Готов", className: "bg-[#DDE8D5] text-[#4A6B3A]" },
  3: { label: "Завершён", className: "bg-[#F0EBE6] text-[#6E5E51]" },
  4: { label: "Отменён", className: "bg-[#F6DADA] text-[#9B3B3B]" },
}

const tabs: { value: "all" | Status; label: string }[] = [
  { value: "all", label: "Все заказы" },
  { value: 0, label: "Новые" },
  { value: 1, label: "Готовятся" },
  { value: 2, label: "Готовы" },
  { value: 3, label: "Завершены" },
  { value: 4, label: "Отменены" },
]



export const Orders = () => {
  const { data: orders = [] } = useOrders()
  const [tab, setTab] = useState<"all" | Status>("all")
  const [query, setQuery] = useState("")
  const updateStatus = useUpdateStatus()

  const filtered = orders.filter(
    (o) =>
      (tab === "all" || o.status === tab) &&
      (`${o.id} ${o.customer}`.toLowerCase().includes(query.toLowerCase()))
  )

  return(
      <>
      <div className='px-15 py-8 gap-23 '>
        <div className='flex w-full'>
          <div className='flex-col gap-2.5'>
            <h1 className='font-semibold text-[40px]'>Заказы</h1>
            <span className='text-[#6E5E51] text-[15px] font-semibold'>Следите за своим заказом — скоро пригласим за кофе.</span>
          </div>
        </div>
      <Card className="gap-1 p-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[16px] font-semibold">Лента заказов</h2>
          <Badge className="bg-[#E6EFDD] text-[#4A6B3A] gap-1.5 font-normal">
            <span className="size-1.5 rounded-full bg-[#4A6B3A]" />
            В реальном времени
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-56">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Номер заказа или имя гостя"
              className="h-8 pl-8 text-[11px]"
            />
          </div>
          <Button variant="outline" className="h-8 gap-2 text-[11px] font-normal">
            <CalendarIcon className="size-3.5" />
            Сегодня
            <ChevronDown className="size-3.5" />
          </Button>
        </div>
      </div>

      <Tabs
        value={String(tab)}
        onValueChange={(v) => setTab(v === "all" ? "all" : (Number(v) as Status))}
      >
        <TabsList className="w-full justify-between bg-transparent p-0">
          {tabs.map((t) => (
            <TabsTrigger
              value={String(t.value)}
              className="rounded-md px-6 py-2 text-[11px] font-normal data-[state=active]:bg-[#EDE3D8] data-[state=active]:shadow-none"
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Table>
        <TableHeader className="bg-[#F9F7F2]">
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-12 w-[20%] px-4 text-[11px]">Номер заказа</TableHead>
            <TableHead className="w-[40%] text-[11px]">Заказ</TableHead>
            <TableHead className="w-[22%] text-[11px]">Имя заказчика</TableHead>
            <TableHead className="text-[11px]">Статус</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((o) => (
            <TableRow key={o.id} className="h-[44px]">
              <TableCell className="px-4 text-[13px] font-semibold">№ {o.id}</TableCell>
              <TableCell>
                <div className="text-[13px]">{o.main}</div>
              </TableCell>
              <TableCell className="text-[13px]">{o.customer}</TableCell>
              <TableCell>
                <Badge
                  className={`h-7 justify-start gap-1.5 rounded-md px-3 text-[10px] font-normal ${statusMap[o.status].className}`}
                >
                  <span className="size-1 rounded-full bg-current" />
                  {[3, 4].includes(o.status)?
                  statusMap[o.status].label:
                  <Button variant={'link'}
                  onClick={() =>
                  updateStatus.mutate({ id: String(o.id), status: (Number(o.status) + 1 ) % 4})}
                  className="text-[10px] font-normal"
                  >
                    {statusMap[o.status].label}
                  </Button>}
                  
                  
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      
      <div className="mx-4 mt-12 border-t py-3 text-[10px] text-[#6E5E51]">
        Показано {filtered.length} заказов
      </div>
    </Card>
      </div>
      </>
  )
}