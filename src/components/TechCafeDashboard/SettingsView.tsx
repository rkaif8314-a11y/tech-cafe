import React, { useState } from 'react';
import { Settings, Power, Bell, Shield, Clock, Store, Check } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [lateNightActive, setLateNightActive] = useState(true);
  const [autoAcceptOrders, setAutoAcceptOrders] = useState(false);
  const [deliveryRadius, setDeliveryRadius] = useState('All Hostels & Academic Hubs');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5 max-w-3xl font-sans text-[#2D342E]">
      <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8E4D9] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-serif font-semibold text-[#2D342E]">Kitchen Operations & Configuration</h3>
          <p className="text-xs text-[#8A867A]">Configure store visibility, student ordering rules, and thermal printing</p>
        </div>

        {saved && (
          <div className="p-3 bg-[#FAEDCD]/50 border border-[#E8E4D9] rounded-2xl text-[#7D6B40] text-xs flex items-center gap-2 font-semibold animate-in fade-in">
            <Check className="w-4 h-4 text-[#4A5D4E]" />
            <span>Settings saved successfully!</span>
          </div>
        )}

        <div className="space-y-4 text-xs">
          {/* Late Night Window */}
          <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl border border-[#E8E4D9]">
            <div>
              <p className="font-semibold text-sm text-[#2D342E]">Late Night Ordering (10:30 PM - 03:00 AM)</p>
              <p className="text-[#8A867A] mt-0.5">Enables midnight delivery only mode directly to hostel rooms.</p>
            </div>
            <button
              onClick={() => setLateNightActive(!lateNightActive)}
              className={`w-12 h-6 rounded-full transition-colors relative ${lateNightActive ? 'bg-[#4A5D4E]' : 'bg-[#D5CEBF]'}`}
            >
              <span className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${lateNightActive ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          {/* Auto Accept */}
          <div className="flex items-center justify-between p-4 bg-[#FAF8F3] rounded-2xl border border-[#E8E4D9]">
            <div>
              <p className="font-semibold text-sm text-[#2D342E]">Auto-Accept Prepaid Campus UPI Orders</p>
              <p className="text-[#8A867A] mt-0.5">Automatically moves paid orders into kitchen preparation queue.</p>
            </div>
            <button
              onClick={() => setAutoAcceptOrders(!autoAcceptOrders)}
              className={`w-12 h-6 rounded-full transition-colors relative ${autoAcceptOrders ? 'bg-[#4A5D4E]' : 'bg-[#D5CEBF]'}`}
            >
              <span className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${autoAcceptOrders ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          {/* Delivery Region */}
          <div className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#E8E4D9] space-y-2">
            <p className="font-semibold text-sm text-[#2D342E]">Campus Delivery Coverage</p>
            <select
              value={deliveryRadius}
              onChange={(e) => setDeliveryRadius(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E8E4D9] rounded-xl font-medium text-[#2D342E] text-xs focus:outline-hidden"
            >
              <option value="All Hostels & Academic Hubs">All Hostels (Kapila, Kanad, Charaka, Gargi) + Academic Blocks</option>
              <option value="Hostels Only">Hostels Only (Late Night mode)</option>
              <option value="Academic Only">Academic Blocks & Labs Only</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="py-3 px-6 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold text-sm rounded-xl shadow-xs transition active:scale-95"
        >
          Save Kitchen Preferences
        </button>
      </div>
    </div>
  );
};
