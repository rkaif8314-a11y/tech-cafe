import React, { useState } from 'react';
import { ArrowLeft, Star, Plus, Minus, Check } from 'lucide-react';
import { MenuItem, CustomizationOption, CartItem } from '../../types';

interface ProductDetailModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<CustomizationOption[]>([]);

  const toggleCustomization = (option: CustomizationOption) => {
    if (selectedCustomizations.some((c) => c.id === option.id)) {
      setSelectedCustomizations(selectedCustomizations.filter((c) => c.id !== option.id));
    } else {
      setSelectedCustomizations([...selectedCustomizations, option]);
    }
  };

  const customizationsTotal = selectedCustomizations.reduce((sum, c) => sum + c.price, 0);
  const itemUnitPrice = item.price + customizationsTotal;
  const totalPrice = itemUnitPrice * quantity;

  const handleAdd = () => {
    onAddToCart({
      item,
      quantity,
      selectedCustomizations,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2D342E]/60 backdrop-blur-xs flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className="relative w-full w-full md:max-w-6xl bg-[#FDFCF7] rounded-t-[32px] sm:rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-[#2D342E] animate-in slide-in-from-bottom duration-300 border border-[#E8E4D9]">
        
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto pb-24">
          {/* Hero Food Photo with Floating Back Button */}
          <div className="relative h-64 sm:h-72 w-full bg-[#F5F2EA]">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Soft gradient bottom overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Back Button */}
            <button
              onClick={onClose}
              className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#FDFCF7]/90 backdrop-blur-md text-[#2D342E] shadow-sm flex items-center justify-center hover:bg-white active:scale-95 transition border border-[#E8E4D9]"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Details Section */}
          <div className="p-5">
            {/* Top Badges & Price */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {/* Veg / Non-Veg Indicator */}
                <div
                  className={`w-4 h-4 border-2 rounded-xs flex items-center justify-center shrink-0 ${
                    item.isVeg ? 'border-[#4A5D4E]' : 'border-[#B85D43]'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      item.isVeg ? 'bg-[#4A5D4E]' : 'bg-[#B85D43]'
                    }`}
                  />
                </div>

                {item.isBestSeller && (
                  <span className="bg-[#2D342E]/90 text-[#FAEDCD] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-[#3D473E]">
                    BEST SELLER
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="text-right">
                <span className="text-2xl font-serif font-bold text-[#4A5D4E]">
                  ₹{item.price}
                </span>
              </div>
            </div>

            {/* Title & Rating */}
            <div className="mt-2.5">
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#2D342E] leading-tight">
                {item.name}
              </h2>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                <div className="flex items-center text-[#D4A373] font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373] mr-0.5" />
                  <span>{item.rating}</span>
                </div>
                <span className="text-[#8A867A] font-medium">({item.reviewsCount}+)</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#8A867A] mt-3 leading-relaxed">
              {item.description}
            </p>

            <div className="my-5 border-t border-[#E8E4D9]" />

            {/* Customizations Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif font-semibold text-base text-[#2D342E]">Customizations</h3>
                <span className="text-[11px] font-medium text-[#7D6B40] bg-[#FAEDCD] px-2.5 py-0.5 rounded-full border border-[#E8E4D9]">
                  Optional
                </span>
              </div>

              <div className="space-y-2.5">
                {(item.customizationOptions || [
                  { id: 'c1', name: 'Extra Cheese', price: 20 },
                  { id: 'c2', name: 'Add Fries', price: 40 },
                  { id: 'c3', name: 'Add Coke', price: 35 }
                ]).map((option) => {
                  const isChecked = selectedCustomizations.some((c) => c.id === option.id);
                  return (
                    <div
                      key={option.id}
                      onClick={() => toggleCustomization(option)}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition select-none ${
                        isChecked
                          ? 'border-[#4A5D4E] bg-[#FAEDCD]/30 text-[#2D342E]'
                          : 'border-[#E8E4D9] bg-[#FFFFFF] hover:border-[#D4A373]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                            isChecked
                              ? 'bg-[#4A5D4E] border-[#4A5D4E] text-white'
                              : 'border-[#D5CEBF] bg-[#FFFFFF]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-sm font-semibold text-[#2D342E]">
                          {option.name}
                        </span>
                      </div>
                      <span className="text-sm font-serif font-bold text-[#2D342E]">
                        +₹{option.price}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#FDFCF7] border-t border-[#E8E4D9] p-4 flex items-center gap-4 shadow-sm z-20">
          {/* Quantity Stepper */}
          <div className="flex items-center justify-between bg-[#F0EEE6] rounded-full px-2 py-1.5 border border-[#E8E4D9] w-28 shrink-0">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-7 h-7 rounded-full bg-[#FDFCF7] text-[#2D342E] shadow-xs flex items-center justify-center hover:bg-[#FAF8F3] active:scale-95 transition border border-[#E8E4D9]"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-serif font-bold text-sm text-[#2D342E]">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-7 h-7 rounded-full bg-[#FDFCF7] text-[#2D342E] shadow-xs flex items-center justify-center hover:bg-[#FAF8F3] active:scale-95 transition border border-[#E8E4D9]"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add Item Button */}
          <button
            onClick={handleAdd}
            className="flex-1 py-3.5 px-5 bg-[#4A5D4E] hover:bg-[#3A4D3E] active:bg-[#2D342E] text-white font-semibold text-sm sm:text-base rounded-full shadow-sm flex items-center justify-between transition active:scale-[0.99]"
          >
            <span>Add item</span>
            <span className="font-serif">₹{totalPrice}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
