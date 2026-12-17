import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Truck, 
  FileText, 
  Plus, 
  Minus, 
  CreditCard, 
  Sparkles,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Order } from '../../types';

interface CheckoutScreenProps {
  cart: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onPlaceOrder: (newOrder: Order) => void;
  onBack: () => void;
}

const HOSTEL_OPTIONS = [
  'Hostel Kapila (Boys)',
  'Hostel Kanad (Boys)',
  'Hostel Charaka (Boys)',
  'Hostel Gargi (Girls)',
  'Hostel Maitreyi (Girls)',
  'Academic Block C - Dept Labs',
  'Central Library Hub'
];

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  cart,
  onUpdateQuantity,
  onPlaceOrder,
  onBack,
}) => {
  const [fulfillmentType, setFulfillmentType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedHostel, setSelectedHostel] = useState('Hostel Kapila (Boys)');
  const [block, setBlock] = useState('North Block');
  const [floor, setFloor] = useState('2');
  const [roomNo, setRoomNo] = useState('204');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Calculate totals
  const itemTotal = cart.reduce((sum, item) => {
    const customTotal = item.selectedCustomizations.reduce((acc, c) => acc + c.price, 0);
    return sum + (item.item.price + customTotal) * item.quantity;
  }, 0);

  const deliveryFee = fulfillmentType === 'delivery' ? 10 : 0;
  const tax = Math.round(itemTotal * 0.05); // 5% GST
  const grandTotal = itemTotal + deliveryFee + tax;

  const handlePay = () => {
    if (cart.length === 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);

      // Trigger celebratory confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ea580c', '#f59e0b', '#10b981', '#ffffff']
        });
      } catch (e) {
        // silent
      }

      setTimeout(() => {
        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          displayId: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
          customerName: 'Kaif Ali',
          customerPhone: '+91 98765 43210',
          customerRoll: '11940010',
          customerHostel: selectedHostel.split(' ')[1] || 'Hostel 1',
          customerRoom: `Block ${block}, Rm ${roomNo}`,
          orderType: fulfillmentType,
          items: cart.map(ci => ({
            name: ci.item.name,
            quantity: ci.quantity,
            price: ci.item.price,
            notes: ci.selectedCustomizations.map(c => c.name).join(', ')
          })),
          itemTotal,
          deliveryFee,
          tax,
          grandTotal,
          status: 'preparing',
          placedAt: 'Just Now',
          estimatedMinutes: 12,
          courierName: 'Rajesh K.',
          courierPhone: '+91 99887 76655',
          courierRating: 4.8
        };

        onPlaceOrder(newOrder);
      }, 1400);
    }, 1200);
  };

  return (
    <div className="min-h-full bg-[#FDFCF7] flex flex-col justify-between p-4 w-full md:max-w-6xl mx-auto relative font-sans text-[#2D342E] pb-28">
      {/* Header */}
      <div className="flex items-center gap-3 pt-2 pb-4">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-[#E8E4D9]/60 text-[#2D342E] transition active:scale-95"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-serif font-semibold text-[#2D342E] tracking-tight flex-1 text-center pr-6">
          Checkout
        </h1>
      </div>

      <div className="space-y-4">
        {/* Card 1: Your Order */}
        <div className="bg-[#FFFFFF] rounded-2xl p-4 shadow-xs border border-[#E8E4D9]">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart className="w-5 h-5 text-[#4A5D4E]" />
            <h2 className="font-serif font-semibold text-base text-[#2D342E]">Your Order</h2>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-6 text-[#8A867A] text-sm">
              Your cart is empty. Please add some delicious items from the menu.
            </div>
          ) : (
            <div className="divide-y divide-[#E8E4D9]">
              {cart.map((cartItem, idx) => {
                const customTotal = cartItem.selectedCustomizations.reduce((acc, c) => acc + c.price, 0);
                const itemPrice = (cartItem.item.price + customTotal) * cartItem.quantity;
                return (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        className="w-14 h-14 rounded-xl object-cover border border-[#E8E4D9] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h3 className="font-serif font-semibold text-sm text-[#2D342E]">{cartItem.item.name}</h3>
                        <p className="text-xs text-[#8A867A]">
                          {cartItem.item.isVeg ? 'Veg' : 'Non-Veg'}
                          {cartItem.selectedCustomizations.length > 0 && 
                            ` • +${cartItem.selectedCustomizations.map(c => c.name).join(', ')}`}
                        </p>
                        
                        {/* Stepper */}
                        <div className="flex items-center gap-2 mt-1.5 bg-[#F0EEE6] rounded-full px-2 py-0.5 w-fit border border-[#E8E4D9]">
                          <button
                            onClick={() => onUpdateQuantity(idx, cartItem.quantity - 1)}
                            className="text-[#2D342E] hover:text-black"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#2D342E] px-1">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(idx, cartItem.quantity + 1)}
                            className="text-[#2D342E] hover:text-black"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-serif font-bold text-[#2D342E] text-sm">
                        ₹{itemPrice}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Card 2: Fulfillment */}
        <div className="bg-[#FFFFFF] rounded-2xl p-4 shadow-xs border border-[#E8E4D9]">
          <div className="flex items-center gap-2 mb-3">
            <Truck className="w-5 h-5 text-[#4A5D4E]" />
            <h2 className="font-serif font-semibold text-base text-[#2D342E]">Fulfillment</h2>
          </div>

          {/* Toggle Buttons */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F0EEE6] rounded-xl mb-4">
            <button
              onClick={() => setFulfillmentType('delivery')}
              className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition ${
                fulfillmentType === 'delivery'
                  ? 'bg-[#4A5D4E] text-white shadow-xs'
                  : 'text-[#8A867A] hover:text-[#2D342E]'
              }`}
            >
              Hostel Delivery (+₹10)
            </button>
            <button
              onClick={() => setFulfillmentType('pickup')}
              className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition ${
                fulfillmentType === 'pickup'
                  ? 'bg-[#4A5D4E] text-white shadow-xs'
                  : 'text-[#8A867A] hover:text-[#2D342E]'
              }`}
            >
              Self Pickup (Free)
            </button>
          </div>

          {fulfillmentType === 'delivery' ? (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2D342E] mb-1">
                  Hostel Name
                </label>
                <div className="relative">
                  <select
                    value={selectedHostel}
                    onChange={(e) => setSelectedHostel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F8F3] border border-[#E8E4D9] text-[#2D342E] text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#4A5D4E]/20 focus:border-[#4A5D4E] appearance-none"
                  >
                    {HOSTEL_OPTIONS.map((hostel) => (
                      <option key={hostel} value={hostel}>
                        {hostel}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#8A867A] absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2D342E] mb-1">
                  Block
                </label>
                <input
                  type="text"
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  placeholder="e.g., North Block"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F8F3] border border-[#E8E4D9] text-[#2D342E] text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#4A5D4E]/20 focus:border-[#4A5D4E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2D342E] mb-1">
                    Floor
                  </label>
                  <input
                    type="text"
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    placeholder="e.g., 2"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F8F3] border border-[#E8E4D9] text-[#2D342E] text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#4A5D4E]/20 focus:border-[#4A5D4E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2D342E] mb-1">
                    Room No.
                  </label>
                  <input
                    type="text"
                    value={roomNo}
                    onChange={(e) => setRoomNo(e.target.value)}
                    placeholder="e.g., 204"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F8F3] border border-[#E8E4D9] text-[#2D342E] text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#4A5D4E]/20 focus:border-[#4A5D4E]"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-[#FAEDCD]/40 rounded-xl border border-[#E8E4D9] text-xs text-[#7D6B40]">
              <p className="font-semibold mb-1">Pickup Counter: Tech Cafe Kitchen, Student Activity Center</p>
              <p>Show your Order Token on arrival. Average wait time ~10 mins.</p>
            </div>
          )}
        </div>

        {/* Card 3: Bill Summary */}
        <div className="bg-[#FFFFFF] rounded-2xl p-4 shadow-xs border border-[#E8E4D9]">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-[#4A5D4E]" />
            <h2 className="font-serif font-semibold text-base text-[#2D342E]">Bill Summary</h2>
          </div>

          <div className="space-y-2 text-xs text-[#8A867A]">
            <div className="flex justify-between">
              <span>Item Total</span>
              <span className="font-semibold text-[#2D342E]">₹{itemTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-semibold text-[#2D342E]">₹{deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & Charges</span>
              <span className="font-semibold text-[#2D342E]">₹{tax.toFixed(2)}</span>
            </div>
            
            <div className="pt-2 mt-2 border-t border-[#E8E4D9] flex justify-between items-baseline text-[#2D342E]">
              <span className="text-sm font-serif font-semibold">Grand Total</span>
              <span className="text-lg font-serif font-bold text-[#4A5D4E]">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Payment Button */}
      <div className="fixed bottom-0 left-0 right-0 w-full md:max-w-6xl mx-auto bg-[#FDFCF7] border-t border-[#E8E4D9] p-4 z-20 shadow-sm">
        <button
          onClick={handlePay}
          disabled={isProcessing || cart.length === 0}
          className="w-full py-4 bg-[#4A5D4E] hover:bg-[#3A4D3E] active:bg-[#2D342E] text-white font-semibold text-base rounded-full shadow-md flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Connecting to UPI Gateway...</span>
            </>
          ) : paymentSuccess ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-[#FAEDCD]" />
              <span>Payment Successful!</span>
            </>
          ) : (
            <>
              <CreditCard className="w-5 h-5" />
              <span>Pay with UPI / Google Pay (₹{grandTotal})</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
