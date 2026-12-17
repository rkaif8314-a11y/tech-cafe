import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Home, 
  ShoppingBag, 
  User, 
  RotateCcw, 
  Star, 
  HelpCircle, 
  MapPin, 
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Order, StudentScreen } from '../../types';

interface OrderHistoryScreenProps {
  orders: Order[];
  onNavigate: (screen: StudentScreen) => void;
  onTrackOrder: (order: Order) => void;
  onReorder: (order: Order) => void;
}

type FilterTab = 'all' | 'delivered' | 'processing' | 'cancelled';

export const OrderHistoryScreen: React.FC<OrderHistoryScreenProps> = ({
  orders,
  onNavigate,
  onTrackOrder,
  onReorder,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [ratedOrderId, setRatedOrderId] = useState<string | null>(null);
  const [ratingValue, setRatingValue] = useState<number>(5);

  const filteredOrders = orders.filter((order) => {
    let matchesTab = true;
    if (activeTab === 'delivered') matchesTab = order.status === 'delivered';
    if (activeTab === 'processing') matchesTab = ['new', 'accepted', 'preparing', 'ready', 'on_the_way'].includes(order.status);
    if (activeTab === 'cancelled') matchesTab = order.status === 'cancelled';

    const matchesSearch = 
      order.displayId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between w-full md:max-w-6xl mx-auto relative font-sans text-[#2D342E] pb-20">
      {/* Top Header */}
      <div className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#FDFCF7] border-b border-[#E8E4D9] sticky top-0 z-20">
        <button
          onClick={() => onNavigate('home')}
          className="p-2 -ml-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E] transition active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6 text-[#2D342E]" />
        </button>

        <h1 className="text-xl font-serif font-semibold text-[#4A5D4E] tracking-tight">
          Order History
        </h1>

        <button 
          className="p-2 -mr-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E]"
          aria-label="Search orders"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-4 pt-3 space-y-3">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: 'All Orders' },
            { id: 'delivered', label: 'Delivered' },
            { id: 'processing', label: 'Processing' },
            { id: 'cancelled', label: 'Cancelled' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as FilterTab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition shadow-2xs ${
                  isActive
                    ? 'bg-[#FAEDCD] text-[#7D6B40] border border-[#E8E4D9]'
                    : 'bg-[#F0EEE6] text-[#8A867A] hover:bg-[#E8E4D9] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Orders List */}
        <div className="space-y-3 pt-1">
          {filteredOrders.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-2xl p-8 text-center border border-[#E8E4D9] shadow-xs">
              <ShoppingBag className="w-10 h-10 text-[#8A867A] mx-auto mb-2" />
              <p className="font-serif font-semibold text-sm text-[#2D342E]">No orders found</p>
              <p className="text-xs text-[#8A867A] mt-1">Try changing the filter tab above</p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const isDelivered = order.status === 'delivered';
              const isCancelled = order.status === 'cancelled';
              const isProcessing = !isDelivered && !isCancelled;

              return (
                <div
                  key={order.id}
                  className={`bg-[#FFFFFF] rounded-2xl p-4 shadow-xs border relative overflow-hidden transition hover:shadow-sm ${
                    isProcessing 
                      ? 'border-[#D4A373] ring-1 ring-[#FAEDCD]' 
                      : isDelivered 
                      ? 'border-[#E8E4D9]' 
                      : 'border-[#B85D43]/40'
                  }`}
                >
                  {/* Top Status Accent Bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      isProcessing ? 'bg-[#D4A373]' : isDelivered ? 'bg-[#4A5D4E]' : 'bg-[#B85D43]'
                    }`}
                  />

                  {/* Order Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#2D342E] tracking-tight">
                          {order.displayId}
                        </span>

                        {/* Status Badge */}
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm border ${
                            isDelivered
                              ? 'bg-[#4A5D4E]/10 text-[#4A5D4E] border-[#4A5D4E]/20'
                              : isCancelled
                              ? 'bg-[#B85D43]/10 text-[#B85D43] border-[#B85D43]/20'
                              : 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9] animate-pulse'
                          }`}
                        >
                          {order.status === 'preparing' ? '● PREPARING' : order.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#8A867A] mt-0.5">{order.placedAt}</p>
                    </div>

                    <span className="text-base font-serif font-bold text-[#2D342E]">
                      ₹{order.grandTotal}
                    </span>
                  </div>

                  <div className="my-2.5 border-t border-[#E8E4D9]" />

                  {/* Items Preview */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative w-14 h-14 rounded-xl bg-[#F5F2EA] overflow-hidden shrink-0 border border-[#E8E4D9]">
                      <img
                        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80"
                        alt="Order items"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-[#4A5D4E] border border-white" />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-serif font-semibold text-sm text-[#2D342E]">
                        {order.items[0]?.name} {order.items.length > 1 ? `+ ${order.items.length - 1} More` : ''}
                      </h4>
                      <p className="text-xs text-[#8A867A] line-clamp-1 mt-0.5">
                        {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>
                      {isCancelled && (
                        <p className="text-xs font-semibold text-[#B85D43] mt-0.5">
                          Cancelled by cafe: Items out of stock
                        </p>
                      )}
                      {isProcessing && (
                        <p className="text-xs font-semibold text-[#7D6B40] mt-0.5">
                          Est. Ready in {order.estimatedMinutes || 10} mins
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons Footer */}
                  <div className="pt-1">
                    {isDelivered && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setRatedOrderId(order.id)}
                          className="py-2.5 px-3 bg-[#FFFFFF] hover:bg-[#F9F8F3] text-[#2D342E] text-xs font-semibold rounded-full border border-[#E8E4D9] shadow-2xs transition active:scale-98 text-center"
                        >
                          Rate Order
                        </button>
                        <button
                          onClick={() => onReorder(order)}
                          className="py-2.5 px-3 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white text-xs font-semibold rounded-full shadow-2xs transition active:scale-98 text-center"
                        >
                          Reorder
                        </button>
                      </div>
                    )}

                    {isCancelled && (
                      <button
                        onClick={() => alert(`Support helpline for ${order.displayId}: +91 771 297 3600 (Tech Cafe Kitchen Desk)`)}
                        className="w-full py-2.5 px-4 bg-[#FFFFFF] hover:bg-[#F9F8F3] text-[#2D342E] text-xs font-semibold rounded-full border border-[#E8E4D9] shadow-2xs transition active:scale-98 text-center flex items-center justify-center gap-1.5"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-[#8A867A]" />
                        <span>Need Help?</span>
                      </button>
                    )}

                    {isProcessing && (
                      <button
                        onClick={() => onTrackOrder(order)}
                        className="w-full py-3 px-4 bg-[#FAEDCD]/30 hover:bg-[#FAEDCD]/60 text-[#7D6B40] text-xs font-bold rounded-full border border-[#D4A373] shadow-2xs transition active:scale-98 text-center flex items-center justify-center gap-2"
                      >
                        <Clock className="w-4 h-4 text-[#7D6B40] animate-spin" />
                        <span>Track Order</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Rating Modal */}
      {ratedOrderId && (
        <div className="fixed inset-0 z-50 bg-[#2D342E]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFCF7] rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl animate-in zoom-in-95 border border-[#E8E4D9]">
            <h3 className="font-serif font-semibold text-base text-[#2D342E] mb-1">Rate Tech Cafe Experience</h3>
            <p className="text-xs text-[#8A867A] mb-4">How was the food and delivery to your hostel?</p>

            <div className="flex justify-center gap-2 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRatingValue(star)}
                  className="p-1 hover:scale-110 transition"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= ratingValue ? 'fill-[#D4A373] text-[#D4A373]' : 'text-[#D5CEBF]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                alert(`Thank you for rating 5-stars for IIT Bhilai Tech Cafe!`);
                setRatedOrderId(null);
              }}
              className="w-full py-3 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold text-sm rounded-xl transition shadow-sm"
            >
              Submit Feedback
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 w-full md:max-w-6xl mx-auto bg-[#FDFCF7] border-t border-[#E8E4D9] px-6 py-2 flex items-center justify-between z-20 shadow-sm">
        <button
          onClick={() => onNavigate('home')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] focus:outline-hidden"
        >
          <div className="px-3 py-1 rounded-full flex items-center justify-center">
            <Home className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Home</span>
        </button>

        <button
          onClick={() => onNavigate('search')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] focus:outline-hidden"
        >
          <div className="px-3 py-1 rounded-full flex items-center justify-center">
            <Search className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Search</span>
        </button>

        <button
          onClick={() => onNavigate('history')}
          className="flex flex-col items-center gap-1 text-[#4A5D4E] focus:outline-hidden"
        >
          <div className="px-3 py-1 bg-[#FAEDCD] rounded-full flex items-center justify-center text-[#7D6B40]">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold">Orders</span>
        </button>

        <button
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] focus:outline-hidden"
        >
          <div className="px-3 py-1 rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Profile</span>
        </button>
      </div>
    </div>
  );
};
