import React, { useEffect, useState } from 'react';
import { Smartphone, LayoutDashboard, Bike, ShieldCheck, Maximize2, Minimize2 } from 'lucide-react';
import { UserRole, StudentScreen, AdminTab, DeliveryTab } from '../../types';
import { supabase } from '../../lib/supabaseClient';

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

export const TopPortalSwitcher: React.FC<TopPortalSwitcherProps> = (props) => {
  const {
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
  } = props;
  const [allowedRoles, setAllowedRoles] = useState<UserRole[]>(['student']);

  useEffect(() => {
    let active = true;
    const loadRole = async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return;
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', auth.user.id)
        .maybeSingle();
      if (!active) return;

      const role = profile?.role as UserRole | undefined;
      const roles: UserRole[] = role === 'admin'
        ? ['student', 'kitchen_admin', 'delivery_partner', 'admin']
        : role === 'kitchen_admin'
          ? ['student', 'kitchen_admin']
          : role === 'delivery_partner'
            ? ['student', 'delivery_partner']
            : ['student'];

      setAllowedRoles(roles);
      if (!roles.includes(currentRole)) onChangeRole('student');
    };

    void loadRole();
    return () => {
      active = false;
    };
  }, [currentRole, onChangeRole]);

  const portalButton = (role: UserRole, icon: React.ReactNode, label: string, mobileLabel: string) =>
    !allowedRoles.includes(role) ? null : (
      <button
        type="button"
        onClick={() => onChangeRole(role)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition ${currentRole === role ? 'bg-[#4A5D4E] text-white shadow-xs' : 'text-[#A59E8C] hover:text-white hover:bg-[#323B33]'}`}
      >
        {icon}
        <span className="hidden sm:inline">{label}</span>
        <span className="sm:hidden">{mobileLabel}</span>
      </button>
    );

  return (
    <header className="bg-[#2D342E] text-[#FDFCF7] border-b border-[#3D473E] px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#4A5D4E] flex items-center justify-center font-serif font-bold text-sm text-white">TC</div>
        <h1 className="font-serif font-semibold text-xs sm:text-sm">IIT Bhilai Tech Cafe <span className="text-[10px] bg-[#3D473E] text-[#D4A373] px-1.5 py-0.5 rounded-md ml-1">CAMPUS SUITE</span></h1>
      </div>

      <div className="flex items-center gap-1 bg-[#222823] p-1 rounded-2xl border border-[#3D473E]">
        {portalButton('student', <Smartphone className="w-3.5 h-3.5 text-[#D4A373]" />, 'Student App', 'Student')}
        {portalButton('kitchen_admin', <LayoutDashboard className="w-3.5 h-3.5 text-[#D4A373]" />, 'Kitchen Admin', 'Kitchen')}
        {portalButton('delivery_partner', <Bike className="w-3.5 h-3.5 text-[#D4A373]" />, 'Delivery Partner', 'Delivery')}
        {portalButton('admin', <ShieldCheck className="w-3.5 h-3.5 text-[#D4A373]" />, 'Admin', 'Admin')}
      </div>

      <div className="flex items-center gap-2">
        {currentRole === 'student' && (
          <select value={studentScreen} onChange={(e) => onSelectStudentScreen(e.target.value as StudentScreen)} className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold">
            <option value="verification">Verification & ID Pass</option>
            <option value="home">Home & Menu Browse</option>
            <option value="product_detail">Product Customization</option>
            <option value="checkout">Checkout & UPI Pay</option>
            <option value="tracking">Live Map & Courier Track</option>
            <option value="history">Order History</option>
            <option value="search">Search Food</option>
            <option value="profile">Student Profile</option>
          </select>
        )}
        {currentRole === 'kitchen_admin' && (
          <select value={adminTab} onChange={(e) => onSelectAdminTab(e.target.value as AdminTab)} className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold">
            <option value="orders_cards">Orders Kanban Cards</option>
            <option value="live_queue">Live Queue Table</option>
            <option value="menu">Menu Management</option>
            <option value="analytics">Analytics & Performance</option>
            <option value="inventory">Inventory & Supplies</option>
            <option value="settings">Kitchen Settings</option>
          </select>
        )}
        {currentRole === 'delivery_partner' && (
          <select value={deliveryTab} onChange={(e) => onSelectDeliveryTab(e.target.value as DeliveryTab)} className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold">
            <option value="tasks">Available Tasks</option>
            <option value="active_delivery">Active Delivery Route</option>
            <option value="earnings">Daily Earnings</option>
            <option value="profile">Partner Profile</option>
          </select>
        )}
        {currentRole !== 'kitchen_admin' && <button type="button" onClick={onToggleDeviceFrame} className="p-1.5 rounded-xl border border-[#4E5B4F] bg-[#D4A373] text-[#2D342E]" title="Toggle Smartphone Frame">{useDeviceFrame ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}</button>}
      </div>
    </header>
  );
};
