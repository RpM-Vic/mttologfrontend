import { editOrder, getOrderById } from "../../graphql/queries";
import type { IOrder, IPreventive} from "../../interfaces";
import { useState } from "react";
import { Loader } from "../Loader/Loader";


interface OrdersTableProps {
  orders: IOrder[];
  setOrders:  React.Dispatch<React.SetStateAction<IOrder[]>>
}

export const OrdersTable: React.FC<OrdersTableProps> = ({
  orders,
  setOrders
}) => {
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preventives,setPreventives]  = useState<IPreventive[]>([]);
  const [serverMessage,setServerMessage]=useState("")
  const [loading,setLoading]=useState<boolean>(false)

  const handleRowClick = async(order: IOrder) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
    const obtainedOrder=await getOrderById(Number(order.order_id))
    console.log(obtainedOrder.preventives)
    setPreventives(obtainedOrder.preventives)
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  const unixToTime = (timestamp: string|null):string=>{
    if(!timestamp){
      return "pending"
    }
    const numberTimestamp=Number(timestamp)
    const date=new Date(numberTimestamp)
    return date.toLocaleDateString()
  }
  
  const handleNotify=async()=>{
    setLoading(true)
    try{

      if(!selectedOrder?.order_id){
        setServerMessage("There is not selected order")
        return
      }
      const now=new Date()
      const dateISOString=now.toISOString()

      try{

        const result=await editOrder(
          {
            order_id:selectedOrder.order_id,
            notes:selectedOrder?.notes,
            finished_date:dateISOString
          }
        )

        setOrders(prevOrders => 
          prevOrders.map(order => 
            order.order_id === selectedOrder.order_id 
              ? { 
                  ...order, 
                  notes: result.editOrder.notes,
                  finished_date: result.editOrder.finished_date
                }
              : order
          )
        );
        setServerMessage(JSON.stringify(result))
      }
      catch(error){
        console.log(error)
        setServerMessage("Couldn't request the server")
      }
      
    }
    catch(error){
      console.log(error)
      setServerMessage(JSON.stringify(error))

    }
    finally{
      setLoading(false)
    }

  }

  const handleNoteChange = (textarea: string) => {
    if (selectedOrder) {
      setSelectedOrder({
        ...selectedOrder,
        notes: textarea
      });
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-slate-200  to-gray-300 min-h-screen text-white">


      <div className="overflow-x-auto shadow-lg rounded-xl bg-slate-800/50 backdrop-blur-md border border-slate-700">

        <table className="min-w-full text-sm text-left">
          <thead className="bg-slate-700/70 text-indigo-300 uppercase tracking-wide">
          {orders.length>0&&
            <tr>
              {Object.keys(orders[0]).map((key) => (
                <th key={key} className="px-6 py-4 whitespace-nowrap">
                  {key.replace("_", " ")}
                </th>
              ))}
            </tr>
            }
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.order_id}
                onClick={() => handleRowClick(order)}
                className="cursor-pointer transition-all duration-200 hover:bg-indigo-600/40 hover:scale-[1.01]"
              >
                <td className="px-6 py-3">{order.user_id}</td>
                <td className="px-6 py-3">{order.order_id}</td>
                <td className="px-6 py-3">{unixToTime(order.creation_date)}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.finished_date?"text-green-500 bg-green-900":"bg-red-800"

                    }`}
                  >
                    {unixToTime(order.finished_date)}
                  </span>
                </td>
                <td className="px-6 py-3">{order.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && selectedOrder && (
        <div
          onClick={closeModal}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-slate-900/80 border border-slate-700 rounded-2xl p-6 w-full max-w-3xl shadow-2xl"
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 hover:cursor-pointer text-slate-400 hover:text-white text-2xl transition"
            >
              X
            </button>

            <h3 className="text-2xl font-semibold mb-4 text-indigo-300">
              Order #{selectedOrder.order_id} - Preventives
            </h3>

            {loading && <Loader/>}
            <pre>{serverMessage}</pre>

            <div className="overflow-x-auto max-h-96 rounded-lg border border-slate-700">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-800/70 text-indigo-300 uppercase tracking-wide">
                  <tr>
                    <th className="px-6 py-3">Periodicity</th>
                    <th className="px-6 py-3">Description</th>
                    <th className="px-6 py-3">Denomination</th>

                  </tr>
                </thead>
                <tbody>
                  {preventives.map((preventive, index) => (
                    <tr
                      key={index}
                      className="hover:bg-indigo-700/20 transition-all duration-200"
                    >
                      <td className="px-6 py-3">{preventive.periodicity_id}</td>
                      <td className="px-6 py-3">{preventive.description}</td>
                      <td className="px-6 py-3">{preventive.denomination_id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex gap-4 items-start">
              <textarea 
                value={selectedOrder.notes?selectedOrder.notes:""}
                onChange={(e)=>handleNoteChange(e.target.value)}
                className="flex-1 rounded-2xl border border-white bg-white/10 backdrop-blur-lg p-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-transparent transition-all duration-300 resize-none shadow-xl"
                placeholder="Enter your notes..."
              ></textarea>
              <button
                className="bg-gradient-to-r bg-indigo-700 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 h-full hover:-translate-y-1"
                onClick={handleNotify}
              >
                Notify
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
