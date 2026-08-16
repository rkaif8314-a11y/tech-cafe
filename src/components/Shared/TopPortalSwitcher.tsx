import React from 'react';
import { 
  Smartphone, 
  LayoutDashboard, 
  Bike, 
  ShieldCheck, 
  Sparkles,
  Layers,
  Maximize2,
  Minimize2,
  ChevronDown
} from 'lucide-react';
import { UserRole, StudentScreen, AdminTab, DeliveryTab } from '../../types';

interface TopPortalSwitcherProps {
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  studentScreen: StudentScreen;
  onSelectStudentScreen: (screen: StudentScreen) => void;
  adminTab: AdminTab;
  onSelectAdminTab: (tab: AdminTab) => void;
  deliveryTab: DeliveryTab;
  onSelectDeliveryTab: (tab: DeliveryTab) => void;
  useDeviceFrame: boolean;
  onToggleDeviceFrame: () => void;
}

export const TopPortalSwitcher: React.FC<TopPortalSwitcherProps> = ({
  currentRole,
  onChangeRole,
  studentScreen,
  onSelectStudentScreen,
  adminTab,
  onSelectAdminTab,
  deliveryTab,
  onSelectDeliveryTab,
  useDeviceFrame,
  onToggleDeviceFrame,
}) => {
  return (
    <header className="bg-[#2D342E] text-[#FDFCF7] border-b border-[#3D473E] px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50 shadow-sm">
      {/* Brand & Active System Indicator */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#4A5D4E] flex items-center justify-center font-serif font-bold text-sm text-white shadow-xs">
          TC
        </div>
        <div>
          <h1 className="font-serif font-semibold text-xs sm:text-sm tracking-tight text-[#FDFCF7] flex items-center gap-1.5">
            <span>IIT Bhilai Tech Cafe</span>
            <span className="text-[10px] bg-[#3D473E] text-[#D4A373] font-sans uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md border border-[#4E5B4F]">
              Campus Suite
            </span>
          </h1>
        </div>
      </div>

      {/* Primary Role Portals Switcher */}
      <div className="flex items-center gap-1 bg-[#222823] p-1 rounded-2xl border border-[#3D473E] shadow-inner">
        {/* Student App */}
        <button
          onClick={() => onChangeRole('student')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition ${
            currentRole === 'student'
              ? 'bg-[#4A5D4E] text-white shadow-xs'
              : 'text-[#A59E8C] hover:text-white hover:bg-[#323B33]'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-[#D4A373]" />
          <span className="hidden sm:inline">Student App</span>
          <span className="sm:hidden">Student</span>
        </button>

        {/* Kitchen Dashboard */}
        <button
          onClick={() => onChangeRole('kitchen_admin')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition ${
            currentRole === 'kitchen_admin'
              ? 'bg-[#4A5D4E] text-white shadow-xs'
              : 'text-[#A59E8C] hover:text-white hover:bg-[#323B33]'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5 text-[#D4A373]" />
          <span className="hidden sm:inline">Kitchen Admin</span>
          <span className="sm:hidden">Kitchen</span>
        </button>

        {/* Delivery Partner */}
        <button
          onClick={() => onChangeRole('delivery_partner')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition ${
            currentRole === 'delivery_partner'
              ? 'bg-[#4A5D4E] text-white shadow-xs'
              : 'text-[#A59E8C] hover:text-white hover:bg-[#323B33]'
          }`}
        >
          <Bike className="w-3.5 h-3.5 text-[#D4A373]" />
          <span className="hidden sm:inline">Delivery Partner</span>
          <span className="sm:hidden">Delivery</span>
        </button>
      </div>

      {/* Screen / Sub-View Quick Selector for fast inspection of every UI design */}
      <div className="flex items-center gap-2">
        {currentRole === 'student' && (
          <div className="flex items-center gap-1.5 text-xs text-[#E8E4D9]">
            <span className="hidden md:inline font-medium text-[#A59E8C] uppercase tracking-wider text-[10px]">View:</span>
            <select
              value={studentScreen}
              onChange={(e) => onSelectStudentScreen(e.target.value as StudentScreen)}
              className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold focus:outline-hidden cursor-pointer"
            >
              <option value="verification">Verification & ID Pass</option>
              <option value="home">Home & Menu Browse</option>
              <option value="product_detail">Product Customization</option>
              <option value="checkout">Checkout & UPI Pay</option>
              <option value="tracking">Live Map & Courier Track</option>
              <option value="history">Order History</option>
              <option value="search">Search Food</option>
              <option value="profile">Student Profile</option>
            </select>
          </div>
        )}

        {currentRole === 'kitchen_admin' && (
          <div className="flex items-center gap-1.5 text-xs text-[#E8E4D9]">
            <span className="hidden md:inline font-medium text-[#A59E8C] uppercase tracking-wider text-[10px]">Tab:</span>
            <select
              value={adminTab}
              onChange={(e) => onSelectAdminTab(e.target.value as AdminTab)}
              className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold focus:outline-hidden cursor-pointer"
            >
              <option value="orders_cards">Orders Kanban Cards</option>
              <option value="live_queue">Live Queue Table</option>
              <option value="menu">Menu Management</option>
              <option value="analytics">Analytics & Performance</option>
              <option value="inventory">Inventory & Supplies</option>
              <option value="settings">Kitchen Settings</option>
            </select>
          </div>
        )}

        {currentRole === 'delivery_partner' && (
          <div className="flex items-center gap-1.5 text-xs text-[#E8E4D9]">
            <span className="hidden md:inline font-medium text-[#A59E8C] uppercase tracking-wider text-[10px]">View:</span>
            <select
              value={deliveryTab}
              onChange={(e) => onSelectDeliveryTab(e.target.value as DeliveryTab)}
              className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold focus:outline-hidden cursor-pointer"
            >
              <option value="tasks">Available Tasks</option>
              <option value="active_delivery">Active Delivery Route</option>
              <option value="earnings">Daily Earnings</option>
              <option value="profile">Partner Profile</option>
            </select>
          </div>
        )}

        {/* Mobile Device Frame Toggle (for mobile portals) */}
        {currentRole !== 'kitchen_admin' && (
          <button
            onClick={onToggleDeviceFrame}
            className={`p-1.5 rounded-xl border text-xs font-medium transition flex items-center gap-1 ${
              useDeviceFrame
                ? 'bg-[#D4A373] text-[#2D342E] border-[#E5B299]'
                : 'bg-[#3D473E] text-[#E8E4D9] border-[#4E5B4F] hover:text-white'
            }`}
            title="Toggle Smartphone Frame Mockup"
          >
            {useDeviceFrame ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden lg:inline text-[11px]">{useDeviceFrame ? 'Frame: ON' : 'Full Width'}</span>
          </button>
        )}
      </div>
    </header>
  );
};

