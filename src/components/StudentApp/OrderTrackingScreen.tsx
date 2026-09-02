import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Phone, 
  Clock, 
  CheckCircle2, 
  ChevronUp, 
  ChevronDown, 
  Store,
  Bike,
  Building2,
  Share2,
  RefreshCw
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { CampusMap } from '../Shared/CampusMap';

interface OrderTrackingScreenProps {
  order: Order;
  onBack: () => void;
  onUpdateStatus?: (orderId: string, status: OrderStatus) => void;
}

export const OrderTrackingScreen: React.FC<OrderTrackingScreenProps> = ({
  order,
  onBack,
  onUpdateStatus,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [callInitiated, setCallInitiated] = useState(false);

  const getStageIndex = (status: OrderStatus) => {
    switch (status) {
      case 'new':
      case 'accepted':
        return 0;
      case 'preparing':
        return 1;
      case 'ready':
        return 2;
      case 'on_the_way':
        return 3;
      case 'delivered':
        return 4;
      default:
        return 1;
    }
  };

  const currentStageIndex = getStageIndex(order.status);

  const stages = [
    { label: 'Accepted', time: '10:30 AM' },
    { label: 'Preparing', time: '10:34 AM' },
    { label: 'Ready', time: '10:42 AM' },
    { label: 'On the way', time: '10:45 AM' },
  ];

  return (
    <div className="relative min-h-screen bg-[#FDFCF7] flex flex-col justify-between w-full md:max-w-6xl mx-auto font-sans text-[#2D342E] overflow-hidden">
      {/* Top Floating App Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4 flex items-center justify-between pointer-events-none">
        <button
          onClick={onBack}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#FDFCF7]/90 backdrop-blur-md shadow-sm flex items-center justify-center text-[#2D342E] hover:bg-white active:scale-95 transition border border-[#E8E4D9]"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Order ID Pill */}
        <div className="pointer-events-auto bg-[#2D342E]/90 backdrop-blur-md text-[#FAEDCD] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider shadow-sm border border-[#3D473E]">
          {order.displayId || '#ORD-4921'}
        </div>

        <div className="w-10" />
      </div>

      {/* Campus Map Viewport (Takes upper half of screen) */}
      <div className="relative w-full h-[52vh] bg-[#E8E4D9]">
        <CampusMap 
          currentStage={order.status === 'preparing' ? 'preparing' : order.status === 'delivered' ? 'delivered' : 'on_the_way'}
          origin="Tech Cafe"
          destination={order.customerHostel || 'Hostel 1'}
        />
      </div>

      {/* Floating Bottom Card / Tracking Status Sheet */}
      <div className="relative z-20 -mt-8 bg-[#FDFCF7] rounded-t-[32px] shadow-xl border-t border-[#E8E4D9] p-5 pb-8 flex-1 flex flex-col justify-between animate-in slide-in-from-bottom duration-300">
        
        {/* Grab Handle */}
        <div className="w-12 h-1 bg-[#D5CEBF] rounded-full mx-auto mb-4" />

        {/* Estimated Time Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-serif font-semibold text-[#2D342E] leading-tight">
              {order.status === 'delivered' ? 'Order Delivered!' : `${order.estimatedMinutes || 12} mins`}
            </h2>
            <p className="text-xs text-[#8A867A] font-medium mt-0.5">
              {order.status === 'delivered' ? 'Enjoy your meal!' : 'Estimated delivery time'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAEDCD] text-[#7D6B40] text-xs font-semibold border border-[#E8E4D9]">
            <Clock className="w-3.5 h-3.5 text-[#7D6B40]" />
            <span className="capitalize">{order.status.replace('_', ' ')}</span>
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="mb-6">
          {/* Track Line */}
          <div className="relative flex items-center justify-between mb-2">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#E8E4D9] rounded-full" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#4A5D4E] rounded-full transition-all duration-500"
              style={{
                width: `${(Math.min(currentStageIndex, 3) / 3) * 100}%`,
              }}
            />

            {stages.map((stage, idx) => {
              const isPast = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              return (
                <div key={idx} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      isPast
                        ? 'bg-[#4A5D4E] border-[#4A5D4E]'
                        : isCurrent
                        ? 'bg-white border-[#4A5D4E] ring-4 ring-[#FAEDCD] scale-125'
                        : 'bg-white border-[#D5CEBF]'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Labels */}
          <div className="flex justify-between text-[11px] font-semibold text-[#8A867A]">
            {stages.map((stage, idx) => {
              const isCurrent = idx === currentStageIndex;
              const isPast = idx <= currentStageIndex;
              return (
                <span
                  key={idx}
                  className={`${
                    isCurrent
                      ? 'text-[#4A5D4E] font-bold'
                      : isPast
                      ? 'text-[#2D342E] font-semibold'
                      : 'text-[#8A867A]'
                  }`}
                >
                  {stage.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Courier Details Card */}
        <div className="p-3.5 bg-[#FFFFFF] rounded-2xl border border-[#E8E4D9] flex items-center justify-between mb-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center font-bold text-sm border-2 border-white shadow-xs overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                  alt="Courier"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#4A5D4E] rounded-full border-2 border-white" />
            </div>

            <div>
              <h4 className="font-serif font-semibold text-sm text-[#2D342E]">
                {order.courierName || 'Rajesh K.'}
              </h4>
              <p className="text-xs text-[#8A867A] font-medium">
                ★ {order.courierRating || '4.8'} • Tech Cafe Courier
              </p>
            </div>
          </div>

          <button
            onClick={() => setCallInitiated(true)}
            className="w-10 h-10 rounded-full bg-[#FAEDCD] text-[#7D6B40] hover:bg-[#FAEDCD]/80 flex items-center justify-center shadow-xs transition active:scale-95 border border-[#E8E4D9]"
            aria-label="Call courier"
          >
            <Phone className="w-4 h-4" />
          </button>
        </div>

        {/* Call Toast Notification Modal */}
        {callInitiated && (
          <div className="p-3 bg-[#FAEDCD]/50 border border-[#E8E4D9] rounded-xl text-[#7D6B40] text-xs flex items-center justify-between mb-3 animate-in fade-in">
            <span>Calling courier {order.courierName || 'Rajesh K.'} ({order.courierPhone || '+91 99887 76655'})...</span>
            <button
              onClick={() => setCallInitiated(false)}
              className="text-xs font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Accordion: View Order Details */}
        <div className="border border-[#E8E4D9] rounded-2xl overflow-hidden mb-3 bg-[#FFFFFF]">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full p-3.5 bg-[#FAF8F3] hover:bg-[#F0EEE6] flex items-center justify-between text-xs font-semibold text-[#2D342E] transition"
          >
            <span>View Order Details ({order.items.reduce((s, i) => s + i.quantity, 0)} items)</span>
            {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showDetails && (
            <div className="p-3.5 bg-[#FFFFFF] border-t border-[#E8E4D9] space-y-2 text-xs text-[#8A867A]">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-1">
                  <div>
                    <span className="font-semibold text-[#2D342E]">{item.quantity}x {item.name}</span>
                    {item.notes && <p className="text-[11px] text-[#8A867A]">{item.notes}</p>}
                  </div>
                  <span className="font-serif font-medium text-[#2D342E]">₹{item.price}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#E8E4D9] flex justify-between font-serif font-bold text-[#2D342E]">
                <span>Total Paid</span>
                <span>₹{order.grandTotal}</span>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Demo Progression Pill */}
        {onUpdateStatus && (
          <div className="flex items-center justify-between gap-2 p-2 bg-[#F0EEE6] rounded-xl text-[11px] text-[#2D342E] border border-[#E8E4D9]">
            <span className="font-semibold text-[#2D342E] flex items-center gap-1">
              <RefreshCw className="w-3 h-3 text-[#4A5D4E]" />
              Demo Status Flow:
            </span>
            <div className="flex gap-1.5">
              <button
                onClick={() => onUpdateStatus(order.id, 'preparing')}
                className={`px-2 py-0.5 rounded font-semibold text-xs transition ${order.status === 'preparing' ? 'bg-[#4A5D4E] text-white shadow-2xs' : 'bg-[#FFFFFF] border border-[#E8E4D9] text-[#2D342E]'}`}
              >
                Prep
              </button>
              <button
                onClick={() => onUpdateStatus(order.id, 'on_the_way')}
                className={`px-2 py-0.5 rounded font-semibold text-xs transition ${order.status === 'on_the_way' ? 'bg-[#4A5D4E] text-white shadow-2xs' : 'bg-[#FFFFFF] border border-[#E8E4D9] text-[#2D342E]'}`}
              >
                On Way
              </button>
              <button
                onClick={() => onUpdateStatus(order.id, 'delivered')}
                className={`px-2 py-0.5 rounded font-semibold text-xs transition ${order.status === 'delivered' ? 'bg-[#7D6B40] text-white shadow-2xs' : 'bg-[#FFFFFF] border border-[#E8E4D9] text-[#2D342E]'}`}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
