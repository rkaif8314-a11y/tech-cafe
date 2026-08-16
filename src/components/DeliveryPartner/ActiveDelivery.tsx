import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Store, 
  Navigation, 
  ShieldCheck,
  Bike
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DeliveryTask } from '../../types';
import { CampusMap } from '../Shared/CampusMap';

interface ActiveDeliveryProps {
  task: DeliveryTask;
  onBack: () => void;
  onCompleteDelivery: (taskId: string) => void;
}

export const ActiveDelivery: React.FC<ActiveDeliveryProps> = ({
  task,
  onBack,
  onCompleteDelivery,
}) => {
  const [stage, setStage] = useState<'picked_up' | 'arrived' | 'delivered'>('picked_up');
  const [callInitiated, setCallInitiated] = useState(false);

  const handleMarkArrived = () => {
    setStage('arrived');
  };

  const handleMarkDelivered = () => {
    setStage('delivered');
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#10b981', '#f59e0b', '#ea580c']
      });
    } catch (e) {}

    setTimeout(() => {
      onCompleteDelivery(task.id);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-[#FDFCF7] flex flex-col justify-between max-w-md mx-auto font-sans text-[#2D342E] overflow-hidden">
      {/* Top Floating App Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4 flex items-center justify-between pointer-events-none">
        <button
          onClick={onBack}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#FFFFFF]/90 backdrop-blur-md shadow-md border border-[#E8E4D9] flex items-center justify-center text-[#2D342E] hover:bg-[#FFFFFF] active:scale-95 transition"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="pointer-events-auto bg-[#4A5D4E] text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider shadow-lg flex items-center gap-1.5 border border-[#E8E4D9]/40">
          <Bike className="w-3.5 h-3.5 text-[#FAEDCD]" />
          <span>{task.orderCode || '#84920'}</span>
        </div>

        <div className="w-10" />
      </div>

      {/* Campus Route Map Viewport */}
      <div className="relative w-full h-[48vh] bg-[#F0EEE6]">
        <CampusMap 
          currentStage={stage === 'delivered' ? 'delivered' : 'on_the_way'}
          origin={task.pickupLocation}
          destination={task.dropOffLocation}
        />
      </div>

      {/* Floating Bottom Sheet */}
      <div className="relative z-20 -mt-6 bg-[#FFFFFF] rounded-t-3xl shadow-2xl border-t border-[#E8E4D9] p-5 pb-8 flex-1 flex flex-col justify-between space-y-4 animate-in slide-in-from-bottom duration-300">
        
        {/* Grab Handle */}
        <div className="w-12 h-1 bg-[#E8E4D9] rounded-full mx-auto" />

        {/* Customer & Call Card */}
        <div className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#E8E4D9] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center font-bold text-sm">
              {task.customerName.charAt(0)}
            </div>
            <div>
              <h3 className="font-serif font-semibold text-sm text-[#2D342E]">{task.customerName}</h3>
              <p className="text-xs text-[#8A867A] font-medium">{task.customerPhone}</p>
            </div>
          </div>

          <button
            onClick={() => setCallInitiated(true)}
            className="w-10 h-10 rounded-full bg-[#FAEDCD] text-[#7D6B40] hover:bg-[#F0EEE6] flex items-center justify-center shadow-xs transition active:scale-95 border border-[#E8E4D9]"
            aria-label="Call student"
          >
            <Phone className="w-4 h-4" />
          </button>
        </div>

        {/* Call Toast Notice */}
        {callInitiated && (
          <div className="p-3 bg-[#FAEDCD]/50 border border-[#E8E4D9] rounded-xl text-[#7D6B40] text-xs flex items-center justify-between animate-in fade-in">
            <span>Connecting call to {task.customerName}...</span>
            <button onClick={() => setCallInitiated(false)} className="underline font-semibold">Dismiss</button>
          </div>
        )}

        {/* Destination Details */}
        <div className="space-y-1 bg-[#FAEDCD]/30 p-3.5 rounded-2xl border border-[#E8E4D9] text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[#2D342E]">
            <MapPin className="w-4 h-4 text-[#4A5D4E]" />
            <span>Drop Location</span>
          </div>
          <p className="text-[#2D342E] font-medium pl-5">{task.dropOffLocation}</p>
          <p className="text-[#8A867A] text-[11px] pl-5">IIT Bhilai Kutelabhata Permanent Campus</p>
        </div>

        {/* Order Items */}
        <div className="text-xs space-y-1">
          <span className="font-bold text-[#8A867A] uppercase tracking-wider text-[10px] block">
            Package Content
          </span>
          <p className="font-medium text-[#2D342E] bg-[#FAF8F3] p-2.5 rounded-xl border border-[#E8E4D9]">
            {task.itemsSummary}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          {stage === 'picked_up' && (
            <button
              onClick={handleMarkArrived}
              className="w-full py-4 bg-[#D4A373] hover:bg-[#C29263] active:bg-[#B08053] text-white font-semibold text-sm rounded-2xl shadow-xs flex items-center justify-center gap-2 transition active:scale-[0.99]"
            >
              <Navigation className="w-4 h-4" />
              <span>Arrived at Hostel Gate</span>
            </button>
          )}

          {stage === 'arrived' && (
            <button
              onClick={handleMarkDelivered}
              className="w-full py-4 bg-[#4A5D4E] hover:bg-[#3A4D3E] active:bg-[#2D3C30] text-white font-semibold text-sm rounded-2xl shadow-xs flex items-center justify-center gap-2 transition active:scale-[0.99]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#FAEDCD]" />
              <span>Mark as Delivered & Collect ₹{task.payout}</span>
            </button>
          )}

          {stage === 'delivered' && (
            <div className="w-full py-4 bg-[#FAEDCD] text-[#7D6B40] font-semibold text-center rounded-2xl border border-[#E8E4D9]">
              ✓ Delivery Completed! Payout Credited.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
