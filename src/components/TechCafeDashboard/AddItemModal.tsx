import React, { useState } from 'react';
import { X, Plus, Sparkles, Image as ImageIcon } from 'lucide-react';
import { MenuItem } from '../../types';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: MenuItem) => void;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({
  isOpen,
  onClose,
  onAddItem,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<MenuItem['category']>('Burgers');
  const [price, setPrice] = useState('99');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80');
  const [isVeg, setIsVeg] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      name,
      category,
      price: Number(price) || 99,
      rating: 4.8,
      reviewsCount: 1,
      description: description || 'Freshly prepared at IIT Bhilai Tech Cafe Kitchen.',
      image: image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      isVeg,
      inStock: true,
      customizationOptions: [
        { id: 'c1', name: 'Extra Cheese', price: 20 },
        { id: 'c2', name: 'Add Cold Drink', price: 35 }
      ]
    };

    onAddItem(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2D342E]/60 backdrop-blur-xs flex items-center justify-center p-4 font-sans text-[#2D342E]">
      <div className="bg-[#FFFFFF] rounded-3xl p-6 max-w-md w-full shadow-2xl animate-in zoom-in-95 border border-[#E8E4D9]">
        <div className="flex items-center justify-between pb-3 border-b border-[#E8E4D9] mb-4">
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#4A5D4E]" />
            <h3 className="font-serif font-semibold text-base text-[#2D342E]">Add New Menu Item</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-[#8A867A] hover:text-[#2D342E] transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-[#2D342E] mb-1">Item Title</label>
            <input
              type="text"
              required
              placeholder="e.g., Spicy Paneer Kathi Roll"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F0EEE6] border border-[#E8E4D9] rounded-xl text-sm font-medium text-[#2D342E] placeholder:text-[#8A867A] focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#2D342E] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-[#F0EEE6] border border-[#E8E4D9] text-[#2D342E] rounded-xl font-medium focus:outline-hidden"
              >
                <option value="Burgers">Burgers</option>
                <option value="Pizza">Pizza</option>
                <option value="Maggi">Maggi</option>
                <option value="Momos">Momos</option>
                <option value="Coffee">Coffee</option>
                <option value="Combos">Combos</option>
                <option value="Desserts">Desserts</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#2D342E] mb-1">Price (₹)</label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F0EEE6] border border-[#E8E4D9] text-[#2D342E] rounded-xl font-serif font-bold text-sm focus:outline-hidden"
              />
            </div>
          </div>

          {/* Veg / Non-veg switch */}
          <div>
            <label className="block font-semibold text-[#2D342E] mb-1">Dietary Type</label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F0EEE6] border border-[#E8E4D9] rounded-xl">
              <button
                type="button"
                onClick={() => setIsVeg(true)}
                className={`py-2 rounded-lg font-semibold transition flex items-center justify-center gap-1.5 ${
                  isVeg ? 'bg-[#4A5D4E] text-white shadow-xs' : 'text-[#8A867A]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>🌱 Pure Veg</span>
              </button>
              <button
                type="button"
                onClick={() => setIsVeg(false)}
                className={`py-2 rounded-lg font-semibold transition flex items-center justify-center gap-1.5 ${
                  !isVeg ? 'bg-[#B85D43] text-white shadow-xs' : 'text-[#8A867A]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>🍗 Non-Veg</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#2D342E] mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Crispy ingredients, spiced seasonings, and fresh bread..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F0EEE6] border border-[#E8E4D9] rounded-xl font-medium text-[#2D342E] placeholder:text-[#8A867A] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#2D342E] mb-1">Image URL</label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F0EEE6] border border-[#E8E4D9] rounded-xl font-mono text-[11px] text-[#2D342E] focus:outline-hidden"
            />
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-[#F0EEE6] hover:bg-[#E8E4D9] text-[#2D342E] font-semibold rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold rounded-xl shadow-xs transition"
            >
              Add to Menu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
