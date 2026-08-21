import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  Receipt,
  Car,
  Utensils,
  Bike
} from 'lucide-react';
import { CartItem } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onClearCart: () => void;
  formatPrice: (amount: number) => string;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onClearCart,
  formatPrice
}) => {
  const [orderType, setOrderType] = useState<'pickup' | 'dinein' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [pickupTime, setPickupTime] = useState('ASAP (~25 min)');
  const [tipPercent, setTipPercent] = useState<number>(10);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const tipAmount = (subtotal * tipPercent) / 100;
  const deliveryFee = orderType === 'delivery' ? 2.90 : 0;
  const total = subtotal + tipAmount + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Please provide your name and phone number for the order.');
      return;
    }

    const orderData = {
      orderId: `GAB-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...items],
      orderType,
      customerName,
      customerPhone,
      tableNumber,
      deliveryAddress,
      pickupTime,
      subtotal,
      tipAmount,
      total,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setCompletedOrder(orderData);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF9F6] border-l border-black/15 shadow-2xl flex flex-col text-[#1A1A1A]">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-black/10 flex items-center justify-between bg-[#EAE7E1]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#FAF9F6] text-[#1B4F72] flex items-center justify-center border border-black/10">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif italic text-xl font-bold text-[#1A1A1A]">
                  Your Gabriel Order
                </h3>
                <p className="text-[11px] text-[#1A1A1A]/60 font-sans">
                  {items.length} {items.length === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {completedOrder ? (
              /* Order Completed State */
              <div className="space-y-6 text-center py-6">
                <div className="w-16 h-16 rounded-full bg-[#EAE7E1] text-[#2E7D32] border border-black/10 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32] block mb-1 font-sans">
                    Order Received by Kitchen
                  </span>
                  <h4 className="text-2xl font-serif italic font-bold text-[#1A1A1A]">
                    Gracias, {completedOrder.customerName}!
                  </h4>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1 font-sans">
                    Order #{completedOrder.orderId} · Placed at {completedOrder.createdAt}
                  </p>
                </div>

                {/* Progress tracker */}
                <div className="bg-[#EAE7E1] p-4 rounded-2xl border border-black/10 text-left text-xs space-y-3 font-sans">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-[#2E7D32] animate-ping"></span>
                    <span className="text-[#1A1A1A] font-bold">Chef is preparing your tapas & paella</span>
                  </div>
                  <div className="text-[#1A1A1A]/70 text-[11px] pl-6">
                    Estimated ready: <strong className="text-[#1A1A1A]">{completedOrder.pickupTime}</strong>
                  </div>
                  <div className="text-[#1A1A1A]/70 text-[11px] pl-6">
                    Location: <strong className="text-[#1A1A1A]">Placeta del Pi, 5 (Gabriel Counter)</strong>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-black/10 text-left text-xs space-y-1.5 font-sans">
                  <div className="flex justify-between text-[#1A1A1A]/70">
                    <span>Fulfillment:</span>
                    <span className="text-[#1A1A1A] font-bold capitalize">{completedOrder.orderType}</span>
                  </div>
                  <div className="flex justify-between text-[#1A1A1A]/70">
                    <span>Total Paid / Due:</span>
                    <span className="text-[#C05621] font-bold">{formatPrice(completedOrder.total)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCompletedOrder(null);
                    onClose();
                  }}
                  className="pill-btn w-full py-3 bg-[#1A1A1A] hover:bg-[#C05621] text-white text-xs font-bold uppercase tracking-wider transition-all font-sans"
                >
                  Done & Back to Menu
                </button>
              </div>
            ) : items.length === 0 ? (
              /* Empty Cart State */
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EAE7E1] text-[#1A1A1A]/40 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-serif italic font-bold text-[#1A1A1A]">Your order basket is empty</h4>
                <p className="text-xs text-[#1A1A1A]/70 max-w-xs mx-auto font-sans">
                  Explore our signature Seafood Paellas, Tapas Clásicas, and Sangria pitchers to start.
                </p>
                <button
                  onClick={onClose}
                  className="pill-btn px-6 py-2.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C05621] font-sans"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              /* Active Cart Items & Checkout */
              <>
                {/* Order Type Toggle */}
                <div className="grid grid-cols-3 gap-2 p-1 bg-[#EAE7E1] rounded-full border border-black/10 font-sans">
                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`py-2 px-1 rounded-full text-xs font-bold uppercase tracking-wider flex flex-col items-center gap-1 transition-all ${
                      orderType === 'pickup'
                        ? 'bg-[#1A1A1A] text-white shadow-sm'
                        : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Pickup</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('dinein')}
                    className={`py-2 px-1 rounded-full text-xs font-bold uppercase tracking-wider flex flex-col items-center gap-1 transition-all ${
                      orderType === 'dinein'
                        ? 'bg-[#1A1A1A] text-white shadow-sm'
                        : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                    }`}
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Dine-In</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 px-1 rounded-full text-xs font-bold uppercase tracking-wider flex flex-col items-center gap-1 transition-all ${
                      orderType === 'delivery'
                        ? 'bg-[#1A1A1A] text-white shadow-sm'
                        : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    <span>Delivery</span>
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-3 font-sans">
                  <div className="flex items-center justify-between text-xs text-[#1A1A1A]/60 font-semibold uppercase tracking-wider">
                    <span>Order Items</span>
                    <button
                      onClick={onClearCart}
                      className="text-[#C05621] hover:underline text-[11px] font-bold"
                    >
                      Clear all
                    </button>
                  </div>

                  {items.map((cartItem) => (
                    <div
                      key={cartItem.item.id}
                      className="p-3 rounded-2xl bg-[#FFFFFF] border border-black/10 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={cartItem.item.image}
                          alt={cartItem.item.name}
                          className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-bold text-[#1A1A1A] line-clamp-1">{cartItem.item.name}</h4>
                          <span className="text-[#C05621] font-semibold">{formatPrice(cartItem.item.price)}</span>
                          {cartItem.notes && (
                            <p className="text-[10px] text-[#1A1A1A]/60 italic font-serif">Note: {cartItem.notes}</p>
                          )}
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center bg-[#EAE7E1] border border-black/10 rounded-full p-0.5">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                          className="w-6 h-6 rounded-full text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-bold text-[#1A1A1A] text-xs">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                          className="w-6 h-6 rounded-full text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Checkout Form */}
                <form onSubmit={handleCheckout} className="space-y-4 pt-2 border-t border-black/10 font-sans">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#1A1A1A]/80 mb-1">Your Name *</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Alex"
                        className="w-full px-3 py-2 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#1A1A1A]/80 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. +34 650 000"
                        className="w-full px-3 py-2 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>
                  </div>

                  {orderType === 'dinein' && (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#1A1A1A]/80 mb-1">Table Number (on Terrace or Indoors)</label>
                      <input
                        type="text"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="e.g. Terrace Table #7 or 'Seated Now'"
                        className="w-full px-3 py-2 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                      />
                    </div>
                  )}

                  {orderType === 'delivery' && (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#1A1A1A]/80 mb-1">Delivery Address (Ciutat Vella / Central BCN)</label>
                      <input
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Street name, floor, door..."
                        className="w-full px-3 py-2 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-semibold text-[#1A1A1A]/80 mb-1">Ready Time</label>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#C05621]"
                    >
                      <option value="ASAP (~25 min)">ASAP (~20–30 min)</option>
                      <option value="In 45 minutes">In 45 minutes</option>
                      <option value="In 1 hour">In 1 hour</option>
                      <option value="Tonight 8:30 PM">Tonight at 8:30 PM</option>
                      <option value="Tonight 9:30 PM">Tonight at 9:30 PM</option>
                    </select>
                  </div>

                  {/* Staff Gratuity / Tip */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#1A1A1A]/80 mb-1">
                      <span>Tip for Gabriel Kitchen & Staff</span>
                      <span className="text-[#C05621] font-bold">{formatPrice(tipAmount)}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[0, 5, 10, 15].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setTipPercent(pct)}
                          className={`py-1.5 rounded-full text-xs font-bold border transition-all ${
                            tipPercent === pct
                              ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                              : 'bg-[#FFFFFF] border-black/15 text-[#1A1A1A]/70'
                          }`}
                        >
                          {pct === 0 ? 'None' : `${pct}%`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bill Breakdown */}
                  <div className="p-3.5 rounded-2xl bg-[#EAE7E1] border border-black/10 text-xs space-y-1.5">
                    <div className="flex justify-between text-[#1A1A1A]/70">
                      <span>Subtotal (VAT incl.)</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {orderType === 'delivery' && (
                      <div className="flex justify-between text-[#1A1A1A]/70">
                        <span>Courier Fee</span>
                        <span>{formatPrice(deliveryFee)}</span>
                      </div>
                    )}
                    {tipAmount > 0 && (
                      <div className="flex justify-between text-[#1A1A1A]/70">
                        <span>Staff Tip ({tipPercent}%)</span>
                        <span>{formatPrice(tipAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#1A1A1A] font-bold text-sm pt-2 border-t border-black/10">
                      <span>Grand Total</span>
                      <span className="text-[#C05621]">{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* Checkout Submit */}
                  <button
                    type="submit"
                    className="pill-btn w-full py-3.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Place Order · {formatPrice(total)}</span>
                    <ArrowRight className="w-4 h-4 text-[#D48806]" />
                  </button>

                  <p className="text-[10px] text-[#1A1A1A]/60 text-center">
                    Pay on pickup / table with Card, Apple Pay or Cash. No advance charge.
                  </p>
                </form>
              </>
            )}

          </div>

        </div>
      </div>
    </div>
  );
};
