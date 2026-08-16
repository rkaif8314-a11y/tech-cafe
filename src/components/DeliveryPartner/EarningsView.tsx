import React, { useState } from 'react';
import { 
  ArrowLeft, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  CreditCard, 
  Bike, 
  Clock, 
  User,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { DeliveryTab } from '../../types';

interface EarningsViewProps {
  onNavigateTab: (tab: DeliveryTab) => void;
}

export const EarningsView: React.FC<EarningsViewProps> = ({ onNavigateTab }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'weekly'>('today');

  const days = [
    { day: 'Mon', amount: 320 },
    { day: 'Tue', amount: 410 },
    { day: 'Wed', amount: 280 },
    { day: 'Thu', amount: 490 },
    { day: 'Fri', amount: 560 },
    { day: 'Sat', amount: 620 },
    { day: 'Sun', amount: 240, active: true },
  ];

  const recentPayouts = [
    { id: 'p1', date: 'Today, 02:30 PM', amount: 240, method: 'Auto-UPI • Alex@okhdfc', status: 'Credited' },
    { id: 'p2', date: 'Yesterday, 11:45 PM', amount: 620, method: 'Auto-UPI • Alex@okhdfc', status: 'Credited' },
    { id: 'p3', date: '23 Oct, 11:00 PM', amount: 560, method: 'Auto-UPI • Alex@okhdfc', status: 'Credited' },
  ];

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between max-w-md mx-auto relative font-sans text-[#2D342E] pb-24">
      {/* Top Header */}
      <div className="p-4 bg-[#FFFFFF] border-b border-[#E8E4D9] sticky top-0 z-20 flex items-center justify-between shadow-xs">
        <h1 className="text-lg font-serif font-semibold text-[#2D342E]">Earnings & Payouts</h1>
        <div className="flex items-center gap-1 text-xs font-semibold text-[#7D6B40] bg-[#FAEDCD] px-2.5 py-1 rounded-full border border-[#E8E4D9]">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#4A5D4E]" />
          <span>UPI Instant Pay</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Today's Earnings Goal Card */}
        <div className="bg-[#4A5D4E] text-white p-5 rounded-3xl shadow-xl space-y-4 relative overflow-hidden border border-[#E8E4D9]/40">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xs pointer-events-none" />

          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAEDCD]">
                Today's Earnings
              </span>
              <h2 className="text-4xl font-serif font-bold mt-1 text-white">₹240</h2>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#FAEDCD]">Daily Goal</span>
              <p className="font-serif font-bold text-base text-[#FAEDCD]">₹500</p>
            </div>
          </div>

          {/* Progress to Goal */}
          <div className="space-y-1.5">
            <div className="w-full h-2.5 bg-black/20 rounded-full overflow-hidden p-0.5">
              <div className="h-full bg-[#FAEDCD] rounded-full" style={{ width: '48%' }} />
            </div>
            <div className="flex justify-between text-[11px] font-medium text-[#E8E4D9]">
              <span>₹260 to hit daily goal</span>
              <span>48% Completed</span>
            </div>
          </div>

          {/* Bonus Prompt */}
          <div className="p-2.5 bg-black/20 rounded-2xl text-xs flex items-center gap-2 border border-white/10">
            <Sparkles className="w-4 h-4 text-[#FAEDCD] shrink-0" />
            <span className="text-[#FAEDCD] text-[11px] font-medium">Deliver 4 more late night orders for a +₹40 bonus!</span>
          </div>
        </div>

        {/* 3 Metric Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E8E4D9] text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-[#8A867A] block">Orders</span>
            <span className="text-lg font-serif font-bold text-[#2D342E] block mt-0.5">16</span>
          </div>

          <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E8E4D9] text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-[#8A867A] block">Distance</span>
            <span className="text-lg font-serif font-bold text-[#2D342E] block mt-0.5">8.4 km</span>
          </div>

          <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E8E4D9] text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-[#8A867A] block">Online Time</span>
            <span className="text-lg font-serif font-bold text-[#2D342E] block mt-0.5">3h 45m</span>
          </div>
        </div>

        {/* Weekly Earnings Chart */}
        <div className="bg-[#FFFFFF] p-4.5 rounded-3xl border border-[#E8E4D9] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-semibold text-sm text-[#2D342E]">Weekly Breakdown</h3>
            <span className="text-xs font-serif font-bold text-[#4A5D4E]">Total: ₹2,920</span>
          </div>

          <div className="h-36 flex items-end justify-between gap-2 pt-4 px-2 border-b border-[#E8E4D9]">
            {days.map((item, idx) => {
              const heightPercent = (item.amount / 700) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-t-lg transition-all ${
                      item.active ? 'bg-[#4A5D4E]' : 'bg-[#F0EEE6] hover:bg-[#E8E4D9]'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className={`text-[10px] ${item.active ? 'text-[#4A5D4E] font-bold' : 'text-[#8A867A] font-medium'}`}>
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Payouts */}
        <div className="bg-[#FFFFFF] p-4.5 rounded-3xl border border-[#E8E4D9] shadow-xs space-y-3">
          <h3 className="font-serif font-semibold text-sm text-[#2D342E]">Recent Automatic Payouts</h3>
          <div className="divide-y divide-[#E8E4D9]">
            {recentPayouts.map((payout) => (
              <div key={payout.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-xs text-[#2D342E]">₹{payout.amount} Credited</p>
                  <p className="text-[11px] text-[#8A867A]">{payout.date} • {payout.method}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#FAEDCD] text-[#7D6B40] border border-[#E8E4D9] text-[10px] font-bold">
                  {payout.status}
                </span>
              </div>
            ))}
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
          className="flex flex-col items-center gap-1 text-[#4A5D4E]"
        >
          <div className="px-3 py-1 bg-[#FAEDCD] text-[#4A5D4E] rounded-full border border-[#E8E4D9]">
            <DollarSign className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Earnings</span>
        </button>

        <button
          onClick={() => onNavigateTab('profile')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] transition"
        >
          <div className="px-3 py-1 rounded-full">
            <User className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
};
