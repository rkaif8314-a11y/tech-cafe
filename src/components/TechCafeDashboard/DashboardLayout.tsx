import React from 'react';
import { 
  ShoppingBag, 
  ListOrdered, 
  UtensilsCrossed, 
  BarChart3, 
  Layers, 
  Settings, 
  Store, 
  Flame,
  ChefHat,
  Bell,
  Power
} from 'lucide-react';
import { AdminTab, Order } from '../../types';

interface DashboardLayoutProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  orders: Order[];
  children: React.ReactNode;
  isKitchenOpen: boolean;
  onToggleKitchen: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  currentTab,
  onSelectTab,
  orders,
  children,
  isKitchenOpen,
  onToggleKitchen,
}) => {
  const newOrdersCount = orders.filter(o => o.status === 'new').length;
  const preparingOrdersCount = orders.filter(o => o.status === 'preparing').length;

  const navItems = [
    { id: 'orders_cards', label: 'Order Cards (Kanban)', icon: ShoppingBag, badge: newOrdersCount > 0 ? newOrdersCount : undefined },
    { id: 'live_queue', label: 'Live Kitchen Queue', icon: ListOrdered, badge: (newOrdersCount + preparingOrdersCount) || undefined },
    { id: 'menu', label: 'Menu Management', icon: UtensilsCrossed },
    { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
    { id: 'inventory', label: 'Inventory & Stocks', icon: Layers },
    { id: 'settings', label: 'Kitchen Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#FDFCF7] flex flex-col lg:flex-row text-[#2D342E] font-sans">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-[#FFFFFF] border-r border-[#E8E4D9] flex flex-col justify-between shrink-0 shadow-xs">
        {/* Brand Header */}
        <div>
          <div className="p-5 border-b border-[#E8E4D9] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#4A5D4E] text-white flex items-center justify-center shadow-xs">
                <ChefHat className="w-6 h-6 text-[#FAEDCD]" />
              </div>
              <div>
                <h1 className="font-serif font-bold text-base text-[#2D342E] leading-tight">Tech Cafe</h1>
                <p className="text-xs font-medium text-[#7D6B40]">IIT Bhilai Kitchen</p>
              </div>
            </div>

            {/* Kitchen Status Dot */}
            <div className="flex items-center gap-1.5 bg-[#FAEDCD] text-[#7D6B40] border border-[#E8E4D9] px-2 py-0.5 rounded-full text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#4A5D4E] animate-ping" />
              <span>LIVE</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="p-3 space-y-1">
            <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8A867A]">
              Kitchen Console
            </p>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id as AdminTab)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-semibold text-sm transition text-left ${
                    isActive
                      ? 'bg-[#4A5D4E] text-white shadow-xs'
                      : 'text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#FAEDCD]' : 'text-[#8A867A]'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-[#FAEDCD] text-[#7D6B40]'
                          : 'bg-[#FAEDCD] text-[#7D6B40]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Admin Profile */}
        <div className="p-4 border-t border-[#E8E4D9] bg-[#FAF8F3]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center font-serif font-bold text-xs border border-[#E8E4D9]">
                AU
              </div>
              <div>
                <p className="font-semibold text-xs text-[#2D342E] leading-tight">Admin User</p>
                <p className="text-[11px] text-[#8A867A] font-medium">Head Chef & Manager</p>
              </div>
            </div>

            <button
              onClick={onToggleKitchen}
              className={`p-2 rounded-xl border transition ${
                isKitchenOpen
                  ? 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9] hover:bg-[#FAEDCD]/80'
                  : 'bg-[#B85D43]/10 text-[#B85D43] border-[#B85D43]/20 hover:bg-[#B85D43]/20'
              }`}
              title={isKitchenOpen ? 'Kitchen Accepting Orders' : 'Kitchen Paused'}
            >
              <Power className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[10px] text-[#8A867A] font-medium text-center">
            IIT Bhilai Kutelabhata Campus v2.4
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top bar for mobile / tablet */}
        <header className="bg-[#FFFFFF] border-b border-[#E8E4D9] px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-serif font-semibold text-[#2D342E] capitalize">
              {currentTab.replace('_', ' ')}
            </h2>
            <p className="text-xs text-[#8A867A]">
              Real-time terminal for IIT Bhilai Tech Cafe operations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#F0EEE6] rounded-xl text-xs font-semibold text-[#2D342E] border border-[#E8E4D9]">
              <span className="w-2 h-2 rounded-full bg-[#4A5D4E]" />
              <span>Campus Orders Online</span>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 bg-[#FDFCF7]">
          {children}
        </div>
      </main>
    </div>
  );
};
