import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ChevronLeft, CreditCard, Banknote, Truck, Store, CheckCircle, Smartphone, History, Clock, MapPin } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { CartItem, Order, PaymentMethod, OrderStatus } from '../types';
import { MENU_ITEMS } from '../constants';
import { collection, addDoc, serverTimestamp, doc, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onAddToCart: (item: any) => void;
  onClearCart: () => void;
}

type CheckoutStep = 'CART' | 'DETAILS' | 'PAYMENT' | 'PROCESSING' | 'SUCCESS' | 'HISTORY' | 'TRACK';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove, 
  onAddToCart,
  onClearCart 
}: CartDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('CART');
  const [orderId, setOrderId] = useState<string | null>(null);
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);
  const [historicalOrderIds, setHistoricalOrderIds] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: 'takeaway' as 'takeaway' | 'delivery',
    notes: '',
    paymentMethod: 'cash' as PaymentMethod
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('lumiere_orders');
    if (saved) setHistoricalOrderIds(JSON.parse(saved));
  }, []);

  // Tracking listener
  useEffect(() => {
    if (step === 'TRACK' && orderId) {
      const unsubscribe = onSnapshot(doc(db, 'orders', orderId), (docSnap) => {
        if (docSnap.exists()) {
          setTrackingOrder(docSnap.data() as Order);
        }
      }, (error) => {
        handleFirestoreError(error, OperationType.GET, `orders/${orderId}`);
      });
      return () => unsubscribe();
    }
  }, [step, orderId]);

  // Suggest items not in cart
  const suggestions = useMemo(() => {
    return MENU_ITEMS
      .filter(item => !items.find(i => i.id === item.id))
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
  }, [items]);

  const handleNext = () => {
    if (step === 'CART') setStep('DETAILS');
    else if (step === 'DETAILS') setStep('PAYMENT');
  };

  const handleBack = () => {
    if (step === 'DETAILS') setStep('CART');
    else if (step === 'PAYMENT') setStep('DETAILS');
    else if (step === 'HISTORY' || step === 'TRACK') setStep('CART');
  };

  const startTracking = (id: string) => {
    setOrderId(id);
    setStep('TRACK');
  };

  const handleSubmitOrder = async () => {
    setStep('PROCESSING');
    try {
      const orderData: Order = {
        items,
        total,
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        type: formData.type,
        paymentMethod: formData.paymentMethod,
        status: 'pending',
        createdAt: serverTimestamp(),
        notes: formData.notes
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      const newOrderId = docRef.id;
      setOrderId(newOrderId);
      
      // Update history
      const newHistory = [newOrderId, ...historicalOrderIds].slice(0, 10);
      setHistoricalOrderIds(newHistory);
      localStorage.setItem('lumiere_orders', JSON.stringify(newHistory));

      setStep('SUCCESS');
      onClearCart();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'orders');
      setStep('PAYMENT');
    }
  };

  const resetDrawer = () => {
    onClose();
    setTimeout(() => {
      setStep('CART');
      setOrderId(null);
    }, 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetDrawer}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md glass-dark z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {step !== 'CART' && step !== 'SUCCESS' && (
                  <button onClick={handleBack} className="p-2 hover:bg-white/5 rounded-full transition-colors mr-1">
                    <ChevronLeft size={20} />
                  </button>
                )}
                <ShoppingBag className="text-caramel" />
                <h2 className="text-xl font-bold font-display uppercase tracking-wider">
                  {step === 'CART' ? 'Your Selection' : 
                   step === 'DETAILS' ? 'Order Details' :
                   step === 'PAYMENT' ? 'Finalize' : 
                   step === 'SUCCESS' ? 'Success!' : 
                   step === 'HISTORY' ? 'Order History' :
                   step === 'TRACK' ? 'Track Order' : 'Processing...'}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {step === 'CART' && historicalOrderIds.length > 0 && (
                  <button 
                    onClick={() => setStep('HISTORY')}
                    className="p-2 hover:bg-white/5 rounded-full transition-colors text-caramel"
                    title="Order History"
                  >
                    <History size={20} />
                  </button>
                )}
                <button 
                  onClick={resetDrawer}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Content Stepper */}
            <div className="flex-grow overflow-y-auto custom-scrollbar">
              <AnimatePresence mode="wait">
                {step === 'CART' && (
                  <motion.div 
                    key="cart"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-8"
                  >
                    {items.length === 0 ? (
                      <div className="py-20 flex flex-col items-center justify-center text-center opacity-40">
                        <ShoppingBag size={80} className="mb-6 text-caramel/20" />
                        <p className="text-xl font-bold">Your cart is empty</p>
                        <p className="text-sm">Time to brew something special.</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {items.map((item) => (
                          <motion.div key={item.id} layout className="flex gap-4 group">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-white/5">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                            </div>
                            <div className="flex-grow">
                              <div className="flex justify-between mb-1">
                                <h4 className="font-bold text-sm text-cream">{item.name}</h4>
                                <button onClick={() => onRemove(item.id)} className="text-white/20 hover:text-red-400 p-1">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                              <p className="text-caramel font-bold text-sm mb-4">${(item.price * item.quantity).toFixed(2)}</p>
                              
                              <div className="flex items-center gap-4 bg-white/5 w-fit rounded-xl p-1 px-2 border border-white/5">
                                <button 
                                  disabled={item.quantity <= 1}
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  className="p-1 hover:text-caramel transition-colors disabled:opacity-20"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="text-xs font-black min-w-[20px] text-center">{item.quantity}</span>
                                <button 
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  className="p-1 hover:text-caramel transition-colors"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {/* Suggestions */}
                    {items.length > 0 && suggestions.length > 0 && (
                      <div className="pt-8 border-t border-white/5">
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-caramel/40 mb-6">Perfect Pairings</h3>
                        <div className="space-y-4">
                          {suggestions.map((item) => (
                            <div key={item.id} className="flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                              <img src={item.image} className="w-12 h-12 rounded-xl object-cover" />
                              <div className="flex-grow">
                                <h4 className="text-sm font-bold text-cream">{item.name}</h4>
                                <p className="text-xs text-caramel font-bold">${item.price.toFixed(2)}</p>
                              </div>
                              <button 
                                onClick={() => onAddToCart(item)}
                                className="w-8 h-8 rounded-full bg-caramel text-espresso flex items-center justify-center hover:scale-110 transition-transform"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 'DETAILS' && (
                  <motion.div 
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setFormData({...formData, type: 'takeaway'})}
                        className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'takeaway' ? 'bg-caramel text-espresso border-caramel' : 'bg-white/5 text-caramel/40 border-white/10'}`}
                      >
                        <Store size={24} />
                        <span className="text-xs font-bold uppercase">Takeaway</span>
                      </button>
                      <button 
                        onClick={() => setFormData({...formData, type: 'delivery'})}
                        className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'delivery' ? 'bg-caramel text-espresso border-caramel' : 'bg-white/5 text-caramel/40 border-white/10'}`}
                      >
                        <Truck size={24} />
                        <span className="text-xs font-bold uppercase">Delivery</span>
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-caramel/40">Full Name</label>
                        <input 
                          type="text" 
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          placeholder="Your beautiful name"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-caramel text-cream transition-all"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-caramel/40">Phone Number</label>
                        <input 
                          type="tel" 
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                          placeholder="+1 234 567 890"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-caramel text-cream transition-all"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-caramel/40">Email Address</label>
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          placeholder="you@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-caramel text-cream transition-all"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-caramel/40">Notes (Optional)</label>
                        <textarea 
                          value={formData.notes}
                          onChange={e => setFormData({...formData, notes: e.target.value})}
                          placeholder="Less sugar, extra love..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-caramel text-cream transition-all h-24 resize-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'PAYMENT' && (
                  <motion.div 
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-8"
                  >
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-caramel/40">Select Payment Method</h3>
                      <button 
                        onClick={() => setFormData({...formData, paymentMethod: 'cash'})}
                        className={`w-full p-6 rounded-3xl border flex items-center justify-between transition-all ${formData.paymentMethod === 'cash' ? 'bg-caramel text-espresso border-caramel' : 'bg-white/5 text-caramel/40 border-white/10'}`}
                      >
                        <div className="flex items-center gap-4">
                          <Banknote size={24} />
                          <div className="text-left">
                            <p className="font-bold">Cash on {formData.type === 'takeaway' ? 'Pickup' : 'Delivery'}</p>
                            <p className="text-[10px] font-bold uppercase opacity-60">Pay when you receive</p>
                          </div>
                        </div>
                        {formData.paymentMethod === 'cash' && <CheckCircle size={20} />}
                      </button>

                      <button 
                        onClick={() => setFormData({...formData, paymentMethod: 'card'})}
                        className={`w-full p-6 rounded-3xl border flex items-center justify-between transition-all ${formData.paymentMethod === 'card' ? 'bg-caramel text-espresso border-caramel' : 'bg-white/5 text-caramel/40 border-white/10'}`}
                      >
                        <div className="flex items-center gap-4">
                          <CreditCard size={24} />
                          <div className="text-left">
                            <p className="font-bold">Credit / Debit Card</p>
                            <p className="text-[10px] font-bold uppercase opacity-60">Visa, Mastercard, Amex</p>
                          </div>
                        </div>
                        {formData.paymentMethod === 'card' && <CheckCircle size={20} />}
                      </button>

                      <button 
                        onClick={() => setFormData({...formData, paymentMethod: 'online'})}
                        className={`w-full p-6 rounded-3xl border flex items-center justify-between transition-all ${formData.paymentMethod === 'online' ? 'bg-caramel text-espresso border-caramel' : 'bg-white/5 text-caramel/40 border-white/10'}`}
                      >
                        <div className="flex items-center gap-4">
                          <Smartphone size={24} />
                          <div className="text-left">
                            <p className="font-bold">Digital Payment</p>
                            <p className="text-[10px] font-bold uppercase opacity-60">UPI, Apple Pay, Google Pay</p>
                          </div>
                        </div>
                        {formData.paymentMethod === 'online' && <CheckCircle size={20} />}
                      </button>
                    </div>

                    <div className="bg-caramel/5 p-6 rounded-3xl border border-caramel/10 space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-caramel/60 text-center">Summary</h3>
                      <div className="flex justify-between text-sm">
                        <span className="text-caramel/40">Items ({items.length})</span>
                        <span className="text-cream font-bold">${total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-caramel/40">Service Fee</span>
                        <span className="text-cream font-bold">$0.00</span>
                      </div>
                      <div className="border-t border-caramel/10 pt-4 flex justify-between items-center">
                        <span className="font-bold text-caramel uppercase text-sm tracking-wider">Total</span>
                        <span className="text-2xl font-black text-caramel">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'HISTORY' && (
                  <motion.div 
                    key="history"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-6"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-caramel/40 mb-4">Your Recent Orders</h3>
                    {historicalOrderIds.map((id) => (
                      <button 
                        key={id}
                        onClick={() => startTracking(id)}
                        className="w-full bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-all flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-caramel/10 flex items-center justify-center text-caramel group-hover:bg-caramel group-hover:text-espresso transition-colors">
                            <ShoppingBag size={18} />
                          </div>
                          <div className="text-left">
                            <p className="text-[10px] font-mono text-caramel/40 uppercase mb-1">ID: {id.slice(0, 8)}...</p>
                            <p className="font-bold text-sm text-cream">Tap to track status</p>
                          </div>
                        </div>
                        <ArrowRight size={18} className="text-caramel/40 group-hover:translate-x-1 transition-transform" />
                      </button>
                    ))}
                  </motion.div>
                )}

                {step === 'TRACK' && (
                  <motion.div 
                    key="track"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-8"
                  >
                    {!trackingOrder ? (
                      <div className="py-20 text-center space-y-4">
                        <div className="w-12 h-12 border-2 border-caramel/20 border-t-caramel rounded-full animate-spin mx-auto" />
                        <p className="text-xs font-bold uppercase text-caramel/40">Locating order...</p>
                      </div>
                    ) : (
                      <>
                        <div className="bg-caramel/5 rounded-3xl p-6 border border-caramel/10 text-center">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-caramel/40 mb-2">Current Status</p>
                          <h3 className="text-3xl font-black text-caramel uppercase tracking-tight">{trackingOrder.status}</h3>
                        </div>

                        {/* Visual Tracker */}
                        <div className="relative pt-4 px-2">
                          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-white/5" />
                          <div className="space-y-12">
                            {[
                              { s: 'pending', label: 'Order Received', icon: Clock },
                              { s: 'preparing', label: 'Crafting Your Order', icon: ShoppingBag },
                              { s: 'ready', label: 'Ready for Pickup/Delivery', icon: CheckCircle },
                              { s: 'delivered', label: 'Completed', icon: MapPin }
                            ].map((milestone, idx) => {
                              const statuses = ['pending', 'preparing', 'ready', 'delivered'];
                              const currentIdx = statuses.indexOf(trackingOrder.status);
                              const isCompleted = currentIdx >= idx;
                              const isActive = currentIdx === idx;

                              return (
                                <div key={milestone.s} className="flex gap-6 relative z-10">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                                    isActive ? 'bg-caramel text-espresso scale-125 shadow-lg shadow-caramel/20' : 
                                    isCompleted ? 'bg-caramel/40 text-espresso' : 'bg-white/5 text-white/20'
                                  }`}>
                                    <milestone.icon size={16} className={isActive ? 'animate-pulse' : ''} />
                                  </div>
                                  <div>
                                    <h4 className={`text-sm font-bold uppercase tracking-wider ${isActive ? 'text-caramel' : isCompleted ? 'text-cream' : 'text-white/20'}`}>
                                      {milestone.label}
                                    </h4>
                                    {isActive && <p className="text-[10px] text-caramel/60 font-bold mt-1">Happening right now</p>}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-8 border-t border-white/5 space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold uppercase text-caramel/40 tracking-widest">Order Summary</span>
                            <span className="text-xs font-bold text-caramel">${trackingOrder.total.toFixed(2)}</span>
                          </div>
                          <div className="space-y-2">
                            {trackingOrder.items.map((item, i) => (
                              <div key={i} className="flex justify-between text-xs text-cream/60">
                                <span>{item.quantity}x {item.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {step === 'SUCCESS' && (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 h-full flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center shadow-2xl">
                      <CheckCircle size={48} />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-3xl font-black text-cream">Order Placed!</h2>
                      <p className="text-caramel/50 text-sm">Thank you for choosing Lumière Cafe.</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 w-full">
                      <p className="text-[10px] font-bold uppercase text-caramel/40 mb-1">Order ID</p>
                      <p className="font-mono text-caramel font-bold break-all">{orderId}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 w-full">
                      <button 
                        onClick={() => step === 'SUCCESS' && orderId && startTracking(orderId)}
                        className="w-full py-4 bg-caramel/10 text-caramel border border-caramel/20 font-bold rounded-2xl hover:bg-caramel/20 transition-all"
                      >
                        TRACK LIVE STATUS
                      </button>
                      <button 
                        onClick={resetDrawer}
                        className="w-full py-4 bg-caramel text-espresso font-bold rounded-2xl hover:bg-amber transition-all shadow-xl"
                      >
                        DONE
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 'PROCESSING' && (
                  <motion.div 
                    key="processing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 h-full flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-16 h-16 border-4 border-caramel/10 border-t-caramel rounded-full animate-spin" />
                    <p className="text-caramel font-bold tracking-widest uppercase text-sm animate-pulse">Brewing your order...</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Actions */}
            {step !== 'SUCCESS' && step !== 'PROCESSING' && (
              <div className="p-6 border-t border-white/10 space-y-4">
                {step === 'CART' && (
                  <div className="flex justify-between items-center text-cream/40 mb-2">
                    <span className="text-sm font-bold uppercase tracking-widest">Subtotal</span>
                    <span className="text-xl font-black text-caramel">${total.toFixed(2)}</span>
                  </div>
                )}
                
                <button 
                  disabled={items.length === 0 || (step === 'DETAILS' && (!formData.name || !formData.phone))}
                  onClick={step === 'PAYMENT' ? handleSubmitOrder : handleNext}
                  className="w-full py-4 bg-caramel text-espresso font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-warm-glow transition-all duration-300 disabled:opacity-30 shadow-[0_20px_40px_rgba(212,163,115,0.2)] group"
                >
                  {step === 'CART' ? 'PROCEED TO DETAILS' : 
                   step === 'DETAILS' ? 'PROCEED TO PAYMENT' : 'PLACE ORDER'}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
