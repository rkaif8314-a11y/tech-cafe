import React, { useState } from 'react';
import { 
  Bike, 
  MapPin, 
  Store, 
  ArrowRight, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  User, 
  Power,
  ShieldCheck
} from 'lucide-react';
import { DeliveryTask, DeliveryTab } from '../../types';

interface DeliveryTasksProps {
  tasks: DeliveryTask[];
  activeTask?: DeliveryTask;
  onAcceptTask: (taskId: string) => void;
  onRejectTask: (taskId: string) => void;
  onOpenActiveTask: () => void;
  currentTab: DeliveryTab;
  onNavigateTab: (tab: DeliveryTab) => void;
  isOnline: boolean;
  onToggleOnline: () => void;
}

export const DeliveryTasks: React.FC<DeliveryTasksProps> = ({
  tasks,
  activeTask,
  onAcceptTask,
  onRejectTask,
  onOpenActiveTask,
  currentTab,
  onNavigateTab,
  isOnline,
  onToggleOnline,
}) => {
  const [subTab, setSubTab] = useState<'available' | 'active'>('available');

  const availableTasks = tasks.filter(t => t.status === 'available');

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between max-w-md mx-auto relative font-sans text-[#2D342E] pb-20">
      {/* Top Header */}
      <div className="p-4 bg-[#FFFFFF] border-b border-[#E8E4D9] sticky top-0 z-20 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-full bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center font-bold overflow-hidden border border-[#E8E4D9]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                alt="Delivery Partner"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${isOnline ? 'bg-[#4A5D4E]' : 'bg-[#8A867A]'}`} />
          </div>

          <div>
            <h2 className="font-serif font-semibold text-sm text-[#2D342E] leading-tight">Alex Kumar</h2>
            <div className="flex items-center gap-1 text-[11px] text-[#8A867A] font-medium">
              <span>DP-2023-4921</span>
              <span>•</span>
              <span className="text-[#7D6B40] font-semibold">★ 4.8</span>
            </div>
          </div>
        </div>

        {/* Online / Offline Toggle */}
        <button
          onClick={onToggleOnline}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition shadow-xs border ${
            isOnline
              ? 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9]'
              : 'bg-[#F0EEE6] text-[#8A867A] border-[#E8E4D9]'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-[#4A5D4E] animate-pulse' : 'bg-[#8A867A]'}`} />
          <span>{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
        </button>
      </div>

      <div className="flex-1 p-4 space-y-4">
        {/* Tasks Tabs (Available vs Active) */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#F0EEE6] border border-[#E8E4D9] rounded-2xl">
          <button
            onClick={() => setSubTab('available')}
            className={`py-2.5 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2 ${
              subTab === 'available'
                ? 'bg-[#FFFFFF] text-[#2D342E] shadow-2xs'
                : 'text-[#8A867A] hover:text-[#2D342E]'
            }`}
          >
            <span>Available</span>
            <span className="px-2 py-0.5 rounded-full bg-[#FAEDCD] text-[#7D6B40] text-[10px] font-bold">
              {availableTasks.length}
            </span>
          </button>

          <button
            onClick={() => {
              setSubTab('active');
              if (activeTask) onOpenActiveTask();
            }}
            className={`py-2.5 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2 ${
              subTab === 'active'
                ? 'bg-[#FFFFFF] text-[#2D342E] shadow-2xs'
                : 'text-[#8A867A] hover:text-[#2D342E]'
            }`}
          >
            <span>Active</span>
            <span className="px-2 py-0.5 rounded-full bg-[#E8E4D9] text-[#4A5D4E] text-[10px] font-bold">
              {activeTask ? '1' : '0'}
            </span>
          </button>
        </div>

        {/* Offline notice if offline */}
        {!isOnline && (
          <div className="p-4 bg-[#FAEDCD]/50 rounded-2xl border border-[#E8E4D9] text-xs text-[#7D6B40] flex items-center justify-between">
            <span>You are currently Offline. Turn online to accept new campus delivery tasks.</span>
            <button onClick={onToggleOnline} className="font-semibold underline ml-2 shrink-0">Go Online</button>
          </div>
        )}

        {/* Active Task Banner if exists */}
        {activeTask && subTab === 'available' && (
          <div 
            onClick={onOpenActiveTask}
            className="p-4 bg-[#4A5D4E] text-white rounded-2xl shadow-md cursor-pointer flex items-center justify-between hover:ring-2 hover:ring-[#D4A373] transition border border-[#E8E4D9]/40"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFFFFF]/20 flex items-center justify-center text-[#FAEDCD]">
                <Bike className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#FAEDCD]">
                  Current Order In Progress
                </span>
                <h4 className="font-serif font-semibold text-sm">{activeTask.orderCode} • {activeTask.dropOffLocation}</h4>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#FAEDCD]" />
          </div>
        )}

        {/* Available Tasks List */}
        {subTab === 'available' ? (
          <div className="space-y-3.5">
            {availableTasks.length === 0 ? (
              <div className="bg-[#FFFFFF] rounded-2xl p-8 text-center border border-[#E8E4D9]">
                <Bike className="w-10 h-10 text-[#8A867A] mx-auto mb-2" />
                <p className="font-serif font-semibold text-sm text-[#2D342E]">No new delivery tasks</p>
                <p className="text-xs text-[#8A867A] mt-1">Waiting for fresh kitchen orders...</p>
              </div>
            ) : (
              availableTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-[#FFFFFF] rounded-3xl p-4.5 shadow-xs border border-[#E8E4D9] space-y-3.5 transition hover:shadow-md"
                >
                  {/* Task Header & Payout */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-base text-[#2D342E]">{task.orderCode}</span>
                        <span className="text-[10px] font-semibold text-[#8A867A] bg-[#F0EEE6] border border-[#E8E4D9] px-2 py-0.5 rounded-full">
                          ⚡ {task.estimatedDistance}
                        </span>
                      </div>
                      <p className="text-xs text-[#8A867A] font-medium mt-0.5">{task.itemsSummary}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-xl font-serif font-bold text-[#4A5D4E]">₹{task.payout}</span>
                      <span className="text-[10px] text-[#8A867A] block font-semibold">Earn Payout</span>
                    </div>
                  </div>

                  {/* Route Timeline */}
                  <div className="bg-[#FAF8F3] p-3 rounded-2xl border border-[#E8E4D9] space-y-2 text-xs">
                    {/* Pickup */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center shrink-0 border border-[#E8E4D9]">
                        <Store className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium text-[#2D342E]">Pickup: {task.pickupLocation}</span>
                    </div>

                    {/* Drop */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-[#E8E4D9] text-[#4A5D4E] flex items-center justify-center shrink-0 border border-[#E8E4D9]">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium text-[#2D342E]">Drop: {task.dropOffLocation}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={() => onRejectTask(task.id)}
                      className="py-2.5 px-3 bg-[#F0EEE6] hover:bg-[#E8E4D9] text-[#2D342E] font-semibold text-xs rounded-xl transition border border-[#E8E4D9]"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => onAcceptTask(task.id)}
                      className="py-2.5 px-3 bg-[#4A5D4E] hover:bg-[#3A4D3E] active:bg-[#2D3C30] text-white font-semibold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95"
                    >
                      <span>Accept Order</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          /* Active tab view */
          <div>
            {activeTask ? (
              <div 
                onClick={onOpenActiveTask}
                className="bg-[#FFFFFF] rounded-3xl p-5 border-2 border-[#4A5D4E] shadow-lg cursor-pointer space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="font-serif font-bold text-lg text-[#2D342E]">{activeTask.orderCode}</span>
                  <span className="px-3 py-1 rounded-full bg-[#FAEDCD] text-[#7D6B40] border border-[#E8E4D9] text-xs font-bold uppercase">
                    In Delivery
                  </span>
                </div>
                <p className="text-xs text-[#8A867A] font-medium">{activeTask.itemsSummary}</p>
                <div className="p-3 bg-[#FAF8F3] rounded-xl border border-[#E8E4D9] text-xs space-y-1">
                  <p className="font-semibold text-[#2D342E]">Destination: {activeTask.dropOffLocation}</p>
                  <p className="text-[#8A867A]">Customer: {activeTask.customerName}</p>
                </div>
                <button
                  onClick={onOpenActiveTask}
                  className="w-full py-3 bg-[#4A5D4E] text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Open Active Delivery Navigation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-[#FFFFFF] rounded-2xl p-8 text-center border border-[#E8E4D9]">
                <p className="text-sm font-serif font-semibold text-[#2D342E]">No active delivery in progress</p>
                <p className="text-xs text-[#8A867A] mt-1">Accept a task from the Available tab.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#FFFFFF] border-t border-[#E8E4D9] px-8 py-2.5 flex items-center justify-between z-20 shadow-lg font-sans">
        <button
          onClick={() => onNavigateTab('tasks')}
          className="flex flex-col items-center gap-1 text-[#4A5D4E]"
        >
          <div className="px-3 py-1 bg-[#FAEDCD] text-[#4A5D4E] rounded-full border border-[#E8E4D9]">
            <Bike className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Tasks</span>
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
