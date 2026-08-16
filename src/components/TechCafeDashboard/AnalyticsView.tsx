import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  ShoppingBag, 
  MapPin, 
  Flame, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles,
  PieChart,
  BarChart2
} from 'lucide-react';
import { CampusMap } from '../Shared/CampusMap';

export const AnalyticsView: React.FC = () => {
  const [dateRange, setDateRange] = useState('Last 7 Days');
  const [showMapModal, setShowMapModal] = useState(false);

  const hourlyTrends = [
    { hour: '8 AM', orders: 12, label: 'Breakfast' },
    { hour: '12 PM', orders: 48, label: 'Lunch Peak' },
    { hour: '4 PM', orders: 28, label: 'Snacks' },
    { hour: '8 PM', orders: 62, label: 'Dinner' },
    { hour: '11 PM', orders: 89, label: 'Late Night' },
    { hour: '1 AM', orders: 54, label: 'Midnight' },
  ];

  const topItems = [
    { name: 'Veg Maharaja Burger', count: 142, revenue: '₹18,318', percent: 85 },
    { name: 'Cold Coffee w/ Ice Cream', count: 110, revenue: '₹8,800', percent: 70 },
    { name: 'Paneer Tikka Wrap', count: 85, revenue: '₹10,115', percent: 55 },
    { name: 'Late Night Masala Maggi', count: 76, revenue: '₹3,420', percent: 48 },
  ];

  const hostelBreakdown = [
    { name: 'Hostel Kapila (BH-1)', share: '42%', count: 144, color: 'bg-[#4A5D4E]' },
    { name: 'Hostel Kanad (BH-2)', share: '28%', count: 96, color: 'bg-[#D4A373]' },
    { name: 'Hostel Charaka (BH-3)', share: '18%', count: 62, color: 'bg-[#7D6B40]' },
    { name: 'Academic Blocks & Labs', share: '12%', count: 40, color: 'bg-[#354037]' },
  ];

  return (
    <div className="space-y-6 font-sans text-[#2D342E]">
      {/* Header with Date Range */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#FFFFFF] p-4 rounded-3xl border border-[#E8E4D9] shadow-xs">
        <div>
          <h3 className="text-lg font-serif font-semibold text-[#2D342E]">Analytics & Performance Overview</h3>
          <p className="text-xs text-[#8A867A]">Live operational data for IIT Bhilai Tech Cafe</p>
        </div>

        <div className="flex items-center gap-2">
          {['Today', 'Last 7 Days', 'This Month'].map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                dateRange === range
                  ? 'bg-[#4A5D4E] text-white shadow-2xs'
                  : 'bg-[#F0EEE6] text-[#8A867A] hover:bg-[#E8E4D9] hover:text-[#2D342E]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Total Orders */}
        <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#E8E4D9] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#8A867A] uppercase tracking-wider block">
              Total Orders
            </span>
            <span className="text-3xl font-serif font-bold text-[#2D342E] mt-1 block">342</span>
            <span className="text-xs font-semibold text-[#4A5D4E] flex items-center gap-0.5 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +12% vs last week
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Revenue */}
        <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#E8E4D9] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#8A867A] uppercase tracking-wider block">
              Gross Revenue
            </span>
            <span className="text-3xl font-serif font-bold text-[#4A5D4E] mt-1 block">₹24.5k</span>
            <span className="text-xs font-semibold text-[#4A5D4E] flex items-center gap-0.5 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +8% vs last week
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#E8E4D9] text-[#4A5D4E] flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Avg Prep Time */}
        <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#E8E4D9] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#8A867A] uppercase tracking-wider block">
              Avg Kitchen Prep Time
            </span>
            <span className="text-3xl font-serif font-bold text-[#2D342E] mt-1 block">14m</span>
            <span className="text-xs font-semibold text-[#4A5D4E] flex items-center gap-0.5 mt-1">
              <ArrowDownRight className="w-3.5 h-3.5" />
              -2m prep speed improvement
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F0EEE6] text-[#2D342E] flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Grid for Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Volume Trends (2 Cols) */}
        <div className="lg:col-span-2 bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8E4D9] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-serif font-semibold text-base text-[#2D342E]">Order Volume by Peak Hours</h4>
              <p className="text-xs text-[#8A867A]">Midnight surge noticeable between 10 PM - 2 AM</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-[#7D6B40] bg-[#FAEDCD] border border-[#E8E4D9] px-2.5 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Late Night Rush</span>
            </div>
          </div>

          {/* Hourly Trend Bar Columns */}
          <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-[#E8E4D9]">
            {hourlyTrends.map((bar, idx) => {
              const heightPercent = (bar.orders / 90) * 100;
              const isPeak = bar.orders >= 80;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] font-bold text-[#2D342E] opacity-0 group-hover:opacity-100 transition">
                    {bar.orders}
                  </span>
                  <div
                    className={`w-full max-w-[48px] rounded-t-xl transition-all duration-500 ${
                      isPeak
                        ? 'bg-gradient-to-t from-[#4A5D4E] to-[#D4A373] shadow-xs'
                        : 'bg-[#E8E4D9] group-hover:bg-[#D5CEBF]'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-[11px] font-semibold text-[#8A867A] whitespace-nowrap">
                    {bar.hour}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Delivery vs Pickup Share */}
          <div className="pt-2">
            <div className="flex justify-between text-xs font-semibold text-[#2D342E] mb-1.5">
              <span>Delivery vs Pickup Ratio</span>
              <span className="text-[#8A867A]">65% Delivery (222) • 35% Pickup (120)</span>
            </div>
            <div className="w-full h-3 bg-[#F0EEE6] rounded-full overflow-hidden flex border border-[#E8E4D9]/60">
              <div className="bg-[#4A5D4E] h-full" style={{ width: '65%' }} />
              <div className="bg-[#D4A373] h-full" style={{ width: '35%' }} />
            </div>
          </div>
        </div>

        {/* Top Selling Items (1 Col) */}
        <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8E4D9] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h4 className="font-serif font-semibold text-base text-[#2D342E] mb-1">Top Selling Items</h4>
            <p className="text-xs text-[#8A867A] mb-4">Ranked by total volume ordered</p>

            <div className="space-y-3.5">
              {topItems.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#2D342E] truncate max-w-[160px]">{item.name}</span>
                    <span className="text-[#8A867A]">{item.count} orders</span>
                  </div>
                  <div className="w-full h-2 bg-[#F0EEE6] rounded-full overflow-hidden border border-[#E8E4D9]/40">
                    <div
                      className="bg-[#4A5D4E] h-full rounded-full"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-[#FAEDCD]/40 rounded-2xl border border-[#E8E4D9] text-[11px] text-[#7D6B40] font-medium">
            💡 Insight: Maharaja Burger & Cold Coffee are ordered together in 42% of late night carts.
          </div>
        </div>
      </div>

      {/* Hostel Delivery Destinations */}
      <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8E4D9] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="font-serif font-semibold text-base text-[#2D342E]">Delivery Destinations by Hostel</h4>
            <p className="text-xs text-[#8A867A]">Distribution of hostel rider drops across campus</p>
          </div>
          <button
            onClick={() => setShowMapModal(true)}
            className="px-4 py-2 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white text-xs font-semibold rounded-xl transition flex items-center gap-1.5 w-fit shadow-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-[#FAEDCD]" />
            <span>View Detailed Campus Heatmap</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {hostelBreakdown.map((hostel, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E8E4D9]">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-3 h-3 rounded-full ${hostel.color}`} />
                <span className="text-xs font-semibold text-[#2D342E]">{hostel.name}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-serif font-bold text-[#2D342E]">{hostel.share}</span>
                <span className="text-xs text-[#8A867A]">{hostel.count} drops</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Heatmap Modal */}
      {showMapModal && (
        <div className="fixed inset-0 z-50 bg-[#2D342E]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 border border-[#E8E4D9]">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-semibold text-base text-[#2D342E]">IIT Bhilai Campus Delivery Heatmap</h3>
              <button
                onClick={() => setShowMapModal(false)}
                className="p-1 rounded-full text-[#8A867A] hover:text-[#2D342E] font-bold"
              >
                ✕
              </button>
            </div>

            <div className="h-80 w-full rounded-2xl overflow-hidden border border-[#E8E4D9]">
              <CampusMap origin="Tech Cafe Kitchen" destination="Hostel Kapila & Kanad" />
            </div>

            <p className="text-xs text-[#8A867A] text-center">
              Active routes show rider paths between Tech Cafe Kitchen and Hostels.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
