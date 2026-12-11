import {STATUS, type OrderItem, type Status} from "@/interface/orderItem"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios";

export const api = axios.create({
  baseURL: "https://6b1040c1c997849d0c519ab9.mockapi.io",
  timeout: 5000,
})

export const useOrders = () =>
  useQuery({
    queryKey: ["orders"],
    queryFn: async () =>
      (
        await api.get<OrderItem[]>("/orders", {
          params: { sortBy: "createdAt", order: "desc" },
        })
      ).data,
    refetchInterval: 15000,
  })

const useInvalidate = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ["orders"] })
}

export const useCreateOrder = () => {
  const invalidate = useInvalidate()
  return useMutation({
    mutationFn: (o: Pick<OrderItem, "main" | "customer">) =>
      api.post("/orders", { ...o, status: STATUS.NEW }),
    onSuccess: invalidate,
  })
}

export const useUpdateStatus = () => {
  const invalidate = useInvalidate()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Status }) =>
      api.put(`/orders/${id}`, { status }),
    onSuccess: invalidate,
  })
}

export const useDeleteOrder = () => {
  const invalidate = useInvalidate()
  return useMutation({
    mutationFn: (id: string) => api.delete(`/orders/${id}`),
    onSuccess: invalidate,
  })
}