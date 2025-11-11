import { useState } from 'react';
import { OrdersTable } from '../../components/Orders.tsx/OrdersTable';
import type { IOrder } from '../../interfaces';


export const PreventivesPage = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);

  return (
    <div className="p-6 bg-gradient-to-br from-slate-200  to-gray-300 min-h-screen text-white">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-400 tracking-wide">
        Preventives
      </h2>

      {
      orders &&   
      <div className="overflow-x-auto">
        <OrdersTable orders={orders} setOrders={setOrders} />
      </div>
      }


    </div>
  );
};
