import React, { useState } from 'react';
import { 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ChefHat, 
  Bike, 
  ShoppingBag, 
  ArrowRight, 
  Filter, 
  Check,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';

interface OrdersManagementProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

export const OrdersManagement: React.FC<OrdersManagementProps> = ({
  orders,
  onUpdateOrderStatus,
}) => {
  const [activeTab, setActiveTab] = useState<OrderStatus | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState('All Items');
  const [sortBy, setSortBy] = useState('newest');

  const newCount = orders.filter(o => o.status === 'new').length;
  const preparingCount = orders.filter(o => o.status === 'preparing').length;
  const readyCount = orders.filter(o => o.status === 'ready').length;
  const outCount = orders.filter(o => o.status === 'on_the_way').length;

  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'all') return true;
    return order.status === activeTab;
  });

  return (
    <div className="space-y-6 font-sans text-[#2D342E]">
      {/* Top Status Tabs Bar */}
      <div className="flex flex-wrap gap-2 sm:gap-3 bg-[#FFFFFF] p-2.5 rounded-2xl border border-[#E8E4D9] shadow-xs">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition ${
            activeTab === 'all'
              ? 'bg-[#2D342E] text-white shadow-xs'
              : 'text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E]'
          }`}
        >
          All Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('new')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center gap-2 ${
            activeTab === 'new'
              ? 'bg-[#4A5D4E] text-white shadow-xs'
              : 'text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E]'
          }`}
        >
          <span>New</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            activeTab === 'new' ? 'bg-[#FAEDCD] text-[#7D6B40]' : 'bg-[#FAEDCD] text-[#7D6B40]'
          }`}>
            {newCount}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('preparing')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center gap-2 ${
            activeTab === 'preparing'
              ? 'bg-[#D4A373] text-white shadow-xs'
              : 'text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E]'
          }`}
        >
          <span>Preparing</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            activeTab === 'preparing' ? 'bg-white text-[#7D6B40]' : 'bg-[#FAEDCD] text-[#7D6B40]'
          }`}>
            {preparingCount}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('ready')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center gap-2 ${
            activeTab === 'ready'
              ? 'bg-[#7D6B40] text-white shadow-xs'
              : 'text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E]'
          }`}
        >
          <span>Ready</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            activeTab === 'ready' ? 'bg-white text-[#7D6B40]' : 'bg-[#FAEDCD] text-[#7D6B40]'
          }`}>
            {readyCount}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('on_the_way')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center gap-2 ${
            activeTab === 'on_the_way'
              ? 'bg-[#354037] text-white shadow-xs'
              : 'text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E]'
          }`}
        >
          <span>Out for Delivery</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            activeTab === 'on_the_way' ? 'bg-white text-[#2D342E]' : 'bg-[#F0EEE6] text-[#2D342E]'
          }`}>
            {outCount}
          </span>
        </button>
      </div>

      {/* Filter / Sort Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFFFFF] px-4 py-3 rounded-2xl border border-[#E8E4D9] shadow-xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A867A]">
          <Filter className="w-4 h-4 text-[#8A867A]" />
          <span>Category / Food Type:</span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#F0EEE6] border border-[#E8E4D9] text-[#2D342E] font-medium focus:outline-hidden"
          >
            <option value="All Items">All Food Types</option>
            <option value="Burgers">Burgers & Wraps</option>
            <option value="Pizza">Pizza</option>
            <option value="Combos">Combos & Meals</option>
            <option value="Maggi">Maggi & Momos</option>
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A867A]">
          <span>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#F0EEE6] border border-[#E8E4D9] text-[#2D342E] font-medium focus:outline-hidden"
          >
            <option value="newest">Recent First</option>
            <option value="highest">Highest Amount</option>
            <option value="delivery">Delivery First</option>
          </select>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredOrders.map((order) => {
          const isNew = order.status === 'new';
          const isPrep = order.status === 'preparing';
          const isReady = order.status === 'ready';
          const isOut = order.status === 'on_the_way';
          const isDelivered = order.status === 'delivered';

          return (
            <div
              key={order.id}
              className={`bg-[#FFFFFF] rounded-3xl p-5 shadow-xs border relative flex flex-col justify-between transition hover:shadow-md ${
                isNew
                  ? 'border-[#D4A373] ring-1 ring-[#FAEDCD]'
                  : isPrep
                  ? 'border-[#E5B299]'
                  : isReady
                  ? 'border-[#4A5D4E]/40'
                  : 'border-[#E8E4D9]'
              }`}
            >
              <div>
                {/* Header: Order ID & Badge & Price */}
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E8E4D9]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-serif font-bold text-[#2D342E]">
                        {order.displayId}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          order.orderType === 'delivery'
                            ? 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9]'
                            : 'bg-[#F0EEE6] text-[#2D342E] border-[#E8E4D9]'
                        }`}
                      >
                        {order.orderType === 'delivery' ? '🛵 Hostel Delivery' : '🛍 Counter Pickup'}
                      </span>
                    </div>

                    {/* Destination */}
                    <p className="text-xs text-[#8A867A] font-medium mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#8A867A]" />
                      {order.customerHostel} • {order.customerRoom}
                    </p>
                  </div>

                  <span className="text-lg font-serif font-bold text-[#4A5D4E]">
                    ₹{order.grandTotal}
                  </span>
                </div>

                {/* Customer Details */}
                <div className="py-2.5 flex items-center justify-between text-xs text-[#2D342E] bg-[#F9F8F3] border border-[#E8E4D9] px-3 rounded-xl my-3">
                  <div>
                    <span className="font-semibold text-[#2D342E]">{order.customerName}</span>
                    <span className="text-[11px] text-[#8A867A] block font-mono">Roll: {order.customerRoll}</span>
                  </div>
                  <a
                    href={`tel:${order.customerPhone}`}
                    className="p-1.5 rounded-lg bg-[#FFFFFF] border border-[#E8E4D9] text-[#2D342E] hover:text-[#4A5D4E] flex items-center gap-1 font-semibold text-[11px]"
                  >
                    <Phone className="w-3 h-3 text-[#4A5D4E]" />
                    <span>Call</span>
                  </a>
                </div>

                {/* Order Items Breakdown */}
                <div className="space-y-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A867A] block">
                    Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
                  </span>
                  
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-xs">
                      <div>
                        <span className="font-bold text-[#2D342E] mr-1.5">
                          {item.quantity}x
                        </span>
                        <span className="font-medium text-[#2D342E]">{item.name}</span>
                        {item.notes && (
                          <p className="text-[11px] text-[#7D6B40] font-medium bg-[#FAEDCD]/40 border border-[#E8E4D9] px-1.5 py-0.5 rounded w-fit mt-0.5">
                            Note: {item.notes}
                          </p>
                        )}
                      </div>
                      <span className="text-[#8A867A] font-serif font-medium">₹{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Actions & Timer */}
              <div className="pt-3 border-t border-[#E8E4D9] flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-[#8A867A] font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#8A867A]" />
                  <span>{order.placedAt}</span>
                </div>

                {/* Action Buttons based on status */}
                {isNew && (
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'preparing')}
                    className="py-2.5 px-4 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold text-xs rounded-xl shadow-xs transition active:scale-95 flex items-center gap-1.5"
                  >
                    <ChefHat className="w-4 h-4 text-[#FAEDCD]" />
                    <span>Accept Order</span>
                  </button>
                )}

                {isPrep && (
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                    className="py-2.5 px-4 bg-[#D4A373] hover:bg-[#C29263] text-white font-semibold text-xs rounded-xl shadow-xs transition active:scale-95 flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Mark Ready</span>
                  </button>
                )}

                {isReady && (
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, order.orderType === 'delivery' ? 'on_the_way' : 'delivered')}
                    className="py-2.5 px-4 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold text-xs rounded-xl shadow-xs transition active:scale-95 flex items-center gap-1.5"
                  >
                    {order.orderType === 'delivery' ? (
                      <>
                        <Bike className="w-4 h-4 text-[#FAEDCD]" />
                        <span>Dispatch to Courier</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#FAEDCD]" />
                        <span>Handover & Complete</span>
                      </>
                    )}
                  </button>
                )}

                {isOut && (
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'delivered')}
                    className="py-2 px-3 bg-[#FAEDCD] text-[#7D6B40] border border-[#E8E4D9] font-semibold text-xs rounded-xl hover:bg-[#FAEDCD]/80 transition"
                  >
                    Mark Delivered
                  </button>
                )}

                {isDelivered && (
                  <span className="text-xs font-semibold text-[#4A5D4E] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Delivered
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
