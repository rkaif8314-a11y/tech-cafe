import React from 'react';
import { 
  User, 
  Bike, 
  DollarSign, 
  ShieldCheck, 
  Phone, 
  CreditCard, 
  ChevronRight, 
  Star, 
  HelpCircle, 
  AlertOctagon,
  Award
} from 'lucide-react';
import { DeliveryTab } from '../../types';

interface DeliveryProfileProps {
  onNavigateTab: (tab: DeliveryTab) => void;
}

export const DeliveryProfile: React.FC<DeliveryProfileProps> = ({ onNavigateTab }) => {
  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between max-w-md mx-auto relative font-sans text-[#2D342E] pb-24">
      {/* Top Header */}
      <div className="p-4 bg-[#FFFFFF] border-b border-[#E8E4D9] sticky top-0 z-20 shadow-xs">
        <h1 className="text-lg font-serif font-semibold text-[#2D342E]">Partner Profile</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Partner ID Card */}
        <div className="bg-[#4A5D4E] text-white rounded-3xl p-5 shadow-xl border border-[#E8E4D9]/40 relative overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-[#D4A373] border-2 border-white/40 flex items-center justify-center font-bold text-xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                alt="Partner"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif font-semibold text-base text-white">Alex Kumar</h3>
                <ShieldCheck className="w-4 h-4 text-[#FAEDCD]" />
              </div>
              <p className="text-xs text-[#E8E4D9] font-mono">ID: DP-2023-4921</p>
              <div className="flex items-center gap-1 text-[#FAEDCD] text-xs font-semibold mt-1">
                <Star className="w-3.5 h-3.5 fill-[#FAEDCD] text-[#FAEDCD]" />
                <span>4.8 Rating (1,240 deliveries)</span>
              </div>
            </div>
          </div>

          {/* Performance 3-Stat Pill */}
          <div className="pt-3 border-t border-white/20 grid grid-cols-3 gap-2 text-center text-xs">
            <div>
              <span className="text-[10px] text-[#FAEDCD]/80 block font-medium">Completion</span>
              <span className="font-serif font-bold text-white text-base">98%</span>
            </div>
            <div>
              <span className="text-[10px] text-[#FAEDCD]/80 block font-medium">Acceptance</span>
              <span className="font-serif font-bold text-white text-base">92%</span>
            </div>
            <div>
              <span className="text-[10px] text-[#FAEDCD]/80 block font-medium">On-Time</span>
              <span className="font-serif font-bold text-white text-base">96%</span>
            </div>
          </div>
        </div>

        {/* Account Menu */}
        <div className="bg-[#FFFFFF] rounded-2xl p-2 shadow-xs border border-[#E8E4D9] divide-y divide-[#E8E4D9]">
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FAEDCD] text-[#4A5D4E] flex items-center justify-center border border-[#E8E4D9]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-xs text-[#2D342E]">Campus Pass Verification</p>
                <p className="text-[11px] text-[#8A867A]">Authorized IIT Bhilai Student Deliveries</p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-[#7D6B40] bg-[#FAEDCD] border border-[#E8E4D9] px-2 py-0.5 rounded-full">
              ACTIVE
            </span>
          </div>

          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FAF8F3] text-[#2D342E] flex items-center justify-center border border-[#E8E4D9]">
                <Bike className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-xs text-[#2D342E]">Vehicle Registered</p>
                <p className="text-[11px] text-[#8A867A]">Electric Bicycle / Campus Scooter #14</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8A867A]" />
          </div>

          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FAF8F3] text-[#2D342E] flex items-center justify-center border border-[#E8E4D9]">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-xs text-[#2D342E]">Payout Account</p>
                <p className="text-[11px] text-[#8A867A]">UPI: alex@okhdfcbank</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8A867A]" />
          </div>

          <div 
            onClick={() => alert('Emergency SOS: Dialing IIT Bhilai Security Control Room (+91 771 297 3699)...')}
            className="p-3 flex items-center justify-between cursor-pointer hover:bg-[#FAF8F3] rounded-xl transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FAF8F3] text-[#B85D43] flex items-center justify-center border border-[#E8E4D9]">
                <AlertOctagon className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-xs text-[#B85D43]">Emergency & Security SOS</p>
                <p className="text-[11px] text-[#8A867A]">Instant direct line to campus main gate</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8A867A]" />
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#FFFFFF] border-t border-[#E8E4D9] px-8 py-2.5 flex items-center justify-between z-20 shadow-lg font-sans">
        <button
          onClick={() => onNavigateTab('tasks')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] transition"
        >
          <div className="px-3 py-1 rounded-full">
            <Bike className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-medium">Tasks</span>
        </button>

        <button
          onClick={() => onNavigateTab('earnings')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] transition"
        >
          <div className="px-3 py-1 rounded-full">
            <DollarSign className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-medium">Earnings</span>
        </button>

        <button
          onClick={() => onNavigateTab('profile')}
          className="flex flex-col items-center gap-1 text-[#4A5D4E]"
        >
          <div className="px-3 py-1 bg-[#FAEDCD] text-[#4A5D4E] rounded-full border border-[#E8E4D9]">
            <User className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Profile</span>
        </button>
      </div>
    </div>
  );
};
