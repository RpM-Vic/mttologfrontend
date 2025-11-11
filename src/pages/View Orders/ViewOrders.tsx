import { useEffect, useState } from 'react';
import { OrdersTable } from '../../components/Orders.tsx/OrdersTable';
import { getOrders } from '../../graphql/queries';
import type { IOrder } from '../../interfaces';

export const ViewOrders = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async function () {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching orders...');
        const newOrders = await getOrders();
        console.log(newOrders)
        
        if (newOrders) {
          setOrders(newOrders);
        } else {
          setError('No orders received');
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
        setError(error instanceof Error ? error.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="p-6 bg-gradient-to-br from-slate-200 to-gray-300 min-h-screen text-white">
        <div className="text-center text-indigo-400">Loading orders...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-gradient-to-br from-slate-200 to-gray-300 min-h-screen text-white">
        <div className="text-center text-red-400">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-slate-200 to-gray-300 min-h-screen text-white">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-400 tracking-wide">
        View orders
      </h2>
      <OrdersTable orders={orders} setOrders={setOrders} />
    </div>
  );
};