import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, Send, CheckCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    guests: '2',
    date: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
      setFormData({ fullName: '', email: '', guests: '2', date: '', time: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'bookings');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservations" className="py-32 px-6 bg-espresso relative overflow-hidden scroll-mt-40 text-white">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%] aura-orange opacity-10 blur-[120px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/5 mb-6"
          >
            <Calendar size={12} className="text-white" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">Reservations</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Reserve Your <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto font-display text-lg">
            Whether it's a morning meeting or an intimate evening, we'll have a spot waiting for you.
          </p>
        </div>

        <div className="glass bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Request Received!</h3>
                <p className="text-white/60 mb-8 max-w-sm mx-auto">
                  We'll confirm your reservation via email shortly. We look forward to serving you.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-amber font-bold uppercase tracking-widest text-xs"
                >
                  Make another booking
                </button>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-white/40 tracking-widest ml-4">Full Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/40 transition-all font-display"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-white/40 tracking-widest ml-4">Email Address</label>
                    <input 
                      required
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/40 transition-all font-display"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black text-white/40 tracking-widest ml-4">Guests</label>
                      <div className="relative">
                        <Users size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" />
                        <select 
                          value={formData.guests}
                          onChange={(e) => setFormData({...formData, guests: e.target.value})}
                          className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-white appearance-none focus:outline-none focus:border-white/40 transition-all font-display"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                            <option key={n} value={n} className="bg-espresso">{n} Guests</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black text-white/40 tracking-widest ml-4">Time</label>
                      <div className="relative">
                        <Clock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" />
                        <input 
                          required
                          type="time"
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-white/40 transition-all font-display"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-white/40 tracking-widest ml-4">Date</label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" />
                      <input 
                        required
                        type="date"
                        value={formData.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-white/40 transition-all font-display"
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 pt-6">
                  <button 
                    disabled={isSubmitting}
                    className="w-full py-5 bg-gradient-to-r from-amber to-caramel text-white font-black rounded-2xl flex items-center justify-center gap-3 shadow-xl hover:shadow-amber/20 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={20} />
                        RESERVE TABLE
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
