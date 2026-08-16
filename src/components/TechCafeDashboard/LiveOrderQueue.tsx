import React, { useState } from 'react';
import { 
  Search, 
  Printer, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ChefHat, 
  Bike,
  ShoppingBag,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';

interface LiveOrderQueueProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const LiveOrderQueue: React.FC<LiveOrderQueueProps> = ({
  orders,
  onUpdateOrderStatus,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [printedKOT, setPrintedKOT] = useState<string | null>(null);

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = 
      o.displayId.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerHostel.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handlePrintKOT = (order: Order) => {
    setPrintedKOT(order.displayId);
    setTimeout(() => setPrintedKOT(null), 3000);
  };

  return (
    <div className="bg-[#FFFFFF] rounded-3xl p-5 shadow-xs border border-[#E8E4D9] space-y-5 font-sans text-[#2D342E]">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-serif font-semibold text-[#2D342E]">Live Kitchen Terminal & Queue</h3>
          <p className="text-xs text-[#8A867A]">Auto-refreshing live KOT order feed</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#8A867A] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search ID, student, hostel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#F0EEE6] rounded-xl text-xs font-medium text-[#2D342E] placeholder:text-[#8A867A] border border-[#E8E4D9] focus:outline-hidden"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-[#F0EEE6] rounded-xl text-xs font-semibold text-[#2D342E] border border-[#E8E4D9] focus:outline-hidden"
          >
            <option value="all">All States</option>
            <option value="new">New</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="on_the_way">On the way</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Printable KOT Toast Notice */}
      {printedKOT && (
        <div className="p-3 bg-[#FAEDCD]/50 border border-[#E8E4D9] rounded-2xl text-xs text-[#7D6B40] flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <Printer className="w-4 h-4 text-[#4A5D4E]" />
            <span className="font-semibold">KOT Ticket generated for {printedKOT} (Sent to Kitchen Thermal Printer)</span>
          </div>
          <button onClick={() => setPrintedKOT(null)} className="font-bold underline">✕</button>
        </div>
      )}

      {/* Queue Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E8E4D9]">
        <table className="w-full text-left text-xs text-[#2D342E]">
          <thead className="bg-[#FAF8F3] border-b border-[#E8E4D9] text-[#8A867A] font-bold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3.5 px-4">Order ID & Type</th>
              <th className="py-3.5 px-4">Student & Drop-Off</th>
              <th className="py-3.5 px-4">Items Summary</th>
              <th className="py-3.5 px-4">Total</th>
              <th className="py-3.5 px-4">Time</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Kitchen Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E4D9] font-medium">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-[#FAF8F3]/70 transition">
                {/* ID & Type */}
                <td className="py-3.5 px-4">
                  <span className="font-serif font-bold text-[#2D342E] text-sm block">{order.displayId}</span>
                  <span className="text-[10px] text-[#8A867A] font-semibold uppercase">
                    {order.orderType}
                  </span>
                </td>

                {/* Customer */}
                <td className="py-3.5 px-4">
                  <span className="font-semibold text-[#2D342E] block">{order.customerName}</span>
                  <span className="text-[#8A867A] text-[11px]">
                    {order.customerHostel}, {order.customerRoom}
                  </span>
                </td>

                {/* Items */}
                <td className="py-3.5 px-4 max-w-xs">
                  <div className="space-y-0.5">
                    {order.items.map((i, idx) => (
                      <div key={idx} className="text-[#2D342E] font-medium">
                        <span className="text-[#4A5D4E] font-bold">{i.quantity}x</span> {i.name}
                        {i.notes && <span className="text-[#7D6B40] text-[10px] ml-1 font-normal">({i.notes})</span>}
                      </div>
                    ))}
                  </div>
                </td>

                {/* Total */}
                <td className="py-3.5 px-4 font-serif font-bold text-[#4A5D4E] text-sm">
                  ₹{order.grandTotal}
                </td>

                {/* Time */}
                <td className="py-3.5 px-4 text-[#8A867A] whitespace-nowrap">
                  {order.placedAt}
                </td>

                {/* Status Badge */}
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      order.status === 'new'
                        ? 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9]'
                        : order.status === 'preparing'
                        ? 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9]'
                        : order.status === 'ready'
                        ? 'bg-[#E8E4D9] text-[#4A5D4E] border-[#E8E4D9]'
                        : order.status === 'on_the_way'
                        ? 'bg-[#F0EEE6] text-[#2D342E] border-[#E8E4D9]'
                        : 'bg-[#F0EEE6] text-[#8A867A] border-[#E8E4D9]'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {order.status.replace('_', ' ')}
                  </span>
                </td>

                {/* Action Buttons */}
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handlePrintKOT(order)}
                      className="p-1.5 rounded-lg border border-[#E8E4D9] text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E] transition"
                      title="Print KOT Slip"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>

                    {order.status === 'new' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'preparing')}
                        className="px-3 py-1.5 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold rounded-lg shadow-2xs transition"
                      >
                        Accept
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                        className="px-3 py-1.5 bg-[#D4A373] hover:bg-[#C29263] text-white font-semibold rounded-lg shadow-2xs transition"
                      >
                        Ready
                      </button>
                    )}
                    {order.status === 'ready' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, order.orderType === 'delivery' ? 'on_the_way' : 'delivered')}
                        className="px-3 py-1.5 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold rounded-lg shadow-2xs transition"
                      >
                        Dispatch
                      </button>
                    )}
                    {order.status === 'on_the_way' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'delivered')}
                        className="px-3 py-1.5 bg-[#2D342E] hover:bg-[#1F2420] text-white font-semibold rounded-lg transition"
                      >
                        Delivered
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
