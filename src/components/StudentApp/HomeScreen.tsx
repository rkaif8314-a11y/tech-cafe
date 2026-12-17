import React, { useState } from 'react';
import { 
  MapPin, 
  Bell, 
  Search, 
  Plus, 
  Star, 
  Home, 
  ShoppingBag, 
  User, 
  Flame, 
  UtensilsCrossed, 
  Coffee, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { MenuItem, CartItem, StudentScreen } from '../../types';

interface HomeScreenProps {
  menuItems: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  cart: CartItem[];
  currentScreen: StudentScreen;
  onNavigate: (screen: StudentScreen) => void;
  onOpenLocationSelector?: () => void;
  selectedLocation: string;
}

const CATEGORIES = [
  { id: 'Burgers', label: 'Burgers', icon: '🍔' },
  { id: 'Pizza', label: 'Pizza', icon: '🍕' },
  { id: 'Maggi', label: 'Maggi', icon: '🍜' },
  { id: 'Momos', label: 'Momos', icon: '🥟' },
  { id: 'Coffee', label: 'Coffee', icon: '☕' },
  { id: 'Combos', label: 'Combos', icon: '🍱' },
  { id: 'Desserts', label: 'Desserts', icon: '🍰' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  menuItems,
  onSelectItem,
  cart,
  currentScreen,
  onNavigate,
  selectedLocation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between w-full md:max-w-6xl mx-auto relative font-sans text-[#2D342E] pb-20">
      {/* Top Header Location & Notifications */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between bg-[#FDFCF7]/90 backdrop-blur-md sticky top-0 z-20 border-b border-[#E8E4D9]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FAEDCD] text-[#7D6B40] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-serif font-semibold text-sm text-[#2D342E] leading-tight">IIT Bhilai Tech Cafe</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8A867A]" />
            </div>
            <p className="text-[11px] font-medium text-[#8A867A] truncate max-w-[200px]">
              {selectedLocation || 'Hostel 1, Block A'}
            </p>
          </div>
        </div>

        <button 
          onClick={() => onNavigate('history')}
          className="relative p-2 rounded-full hover:bg-[#F0EEE6] text-[#2D342E] transition"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-[#2D342E]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D4A373] ring-2 ring-[#FDFCF7]" />
        </button>
      </div>

      <div className="flex-1 px-4 pt-3 space-y-4">
        {/* Search Bar */}
        <div 
          onClick={() => onNavigate('search')}
          className="relative flex items-center bg-[#FFFFFF] rounded-full px-4 py-3 shadow-xs border border-[#E8E4D9] cursor-pointer hover:border-[#4A5D4E]/60 transition"
        >
          <Search className="w-4 h-4 text-[#8A867A] mr-2.5 shrink-0" />
          <input
            type="text"
            placeholder="Search for food, coffee..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#2D342E] placeholder:text-[#8A867A] focus:outline-hidden"
          />
        </div>

        {/* Promo Carousel Banners */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pt-1 pb-1 -mx-4 px-4 snap-x">
          {/* Banner 1: Late Night Specials */}
          <div className="min-w-[280px] sm:min-w-[320px] rounded-3xl bg-gradient-to-r from-[#4A5D4E] via-[#566D5B] to-[#3D473E] text-white p-4.5 shadow-sm flex flex-col justify-between shrink-0 snap-center relative overflow-hidden border border-[#5E7262]">
            <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-white/10 rounded-full blur-xs pointer-events-none" />
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Flame className="w-4 h-4 text-[#D4A373] fill-[#D4A373]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FAEDCD]">Midnight Cravings</span>
              </div>
              <h3 className="text-lg font-serif font-semibold leading-tight">Late Night Specials</h3>
              <p className="text-xs text-[#E8E4D9] mt-0.5">Up to 30% off after 10 PM</p>
            </div>
            <div className="mt-3.5 flex items-center justify-between">
              <button 
                onClick={() => setSelectedCategory('Burgers')}
                className="px-4 py-1.5 bg-[#FDFCF7] text-[#4A5D4E] hover:bg-[#FAF8F3] font-semibold text-xs rounded-full shadow-xs transition active:scale-95"
              >
                Explore
              </button>
              <span className="text-[10px] text-[#E8E4D9] font-medium">Valid for Hostel Delivery</span>
            </div>
          </div>

          {/* Banner 2: Bhilai Bites Special */}
          <div className="min-w-[280px] sm:min-w-[320px] rounded-3xl bg-gradient-to-r from-[#7D6B40] via-[#8C7A4E] to-[#6A5A35] text-white p-4.5 shadow-sm flex flex-col justify-between shrink-0 snap-center relative overflow-hidden border border-[#968456]">
            <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-white/10 rounded-full blur-xs pointer-events-none" />
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4 text-[#FAEDCD]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FAEDCD]">Campus Pass Perk</span>
              </div>
              <h3 className="text-lg font-serif font-semibold leading-tight">Bhilai Quick Bites</h3>
              <p className="text-xs text-[#FAEDCD] mt-0.5">Free delivery to all campus hostels</p>
            </div>
            <div className="mt-3.5 flex items-center justify-between">
              <button 
                onClick={() => setSelectedCategory('Combos')}
                className="px-4 py-1.5 bg-[#FDFCF7] text-[#7D6B40] hover:bg-[#FAF8F3] font-semibold text-xs rounded-full shadow-xs transition active:scale-95"
              >
                Order Now
              </button>
              <span className="text-[10px] text-[#FAEDCD] font-medium">⚡ Avg. 12 mins</span>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-serif font-semibold text-[#2D342E]">Categories</h3>
            {selectedCategory !== 'All' && (
              <button
                onClick={() => setSelectedCategory('All')}
                className="text-xs font-semibold text-[#4A5D4E] hover:underline"
              >
                Show All
              </button>
            )}
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(isSelected ? 'All' : cat.id)}
                  className="flex flex-col items-center gap-1.5 shrink-0 group focus:outline-hidden"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl transition shadow-xs ${
                      isSelected
                        ? 'bg-[#4A5D4E] text-white ring-2 ring-[#4A5D4E] ring-offset-2 scale-105'
                        : 'bg-[#F0EEE6] text-[#2D342E] group-hover:bg-[#E8E4D9]'
                    }`}
                  >
                    <span>{cat.icon}</span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-[#4A5D4E]' : 'text-[#8A867A] group-hover:text-[#2D342E]'
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Popular Near You Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-serif font-semibold text-[#2D342E]">Popular Near You</h3>
            <button 
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-semibold text-[#4A5D4E] hover:text-[#3A4D3E]"
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-xs border border-[#E8E4D9] cursor-pointer hover:shadow-sm transition active:scale-[0.99] group"
              >
                {/* Food Image Banner */}
                <div className="relative h-44 w-full bg-[#F5F2EA] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Rating Tag (Top Left) */}
                  <div className="absolute top-2.5 left-2.5 bg-[#FDFCF7]/90 backdrop-blur-xs px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1 text-xs font-semibold text-[#2D342E] border border-[#E8E4D9]/60">
                    <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                    <span>{item.rating}</span>
                  </div>

                  {/* Veg / Non-Veg Indicator (Top Right) */}
                  <div className="absolute top-2.5 right-2.5 bg-[#FDFCF7]/90 backdrop-blur-xs p-1.5 rounded-md shadow-xs flex items-center justify-center border border-[#E8E4D9]/60">
                    <div
                      className={`w-3.5 h-3.5 border-2 rounded-xs flex items-center justify-center ${
                        item.isVeg ? 'border-[#4A5D4E]' : 'border-[#B85D43]'
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.isVeg ? 'bg-[#4A5D4E]' : 'bg-[#B85D43]'
                        }`}
                      />
                    </div>
                  </div>

                  {item.isBestSeller && (
                    <div className="absolute bottom-2.5 left-2.5 bg-[#2D342E]/90 backdrop-blur-xs text-[#FAEDCD] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-[#3D473E]">
                      BEST SELLER
                    </div>
                  )}
                </div>

                {/* Details Footer */}
                <div className="p-3.5">
                  <h4 className="font-serif font-semibold text-base text-[#2D342E] group-hover:text-[#4A5D4E] transition">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#8A867A] line-clamp-1 mt-0.5">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-serif font-bold text-[#2D342E]">₹{item.price}</span>
                      <span className="text-[11px] text-[#8A867A] font-medium">student price</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="w-8 h-8 rounded-full bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white flex items-center justify-center shadow-xs transition active:scale-90"
                      aria-label={`Customize or add ${item.name}`}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Cart Bar if cart has items */}
      {cart.length > 0 && currentScreen === 'home' && (
        <div className="fixed bottom-20 left-4 right-4 w-full md:max-w-6xl mx-auto z-30 animate-in slide-in-from-bottom-3 duration-200">
          <button
            onClick={() => onNavigate('checkout')}
            className="w-full bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white p-3.5 rounded-2xl shadow-lg flex items-center justify-between font-semibold text-sm transition active:scale-98"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">
                {totalCartCount}
              </span>
              <span>View Cart & Checkout</span>
            </div>
            <span>
              ₹{cart.reduce((sum, ci) => sum + (ci.item.price + ci.selectedCustomizations.reduce((acc, c) => acc + c.price, 0)) * ci.quantity, 0)} →
            </span>
          </button>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 w-full md:max-w-6xl mx-auto bg-[#FDFCF7] border-t border-[#E8E4D9] px-6 py-2 flex items-center justify-between z-20 shadow-sm">
        <button
          onClick={() => onNavigate('home')}
          className="flex flex-col items-center gap-1 text-[#4A5D4E] focus:outline-hidden"
        >
          <div className="px-3 py-1 bg-[#FAEDCD] rounded-full flex items-center justify-center text-[#7D6B40]">
            <Home className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold">Home</span>
        </button>

        <button
          onClick={() => onNavigate('search')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] focus:outline-hidden"
        >
          <div className="px-3 py-1 rounded-full flex items-center justify-center">
            <Search className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Search</span>
        </button>

        <button
          onClick={() => onNavigate('history')}
          className="relative flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] focus:outline-hidden"
        >
          <div className="px-3 py-1 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Orders</span>
          {cart.length > 0 && (
            <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-[#D4A373]" />
          )}
        </button>

        <button
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center gap-1 text-[#8A867A] hover:text-[#2D342E] focus:outline-hidden"
        >
          <div className="px-3 py-1 rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold">Profile</span>
        </button>
      </div>
    </div>
  );
};
