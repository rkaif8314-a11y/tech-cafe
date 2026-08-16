import React, { useState } from 'react';
import { Layers, AlertTriangle, Plus, Check, RefreshCw } from 'lucide-react';

interface StockItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  unit: string;
  threshold: number;
  status: 'optimal' | 'low' | 'critical';
}

export const InventoryView: React.FC = () => {
  const [stocks, setStocks] = useState<StockItem[]>([
    { id: 'st-1', name: 'Burger Buns (Sesame)', category: 'Bakery', currentStock: 80, unit: 'pcs', threshold: 30, status: 'optimal' },
    { id: 'st-2', name: 'Paneer Blocks', category: 'Dairy', currentStock: 12, unit: 'kg', threshold: 15, status: 'low' },
    { id: 'st-3', name: 'Cheese Slices', category: 'Dairy', currentStock: 150, unit: 'slices', threshold: 50, status: 'optimal' },
    { id: 'st-4', name: 'Coffee Beans (Arabica)', category: 'Beverage', currentStock: 4, unit: 'kg', threshold: 5, status: 'low' },
    { id: 'st-5', name: 'Maggi Noodles (Packets)', category: 'Instant', currentStock: 220, unit: 'packs', threshold: 60, status: 'optimal' },
    { id: 'st-6', name: 'Mayonnaise & Peri Sauces', category: 'Condiments', currentStock: 2, unit: 'jars', threshold: 6, status: 'critical' },
  ]);

  const handleRestock = (id: string) => {
    setStocks(stocks.map(item => {
      if (item.id === id) {
        return { ...item, currentStock: item.currentStock + 25, status: 'optimal' };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-5 font-sans text-[#2D342E]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#FFFFFF] p-4 rounded-3xl border border-[#E8E4D9] shadow-xs">
        <div>
          <h3 className="text-lg font-serif font-semibold text-[#2D342E]">Inventory & Kitchen Stock Levels</h3>
          <p className="text-xs text-[#8A867A]">Monitor raw supplies and automated re-ordering thresholds</p>
        </div>

        <button 
          onClick={() => alert('Stock audit log downloaded.')}
          className="px-4 py-2 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white text-xs font-semibold rounded-xl transition shadow-xs"
        >
          Export Stock Audit
        </button>
      </div>

      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E8E4D9] overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E8E4D9] flex items-center justify-between bg-[#FAF8F3]">
          <span className="font-serif font-semibold text-sm text-[#2D342E]">Tracked Kitchen Ingredients ({stocks.length})</span>
          <span className="text-xs text-[#7D6B40] font-semibold flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-[#D4A373]" />
            2 Items Need Restock
          </span>
        </div>

        <div className="divide-y divide-[#E8E4D9]">
          {stocks.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[#FAF8F3]/60 transition">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  item.status === 'optimal' ? 'bg-[#4A5D4E]' : item.status === 'low' ? 'bg-[#D4A373]' : 'bg-[#B85D43] animate-ping'
                }`} />
                <div>
                  <h4 className="font-semibold text-sm text-[#2D342E]">{item.name}</h4>
                  <span className="text-xs text-[#8A867A]">{item.category} • Min Threshold: {item.threshold} {item.unit}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="font-serif font-bold text-base text-[#2D342E]">{item.currentStock} {item.unit}</span>
                  <span className={`text-[10px] uppercase font-bold block ${
                    item.status === 'optimal' ? 'text-[#4A5D4E]' : item.status === 'low' ? 'text-[#7D6B40]' : 'text-[#B85D43]'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <button
                  onClick={() => handleRestock(item.id)}
                  className="px-3 py-1.5 bg-[#F0EEE6] hover:bg-[#E8E4D9] text-[#2D342E] text-xs font-semibold rounded-xl transition active:scale-95 border border-[#E8E4D9]"
                >
                  + Add Stock
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
