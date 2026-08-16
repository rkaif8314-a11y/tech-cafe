import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Star, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Sparkles,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { MenuItem } from '../../types';
import { AddItemModal } from './AddItemModal';

interface MenuManagementProps {
  menuItems: MenuItem[];
  onToggleStock: (id: string) => void;
  onAddItem: (item: MenuItem) => void;
  onDeleteItem: (id: string) => void;
}

const CATEGORIES = ['All', 'Burgers', 'Pizza', 'Maggi', 'Momos', 'Coffee', 'Combos', 'Desserts'];

export const MenuManagement: React.FC<MenuManagementProps> = ({
  menuItems,
  onToggleStock,
  onAddItem,
  onDeleteItem,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredItems = menuItems.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-5 font-sans text-[#2D342E]">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFFFF] p-4 rounded-3xl border border-[#E8E4D9] shadow-xs">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#8A867A] absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-[#F0EEE6] rounded-xl text-xs font-medium text-[#2D342E] placeholder:text-[#8A867A] border border-[#E8E4D9] focus:outline-hidden"
            />
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="py-2.5 px-4 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs flex items-center justify-center gap-2 transition active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 text-[#FAEDCD]" />
          <span>+ Add Menu Item</span>
        </button>
      </div>

      {/* Categories Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition shadow-2xs ${
                isActive
                  ? 'bg-[#4A5D4E] text-white'
                  : 'bg-[#FFFFFF] text-[#8A867A] hover:bg-[#F0EEE6] hover:text-[#2D342E] border border-[#E8E4D9]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Food Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`bg-[#FFFFFF] rounded-3xl overflow-hidden shadow-xs border transition flex flex-col justify-between ${
              item.inStock ? 'border-[#E8E4D9] hover:shadow-md' : 'border-[#E8E4D9] opacity-60 bg-[#F9F8F3]'
            }`}
          >
            <div>
              {/* Image & Badges */}
              <div className="relative h-40 w-full bg-[#F0EEE6] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Rating Badge */}
                <div className="absolute top-2.5 left-2.5 bg-[#FFFFFF]/90 backdrop-blur-xs px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1 text-[11px] font-semibold text-[#2D342E] border border-[#E8E4D9]/60">
                  <Star className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" />
                  <span>{item.rating}</span>
                </div>

                {/* Veg / Non-Veg Tag */}
                <div className="absolute top-2.5 right-2.5 bg-[#FFFFFF]/90 backdrop-blur-xs p-1.5 rounded-md shadow-xs border border-[#E8E4D9]/60">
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

                {!item.inStock && (
                  <div className="absolute inset-0 bg-[#2D342E]/70 flex items-center justify-center text-white font-serif font-bold text-xs uppercase tracking-wider">
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Body Content */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-1 mb-1">
                  <h4 className="font-serif font-semibold text-sm text-[#2D342E] line-clamp-1">{item.name}</h4>
                  <span className="font-serif font-bold text-sm text-[#4A5D4E] shrink-0">₹{item.price}</span>
                </div>

                <p className="text-xs text-[#8A867A] line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <span className="inline-block mt-2 px-2 py-0.5 bg-[#F0EEE6] rounded text-[10px] font-semibold text-[#8A867A] border border-[#E8E4D9]">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Footer In-Stock Switch & Actions */}
            <div className="p-3 border-t border-[#E8E4D9] bg-[#FAF8F3] flex items-center justify-between">
              {/* In-Stock Toggle */}
              <button
                onClick={() => onToggleStock(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition border ${
                  item.inStock
                    ? 'bg-[#FAEDCD] text-[#7D6B40] border-[#E8E4D9]'
                    : 'bg-[#F0EEE6] text-[#8A867A] border-[#E8E4D9]'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${item.inStock ? 'bg-[#4A5D4E] animate-pulse' : 'bg-[#8A867A]'}`} />
                <span>{item.inStock ? 'In Stock' : 'Out of Stock'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="p-1.5 rounded-lg text-[#8A867A] hover:text-[#B85D43] hover:bg-[#B85D43]/10 transition"
                  title="Remove Item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <AddItemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddItem={onAddItem}
      />
    </div>
  );
};
