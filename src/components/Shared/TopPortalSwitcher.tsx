import React, { useEffect, useState } from 'react';
import { Smartphone, LayoutDashboard, Bike, Maximize2, Minimize2 } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../../firebase';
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
  const [allowedRoles, setAllowedRoles] = useState<UserRole[]>(['student']);

  useEffect(() => {
    let active = true;
    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        if (active) setAllowedRoles(['student']);
        return;
      }

      try {
        const snapshot = await getDoc(doc(db, 'profiles', user.uid));
        const role = snapshot.exists() ? (snapshot.data().role as UserRole | undefined) : 'student';

        // Only an authenticated kitchen admin is allowed to switch between
        // all three portals. Students and delivery partners stay in their own portal.
        const roles: UserRole[] = role === 'kitchen_admin'
          ? ['student', 'kitchen_admin', 'delivery_partner']
          : role === 'delivery_partner'
            ? ['delivery_partner']
            : ['student'];

        if (!active) return;
        setAllowedRoles(roles);
        if (!roles.includes(currentRole)) onChangeRole(roles[0]);
      } catch (error) {
        console.warn('Could not load Firebase role:', error);
        if (active) setAllowedRoles(['student']);
      }
    });
  }, [currentRole, onChangeRole]);

  const portalButton = (
    role: UserRole,
    icon: React.ReactNode,
    label: string,
    mobileLabel: string,
  ) => !allowedRoles.includes(role) ? null : (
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

  const isAdmin = allowedRoles.includes('kitchen_admin');

  return (
    <header className="bg-[#2D342E] text-[#FDFCF7] border-b border-[#3D473E] px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#4A5D4E] flex items-center justify-center font-serif font-bold text-sm text-white">TC</div>
        <h1 className="font-serif font-semibold text-xs sm:text-sm">
          IIT Bhilai Tech Cafe <span className="text-[10px] bg-[#3D473E] text-[#D4A373] px-1.5 py-0.5 rounded-md ml-1">CAMPUS SUITE</span>
        </h1>
      </div>

      {isAdmin && (
        <div className="flex items-center gap-1 bg-[#222823] p-1 rounded-2xl border border-[#3D473E]" aria-label="Admin portal switcher">
          {portalButton('student', <Smartphone className="w-3.5 h-3.5 text-[#D4A373]" />, 'Student App', 'Student')}
          {portalButton('kitchen_admin', <LayoutDashboard className="w-3.5 h-3.5 text-[#D4A373]" />, 'Kitchen Admin', 'Admin')}
          {portalButton('delivery_partner', <Bike className="w-3.5 h-3.5 text-[#D4A373]" />, 'Delivery Partner', 'Delivery')}
        </div>
      )}

      <div className="flex items-center gap-2 ml-auto">
        {currentRole === 'student' && (
          <select value={studentScreen} onChange={(e) => onSelectStudentScreen(e.target.value as StudentScreen)} className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold max-w-[190px]">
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
          <select value={adminTab} onChange={(e) => onSelectAdminTab(e.target.value as AdminTab)} className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold max-w-[190px]">
            <option value="orders_cards">Orders Kanban Cards</option>
            <option value="live_queue">Live Queue Table</option>
            <option value="menu">Menu Management</option>
            <option value="analytics">Analytics & Performance</option>
            <option value="inventory">Inventory & Supplies</option>
            <option value="settings">Kitchen Settings</option>
          </select>
        )}
        {currentRole === 'delivery_partner' && (
          <select value={deliveryTab} onChange={(e) => onSelectDeliveryTab(e.target.value as DeliveryTab)} className="bg-[#3D473E] border border-[#4E5B4F] text-[#FDFCF7] px-2.5 py-1 rounded-xl text-xs font-semibold max-w-[190px]">
            <option value="tasks">Available Tasks</option>
            <option value="active_delivery">Active Delivery Route</option>
            <option value="earnings">Daily Earnings</option>
            <option value="profile">Partner Profile</option>
          </select>
        )}
        <button type="button" onClick={onToggleDeviceFrame} className="p-1.5 rounded-xl border border-[#4E5B4F] bg-[#D4A373] text-[#2D342E]" title="Responsive web layout">
          {useDeviceFrame ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  );
};
