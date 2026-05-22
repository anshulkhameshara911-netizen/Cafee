import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db, auth, signInWithGoogle, handleFirestoreError, OperationType } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, Trash2, LogIn, Clock, Users, Calendar, Mail, User, ShoppingBag, Store, Truck, Coffee, Smartphone, FileText } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface Booking {
  id: string;
  fullName: string;
  email: string;
  guests: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: any;
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'bookings' | 'orders'>('orders');
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user || user.email !== 'prajapatitanmay495@gmail.com') return;

    // Bookings Listener
    const bookingsQuery = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribeBookings = onSnapshot(bookingsQuery, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Booking[]);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'bookings');
    });

    // Orders Listener
    const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribeOrders = onSnapshot(ordersQuery, (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Order[]);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    return () => {
      unsubscribeBookings();
      unsubscribeOrders();
    };
  }, [user]);

  const updateBookingStatus = async (id: string, status: 'confirmed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `bookings/${id}`);
    }
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    try {
      await updateDoc(doc(db, 'orders', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${id}`);
    }
  };

  const updateOrderNote = async (id: string, notes: string) => {
    try {
      await updateDoc(doc(db, 'orders', id), { notes });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${id}`);
    }
  };

  const deleteItem = async (collectionName: 'bookings' | 'orders', id: string) => {
    if (!window.confirm(`Are you sure you want to delete this ${collectionName.slice(0, -1)}?`)) return;
    try {
      await deleteDoc(doc(db, collectionName, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-espresso flex items-center justify-center text-caramel">Loading...</div>;

  if (!user || user.email !== 'prajapatitanmay495@gmail.com') {
    return (
      <div className="min-h-screen bg-espresso flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-bold text-caramel mb-8">Admin Access</h1>
        <p className="text-caramel/60 mb-8 max-w-md"> Please sign in with the authorized admin account to manage cafe orders.</p>
        <button 
          onClick={signInWithGoogle}
          className="flex items-center gap-3 px-8 py-4 bg-caramel text-white rounded-2xl font-bold hover:bg-amber transition-all shadow-xl"
        >
          <LogIn size={20} />
          Sign in with Google
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-espresso p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-caramel">Atelier Admin</h1>
            <p className="text-caramel/60 mt-2">Managing the heart of your botanical haven.</p>
          </div>
          <div className="flex items-center gap-4 bg-caramel/10 p-4 rounded-2xl border border-caramel/20">
            <div className="text-right">
              <p className="text-sm font-bold text-caramel">{user.displayName}</p>
              <p className="text-xs text-caramel/50">{user.email}</p>
            </div>
            <img src={user.photoURL} alt="Admin" className="w-12 h-12 rounded-full border-2 border-caramel shadow-lg" />
          </div>
        </header>

        {/* Tabs */}
        <div className="flex gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'orders' ? 'bg-caramel text-espresso shadow-lg' : 'bg-white/5 text-caramel/60 hover:bg-white/10'}`}
          >
            <ShoppingBag size={18} />
            Orders ({orders.length})
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'bookings' ? 'bg-caramel text-espresso shadow-lg' : 'bg-white/5 text-caramel/60 hover:bg-white/10'}`}
          >
            <Calendar size={18} />
            Reservations ({bookings.length})
          </button>
        </div>

        <div className="grid gap-6">
          <AnimatePresence mode='popLayout'>
            {activeTab === 'orders' ? (
              // Orders View
              orders.length === 0 ? (
                <EmptyState icon={<ShoppingBag size={32} />} title="No orders yet" />
              ) : (
                orders.map((order) => (
                  <motion.div
                    key={order.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/5 border border-caramel/10 p-8 rounded-[2rem] flex flex-col gap-6 group hover:border-caramel/30 transition-all shadow-lg"
                >
                  <div className="flex flex-col lg:flex-row justify-between gap-6">
                    <div className="space-y-4 flex-grow">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                          order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                          'bg-amber/20 text-amber'
                        }`}>
                          {order.status}
                        </span>
                        <span className="flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/5 text-caramel/60 text-[10px] font-bold uppercase tracking-widest">
                          {order.type === 'delivery' ? <Truck size={12} /> : <Store size={12} />}
                          {order.type}
                        </span>
                        <span className="text-[10px] text-caramel/20 font-mono ml-auto">ID: {order.id}</span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <p className="text-[10px] font-bold text-caramel/30 uppercase tracking-widest mb-4">Customer</p>
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-caramel text-espresso rounded-2xl flex items-center justify-center font-black">
                              {order.customerName.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-bold text-cream">{order.customerName}</h4>
                              <p className="text-xs text-caramel/40">{order.customerPhone}</p>
                              <p className="text-xs text-caramel/40">{order.customerEmail}</p>
                            </div>
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-caramel/30 uppercase tracking-widest mb-4">Order Items</p>
                          <div className="space-y-2">
                            {order.items.map((item, i) => (
                              <div key={i} className="flex justify-between text-sm">
                                <span className="text-caramel/60 font-medium">
                                  <span className="text-caramel font-bold mr-2">{item.quantity}x</span>
                                  {item.name}
                                </span>
                                <span className="text-caramel/40">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <div className="pt-2 border-t border-white/5 flex justify-between items-center">
                              <span className="font-bold text-caramel uppercase text-xs">Total Amount</span>
                              <span className="text-xl font-black text-caramel">${order.total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/5">
                          <p className="text-[10px] font-bold text-caramel/30 uppercase tracking-widest mb-4">Operations Notes</p>
                          <NoteEditor 
                            initialNote={order.notes || ''} 
                            onSave={(note) => updateOrderNote(order.id!, note)} 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-row lg:flex-col gap-3 shrink-0 pt-4 lg:pt-0 lg:pl-6 lg:border-l lg:border-white/5 justify-between">
                       <div className="flex flex-wrap gap-2">
                          {['preparing', 'ready', 'delivered'].includes(order.status) === false && order.status !== 'cancelled' && (
                            <ActionButton onClick={() => updateOrderStatus(order.id!, 'preparing')} color="amber" icon={<Clock size={16} />} label="Prepare" />
                          )}
                          {order.status === 'preparing' && (
                            <ActionButton onClick={() => updateOrderStatus(order.id!, 'ready')} color="green" icon={<Coffee size={16} />} label="Ready" />
                          )}
                          {order.status === 'ready' && (
                            <ActionButton onClick={() => updateOrderStatus(order.id!, 'delivered')} color="green" icon={<CheckCircle size={16} />} label="Complete" />
                          )}
                          {order.status === 'pending' && (
                            <ActionButton onClick={() => updateOrderStatus(order.id!, 'cancelled')} color="red" icon={<XCircle size={16} />} label="Cancel" />
                          )}
                       </div>
                       <div className="flex gap-2">
                          <a 
                            href={`https://wa.me/${order.customerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${order.customerName}! Your order from Lumière Cafe is ${order.status}. Total: $${order.total.toFixed(2)}`)}`}
                            target="_blank"
                            className="p-3 rounded-xl bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all"
                          >
                             <Smartphone size={20} />
                          </a>
                          <button 
                            onClick={() => deleteItem('orders', order.id!)}
                            className="p-3 rounded-xl bg-white/5 text-caramel/20 hover:bg-red-500 hover:text-white transition-all"
                          >
                            <Trash2 size={20} />
                          </button>
                       </div>
                    </div>
                  </div>
                </motion.div>
              )))) : (
                bookings.length === 0 ? (
                <EmptyState icon={<Calendar size={32} />} title="No reservations yet" />
              ) : (
                bookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white/5 border border-caramel/10 p-8 rounded-[2rem] flex flex-col lg:flex-row justify-between items-center gap-6 group hover:border-caramel/30 transition-all shadow-lg w-full"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 flex-grow w-full">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-caramel/10 rounded-2xl flex items-center justify-center text-caramel">
                          <User size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-caramel/40 uppercase tracking-widest">Guest</p>
                          <p className="text-cream font-bold">{booking.fullName}</p>
                          <p className="text-xs text-caramel/40 truncate max-w-[150px]">{booking.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-caramel/10 rounded-2xl flex items-center justify-center text-caramel">
                          <Users size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-caramel/40 uppercase tracking-widest">Party</p>
                          <p className="text-cream font-bold">{booking.guests} Guests</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-caramel/10 rounded-2xl flex items-center justify-center text-caramel">
                          <Calendar size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-caramel/40 uppercase tracking-widest">Arrival</p>
                          <p className="text-cream font-bold">{booking.date}</p>
                          <p className="text-xs text-caramel/40">{booking.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                          booking.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                          'bg-amber/20 text-amber'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {booking.status === 'pending' && (
                        <>
                          <button onClick={() => updateBookingStatus(booking.id, 'confirmed')} className="p-3 rounded-xl bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all"><CheckCircle size={20}/></button>
                          <button onClick={() => updateBookingStatus(booking.id, 'cancelled')} className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"><XCircle size={20}/></button>
                        </>
                      )}
                      <button onClick={() => deleteItem('bookings', booking.id)} className="p-3 rounded-xl bg-white/5 text-caramel/20 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={20}/></button>
                    </div>
                  </motion.div>
                ))
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-caramel/5 p-12 rounded-[3rem] text-center border border-dashed border-caramel/20"
    >
      <div className="w-20 h-20 bg-caramel/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-caramel/40 shadow-xl">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-caramel">{title}</h3>
      <p className="text-caramel/40 mt-2">Activity will appear here as soon as customers interact with your atelier.</p>
    </motion.div>
  );
}

function ActionButton({ onClick, color, icon, label }: { onClick: () => void, color: 'amber' | 'green' | 'red', icon: React.ReactNode, label: string }) {
  const colors = {
    amber: 'bg-amber/10 text-amber hover:bg-amber',
    green: 'bg-green-500/10 text-green-500 hover:bg-green-500',
    red: 'bg-red-500/10 text-red-500 hover:bg-red-500'
  };

  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all hover:text-white font-bold text-xs uppercase tracking-widest ${colors[color]}`}
    >
      {icon}
      {label}
    </button>
  );
}

function NoteEditor({ initialNote, onSave }: { initialNote: string, onSave: (note: string) => void }) {
  const [note, setNote] = useState(initialNote);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setNote(initialNote);
  }, [initialNote]);

  const handleSave = async () => {
    setIsSaving(true);
    await onSave(note);
    setIsSaving(false);
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div 
        onClick={() => setIsEditing(true)}
        className="group/note relative bg-caramel/5 border border-caramel/10 rounded-2xl p-4 cursor-pointer hover:bg-caramel/10 transition-all min-h-[60px]"
      >
        {note ? (
          <p className="text-sm text-caramel/70 leading-relaxed font-display">{note}</p>
        ) : (
          <p className="text-sm text-caramel/20 italic font-display">Add a note for this order...</p>
        )}
        <div className="absolute top-4 right-4 opacity-0 group-hover/note:opacity-100 transition-opacity">
          <FileText size={14} className="text-caramel/40" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        autoFocus
        className="w-full bg-espresso border border-caramel/30 rounded-2xl p-4 text-sm text-cream placeholder-caramel/20 focus:outline-none focus:border-caramel transition-all font-display resize-none min-h-[100px]"
        placeholder="Type your notes here..."
      />
      <div className="flex gap-2">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex-1 bg-caramel text-espresso px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber transition-all disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save Note'}
        </button>
        <button 
          onClick={() => { setNote(initialNote); setIsEditing(false); }}
          className="px-4 py-2 bg-white/5 text-caramel/40 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
