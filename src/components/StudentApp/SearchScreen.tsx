import React, { useState } from 'react';
import { Search, ArrowLeft, Star, Plus, Flame, Clock } from 'lucide-react';
import { MenuItem, StudentScreen } from '../../types';

interface SearchScreenProps {
  menuItems: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onNavigate: (screen: StudentScreen) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({
  menuItems,
  onSelectItem,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'veg' | 'non-veg' | 'bestseller'>('all');

  const popularSearches = ['Maharaja Burger', 'Cold Coffee', 'Maggi', 'Brownie', 'Pizza', 'Momos'];

  const results = menuItems.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase()) ||
                         item.category.toLowerCase().includes(query.toLowerCase()) ||
                         item.description.toLowerCase().includes(query.toLowerCase());
    if (!matchesQuery) return false;
    if (filter === 'veg') return item.isVeg;
    if (filter === 'non-veg') return !item.isVeg;
    if (filter === 'bestseller') return item.isBestSeller;
    return true;
  });

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between w-full md:max-w-6xl mx-auto relative font-sans text-[#2D342E] pb-20">
      {/* Header with Search */}
      <div className="px-4 pt-3 pb-3 bg-[#FDFCF7] border-b border-[#E8E4D9] sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E] transition active:scale-95"
            aria-label="Back"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          <div className="flex-1 relative flex items-center bg-[#F0EEE6] rounded-full px-4 py-2.5 border border-[#E8E4D9]">
            <Search className="w-4 h-4 text-[#8A867A] mr-2 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search burgers, beverages, combos..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-[#2D342E] placeholder:text-[#8A867A] focus:outline-hidden"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs font-bold text-[#8A867A] hover:text-[#2D342E] ml-1"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Quick Filter Tags */}
        <div className="flex gap-2 pt-2.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'veg', label: '🌱 Pure Veg' },
            { id: 'non-veg', label: '🍗 Non-Veg' },
            { id: 'bestseller', label: '🔥 Best Sellers' },
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => setFilter(tag.id as any)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                filter === tag.id
                  ? 'bg-[#4A5D4E] text-white shadow-2xs'
                  : 'bg-[#F0EEE6] text-[#8A867A] hover:bg-[#E8E4D9]'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4">
        {/* If no query, show trending suggestions */}
        {!query && (
          <div>
            <h3 className="text-xs font-bold text-[#8A867A] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#D4A373]" />
              Trending at IIT Bhilai
            </h3>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3.5 py-2 bg-[#FFFFFF] rounded-xl border border-[#E8E4D9] text-xs font-semibold text-[#2D342E] hover:border-[#4A5D4E] hover:text-[#4A5D4E] shadow-2xs transition"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div>
          <h3 className="text-sm font-serif font-semibold text-[#2D342E] mb-3">
            {query ? `Results for "${query}" (${results.length})` : 'Popular Items'}
          </h3>

          <div className="space-y-3">
            {results.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="bg-[#FFFFFF] rounded-2xl p-3.5 shadow-xs border border-[#E8E4D9] flex items-center justify-between gap-3 cursor-pointer hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-[#E8E4D9] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div
                        className={`w-3 h-3 border rounded-xs flex items-center justify-center shrink-0 ${
                          item.isVeg ? 'border-[#4A5D4E]' : 'border-[#B85D43]'
                        }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.isVeg ? 'bg-[#4A5D4E]' : 'bg-[#B85D43]'
                          }`}
                        />
                      </div>
                      <h4 className="font-serif font-semibold text-sm text-[#2D342E] line-clamp-1">{item.name}</h4>
                    </div>
                    <p className="text-xs text-[#8A867A] line-clamp-1">{item.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-serif font-bold text-sm text-[#2D342E]">₹{item.price}</span>
                      <span className="text-[11px] text-[#7D6B40] font-semibold flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" />
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectItem(item);
                  }}
                  className="w-8 h-8 rounded-full bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white flex items-center justify-center shrink-0 shadow-xs active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
