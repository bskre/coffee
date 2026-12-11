export const STATUS = {
  NEW: 0,
  COOKING: 1,
  READY: 2,
  DONE: 3,
  CANCELED: 4,
}

export type Status = (typeof STATUS)[keyof typeof STATUS]

export interface OrderItem {
  id: number
  main: string
  customer: string
  status: Status
}