
import { useState } from "react"
import type { IOrder } from "../../interfaces";
import { OrdersTable } from "../../components/Orders.tsx/OrdersTable";

export const MyOrders = () => {
  const [orders,setOrders] = useState<IOrder[]>([])


  return(
    <div className="p-6 bg-gradient-to-br from-slate-200  to-gray-300 min-h-screen text-white">

      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-400 tracking-wide">
        My Orders
      </h2>
      <OrdersTable 
        orders={orders} setOrders={setOrders}
        />
    </div>
  )
}